/**
 * What the studio does, as the website explains it. Each feature is in the studio's code (studio.geeth.design,
 * studio-api, socket, ai-api); numbers are the code's own. What is not built yet is only in COMING, said as coming.
 */
export interface Feature { name: string; says: string }
export interface Group { id: string; icon: string; name: string; says: string; early?: boolean; fresh?: boolean; items: Feature[] }
/** One of the studio's workspaces: a kind of work, with its own page sizes and tools. */
export interface Workspace { icon: string; name: string; says: string; group: string; early?: boolean; fresh?: boolean }

export const WORKSPACES: Workspace[] = [
  { icon: 'art', name: 'Art', group: 'canvas', says: 'Posters, social posts, illustrations and logos.' },
  { icon: 'business', name: 'Business', group: 'documents', says: 'Business cards, flyers, brochures, menus, price lists, letterheads and invoices.' },
  { icon: 'sheets', name: 'Documents', group: 'documents', says: 'Documents and presentations with many pages, presented full screen or sent as PDF, PowerPoint or Word.' },
  { icon: 'web', name: 'Websites and apps', group: 'web', says: 'Websites, landing pages, RSVP pages and live apps, with motion and rules, published with one click.' },
  { icon: 'boards', name: 'Team boards', group: 'together', says: 'Big boards for scrum planning, retrospectives, kanban, roadmaps and org charts, worked on together live.' },
  { icon: 'pencil', name: 'Drawings', group: 'canvas', says: 'Freehand sketches and doodles, with a brush that is smoothed for a Pencil or a finger.' },
  { icon: 'plans', name: 'Architecture and CAD', group: 'cad', says: 'Drawings to scale: house, floor, site and fence plans, permit sheets, and the building in 3D.' },
  { icon: 'video', name: 'Video', group: 'video', fresh: true, says: 'Marketing videos, house tours and reels on a timeline, exported as MP4.' },
  { icon: 'audio', name: 'Audio', group: 'video', fresh: true, says: 'Record or bring in sound, edit its waveform, and save it as WAV or M4A.' },
  { icon: 'picture', name: 'Images', group: 'video', fresh: true, says: 'The pictures of a project in one gallery, ready to become a slideshow.' },
  { icon: 'gamepad', name: 'Games', group: 'games', early: true, says: 'Game boards, character sheets and level maps, with pieces that move and collide.' },
  { icon: 'kids', name: 'Kids zone', group: 'games', early: true, says: 'Coloring, art and sticker fun for the youngest designers.' },
];

/** What is being made next. Said as coming, never as done. */
export const COMING: Feature[] = [
  { name: 'Diagrams', says: 'Connectors that stay on their shapes, and shapes for flowcharts and mind maps.' },
  { name: 'Greeting cards and kids books', says: 'Ready to fill in, folded and bound the right way.' },
  { name: 'PDF editing', says: 'Open a PDF, write and draw on it, fill it in and sign it.' },
  { name: 'GIF export', says: 'Any design with motion, saved as a GIF.' },
  { name: 'Boards that work', says: 'Cards, columns and sticky notes for kanban and scrum.' },
  { name: 'Design systems', says: 'Components, design tokens and code for interfaces.' },
  { name: '3D for everything', says: '3D scenes and 3D text, not only buildings.' },
  { name: 'Game making', says: 'More rules, scores and levels, and games to share.' },
];

export const GROUPS: Group[] = [
  {
    id: 'canvas', icon: 'shapes', name: 'Draw anything',
    says: 'Shapes, lines, a brush, color and effects, on a page of any size or a canvas without edges.',
    items: [
      { name: 'About 70 shapes', says: 'Rectangles, ellipses, polygons from 3 to 12 sides, stars, gears, a dozen arrows, callouts, banners, ribbons, hearts, cubes and cylinders.' },
      { name: 'Lines and arrows', says: 'Straight, elbow, curved, spline and polylines, solid or dashed, ending in an arrow, a dot, a square or a diamond.' },
      { name: 'A brush', says: 'Freehand strokes, smoothed for a Pencil or a finger, with the width you choose.' },
      { name: 'Every point', says: 'Move the points of a shape one by one, or erase part of it.' },
      { name: 'Color and effects', says: 'Solid colors, gradients, a paint bucket, an eyedropper and opacity; drop and inner shadows, blur and frosted glass.' },
      { name: 'Layers', says: 'Stack, lock, flip and turn. Join things so they move together, or merge them into one picture and break it apart again.' },
      { name: 'Everything in line', says: 'Smart guides and gaps while you drag; spread things out evenly, set them in a grid, or pack them with an exact gap.' },
      { name: 'The tools you expect', says: 'Rulers, a grid, margins, a format painter, and cropping with a box or a lasso.' },
      { name: 'Any size', says: 'A page for print or screen, or a free canvas with no edges at all.' },
    ],
  },
  {
    id: 'text', icon: 'text', name: 'Text, fonts and tables',
    says: 'Words that look right, and numbers that add up.',
    items: [
      { name: 'Rich text', says: 'Headings, bold, italic, underline, strike, sub- and superscript, lists, links, and line and letter spacing.' },
      { name: 'About 70 typefaces', says: 'Open typefaces in sans, serif, mono, display and handwriting, and your own fonts too.' },
      { name: 'Tables that count', says: 'Like a spreadsheet: formulas, merged cells and autofill.' },
      { name: 'Icons and emoji', says: 'About 15,000 open-source icons and a full set of emoji.' },
    ],
  },
  {
    id: 'pictures', icon: 'picture', name: 'Pictures and AI art',
    says: 'Bring in photos and fix them, or describe a picture and let the AI make it.',
    items: [
      { name: 'An image editor', says: 'Crop with a box or any shape, turn, cut out what is in the picture, and remove the background.' },
      { name: 'Photo filters', says: 'Brightness, contrast, saturation and warmth, and looks like black and white, vintage and vivid.' },
      { name: 'Pictures from words', says: 'Describe a picture, from scratch or from your page, and the AI makes it.' },
      { name: 'Clip art on request', says: 'Ask for art and pick one of three.' },
      { name: 'Change it with words', says: 'Describe a change, mark it up, erase a part, remove the background, or extend it to a new shape. Every change is a version.' },
      { name: 'Pictures, video and sound', says: 'PNG, JPEG, GIF, WebP and SVG pictures, video and audio, right on the page.' },
    ],
  },
  {
    id: 'documents', icon: 'sheets', name: 'Documents and presentations',
    says: 'Pages for reading, printing and presenting, from a business card to a whole report.',
    items: [
      { name: 'Many pages', says: 'Add, copy and reorder pages, and link copies so they change together.' },
      { name: 'Present', says: 'Full screen, page by page or on a timer.' },
      { name: 'Ready-made sizes', says: 'Documents, presentations, posters, social posts, business cards, flyers, brochures, menus, letterheads and invoices.' },
      { name: 'Print and export', says: 'PDF with a contents page and page numbers, PowerPoint, Word and JPEG, or straight to the printer.' },
      { name: 'Protected PDFs', says: 'A password, AES-256 encryption and a watermark on every page.' },
    ],
  },
  {
    id: 'web', icon: 'web', name: 'Websites and live apps',
    says: 'Design a page, make it move and react, and put it online.',
    items: [
      { name: 'Every screen', says: 'See it on a phone, a tablet and a desktop as you design.' },
      { name: 'Pages and addresses', says: 'Pages with their own addresses, a header and a footer, or one long page for a live app.' },
      { name: 'Rules', says: 'When this happens, do that: show, hide, play, pause, scroll, go to a page or open a link. They work when presenting and on the shared link.' },
      { name: 'Motion', says: '11 effects such as wind, falling leaves, floating and a heartbeat, started on load, scroll, hover or click.' },
      { name: 'Widgets', says: 'Maps, video, audio, calendars and add-to-calendar, QR codes, phone and email links, and any web page inside yours.' },
      { name: 'On air', says: 'Publish the live page with one click.' },
    ],
  },
  {
    id: 'games', icon: 'gamepad', name: 'Games and play', early: true,
    says: 'The first tools for games and for kids are here, and more are on the way.',
    items: [
      { name: 'Game boards', says: 'Boards, character sheets and level maps.' },
      { name: 'Things that move', says: 'Pieces move with the motion effects, and collide: they bounce, blast or vanish.' },
      { name: 'Rules for play', says: 'Decide what happens on a click or a hit.' },
      { name: 'Kids zone', says: 'Coloring, art and sticker fun.' },
    ],
  },
  {
    id: 'cad', icon: 'plans', name: 'Precise CAD drawing',
    says: 'When it has to be exact: drawings to scale, with dimensions, layers and the files engineers use.',
    items: [
      { name: 'To scale', says: 'A drawing scale on every page, snapping, guide lines, a grid and rulers. Zoom from 2% to 6400%.' },
      { name: 'Dimensions and notes', says: 'Measurements, names, areas and a symbol legend that follow the drawing.' },
      { name: 'DWG, DXF and IFC in', says: 'Lines become walls, doors, windows and rooms; BIM models come in one storey at a time.' },
      { name: 'DWG and DXF out', says: 'In real units, with takeoffs for Excel and CSV.' },
      { name: 'Trace a photo', says: 'Lay a photo or scan under the page, straighten it, and set the scale from one length.' },
      { name: 'Over 300 symbols', says: 'Doors and windows in at least five styles each, fixtures, appliances, furniture, trees and cars.' },
      { name: 'Sheets with your title block', says: 'Your logo, the client, notes and page numbers, on sheets up to ARCH D.' },
    ],
  },
  {
    id: 'buildings', icon: 'build', name: 'Buildings, plan to permit',
    says: 'For houses and the people who build them: the structure, the sheets and the code checks.',
    items: [
      { name: 'Sketch to walls', says: 'Draw a rough rectangle, L-shape, circle or line and it becomes straight walls.' },
      { name: '22 roof styles', says: 'Gable, hip, Dutch gable, jerkinhead, M-shaped, hexagonal and more, with trusses and a truss schedule.' },
      { name: '9 kinds of stairs', says: 'Straight, L and U with a landing or winders, two-sided, flared, curved and spiral.' },
      { name: '7 floor systems', says: 'Lumber joists, I-joists, open-web trusses, post and beam, slabs and steel joists, over footings and foundation walls.' },
      { name: 'Walls in layers', says: 'Finish, sheathing, insulation and framing, each with its own thickness and material.' },
      { name: 'Pipes, wires and ducts', says: 'Plumbing, wiring and heating on their own sheets, with ducts sized by airflow.' },
      { name: 'Every sheet of a set', says: 'Plans, roof, sections, elevations, site plan, footings, 18 construction details, and door, window, cabinet and room schedules.' },
      { name: 'Code checks', says: 'Egress, light and ventilation, room sizes and clearances, by the code of your state. They advise; the building department decides.' },
      { name: 'Kitchens and finishes', says: '61 kinds of cabinet with their maker codes, and a floor, wall paint and ceiling for every room.' },
    ],
  },
  {
    id: 'three-d', icon: 'three-d', name: '3D, VR and AR',
    says: 'A building becomes 3D you can turn, cut open and walk through. 3D models come in, and 3D files go out.',
    items: [
      { name: 'Looks and views', says: 'Solid, X-ray, or both; in color, blueprint, print or comic style; from any side or from above.' },
      { name: 'Cut it open', says: 'Slice it by height like a dollhouse, from side to side or from front to back.' },
      { name: 'The real sun', says: 'Sunlight by the hour, the month and your latitude. Rain, snow, or a 360° photo as the sky.' },
      { name: 'Walk inside', says: 'Walk through doors and up the stairs, and paint a wall or swap a chair as you go.' },
      { name: 'Pictures up to 8K', says: 'Five qualities up to 8K; the best adds 64 frames into one clean picture. 360° pictures too.' },
      { name: 'Video tours', says: 'Record your own walk, or let the camera tour the rooms by itself.' },
      { name: '3D models in', says: 'GLB, GLTF, OBJ, STL and FBX.' },
      { name: '3D files out', says: 'STL for 3D printers, OBJ, GLB, USDZ for AR, STEP for CAD and IFC for BIM.' },
    ],
  },
  {
    id: 'video', icon: 'video', name: 'Video, audio and images', fresh: true,
    says: 'New in the studio: fly a camera around the house you drew, then cut, score and export the film in the same place.',
    items: [
      { name: 'Drone shots', says: '155 automatic camera moves in 3D: orbits, reveals, flyovers, FPV, room-by-room glides and stories, with a live preview.' },
      { name: '8 speed ramps', says: 'Even, gentle, reel beat, punch, launch, glide in, two beats and beat drop.' },
      { name: 'Frame by frame to MP4', says: 'Every frame is drawn at its exact moment, up to 4K, and 8K where the browser can encode it.' },
      { name: 'Every shape of screen', says: '16:9, 9:16, 1:1, 4:5 and 21:9, at 24, 30 or 60 frames a second.' },
      { name: 'One video per room', says: 'A film of its own for every room of the plan, and a still picture of each.' },
      { name: 'A marketing video in one click', says: 'An opener, the best rooms and a pull-away, with titles and original music cut to the beat.' },
      { name: 'A video editor', says: 'A timeline to trim, split and speed-ramp, with transitions, looks, text and music, exported to MP4.' },
      { name: 'An audio editor', says: 'Record or import, edit the waveform, fade in and out, and download WAV or M4A.' },
      { name: 'Images and slideshows', says: 'A gallery of the project’s pictures; pick several and they become a slideshow on the timeline.' },
    ],
  },
  {
    id: 'ai', icon: 'ai', name: 'An AI design partner',
    says: 'It asks what you want, draws on your page and makes pictures. Every change it makes is yours to keep or undo.',
    items: [
      { name: 'A first interview', says: 'A new project starts with a few questions and the files you have.' },
      { name: 'Drawings from a sentence', says: 'Ask for something or a change. It draws on the page, shows what it changed, and one click undoes it.' },
      { name: 'Pictures and art', says: 'Realistic pictures and clip art from words, and pictures changed with words.' },
      { name: 'Reads what you have', says: 'An old plan, a sketch or photos of a room become rooms with their sizes.' },
      { name: 'Answers with sources', says: 'It searches the web and your own files, and shows where an answer comes from. Speak instead of typing.' },
    ],
  },
  {
    id: 'together', icon: 'together', name: 'Work together',
    says: 'Design on the same canvas at the same time, keep every version, and collect comments where they belong.',
    items: [
      { name: 'Live editing', says: 'See who is here, their cursor and what they have selected. What you select is yours until you let go.' },
      { name: 'Team boards', says: 'Canvases sized for scrum planning, retrospectives, kanban, roadmaps and org charts.' },
      { name: 'Versions', says: 'Save a version on purpose, see what changed in green and red, and open any version as a new project.' },
      { name: 'Automatic backups', says: 'Every 10 minutes, every hour (the last 24) or every day (the last 7), as you choose.' },
      { name: 'Comments on the page', says: 'Pen, highlighter, boxes, arrows, sticky notes, text and emoji, right where they belong.' },
    ],
  },
  {
    id: 'share', icon: 'share', name: 'Share and embed',
    says: 'Send a link to anyone, protected the way you want, or put your design in your own website or app.',
    items: [
      { name: 'Links for every purpose', says: 'A live link, a review, a 3D view, a PDF, or a place for a client to upload files.' },
      { name: 'Who may open it', says: 'Anyone with the link for up to 30 days, only the people you name, or whoever gets a one-time code by email.' },
      { name: 'Protected copies', says: 'A password, a watermark on every page, a view that cannot be printed, or a locked PDF. Every link can be turned off.' },
      { name: 'Embed it anywhere', says: 'Put a design, a 3D view or a PDF in any website or app, like a video player, with oEmbed and a message API.' },
      { name: 'Live pages and slideshows', says: 'Show pages live, as a full-screen slideshow, or with a QR code.' },
    ],
  },
  {
    id: 'files', icon: 'files', name: 'Files and the marketplace',
    says: 'A drive for your organization, and a place to sell what you design.',
    items: [
      { name: 'Previews', says: 'Pictures, video, sound, PDF, Word, text, code, CSV, DXF, ZIP, Markdown, SVG and 3D models.' },
      { name: 'Safe files', says: 'Each file is checked for what it really is, and programs are refused. Share one file without sharing the project.' },
      { name: 'Sell your designs', says: 'Put an editable design on the marketplace, with your price.' },
      { name: 'A shared library', says: 'Give your pictures and fonts to a library everyone can use, with their tags written by the AI.' },
    ],
  },
  {
    id: 'teams', icon: 'teams', name: 'Teams and safety',
    says: 'Everyone signs in, and everyone can do exactly what their role allows.',
    items: [
      { name: 'Five roles', says: 'Viewer, editor, reviewer, manager and admin, made of 18 permissions.' },
      { name: 'People', says: 'Give and take roles on one screen. Taking one away ends that person’s sessions at once.' },
      { name: 'Always signed in', says: 'There is no anonymous way in. Live editing and the AI get short-lived passes of their own.' },
    ],
  },
  {
    id: 'devices', icon: 'devices', name: 'Every device',
    says: 'Draw with a mouse, a Pencil, a finger or a game controller, and step into 3D with a headset.',
    items: [
      { name: 'Apple Pencil', says: 'The Pencil draws, fingers move the page, so a palm never draws. Every point the Pencil gives is used, and strokes are smoothed.' },
      { name: 'Touch', says: 'One finger moves the page, two zoom. Two fingers tap to undo, three to redo, and a long press opens the menu.' },
      { name: 'Game controllers', says: 'Xbox, PlayStation and Nintendo: a cursor on the right stick, pan or walk on the left, zoom on the triggers, each with its own button names.' },
      { name: 'VR and AR', says: 'Walk a building at its real size on Meta Quest, Apple Vision Pro and Android XR, or stand it in your yard.' },
      { name: 'The keyboard', says: 'The shortcuts of a drawing program: undo, redo, cut, copy, paste and save a version.' },
      { name: 'An app that works offline', says: 'Install it on a computer or a phone. It works without a connection and updates itself.' },
    ],
  },
  {
    id: 'looks', icon: 'looks', name: 'Make it yours',
    says: 'The studio looks the way you like it, and fits the kind of work you do.',
    items: [
      { name: 'More than 100 themes', says: 'Each in light and dark, with hundreds of palettes, typefaces and thousands of icons, from Geeth Theme.' },
      { name: 'Twelve workspaces', says: 'Art, business, documents, websites and apps, team boards, drawings, architecture, video, audio, images, games and one for kids, each with its own sizes and tools.' },
    ],
  },
];
