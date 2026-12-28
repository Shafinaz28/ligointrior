/* =========================================================
   LIGO INTERIORS — PROJECT DATA
   One entry per project. Used by:
     • index.html   → Works section cards
     • project.html → full project page (project.html?p=<slug>)

   To add / edit a project, change the fields below.
   - cover / gallery: Unsplash photo ids (placeholders) OR your own
     image paths, e.g. "images/samosaran/living.avif"
   - before: optional "before" photo for the before/after slider.
     If left empty, the slider compares a drawing-style version
     of the cover with the finished photo (design → built).
   - Empty spec fields ("") are simply hidden on the page.
   - also: other zones the project is listed under on the home page,
     e.g. "also": ["commercial"]. Remove it to show the project in
     its own zone only.
   ========================================================= */
window.LIGO_ZONES = [
  {key:"R", id:"residential", name:"Residential", street:"Residential Avenue",
   desc:"Residences designed around the people who live in them."},
  {key:"C", id:"commercial",  name:"Commercial",  street:"Commerce Boulevard",
   desc:"Workspaces and venues where the brand is spatial."},
];

window.LIGO_PROJECTS = [
  /* ---------------- RESIDENTIAL ---------------- */
  {
    "slug": "ashwin-residence",
    "zone": "residential",
    "title": "Ashwin",
    "style": "Minimal Luxe",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "A quiet, gallery-like home in warm white, where sculpted walls, brass details and soft cove light do all the talking.",
    "body": [
      "The brief was calm and uncluttered. We kept the palette to warm whites and pale marble, then let a few considered pieces, like a sculpted relief wall and a grid of brass medallions, give the rooms their character.",
      "Cove lighting runs along the ceilings so the walls glow softly in the evening, and the low stone-finish media console keeps the living room light and open."
    ],
    "moves": [
      "Warm white walls with pale marble floors",
      "Sculpted relief wall as an entry feature",
      "Brass medallion grid behind the TV",
      "Continuous cove lighting along the ceiling"
    ],
    "cover": "projects/Ashwin/IMG-20250802-WA0032.avif",
    "before": "",
    "gallery": [
      "projects/Ashwin/IMG-20250802-WA0032.avif",
      "projects/Ashwin/IMG-20250802-WA0033.avif",
      "projects/Ashwin/IMG-20250802-WA0034.avif",
      "projects/Ashwin/IMG-20250802-WA0035.avif",
      "projects/Ashwin/IMG-20250802-WA0037.avif",
      "projects/Ashwin/IMG-20250802-WA0039.avif",
      "projects/Ashwin/IMG-20250802-WA0040.avif",
      "projects/Ashwin/IMG-20250802-WA0041.avif",
      "projects/Ashwin/IMG-20250802-WA0042.avif",
      "projects/Ashwin/IMG-20250802-WA0043.avif",
      "projects/Ashwin/IMG-20250802-WA0044.avif",
      "projects/Ashwin/IMG-20250802-WA0045.avif"
    ]
  },
  {
    "slug": "pradeep-residence",
    "zone": "residential",
    "title": "Pradeep",
    "style": "Contemporary Luxe",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "High-gloss white, rich walnut and fine metal inlays come together in a home that feels polished and generous.",
    "body": [
      "Each room pairs bright, high-gloss joinery with bold walnut-grain panels, tied together by slim metallic inlays that catch the light.",
      "Beds, wardrobes, side tables and wall panelling were all built by our in-house carpenters, so every line and finish matches from room to room."
    ],
    "moves": [
      "Fluted high-gloss wall panelling",
      "Walnut-grain panels framing the ceiling and wardrobes",
      "Slim metallic inlays across joinery",
      "Custom beds with integrated storage"
    ],
    "cover": "projects/Pradeep/DSC01809.avif",
    "before": "",
    "gallery": [
      "projects/Pradeep/DSC01809.avif",
      "projects/Pradeep/DSC01814.avif",
      "projects/Pradeep/DSC01829.avif",
      "projects/Pradeep/DSC01834.avif",
      "projects/Pradeep/DSC01844.avif",
      "projects/Pradeep/DSC01851.avif",
      "projects/Pradeep/DSC01867.avif",
      "projects/Pradeep/DSC01882.avif",
      "projects/Pradeep/DSC01887.avif",
      "projects/Pradeep/DSC01904.avif",
      "projects/Pradeep/DSC01909.avif",
      "projects/Pradeep/DSC01914.avif",
      "projects/Pradeep/DSC01930.avif",
      "projects/Pradeep/DSC01940.avif",
      "projects/Pradeep/DSC01990.avif",
      "projects/Pradeep/DSC02000.avif",
      "projects/Pradeep/DSC02010.avif",
      "projects/Pradeep/DSC02025.avif",
      "projects/Pradeep/DSC02035.avif",
      "projects/Pradeep/DSC02045.avif",
      "projects/Pradeep/DSC02055.avif",
      "projects/Pradeep/DSC02060.avif",
      "projects/Pradeep/DSC02090.avif",
      "projects/Pradeep/DSC02100.avif",
      "projects/Pradeep/DSC02120.avif",
      "projects/Pradeep/DSC02130.avif",
      "projects/Pradeep/DSC02140.avif",
      "projects/Pradeep/DSC02145.avif"
    ]
  },
  {
    "slug": "punit-residence",
    "zone": "residential",
    "title": "Punit",
    "style": "Warm Contemporary",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "A warm, welcoming family home of teak tones, soft upholstery and layered light, made for everyday living.",
    "body": [
      "Teak doors and open display shelving bring warmth to bright, open living spaces, balanced by textured walls and cream upholstery.",
      "Layered false ceilings with concealed lighting define each zone of the open plan while keeping the home connected and airy."
    ],
    "moves": [
      "Teak joinery and open display shelving",
      "Textured feature wall behind the TV",
      "Layered false ceilings with cove lighting",
      "Open plan linking living, dining and pooja"
    ],
    "cover": "projects/Punit/DSC01216.avif",
    "before": "",
    "gallery": [
      "projects/Punit/DSC01216.avif",
      "projects/Punit/DSC01221.avif",
      "projects/Punit/DSC01226.avif",
      "projects/Punit/DSC01231.avif",
      "projects/Punit/DSC01236.avif",
      "projects/Punit/DSC01246.avif",
      "projects/Punit/DSC01251.avif",
      "projects/Punit/DSC01256.avif",
      "projects/Punit/DSC01261.avif",
      "projects/Punit/DSC01266.avif",
      "projects/Punit/DSC01271.avif",
      "projects/Punit/DSC01281.avif",
      "projects/Punit/DSC01284.avif",
      "projects/Punit/DSC01287.avif",
      "projects/Punit/DSC01292.avif",
      "projects/Punit/DSC01302.avif",
      "projects/Punit/DSC01307.avif",
      "projects/Punit/DSC01312.avif",
      "projects/Punit/DSC01322.avif",
      "projects/Punit/DSC01329.avif",
      "projects/Punit/DSC01344.avif",
      "projects/Punit/DSC01349.avif",
      "projects/Punit/DSC01354.avif",
      "projects/Punit/DSC01359.avif",
      "projects/Punit/DSC01364.avif",
      "projects/Punit/DSC01369.avif",
      "projects/Punit/DSC01374.avif",
      "projects/Punit/DSC01384.avif",
      "projects/Punit/DSC01399.avif"
    ]
  },
  {
    "slug": "vivek-residence",
    "zone": "residential",
    "title": "Vivek",
    "style": "Modern Warmth",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "Two bedrooms, two moods: one wrapped in rich wood and cane, the other in soft greys with a deep blue headboard.",
    "body": [
      "The first bedroom is built around warm wood. Full-height wardrobes with curved corners and arched cane-detail doors run along one wall, with a floating bed, a compact writing desk and soft blue accents to lighten the palette.",
      "The second bedroom is quieter. Pale wardrobes with slim dark outlines, a channelled blue headboard and a rounded bedside table keep the room simple, while pale stone-finish floors link the two spaces."
    ],
    "moves": [
      "Curved wood wardrobes with arched cane-detail doors",
      "Floating beds with upholstered headboards",
      "Compact writing desk with a pegboard above",
      "Pale wardrobes outlined in slim dark trim"
    ],
    "cover": "projects/Vivek/vivek-1.avif",
    "before": "",
    "gallery": [
      "projects/Vivek/vivek-1.avif",
      "projects/Vivek/vivek-2.avif",
      "projects/Vivek/vivek-3.avif",
      "projects/Vivek/vivek-4.avif",
      "projects/Vivek/vivek-5.avif",
      "projects/Vivek/vivek-6.avif",
      "projects/Vivek/vivek-7.avif",
      "projects/Vivek/vivek-8.avif",
      "projects/Vivek/vivek-9.avif",
      "projects/Vivek/vivek-10.avif",
      "projects/Vivek/vivek-11.avif",
      "projects/Vivek/vivek-12.avif",
      "projects/Vivek/vivek-13.avif",
      "projects/Vivek/vivek-14.avif",
      "projects/Vivek/vivek-15.avif",
      "projects/Vivek/vivek-16.avif",
      "projects/Vivek/vivek-17.avif",
      "projects/Vivek/vivek-18.avif",
      "projects/Vivek/vivek-19.avif",
      "projects/Vivek/vivek-20.avif",
      "projects/Vivek/vivek-21.avif",
      "projects/Vivek/vivek-22.avif",
      "projects/Vivek/vivek-23.avif"
    ]
  },
  {
    "slug": "hemanth-residence",
    "zone": "residential",
    "title": "Hemanth",
    "style": "Warm Wood & White",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "Walnut-toned joinery and crisp white panels, built into every room of this home.",
    "body": [
      "Wardrobes, study units and the pooja cabinet mix warm walnut-finish laminate with clean white doors, so the storage feels made for each room.",
      "In the bedrooms, tall wardrobes frame a panelled bed wall, keeping the rooms tidy and calm."
    ],
    "moves": [
      "Walnut and white wardrobes framing the bed wall",
      "Pooja unit with a marble-look back panel and drawers",
      "Study desk with wall cabinets and an open shelf",
      "Full-height white wardrobes with round handles"
    ],
    "cover": "projects/hemanth/hemanth-8.avif",
    "before": "",
    "gallery": [
      "projects/hemanth/hemanth-8.avif",
      "projects/hemanth/hemanth-9.avif",
      "projects/hemanth/hemanth-7.avif",
      "projects/hemanth/hemanth-1.avif",
      "projects/hemanth/hemanth-2.avif",
      "projects/hemanth/hemanth-3.avif",
      "projects/hemanth/hemanth-4.avif",
      "projects/hemanth/hemanth-5.avif",
      "projects/hemanth/hemanth-6.avif"
    ]
  },
  {
    "slug": "pavan-residence",
    "zone": "residential",
    "title": "Pavan",
    "style": "Gloss & Glow",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "Glossy surfaces and hidden lighting give this home a soft evening glow.",
    "body": [
      "The kitchen is finished in blush gloss with a black countertop, with strip lights running under the cabinets and along the floor. A breakfast counter and a lit glass display face the living area.",
      "The TV wall pairs marble-look panels with a glowing outline, and the wardrobes add fluted doors, bronze strips and a playful scalloped design."
    ],
    "moves": [
      "Blush gloss kitchen with under-cabinet lighting",
      "Backlit marble-look TV wall",
      "Fluted wardrobes with bronze inlay strips",
      "Scalloped two-tone wardrobe"
    ],
    "cover": "projects/pavan/pavan-2.avif",
    "before": "",
    "gallery": [
      "projects/pavan/pavan-2.avif",
      "projects/pavan/pavan-1.avif",
      "projects/pavan/pavan-3.avif",
      "projects/pavan/pavan-4.avif",
      "projects/pavan/pavan-9.avif",
      "projects/pavan/pavan-5.avif",
      "projects/pavan/pavan-6.avif",
      "projects/pavan/pavan-8.avif",
      "projects/pavan/pavan-7.avif"
    ]
  },
  {
    "slug": "prajwal-residence",
    "zone": "residential",
    "title": "Prajwal",
    "style": "Blue Contemporary",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "Shades of blue, soft light and clever folding furniture across a bright, modern home.",
    "body": [
      "A channelled blue headboard runs the full width of the main bedroom, lit by brass wall lights. The kitchens use blue gloss cabinets with white countertops and strip lighting below.",
      "In the living area, an arched panel with lit fluting hides a fold-down marble dining table, and a slatted partition with a round painted panel screens the entrance."
    ],
    "moves": [
      "Full-width channelled blue headboard",
      "Arched wall panel with a fold-down dining table",
      "Blue gloss kitchens with under-cabinet lighting",
      "Slatted partition with a round painted panel"
    ],
    "cover": "projects/prajwal/prajwal-3.avif",
    "before": "",
    "gallery": [
      "projects/prajwal/prajwal-3.avif",
      "projects/prajwal/prajwal-1.avif",
      "projects/prajwal/prajwal-2.avif",
      "projects/prajwal/prajwal-10.avif",
      "projects/prajwal/prajwal-11.avif",
      "projects/prajwal/prajwal-12.avif",
      "projects/prajwal/prajwal-7.avif",
      "projects/prajwal/prajwal-8.avif",
      "projects/prajwal/prajwal-17.avif",
      "projects/prajwal/prajwal-9.avif",
      "projects/prajwal/prajwal-15.avif",
      "projects/prajwal/prajwal-19.avif",
      "projects/prajwal/prajwal-18.avif",
      "projects/prajwal/prajwal-20.avif",
      "projects/prajwal/prajwal-4.avif",
      "projects/prajwal/prajwal-5.avif",
      "projects/prajwal/prajwal-6.avif",
      "projects/prajwal/prajwal-13.avif",
      "projects/prajwal/prajwal-14.avif",
      "projects/prajwal/prajwal-16.avif",
      "projects/prajwal/prajwal-21.avif"
    ]
  },

  /* ---------------- COMMERCIAL ---------------- */
  {
    "slug": "ouzo",
    "zone": "commercial",
    "title": "Ouzo",
    "style": "Restaurant & Bar",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "A bright, relaxed restaurant and bar of cane, marble and handmade macramé, under a hand-drawn botanical ceiling.",
    "body": [
      "Cane-backed dining chairs and grey marble tabletops set an easy, Mediterranean mood. One long wall is dressed with wooden half-moons trailing macramé fringe, giving the room warmth and texture.",
      "Upstairs, a white brick bar with a marble-clad counter sits under an arched navy back-bar, while a black-line botanical mural covers the ceiling overhead."
    ],
    "moves": [
      "Macramé and timber half-moon wall art",
      "Cane-backed chairs with marble tabletops",
      "Arched navy back-bar on white brick",
      "Hand-drawn botanical ceiling mural"
    ],
    "cover": "projects/ouzo/ouzo-1.avif",
    "before": "",
    "gallery": [
      "projects/ouzo/ouzo-1.avif",
      "projects/ouzo/ouzo-2.avif",
      "projects/ouzo/ouzo-3.avif",
      "projects/ouzo/ouzo-4.avif",
      "projects/ouzo/ouzo-5.avif",
      "projects/ouzo/ouzo-6.avif",
      "projects/ouzo/ouzo-7.avif",
      "projects/ouzo/ouzo-8.avif",
      "projects/ouzo/ouzo-9.avif"
    ]
  },
  {
    "slug": "roastea",
    "zone": "commercial",
    "title": "Roastea",
    "style": "Café & Bakery",
    "location": "Bengaluru",
    "status": "",
    "area": "",
    "team": "",
    "lead": "A sunny café and bakery of arches, patterned floors and woven light, with an open-air terrace under a slatted canopy.",
    "body": [
      "Inside, soft arches frame the brew bar and the glass-fronted bakery behind it. A marble-topped counter glows from below, and geometric cement tiles and rattan pendants add warmth.",
      "Outside, a timber-slat pergola throws striped shade across the terrace, set against exposed brick and a bold red arched door."
    ],
    "moves": [
      "Arched openings onto a see-through bakery",
      "Backlit marble-top coffee counter",
      "Geometric cement-tile floor and rattan pendants",
      "Timber-slat pergola over the open terrace"
    ],
    "cover": "projects/roastea/roastea-1.avif",
    "before": "",
    "gallery": [
      "projects/roastea/roastea-1.avif",
      "projects/roastea/roastea-2.avif",
      "projects/roastea/roastea-3.avif",
      "projects/roastea/roastea-4.avif",
      "projects/roastea/roastea-5.avif",
      "projects/roastea/roastea-6.avif",
      "projects/roastea/roastea-7.avif",
      "projects/roastea/roastea-8.avif",
      "projects/roastea/roastea-9.avif",
      "projects/roastea/roastea-10.avif",
      "projects/roastea/roastea-11.avif",
      "projects/roastea/roastea-12.avif",
      "projects/roastea/roastea-13.avif",
      "projects/roastea/roastea-14.avif",
      "projects/roastea/roastea-15.avif",
      "projects/roastea/roastea-16.avif",
      "projects/roastea/roastea-17.avif",
      "projects/roastea/roastea-18.avif",
      "projects/roastea/roastea-19.avif",
      "projects/roastea/roastea-20.avif",
      "projects/roastea/roastea-21.avif",
      "projects/roastea/roastea-22.avif",
      "projects/roastea/roastea-23.avif"
    ]
  }
];

/* Helper: is the project listed under this zone? (its own zone, or one in "also") */
window.LIGO_IN_ZONE = (p, zone) => p.zone === zone || (p.also || []).includes(zone);

/* Helper: photo id or path → URL */
window.LIGO_IMG = (src, w = 1200) =>
  /^(https?:|\/|\.|images\/|projects\/)/.test(src) ? src
  : `https://images.unsplash.com/${src}?w=${w}&q=70&auto=format&fit=crop`;
