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
  { id: 'scope-1', src: heroShowroom, alt: 'Sunlit architectural oak seating vignette' },
  { id: 'scope-2', src: velaTable, alt: 'Sculpted American black walnut dining table' },
  { id: 'scope-3', src: koraDetail, alt: 'Fluted ash wood and honed travertine cabinetry' },
  { id: 'scope-4', src: archConsole, alt: 'Walnut and brushed brass entryway console' },
  { id: 'scope-5', src: craftJoinery, alt: 'Timber joinery, travertine, and linen material swatches' },
];

export const FEATURED_PIECES = [
  {
    id: 'solis-lounge',
    title: 'The Solis Lounge Chair',
    tags: 'White Oak, Bouclé',
    price: '$3,450',
    dimensions: '31" W × 33" D × 29.5" H',
    leadTime: '6–8 Weeks Made to Order',
    materials: 'Kiln-dried rift-sawn white oak, Belgian wool bouclé',
    origin: 'Hand-shaped in Portland Workshop',
    description:
      'Carved from solid rift-sawn white oak with hand-sanded saddle armrests and exposed wedged mortise-and-tenon joinery. Deep pitched cushions upholstered in unbleached Belgian bouclé soften the architectural frame.',
    primaryImg: solisChair,
    leftImg: solisDetail,
    rightImg: heroShowroom,
    swatches: [
      { name: 'Natural White Oak / Chalk Bouclé', hex: '#D8C7AE' },
      { name: 'Smoked Oak / Espresso Wool', hex: '#4A3222' },
      { name: 'Bleached Ash / Greige Linen', hex: '#C9C2BA' },
    ],
  },
  {
    id: 'vela-dining',
    title: 'The Vela Dining Table',
    tags: 'Black Walnut, Joinery',
    price: '$6,800',
    dimensions: '96" L × 40" W × 29.5" H',
    leadTime: '8–10 Weeks Made to Order',
    materials: 'Solid American black walnut, hand-rubbed hardwax oil',
    origin: 'Hand-joined in Portland Workshop',
    description:
      'A monolithic dining surface cut from book-matched black walnut slabs with an undercut chamfered edge profile. Supported by twin sculpted column pedestals engineered for effortless knee clearance.',
    primaryImg: velaTable,
    leftImg: velaDetail,
    rightImg: craftJoinery,
    swatches: [
      { name: 'Oiled Black Walnut', hex: '#493020' },
      { name: 'Kiln White Oak', hex: '#C6AC88' },
      { name: 'Ebonized Ash', hex: '#28170A' },
    ],
  },
  {
    id: 'kora-credenza',
    title: 'The Kora Credenza',
    tags: 'Fluted Ash, Travertine',
    price: '$5,900',
    dimensions: '78" W × 19" D × 30" H',
    leadTime: '8 Weeks Made to Order',
    materials: 'Fluted European ash, honed Roman travertine, brushed bronze',
    origin: 'Hand-fitted in Portland Workshop',
    description:
      'Rhythmic CNC-and-hand-finished fluted ash doors conceal adjustable solid-timber shelving and brass cord pass-throughs, crowned by a removable honed Roman travertine slab.',
    primaryImg: koraCredenza,
    leftImg: koraDetail,
    rightImg: archConsole,
    swatches: [
      { name: 'Natural Ash / Honed Travertine', hex: '#D6CCBE' },
      { name: 'Espresso Ash / Nero Marquina', hex: '#3B281B' },
      { name: 'Warm Walnut / Silver Travertine', hex: '#7A5E48' },
    ],
  },
  {
    id: 'mercer-sofa',
    title: 'The Mercer Modular Sofa',
    tags: 'Belgian Linen, Smoked Oak',
    price: '$7,400',
    dimensions: '108" W × 41" D × 28" H',
    leadTime: '7–9 Weeks Made to Order',
    materials: 'Heavyweight Belgian linen, down-wrapped core, smoked oak plinth',
    origin: 'Upholstered in Portland Workshop',
    description:
      'Generously proportioned modular seating floating atop a continuous architectural smoked oak plinth. Tailored with French-seamed Belgian linen slipcovers that patina gracefully with daily use.',
    primaryImg: mercerSofa,
    leftImg: mercerDetail,
    rightImg: atelierBench,
    swatches: [
      { name: 'Oatmeal Linen / Smoked Oak', hex: '#DCD4C8' },
      { name: 'Slate Mist Linen / White Oak', hex: '#A1B8C2' },
      { name: 'Warm Ochre / Black Walnut', hex: '#C8A878' },
    ],
  },
];

export const SPACES_FURNISHED = [
  'THE PENINSULA RESIDENCES',
  'ATELIER NORDIC HOTEL',
  'ALDER & CO ARCHITECTURE',
  'MONOLITH GALLERY BOSTON',
  'HARBOR HOUSE SANCTUARY',
  'CAMBRIDGE DESIGN ARCHIVE',
];

export const MATERIALS_ARCHIVE = [
  {
    name: 'American Black Walnut',
    finish: 'Hand-Rubbed Hardwax Oil',
    series: 'Vela & Arch Series',
    origin: 'Appalachia',
    bg: '#e98746',
    ink: '#28170a',
  },
  {
    name: 'Rift-Sawn White Oak',
    finish: 'Quartered Straight Grain',
    series: 'Solis Lounge Chair',
    origin: 'Oregon',
    bg: '#a1b8c2',
    ink: '#28170a',
  },
  {
    name: 'Roman Honed Travertine',
    finish: 'Open-Pore Matte Slab',
    series: 'Kora Credenza',
    origin: 'Tivoli',
    bg: '#f0e5ae',
    ink: '#28170a',
  },
  {
    name: 'Belgian Bouclé & Linen',
    finish: 'Unbleached Virgin Wool',
    series: 'Mercer Modular Sofa',
    origin: 'Flanders',
    bg: '#d7cfce',
    ink: '#28170a',
  },
  {
    name: 'Hand-Aged Brushed Bronze',
    finish: 'Microcrystalline Waxed',
    series: 'Custom Hardware',
    origin: 'Portland',
    bg: '#fffcf6',
    ink: '#28170a',
  },
];
