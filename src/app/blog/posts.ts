/**
 * The blog. Each post is plain data: its page, the list of posts, the sitemap, the feed and the files for AI assistants
 * are all made from it. What a post says the studio does is in the studio's code.
 */
export type Block = { h: string } | { p: string } | { list: string[] };

export interface Post {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  tags: string[];
  body: Block[];
}

export const AUTHOR = 'Geeth LLC';

export const POSTS: Post[] = [
  {
    slug: 'drone-shots-from-a-house-plan',
    title: 'Drone shots from a house plan',
    description: 'How a floor plan drawn in Geeth Design becomes camera moves around and through the house, with no drone, no site visit and no keyframes.',
    date: '2026-12-29',
    tags: ['drone shots', 'house plans', '3D video'],
    body: [
      { p: 'A house that exists only as a drawing cannot be filmed with a real camera. In Geeth Design it can still be filmed: the plan you draw already stands up as a 3D model, and in Stitch 3D the panel called Drone shots flies a virtual camera around that model and through it.' },
      { h: 'The plan already knows a lot' },
      { p: 'A move such as an orbit needs to know where the house is, how big it is and which side is the front. A glide through the rooms needs to know where the rooms and doors are. All of that is in the drawing. The front is taken to be the side that the outermost door faces; when no door says so, it is the bottom of the plan, which is where a drawn house usually meets its street.' },
      { p: 'Because each move is laid out in the house’s own frame, the same move suits a small cottage and a long ranch house. You do not place a single keyframe.' },
      { h: '155 moves, in families' },
      { list: [
        'Circle orbits, half arcs, spirals and swing passes around the house',
        'Lift and reveal, arrivals, sky rises and drops',
        'Roof flyovers, street tracking, bird’s eye and crane moves',
        'Lens tricks, interior glides and FPV flying',
        'Room shots, speed-ramp cuts, and stories that join several moves',
      ] },
      { h: 'Speed is part of the shot' },
      { p: 'The path says where the camera goes. The speed ramp says when it gets there. There are eight: even, gentle, reel beat, punch, launch, glide in, two beats and beat drop. A reel beat rushes in, holds a long slow middle and rushes out. You can keep the ramp a move comes with or choose another, and watch the result live before rendering anything.' },
      { h: 'No two takes differ' },
      { p: 'The moves use no random numbers. The same house and the same choice give the same film every time, so you can change a wall, render again and compare the two.' },
      { h: 'From preview to file' },
      { p: 'Pick a shape of screen (16:9, 9:16, 1:1, 4:5 or 21:9), 24, 30 or 60 frames a second, and a size up to 4K, or 8K where the browser can encode it. Then make one video, every move of a family, or one video for every room. The files are MP4s, and they are ready to edit in the Video tab.' },
    ],
  },
  {
    slug: 'frame-by-frame-not-screen-recording',
    title: 'Why we render video frame by frame instead of recording the screen',
    description: 'A screen recording is only as smooth as the computer at that moment. Drawing each frame at its exact time gives steady video on any machine.',
    date: '2026-12-22',
    tags: ['video export', 'WebCodecs', 'rendering'],
    body: [
      { p: 'The quickest way to get a video out of a 3D view is to play the camera move and record what the screen shows. It is also the way to get a video that stutters.' },
      { h: 'What goes wrong with recording' },
      { p: 'A recording lives in real time. At 30 frames a second the computer has about 33 milliseconds to draw each picture. A large house with shadows and fine materials can take far longer, and then the recording gets the same picture twice, or skips one. A notification, another tab or a warm laptop can do the same. And the video can never be larger than what the screen is showing.' },
      { h: 'Drawing each moment instead' },
      { p: 'Geeth Design turns it around. The camera move is a function of time, so the studio asks: where is the camera at frame 1? It puts the camera there, lets the view settle, draws the frame and hands it to the video encoder. Then frame 2. No clock is running. A frame may take a few milliseconds or a few seconds, and the finished film plays at exactly the same steady pace either way.' },
      { list: [
        'No dropped or doubled frames, however slow the machine is',
        'The size of the video does not depend on the size of the screen',
        'A finer quality level can be used for the render than for the live view',
        'Sizes up to 4K get an extra drawing pass for cleaner edges',
      ] },
      { h: 'Encoding in the browser' },
      { p: 'The frames are encoded with WebCodecs, which is built into current browsers, and written into an MP4 file by our own writer. The studio tries H.264 first, then HEVC, then AV1, and takes the first that this computer can encode at the size you asked for. A size the computer cannot encode is greyed out, so you learn that before you wait, not after.' },
      { p: 'The same idea carries into the video editor: every frame of an export is drawn from exactly seeked sources, so what you cut is what you get.' },
      { h: 'The trade' },
      { p: 'Rendering frame by frame is not instant. A long 4K film takes real time to draw, and longer than its own length on a modest computer. We think that is the right trade: you wait once, and everyone who watches gets a smooth picture.' },
    ],
  },
  {
    slug: 'one-canvas-for-everything',
    title: 'One canvas for everything',
    description: 'Why a poster, a presentation, a website, a team board and a permit drawing live in one studio instead of five programs.',
    date: '2026-12-18',
    tags: ['design studio', 'canvas', 'workflow'],
    body: [
      { p: 'A small project rarely stays one kind of thing. A builder draws a house, then needs a brochure for it, a page to show it, a video to post and a slide for the meeting. Each of those usually means another program, another account and another round of exporting and importing.' },
      { h: 'The same parts everywhere' },
      { p: 'In Geeth Design, those are all work on one canvas. A shape, a line of text, a picture or a table behaves the same on a business card as on a site plan. What changes with the kind of work is the workspace: it brings the page sizes and the tools that fit, and stays out of the way otherwise.' },
      { list: [
        'Art, business print, documents and presentations',
        'Websites and live apps, with motion and rules',
        'Team boards for planning and retrospectives',
        'Drawings, architecture and CAD with 3D',
        'Video, audio and images, new in the studio',
        'Games and a kids zone, which are early',
      ] },
      { h: 'What you gain' },
      { p: 'You learn the controls once. Layers, guides, undo, versions, comments and share links work the same way everywhere. The house you drew can be filmed where you drew it, and the film stays with the project.' },
      { h: 'What it does not do yet' },
      { p: 'One canvas does not mean finished in every direction. Diagram connectors, PDF editing, ready-to-fill greeting cards and GIF export are not in the studio yet. We list such things under Coming next, and keep them there until they work.' },
    ],
  },
  {
    slug: 'drawing-with-apple-pencil-and-game-controllers',
    title: 'Drawing with Apple Pencil, fingers and game controllers',
    description: 'How the studio tells a Pencil from a resting palm, what two and three finger taps do, and why a design studio listens to a game controller.',
    date: '2026-12-15',
    tags: ['Apple Pencil', 'touch', 'game controllers'],
    body: [
      { p: 'The same canvas is used with a mouse at a desk, with a Pencil on a sofa and with a controller in front of a large screen. Each of those hands expects something different.' },
      { h: 'The Pencil draws, fingers move' },
      { p: 'With an Apple Pencil, the Pencil draws and fingers move the page. That one rule solves the oldest annoyance of drawing on glass: a resting palm never leaves a mark. Every point the Pencil reports is used, and strokes are smoothed.' },
      { h: 'Touch' },
      { list: [
        'One finger moves the page; two fingers zoom',
        'A two-finger tap undoes, a three-finger tap redoes',
        'A long press opens the menu',
      ] },
      { h: 'Why a game controller?' },
      { p: 'Walking through a house is what controllers are good at. You walk with a stick, and nobody in the room has to learn a CAD program to take a look around. On the flat canvas the right stick is a cursor, the left stick pans and the triggers zoom. Xbox, PlayStation and Nintendo controllers are supported, each with its own button names, so the hints on screen match what you are holding.' },
      { h: 'And the keyboard' },
      { p: 'None of this takes anything from the desk. The shortcuts you expect from a drawing program are there: undo, redo, cut, copy, paste and save a version.' },
    ],
  },
  {
    slug: 'from-floor-plan-to-permit-set-to-3d',
    title: 'From floor plan to permit set to 3D',
    description: 'One house drawing, followed from a rough sketch to walls, sheets, code checks and a walk through the rooms.',
    date: '2026-12-11',
    tags: ['CAD', 'permit drawings', '3D walkthrough'],
    body: [
      { p: 'A permit set is many drawings of one house. The hard part is not drawing each sheet; it is keeping them in agreement when the house changes. Geeth Design draws the house once and takes the sheets from it.' },
      { h: 'Start rough' },
      { p: 'Draw a rough rectangle, an L-shape, a circle or a line and it becomes straight walls. You can also begin with what you have: lay a photo or scan under the page and set the scale from one known length, or bring in a DWG, DXF or IFC file.' },
      { h: 'Say what it is made of' },
      { p: 'Walls have layers: finish, sheathing, insulation and framing. There are 22 roof styles with trusses, 9 kinds of stairs and 7 floor systems, and plumbing, wiring and heating each on their own sheets. Over 300 symbols cover doors, windows, fixtures, appliances and furniture.' },
      { h: 'The sheets' },
      { p: 'From that one model come the floor and roof plans, sections, elevations, the site plan, footings, construction details, and door, window, cabinet and room schedules, on sheets with your title block up to ARCH D.' },
      { h: 'Checks that advise' },
      { p: 'The studio checks egress, light and ventilation, room sizes and clearances against the code of your state. These checks are advice. They do not replace the building department, an engineer or an architect where one is required, and the department has the last word.' },
      { h: 'Then walk in' },
      { p: 'The same drawing is a 3D building you can cut open like a dollhouse, light with the sun of your latitude, walk through, view in VR or AR, and film with drone shots. Change a window on the plan and the model, the sheets and the next video have it.' },
    ],
  },
  {
    slug: 'a-marketing-video-with-original-music',
    title: 'A marketing video in one click, with music made on the spot',
    description: 'What happens behind the button: which shots are picked, how the music is composed in the browser and how cuts land on the beat.',
    date: '2026-12-08',
    tags: ['marketing video', 'music', 'video editing'],
    body: [
      { p: 'Showing a house takes more than one long orbit. A short film needs an opening, a few good looks inside and an ending, and it needs sound. The Drone shots panel has a button that makes such a film from the plan.' },
      { h: 'The cut' },
      { p: 'The studio plans about thirty seconds. It opens outside, visits rooms in a sensible order, with the living room, the kitchen and the main bedroom ahead of closets and utility rooms, and ends on a pull-away. Tall formats open with a move that suits a phone held upright. Speed ramps change from room to room so the rhythm does not flatten.' },
      { h: 'The music' },
      { p: 'The music is not picked from a library. It is composed in the browser with WebAudio from chords, a pad, plucked notes, bass and light drums, in one of seven styles: calm, bright, cinematic, pulse, warm acoustic, lo-fi or airy. Nothing is recorded or copied. The piece ends on its home chord and reaches silence exactly when the film does.' },
      { h: 'Cut to the beat' },
      { p: 'Because the music is generated, the studio knows where every beat falls and can place the cuts on them. Titles go over the shots, and the result is one MP4.' },
      { h: 'Then change anything' },
      { p: 'The one-click film is a starting point. In the video editor you can trim and split, move clips, change transitions and looks, rewrite titles, swap the music or add your own recording, and export again.' },
    ],
  },
];

export const wordsOf = (post: Post): number =>
  post.body.map((block) => ('h' in block ? block.h : 'p' in block ? block.p : block.list.join(' '))).join(' ').split(/\s+/).filter(Boolean).length;
export const minutesOf = (post: Post): number => Math.max(1, Math.round(wordsOf(post) / 200));

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const dateOf = (post: Post): string => {
  const [year, month, day] = post.date.split('-').map(Number);
  return `${MONTHS[month! - 1]} ${day}, ${year}`;
};
