const MOVIE_TIMESCALE = 1e3;
const U32_MAX = 4294967295;
function uint(n, ...values) {
  const out = new Uint8Array(n * values.length);
  values.forEach((v, i) => {
    for (let b = 0; b < n; b++) out[i * n + b] = Math.floor(v / 256 ** (n - 1 - b)) & 255;
  });
  return out;
}
const u8 = (...v) => uint(1, ...v);
const u16 = (...v) => uint(2, ...v);
const u32 = (...v) => uint(4, ...v);
const u64 = (v) => u32(Math.floor(v / 4294967296), v % 4294967296);
const zeros = (n) => new Uint8Array(n);
const ascii = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
function concat(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}
function box(type, ...parts) {
  const size = 8 + parts.reduce((n, p) => n + p.length, 0);
  return concat([u32(size), ascii(type), ...parts]);
}
function fullBox(type, version, flags, ...parts) {
  return box(type, u8(version), uint(3, flags), ...parts);
}
function toBytes(src) {
  const view = ArrayBuffer.isView(src) ? new Uint8Array(src.buffer, src.byteOffset, src.byteLength) : new Uint8Array(src);
  return new Uint8Array(view);
}
function av1ConfigRecord(codecString) {
  const m = /^av01\.(\d)\.(\d{2})([MH])\.(\d{2})/.exec(codecString);
  if (!m) throw new Error(`Not an AV1 codec string: ${codecString}`);
  const profile = Number(m[1]), level = Number(m[2]), tier = m[3] === "H" ? 1 : 0, depth = Number(m[4]);
  const bits = tier << 7 | (depth > 8 ? 1 : 0) << 6 | (depth === 12 ? 1 : 0) << 5 | 12;
  return u8(129, profile << 5 | level, bits, 0);
}
const AAC_RATES = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
function aacConfig(sampleRate, channels) {
  const i = AAC_RATES.indexOf(sampleRate);
  if (i >= 0) return u16(2 << 11 | i << 7 | channels << 3);
  return uint(1, ...[2 << 3 | 7, 128 | sampleRate >> 17, sampleRate >> 9, sampleRate >> 1, (sampleRate & 1) << 7 | channels << 3].map((v) => v & 255));
}
function descriptor(tag, ...parts) {
  const body = concat(parts);
  const len = [body.length & 127];
  for (let n = body.length >> 7; n > 0; n >>= 7) len.unshift(n & 127 | 128);
  return concat([u8(tag, ...len), body]);
}
function esds(trackId, config, bitrate) {
  const decoder = descriptor(
    4,
    u8(64, 21),
    // MPEG-4 audio; an audio stream
    uint(3, 0),
    u32(bitrate, bitrate),
    descriptor(5, config)
  );
  return fullBox("esds", 0, 0, descriptor(3, u16(trackId), u8(0), decoder, descriptor(6, u8(2))));
}
function dOps(audio, head) {
  const opusHead = head && head.length >= 19 && String.fromCharCode(...head.subarray(0, 8)) === "OpusHead" ? head : null;
  const preSkip = opusHead ? opusHead[10] | opusHead[11] << 8 : 312;
  return box("dOps", u8(0, audio.channels), u16(preSkip), u32(audio.sampleRate), u16(0), u8(0));
}
const PRIMARIES = { bt709: 1, bt470bg: 5, smpte170m: 6, bt2020: 9, smpte432: 12 };
const TRANSFERS = { bt709: 1, smpte170m: 6, linear: 8, "iec61966-2-1": 13, pq: 16, hlg: 18 };
const MATRICES = { rgb: 0, bt709: 1, bt470bg: 5, smpte170m: 6, "bt2020-ncl": 9 };
function colr(space) {
  const p = PRIMARIES[space?.primaries ?? ""], t = TRANSFERS[space?.transfer ?? ""], m = MATRICES[space?.matrix ?? ""];
  if (p === void 0 || t === void 0 || m === void 0) return [];
  return [box("colr", ascii("nclx"), u16(p, t, m), u8(space?.fullRange ? 128 : 0))];
}
class Mp4Writer {
  constructor(opts) {
    this.opts = opts;
    if (!opts.video && !opts.audio) throw new Error("An MP4 needs a video or an audio track.");
  }
  opts;
  video = [];
  audio = [];
  videoConfig = null;
  audioConfig = null;
  colorSpace;
  addVideoChunk(chunk, meta) {
    if (!this.opts.video) throw new Error("This MP4 has no video track.");
    const config = meta?.decoderConfig;
    if (config?.description) this.videoConfig = toBytes(config.description);
    if (config?.colorSpace) this.colorSpace = config.colorSpace;
    this.video.push(this.sample(chunk));
  }
  addAudioChunk(chunk, meta) {
    if (!this.opts.audio) throw new Error("This MP4 has no audio track.");
    const description = meta?.decoderConfig?.description;
    if (description) this.audioConfig = toBytes(description);
    this.audio.push(this.sample(chunk));
  }
  /** The whole file. */
  finish() {
    const { video, audio } = this.opts;
    const tracks = [];
    if (video) {
      if (!this.video.length) throw new Error("No video frames were written.");
      const timescale = Math.round(video.fps * 1e3);
      tracks.push(this.tables(1, true, timescale, this.video, Math.round(timescale / video.fps)));
    }
    if (audio && this.audio.length) {
      tracks.push(this.tables(tracks.length + 1, false, audio.sampleRate, this.audio, audio.codec === "aac" ? 1024 : Math.round(audio.sampleRate / 50)));
    }
    if (!tracks.length) throw new Error("Nothing was written.");
    const runs = this.layout(tracks);
    const payload = tracks.reduce((n, t) => n + t.samples.reduce((m, s) => m + s.size, 0), 0);
    const mdatHeader = payload + 8 > U32_MAX ? concat([u32(1), ascii("mdat"), u64(payload + 16)]) : concat([u32(payload + 8), ascii("mdat")]);
    const ftyp = this.ftyp();
    const sizeWith = (co642) => ftyp.length + this.moov(tracks, co642).length + mdatHeader.length;
    let head = sizeWith(false);
    const co64 = head + payload > Math.min(U32_MAX, this.opts.co64Threshold ?? U32_MAX);
    if (co64) head = sizeWith(true);
    const samples = [];
    let at = head;
    for (const run of runs) {
      run.track.chunkOffsets[run.index] = at;
      for (let i = run.first; i < run.first + run.count; i++) {
        const s = run.track.samples[i];
        samples.push(s.data);
        at += s.size;
      }
    }
    return new Blob([ftyp, this.moov(tracks, co64), mdatHeader, ...samples], { type: video ? "video/mp4" : "audio/mp4" });
  }
  sample(chunk) {
    const bytes = new Uint8Array(chunk.byteLength);
    chunk.copyTo(bytes);
    return { data: new Blob([bytes]), size: bytes.length, timestamp: chunk.timestamp, duration: chunk.duration ?? null, key: chunk.type === "key" };
  }
  /** Decode times are the presentation times in order; where a frame shows later or earlier is its offset. */
  tables(id, video, timescale, samples, usual) {
    const first = samples.reduce((m, s) => Math.min(m, s.timestamp), Infinity);
    const ticks = (us) => Math.round(us * timescale / 1e6);
    const pts = samples.map((s) => ticks(s.timestamp - first));
    const dts = [...pts].sort((a, b) => a - b);
    const last = samples.reduce((a, b) => b.timestamp > a.timestamp ? b : a);
    const lastDelta = last.duration ? ticks(last.duration) : dts.length > 1 ? dts[dts.length - 1] - dts[dts.length - 2] : usual;
    const deltas = dts.map((t, i) => i + 1 < dts.length ? dts[i + 1] - t : lastDelta);
    const offsets = pts.map((t, i) => t - dts[i]);
    return { id, video, timescale, samples, dts, deltas, offsets, duration: dts[dts.length - 1] + lastDelta, chunks: [], chunkOffsets: [] };
  }
  /** About a second of a track to a chunk, the tracks' chunks interleaved by time. */
  layout(tracks) {
    const runs = [];
    for (const track of tracks) {
      let first = 0;
      for (let i = 1; i <= track.samples.length; i++) {
        if (i < track.samples.length && track.dts[i] - track.dts[first] < track.timescale) continue;
        runs.push({ track, index: track.chunks.length, first, count: i - first, time: track.dts[first] / track.timescale });
        track.chunks.push(i - first);
        track.chunkOffsets.push(0);
        first = i;
      }
    }
    return runs.sort((a, b) => a.time - b.time || a.track.id - b.track.id);
  }
  ftyp() {
    const v = this.opts.video;
    const brands = v ? ["isom", "iso2", ...v.codec === "avc" ? ["avc1"] : v.codec === "av1" ? ["av01"] : ["iso6"], "mp41"] : ["M4A ", "isom", "iso2", "mp42"];
    return box("ftyp", ascii(brands[0]), u32(512), ...brands.map(ascii));
  }
  moov(tracks, co64) {
    const duration = Math.max(...tracks.map((t) => this.movieTime(t)));
    const mvhd = fullBox(
      "mvhd",
      0,
      0,
      u32(0, 0, MOVIE_TIMESCALE, duration),
      u32(65536),
      u16(256),
      zeros(10),
      // rate 1, volume 1
      this.matrix(),
      zeros(24),
      u32(tracks.length + 1)
    );
    return box("moov", mvhd, ...tracks.map((t) => this.trak(t, co64)));
  }
  movieTime(t) {
    return Math.round(t.duration * MOVIE_TIMESCALE / t.timescale);
  }
  matrix() {
    return u32(65536, 0, 0, 0, 65536, 0, 0, 0, 1073741824);
  }
  trak(t, co64) {
    const v = this.opts.video;
    const tkhd = fullBox(
      "tkhd",
      0,
      3,
      // enabled, in the movie
      u32(0, 0, t.id, 0, this.movieTime(t)),
      zeros(8),
      u16(0, 0, t.video ? 0 : 256, 0),
      this.matrix(),
      u32(t.video ? v.width * 65536 : 0, t.video ? v.height * 65536 : 0)
    );
    const mdhd = fullBox("mdhd", 0, 0, u32(0, 0, t.timescale, t.duration), u16(21956, 0));
    const hdlr = fullBox("hdlr", 0, 0, u32(0), ascii(t.video ? "vide" : "soun"), zeros(12), ascii(t.video ? "VideoHandler\0" : "SoundHandler\0"));
    const header = t.video ? fullBox("vmhd", 0, 1, zeros(8)) : fullBox("smhd", 0, 0, zeros(4));
    const dinf = box("dinf", fullBox("dref", 0, 0, u32(1), fullBox("url ", 0, 1)));
    return box("trak", tkhd, box("mdia", mdhd, hdlr, box("minf", header, dinf, this.stbl(t, co64))));
  }
  stbl(t, co64) {
    const stsd = fullBox("stsd", 0, 0, u32(1), t.video ? this.videoEntry() : this.audioEntry(t));
    const tables = [stsd, this.runTable("stts", 0, t.deltas)];
    if (t.offsets.some((o) => o !== 0)) tables.push(this.runTable("ctts", 1, t.offsets));
    if (t.video && t.samples.some((s) => !s.key)) {
      const keys = t.samples.flatMap((s, i) => s.key ? [i + 1] : []);
      tables.push(fullBox("stss", 0, 0, u32(keys.length), u32(...keys)));
    }
    const stsc = [];
    t.chunks.forEach((n, i) => {
      if (i === 0 || n !== t.chunks[i - 1]) stsc.push(i + 1, n, 1);
    });
    tables.push(fullBox("stsc", 0, 0, u32(stsc.length / 3), u32(...stsc)));
    tables.push(fullBox("stsz", 0, 0, u32(0, t.samples.length), concat(t.samples.map((s) => u32(s.size)))));
    const offsets = concat(t.chunkOffsets.map((o) => co64 ? u64(o) : u32(o)));
    tables.push(fullBox(co64 ? "co64" : "stco", 0, 0, u32(t.chunkOffsets.length), offsets));
    return box("stbl", ...tables);
  }
  /** `stts` / `ctts`: (count, value) runs. */
  runTable(type, version, values) {
    const runs = [];
    for (const v of values) {
      const value = v >>> 0;
      if (runs.length && runs[runs.length - 1] === value) runs[runs.length - 2]++;
      else runs.push(1, value);
    }
    return fullBox(type, version, 0, u32(runs.length / 2), concat(runs.map((n) => u32(n))));
  }
  videoEntry() {
    const v = this.opts.video;
    const [type, configType] = v.codec === "avc" ? ["avc1", "avcC"] : v.codec === "hevc" ? ["hvc1", "hvcC"] : ["av01", "av1C"];
    let config = this.videoConfig;
    if (v.codec === "av1" && config?.[0] !== 129) config = av1ConfigRecord(v.codecString);
    if (!config) throw new Error(`The encoder gave no ${configType} description.`);
    return box(
      type,
      zeros(6),
      u16(1),
      // the data reference
      zeros(16),
      u16(v.width, v.height),
      u32(4718592, 4718592, 0),
      // 72 dpi
      u16(1),
      zeros(32),
      // one frame a sample, no compressor name
      u16(24, 65535),
      box(configType, config),
      ...colr(this.colorSpace)
    );
  }
  audioEntry(t) {
    const a = this.opts.audio;
    const opus = a.codec === "opus";
    const rate = opus ? 48e3 : a.sampleRate <= 65535 ? a.sampleRate : 0;
    const bytes = t.samples.reduce((n, s) => n + s.size, 0);
    const bitrate = Math.round(bytes * 8 * t.timescale / Math.max(1, t.duration));
    return box(
      opus ? "Opus" : "mp4a",
      zeros(6),
      u16(1),
      zeros(8),
      u16(a.channels, 16, 0, 0),
      u32(rate * 65536),
      opus ? dOps(a, this.audioConfig) : esds(t.id, this.audioConfig ?? aacConfig(a.sampleRate, a.channels), bitrate)
    );
  }
}
const CONTAINERS = {
  moov: 0,
  trak: 0,
  mdia: 0,
  minf: 0,
  stbl: 0,
  dinf: 0,
  edts: 0,
  udta: 0,
  stsd: 8,
  dref: 8,
  avc1: 78,
  hvc1: 78,
  av01: 78,
  mp4a: 28,
  Opus: 28
};
function readBoxes(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const read = (from, to) => {
    const out = [];
    let at = from;
    while (at + 8 <= to) {
      let size = view.getUint32(at), header = 8;
      const type = String.fromCharCode(...bytes.subarray(at + 4, at + 8));
      if (size === 1 && at + 16 <= to) {
        size = view.getUint32(at + 8) * 4294967296 + view.getUint32(at + 12);
        header = 16;
      } else if (size === 0) size = to - at;
      if (size < header || at + size > to) break;
      const b = { type, start: at, size };
      if (type in CONTAINERS) b.children = read(at + header + CONTAINERS[type], at + size);
      out.push(b);
      at += size;
    }
    return out;
  };
  return read(0, bytes.length);
}
export {
  Mp4Writer,
  aacConfig,
  av1ConfigRecord,
  readBoxes
};
