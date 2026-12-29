/**
 * Every feature of the studio, as the website explains it. Each one is in the studio's code (studio.geeth.design,
 * studio-api, socket, ai-api); numbers are the code's own. Things that are only placeholders there are left out.
 */
export interface Feature { name: string; says: string }
export interface Group { id: string; icon: string; name: string; says: string; items: Feature[] }

export const GROUPS: Group[] = [
  {
    id: 'plans', icon: 'plans', name: 'Plans to permit sets',
    says: 'Draw walls, doors and windows to the quarter inch. Dimensions, notes and schedules follow on their own.',
    items: [
      { name: 'Precise drawing', says: 'Snapping, guide lines, a grid, rulers and a drawing scale on every page. Zoom from 2% to 6400%.' },
      { name: 'Sketch to walls', says: 'Draw a rough rectangle, L-shape, circle or line and it becomes straight walls on a 1/4" grid.' },
      { name: 'Notes that write themselves', says: 'Dimensions, room names and areas, a symbol legend and general notes come from the plan.' },
      { name: 'Light and air checks', says: 'Each room is checked for light and ventilation, and smoke and CO alarms are marked.' },
      { name: 'Over 300 plan symbols', says: 'Doors and windows in at least five styles each, fixtures, appliances, furniture, trees and cars.' },
      { name: '61 kinds of kitchen cabinet', says: 'With the codes cabinet makers use, like B30 and SB36, and a cabinet schedule.' },
      { name: 'Room finishes', says: 'Every room gets its own floor, wall paint and ceiling, from wood, tile, carpet, stone and paints in four sheens.' },
      { name: 'Flip, stack and compare', says: 'Mirror a whole plan with the doors still swinging the right way, stack two plans on a page, or compare up to four.' },
      { name: 'What is left to draw', says: 'A map of the sheets that are still to do, with checks that the house fits its lot and its setbacks.' },
    ],
  },
  {
    id: 'build', icon: 'build', name: 'How it is built',
    says: 'The structure under the finishes: roofs, stairs, floors, foundations, walls, and the pipes, wires and ducts.',
    items: [
      { name: '22 roof styles', says: 'Gable, hip, Dutch gable, jerkinhead, M-shaped, hexagonal and more, with trusses, gutters, ridge vents and flashing.' },
      { name: 'A truss schedule', says: 'The trusses of a roof are listed for the truss maker.' },
      { name: '9 kinds of stairs', says: 'Straight, L and U with a landing or winders, two-sided, flared, curved and spiral, each part with its material.' },
      { name: '7 floor systems', says: 'Lumber joists, I-joists, open-web trusses, post and beam, slab on grade, structural slab and steel joists.' },
      { name: 'Foundations', says: 'Footings, slabs, basement walls, the lines that carry the load, and steel beams.' },
      { name: 'Walls in layers', says: 'Finish, sheathing, insulation and framing, each layer with its own thickness and material.' },
      { name: '18 construction details', says: 'Engineer-style drawings such as foundation sections, deck ledgers, braced wall panels and truss heels.' },
      { name: 'Plumbing, heating and wiring', says: 'Ducts sized by airflow and routed from the furnace, pipes and ducts through the joist bays, in three quality levels.' },
      { name: 'What to order', says: 'A takeoff for every layer, in linear feet, sheets and joists by length, ready for Excel.' },
    ],
  },
  {
    id: 'sheets', icon: 'sheets', name: 'Sheets and exports',
    says: 'A drawing set with your title block, checked against the code, and every file your engineer or builder asks for.',
    items: [
      { name: 'Every sheet of a set', says: 'Floor and basement plans, roof plan, trusses, sections, elevations, site plan, footings, electrical, plumbing and mechanical.' },
      { name: 'Your title block', says: 'Your company logo and details, the client, notes and page numbers, on sheets up to ARCH D.' },
      { name: 'Schedules and tables', says: 'Doors and windows with front views, cabinets, room areas in square feet and square meters, kitchen elevations.' },
      { name: 'Sections and elevations', says: 'Drafted from the 3D house, in print or blueprint style.' },
      { name: 'Code checks', says: 'Bedroom egress, light and ventilation, room sizes and toilet clearances, with the code of your state picked from the address. They advise; the building department decides.' },
      { name: 'PDF that prints right', says: 'Vector PDF with a contents page and page numbers, or a picture PDF.' },
      { name: 'CAD and office files', says: 'DWG and DXF in real inches, PowerPoint, Word, JPEG, Excel and the whole project as JSON.' },
      { name: '3D files', says: 'STL for 3D printers, OBJ, GLB, USDZ for AR, STEP for CAD, and IFC4 for BIM.' },
    ],
  },
  {
    id: 'three-d', icon: 'three-d', name: 'Real 3D, inside and out',
    says: 'Every level becomes a house you can turn, cut open and walk through, with real materials, sun and sky.',
    items: [
      { name: 'Looks and views', says: 'Solid, X-ray, or both; in color, blueprint, print or comic style; from any side or from above.' },
      { name: 'Cut it open', says: 'Slice the house by height like a dollhouse, from side to side or from front to back.' },
      { name: 'The real sun', says: 'Sunlight by the hour, the month and your latitude. Rain, snow, or a 360° photo as the sky.' },
      { name: 'Walk inside', says: 'Walk with the keys or a thumb stick, go through doors, take the stairs, with a small map of where you are.' },
      { name: 'Change it as you walk', says: 'Click a wall to paint it, a floor to change it, a chair to swap it.' },
      { name: 'Every layer', says: 'Peel the house back to its shell, framing, wiring, plumbing or ducts, layer by layer.' },
      { name: 'Pictures up to 8K', says: 'Five qualities up to 8K; the best adds 64 frames together into one clean picture.' },
      { name: '360° pictures', says: 'Of every room, for any 360° viewer.' },
      { name: 'Video tours', says: 'Record your own walk, or let the camera tour the rooms by itself.' },
      { name: 'Plans for a listing', says: 'A clean floor plan picture of every level, the kind a house listing shows.' },
    ],
  },
  {
    id: 'ai', icon: 'ai', name: 'An AI design partner',
    says: 'It interviews you, draws on your page, checks the rooms and makes pictures. Every change it makes is yours to keep or undo.',
    items: [
      { name: 'A first interview', says: 'A new project starts with a few questions, and the files you have, and becomes a brief.' },
      { name: 'Plans from a sentence', says: 'Ask for a house or a change. It draws on the page and shows what it changed, and one click undoes it.' },
      { name: 'It knows the plan', says: 'It reads the plan, checks it against the code, estimates the cost and offers other layouts.' },
      { name: 'Guided drawings', says: 'Step by step through the basement, dimension plan, electrical, plumbing, heating, elevations and schedules.' },
      { name: 'Realistic pictures', says: 'Pictures of the house from any view. Change them with words, mark them up, erase or cut out the background.' },
      { name: 'Reads your old plans', says: 'A plan, a sketch or a photo of one becomes rooms with their sizes.' },
      { name: 'Room scan', says: 'One to eight photos of a room, and one tape measure if you like, give its outline with doors, windows and the ceiling.' },
      { name: 'Answers with sources', says: 'It searches the web and your own files, and shows where an answer comes from. Speak instead of typing.' },
      { name: 'Framing and site advice', says: 'Stud spacing and header sizes, the climate zone and the regional cost of building.' },
    ],
  },
  {
    id: 'start', icon: 'start', name: 'Start from what you have',
    says: 'An old plan, a CAD file, a BIM model or a photo: bring it in and keep drawing.',
    items: [
      { name: 'DWG and DXF', says: 'Walls, doors, windows and room names come in as real walls and openings.' },
      { name: 'IFC models', says: 'BIM models, one storey at a time.' },
      { name: '3D models', says: 'GLB, GLTF, OBJ, STL and FBX furniture, fixtures and more.' },
      { name: 'Trace a photo', says: 'Lay a photo or scan under the page, straighten a slanted phone picture, and set the scale from one length.' },
      { name: 'Pictures, video and sound', says: 'Bring them onto a page or into the project files.' },
    ],
  },
  {
    id: 'together', icon: 'together', name: 'Review together',
    says: 'Work on the same house at the same time, keep every version, and collect comments where they belong.',
    items: [
      { name: 'Live editing', says: 'See who is here, which page they are on, their cursor and what they have selected. What you select is yours until you let go.' },
      { name: 'Versions', says: 'Save a version on purpose, see what changed in green and red, and open any version as a new project.' },
      { name: 'Automatic backups', says: 'Every 10 minutes, every hour (the last 24) or every day (the last 7), as you choose.' },
      { name: 'Comments on the drawing', says: 'Pen, highlighter, boxes, arrows, sticky notes, text and emoji, right on the sheet.' },
    ],
  },
  {
    id: 'share', icon: 'share', name: 'Share and embed',
    says: 'Send a link to anyone, protected the way you want, or put the house on your own website and app.',
    items: [
      { name: 'Links for every purpose', says: 'A live link, a review, the 3D house, a PDF, or a place for a client to upload files.' },
      { name: 'Opens the right way', says: 'As pages, in 3D, from inside, in VR, in AR or on a phone.' },
      { name: 'Who may open it', says: 'Anyone with the link for up to 30 days, only the people you name, or whoever gets a one-time code by email.' },
      { name: 'Protected copies', says: 'A password, a watermark on every page, a view that cannot be printed, or a PDF locked with AES-256.' },
      { name: 'Take it back', says: 'Every link can be turned off at any time.' },
      { name: 'Embed it anywhere', says: 'Put the 3D house, a plan or a PDF on any website or in an app, like a video player, with oEmbed and a message API.' },
      { name: 'Live pages and slideshows', says: 'Show sheets live, as a full-screen slideshow, or with a QR code.' },
      { name: 'Your website, fed', says: 'The facts and pictures of a house for your own website, with your client’s details kept private.' },
    ],
  },
  {
    id: 'files', icon: 'files', name: 'Files in one place',
    says: 'A drive for your organization, with a preview for almost everything.',
    items: [
      { name: 'Previews', says: 'Pictures, video, sound, PDF, Word, text, code, CSV, DXF, ZIP, Markdown, SVG and 3D models.' },
      { name: 'A link for one file', says: 'Share a single file without sharing the project.' },
      { name: 'Safe files', says: 'Each file is checked for what it really is, and programs are refused.' },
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
    id: 'devices', icon: 'devices', name: 'Phone, tablet, VR and AR',
    says: 'Draw with a mouse, a Pencil, a finger or a game controller, and walk the house in a headset.',
    items: [
      { name: 'Apple Pencil', says: 'The Pencil draws, fingers move the page, so a palm never draws. Every point the Pencil gives is used, and strokes are smoothed.' },
      { name: 'Touch', says: 'One finger moves the page, two zoom. Two fingers tap to undo, three to redo, and a long press opens the menu.' },
      { name: 'Game controllers', says: 'Xbox, PlayStation and Nintendo: a cursor on the right stick, pan or walk on the left, zoom on the triggers, each with its own button names.' },
      { name: 'VR headsets', says: 'Walk the house at its real size on Meta Quest, Apple Vision Pro and Android XR, or hold it as a dollhouse.' },
      { name: 'AR', says: 'Stand the house in your yard where the device supports it.' },
      { name: 'Phone walk', says: 'Walk around with the phone and you walk through the house. A camera mode zooms from 0.5× to 10×.' },
      { name: 'The keyboard', says: 'The shortcuts of a drawing program: undo, redo, cut, copy, paste and save a version.' },
      { name: 'An app that works offline', says: 'Install it on a computer or a phone. It works without a connection and updates itself.' },
    ],
  },
  {
    id: 'looks', icon: 'looks', name: 'Make it yours',
    says: 'The studio looks the way you like it, and fits the kind of work you do.',
    items: [
      { name: 'More than 100 themes', says: 'Each in light and dark, with hundreds of palettes, typefaces and thousands of icons, from Geeth Theme.' },
      { name: 'Nine workspaces', says: 'Architecture first, and also art, apps, business, documents, drawings, games and one for kids.' },
    ],
  },
];
