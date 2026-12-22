import heroShowroom from '../assets/furniture/hero-showroom.jpg';
import solisChair from '../assets/furniture/solis-chair.jpg';
import solisDetail from '../assets/furniture/solis-detail.jpg';
import velaTable from '../assets/furniture/vela-table.jpg';
import velaDetail from '../assets/furniture/vela-detail.jpg';
import koraCredenza from '../assets/furniture/kora-credenza.jpg';
import koraDetail from '../assets/furniture/kora-detail.jpg';
import mercerSofa from '../assets/furniture/mercer-sofa.jpg';
import mercerDetail from '../assets/furniture/mercer-detail.jpg';
import craftJoinery from '../assets/furniture/craft-joinery.jpg';
import archConsole from '../assets/furniture/arch-console.jpg';
import atelierBench from '../assets/furniture/atelier-bench.jpg';

export const NAV_LINKS = [
  { label: 'Home', target: 'hero' },
  { label: 'The Atelier', target: 'atelier' },
  { label: 'Craft', target: 'craft' },
  { label: 'Catalog', target: 'catalog' },
  { label: 'Materials', target: 'materials' },
  { label: 'Contact', target: 'contact' },
];

export const SHOWROOM_ADDRESS = {
  flagship: '14 Khader Nawaz Khan Rd, Nungambakkam',
  cityState: 'Chennai, Tamil Nadu 600006',
  workshop: '42 Race Course Rd, Coimbatore, Tamil Nadu 641018',
  email: 'hello@zeldafurniture.in',
  phone: '+91 44 2833 4910',
};

export const INTRO_COLLAGE = {
  flankLeft: atelierBench,
  flankRight: archConsole,
  backLeft: velaTable,
  backMid: heroShowroom,
  backRight: koraCredenza,
  midLeft: craftJoinery,
  midRight: mercerDetail,
  frontLeft: solisDetail,
  frontCenter: solisChair,
  frontRight: velaDetail,
};

export const SCOPE_PARALLAX = [
  { id: 'scope-1', src: heroShowroom, alt: 'Sunlit architectural oak seating vignette at Zelda' },
  { id: 'scope-2', src: velaTable, alt: 'Sculpted solid teak and walnut dining table' },
  { id: 'scope-3', src: koraDetail, alt: 'Fluted ash wood and honed stone cabinetry' },
  { id: 'scope-4', src: archConsole, alt: 'Teak and brushed brass entryway console' },
  { id: 'scope-5', src: craftJoinery, alt: 'Timber joinery, stone, and handloom textile swatches' },
];

export const FEATURED_PIECES = [
  {
    id: 'solis-lounge',
    title: 'The Solis Lounge Chair',
    tags: 'White Oak, Bouclé',
    price: '₹1,45,000',
    dimensions: '79 cm W × 84 cm D × 75 cm H',
    leadTime: '6–8 Weeks Made to Order',
    materials: 'Kiln-dried rift-sawn white oak, handloom wool bouclé',
    origin: 'Hand-shaped in Coimbatore Workshop, TN',
    description:
      'Carved from solid rift-sawn timber with hand-sanded saddle armrests and exposed wedged mortise-and-tenon joinery. Deep pitched cushions upholstered in unbleached handloom bouclé soften the architectural frame.',
    primaryImg: solisChair,
    leftImg: solisDetail,
    rightImg: heroShowroom,
    swatches: [
      { name: 'Natural Oak / Chalk Bouclé', hex: '#D8C7AE' },
      { name: 'Smoked Teak / Espresso Wool', hex: '#4A3222' },
      { name: 'Bleached Ash / Greige Linen', hex: '#C9C2BA' },
    ],
  },
  {
    id: 'vela-dining',
    title: 'The Vela Dining Table',
    tags: 'Nilambur Teak, Joinery',
    price: '₹2,85,000',
    dimensions: '244 cm L × 102 cm W × 75 cm H',
    leadTime: '8–10 Weeks Made to Order',
    materials: 'Seasoned Nilambur teak & walnut, hand-rubbed beeswax oil',
    origin: 'Hand-joined in Coimbatore Workshop, TN',
    description:
      'A monolithic dining surface cut from book-matched seasoned timber slabs with an undercut chamfered edge profile. Supported by twin sculpted column pedestals engineered for effortless seating comfort.',
    primaryImg: velaTable,
    leftImg: velaDetail,
    rightImg: craftJoinery,
    swatches: [
      { name: 'Oiled Nilambur Teak', hex: '#493020' },
      { name: 'Natural White Oak', hex: '#C6AC88' },
      { name: 'Charred Rose-Ebony Finish', hex: '#28170A' },
    ],
  },
  {
    id: 'kora-credenza',
    title: 'The Kora Credenza',
    tags: 'Fluted Ash, Travertine',
    price: '₹2,45,000',
    dimensions: '198 cm W × 48 cm D × 76 cm H',
    leadTime: '8 Weeks Made to Order',
    materials: 'Fluted seasoned ash, honed natural travertine, Swamimalai bronze',
    origin: 'Hand-fitted in Coimbatore Workshop, TN',
    description:
      'Rhythmic fluted timber doors conceal adjustable solid-wood shelving and brass cord pass-throughs, crowned by a removable honed stone slab and custom-cast bronze pulls.',
    primaryImg: koraCredenza,
    leftImg: koraDetail,
    rightImg: archConsole,
    swatches: [
      { name: 'Natural Ash / Honed Stone', hex: '#D6CCBE' },
      { name: 'Espresso Teak / Dark Granite', hex: '#3B281B' },
      { name: 'Warm Walnut / Silver Travertine', hex: '#7A5E48' },
    ],
  },
  {
    id: 'mercer-sofa',
    title: 'The Mercer Modular Sofa',
    tags: 'Erode Linen, Smoked Teak',
    price: '₹3,20,000',
    dimensions: '274 cm W × 104 cm D × 71 cm H',
    leadTime: '7–9 Weeks Made to Order',
    materials: 'Heavyweight Erode handloom linen, smoked teak plinth',
    origin: 'Upholstered in Chennai & Coimbatore, TN',
    description:
      'Generously proportioned modular seating floating atop a continuous architectural smoked teak plinth. Tailored with French-seamed Erode handloom slipcovers built to breathe in warm Indian interiors.',
    primaryImg: mercerSofa,
    leftImg: mercerDetail,
    rightImg: atelierBench,
    swatches: [
      { name: 'Oatmeal Handloom / Smoked Teak', hex: '#DCD4C8' },
      { name: 'Slate Mist Linen / White Oak', hex: '#A1B8C2' },
      { name: 'Warm Ochre / Nilambur Teak', hex: '#C8A878' },
    ],
  },
];

export const SPACES_FURNISHED = [
  'COROMANDEL RESIDENCES CHENNAI',
  'CHETTINAD HERITAGE HOUSE',
  'NILGIRI ESTATE COONOOR',
  'MYLAPORE DESIGN PAVILION',
  'KOVALAM COASTAL SANCTUARY',
  'RACE COURSE GALLERY COIMBATORE',
];

export const MATERIALS_ARCHIVE = [
  {
    name: 'Nilambur Seasoned Teak',
    finish: 'Hand-Rubbed Beeswax Oil',
    series: 'Vela & Arch Series',
    origin: 'Pollachi, TN',
    bg: '#e98746',
    ink: '#28170a',
  },
  {
    name: 'Rift-Sawn White Oak',
    finish: 'Quartered Straight Grain',
    series: 'Solis Lounge Chair',
    origin: 'Coimbatore, TN',
    bg: '#a1b8c2',
    ink: '#28170a',
  },
  {
    name: 'Honed River Travertine',
    finish: 'Open-Pore Matte Slab',
    series: 'Kora Credenza',
    origin: 'Tamil Nadu',
    bg: '#f0e5ae',
    ink: '#28170a',
  },
  {
    name: 'Erode Handloom Bouclé',
    finish: 'Unbleached Cotton & Wool',
    series: 'Mercer Modular Sofa',
    origin: 'Erode, TN',
    bg: '#d7cfce',
    ink: '#28170a',
  },
  {
    name: 'Swamimalai Cast Bronze',
    finish: 'Microcrystalline Waxed',
    series: 'Custom Hardware',
    origin: 'Thanjavur, TN',
    bg: '#fffcf6',
    ink: '#28170a',
  },
];
