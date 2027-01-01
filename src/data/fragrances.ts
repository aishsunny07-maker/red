import {Fragrance} from '../types';
import crimsonVelvetImg from '../assets/images/perfume_crimson_velvet_1798794340290.jpg';
import satinAlibiImg from '../assets/images/perfume_satin_alibi_1798794340770.jpg';
import midnightSmokeImg from '../assets/images/perfume_midnight_smoke_1798794340529.jpg';
import burntFigImg from '../assets/images/perfume_burnt_fig_1798794340709.jpg';
import atelierIngredientsImg from '../assets/images/story_atelier_ingredients_1798794341050.jpg';

export const HERO_IMAGE = crimsonVelvetImg;
export const STORY_IMAGE = atelierIngredientsImg;
export const FREE_SHIPPING_THRESHOLD = 150;

export const SCENT_FAMILIES = ['All', 'Woody', 'Amber', 'Floral', 'Fresh', 'Oud'] as const;

export const DISCOVERY_KIT = {
  id: 'discovery-set',
  name: 'The Discovery Set (8 × 2ml)',
  subtitle: 'All eight house compositions in travel vials, redeemable toward any 50ml or 100ml flacon.',
  price: 48,
};

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'crimson-velvet',
    number: '01',
    name: 'Crimson Velvet',
    subtitle: 'Saffron, blackened rose, dry labdanum',
    family: 'Amber',
    secondaryFamily: 'Floral',
    concentration: 'Extrait de Parfum',
    description:
      'Our house signature opens with bitter saffron threads and crushed pink pepper before settling into dark Turkish rose and warm resinous suede.',
    story:
      'Composed as a study in quiet defiance. Rather than sweetening rose, we scorched its edges with labdanum and cade oil so it rests on skin like heavy silk drawn tight.',
    prices: {'30ml': 135, '50ml': 195, '100ml': 285},
    notes: {
      top: ['Red Saffron', 'Pink Pepper', 'Bitter Orange'],
      heart: ['Blackened Rose', 'Orris Butter', 'Plum Skin'],
      base: ['Spanish Labdanum', 'Dark Suede', 'Benzoin'],
    },
    longevity: 9.5,
    sillage: 8.8,
    longevityHours: '10–12 hrs',
    sillageLabel: 'Unmistakable',
    occasion: 'Evening · Signature Wear',
    image: crimsonVelvetImg,
    labelOverlay: {
      topPercent: '45%',
      leftPercent: '40%',
      widthPercent: '23%',
      heightPercent: '22%',
    },
    bottleStyle: {
      liquidTop: '#9A2229',
      liquidBottom: '#5E0E13',
      glassTint: '#F2E7E6',
      capColor: '#1A1A1A',
      capFinish: 'obsidian',
      silhouette: 'rectangular',
      labelAccent: '#8B1E24',
    },
    featuredRank: 1,
    tag: 'Signature',
    moods: ['bold', 'sensual'],
    times: ['dusk', 'night'],
    notePrefs: ['amber-spice', 'petal-skin'],
  },
  {
    id: 'satin-alibi',
    number: '02',
    name: 'Satin Alibi',
    subtitle: 'White tea, pear skin, skin musk',
    family: 'Fresh',
    secondaryFamily: 'Floral',
    concentration: 'Eau de Parfum',
    description:
      'Cool and disarming at first spray: silver needle tea, crisp pear rind, and ambrette seed resting over pale blonde woods.',
    story:
      'Designed for mornings that begin without explanation. Satin Alibi stays close to the pulse—clean, faintly warm, and impossible to trace back to a single ingredient.',
    prices: {'30ml': 110, '50ml': 160, '100ml': 235},
    notes: {
      top: ['Bergamot Zest', 'White Pear Skin', 'Aldehydes'],
      heart: ['Silver Needle Tea', 'Ambrette Seed', 'White Iris'],
      base: ['Cashmere Wood', 'Clear Musk', 'Sandalwood'],
    },
    longevity: 7.4,
    sillage: 6.2,
    longevityHours: '6–8 hrs',
    sillageLabel: 'Intimate',
    occasion: 'Daytime · Close Quarters',
    image: satinAlibiImg,
    labelOverlay: {
      topPercent: '46%',
      leftPercent: '38%',
      widthPercent: '24%',
      heightPercent: '22%',
    },
    bottleStyle: {
      liquidTop: '#E4D3B5',
      liquidBottom: '#C9AE82',
      glassTint: '#F5F2EC',
      capColor: '#5B4D41',
      capFinish: 'bronze',
      silhouette: 'cylindrical',
      labelAccent: '#6E6A65',
    },
    featuredRank: 2,
    moods: ['minimal', 'sensual'],
    times: ['day', 'dusk'],
    notePrefs: ['green-citrus', 'petal-skin'],
  },
  {
    id: 'midnight-smoke',
    number: '03',
    name: 'Midnight Smoke',
    subtitle: 'Birch tar, black cardamom, aged oud',
    family: 'Oud',
    secondaryFamily: 'Woody',
    concentration: 'Extrait de Parfum',
    description:
      'Resinous and architectural. Cold incense and roasted cardamom drop straight into charred birch wood and smooth Laotian oud.',
    story:
      'Formulated around a vintage distillation of heartwood smoke without cloying sweetness. It wears like tailored wool left near a cedar hearth.',
    prices: {'30ml': 150, '50ml': 220, '100ml': 315},
    notes: {
      top: ['Black Cardamom', 'Elemi Resin', 'Juniper Berry'],
      heart: ['Smoked Birch', 'Cypriol', 'Olibanum'],
      base: ['Laotian Oud', 'Guaiac Wood', 'Vetiver Root'],
    },
    longevity: 9.8,
    sillage: 9.2,
    longevityHours: '12+ hrs',
    sillageLabel: 'Unmistakable',
    occasion: 'Late Night · Cold Weather',
    image: midnightSmokeImg,
    labelOverlay: {
      topPercent: '53%',
      leftPercent: '39.5%',
      widthPercent: '21%',
      heightPercent: '15.5%',
    },
    bottleStyle: {
      liquidTop: '#7B4624',
      liquidBottom: '#2B160B',
      glassTint: '#4A433D',
      capColor: '#141414',
      capFinish: 'obsidian',
      silhouette: 'faceted',
      labelAccent: '#1A1A1A',
    },
    featuredRank: 3,
    tag: 'Limited Batch',
    moods: ['nocturnal', 'bold'],
    times: ['night'],
    notePrefs: ['smoke-wood'],
  },
  {
    id: 'burnt-fig',
    number: '04',
    name: 'Burnt Fig',
    subtitle: 'Caramelized fig, dry tobacco, cedar leaf',
    family: 'Woody',
    secondaryFamily: 'Amber',
    concentration: 'Eau de Parfum',
    description:
      'Sun-darkened orchard fruit torn open beside crushed green fig leaf, toasted tonka husk, and warm cured tobacco.',
    story:
      'Inspired by late August evenings in the south of France when fig sap dries bitter on stone walls and woodsmoke drifts up from the valley.',
    prices: {'30ml': 120, '50ml': 175, '100ml': 250},
    notes: {
      top: ['Crushed Fig Leaf', 'Green Mandarin', 'Black Tea'],
      heart: ['Roasted Fig', 'Virginia Tobacco', 'Clary Sage'],
      base: ['Atlas Cedar', 'Roasted Tonka', 'Warm Amber'],
    },
    longevity: 8.5,
    sillage: 7.5,
    longevityHours: '8–10 hrs',
    sillageLabel: 'Moderate',
    occasion: 'Afternoon to Dusk',
    image: burntFigImg,
    labelOverlay: {
      topPercent: '45%',
      leftPercent: '36%',
      widthPercent: '27.5%',
      heightPercent: '22.5%',
    },
    bottleStyle: {
      liquidTop: '#A46D53',
      liquidBottom: '#6D3E2B',
      glassTint: '#EFE6E0',
      capColor: '#262423',
      capFinish: 'slate',
      silhouette: 'apothecary',
      labelAccent: '#8B1E24',
    },
    featuredRank: 4,
    moods: ['sensual', 'minimal'],
    times: ['day', 'dusk'],
    notePrefs: ['amber-spice', 'green-citrus'],
  },
  {
    id: 'silk-and-cedar',
    number: '05',
    name: 'Silk & Cedar',
    subtitle: 'Hinoki shavings, violet leaf, dry musk',
    family: 'Woody',
    concentration: 'Eau de Parfum',
    description:
      'Quietly commanding architectural wood. Crisp Japanese hinoki and pencil cedar smoothed over pale suede and cool violet leaf.',
    story:
      'A study in restraint. Stripped of ornate top notes, Silk & Cedar holds a steady, poised line from morning briefing to midnight cab.',
    prices: {'30ml': 115, '50ml': 170, '100ml': 245},
    notes: {
      top: ['Coriander Seed', 'Violet Leaf', 'Crushed Cypress'],
      heart: ['Hinoki Wood', 'Orris Root', 'Raw Silk Accord'],
      base: ['Virginia Cedar', 'Iso E Super', 'White Vetiver'],
    },
    longevity: 8.2,
    sillage: 6.8,
    longevityHours: '8–9 hrs',
    sillageLabel: 'Moderate',
    occasion: 'Everyday · Architectural',
    bottleStyle: {
      liquidTop: '#CFC4B2',
      liquidBottom: '#9D8E78',
      glassTint: '#F2EFE9',
      capColor: '#1E1D1C',
      capFinish: 'obsidian',
      silhouette: 'rectangular',
      labelAccent: '#6E6A65',
    },
    featuredRank: 5,
    moods: ['minimal'],
    times: ['day'],
    notePrefs: ['smoke-wood', 'green-citrus'],
  },
  {
    id: 'after-hours',
    number: '06',
    name: 'After Hours',
    subtitle: 'Cognac accord, bitter cocoa, dark amber',
    family: 'Amber',
    secondaryFamily: 'Oud',
    concentration: 'Extrait de Parfum',
    description:
      'Aged cognac barrel wood steeped in unsweetened cacao nibs, smoked vanilla pod, and glowing amber resin.',
    story:
      'Built for the second half of the night—low lighting, velvet booths, and the kind of warmth that lingers on a coat collar until Friday.',
    prices: {'30ml': 140, '50ml': 205, '100ml': 295},
    notes: {
      top: ['Cognac Accord', 'Nutmeg', 'Blood Orange Peel'],
      heart: ['Bitter Cacao', 'Immortal Flower', 'Davana'],
      base: ['Amber Resin', 'Smoked Vanilla', 'Patchouli Heart'],
    },
    longevity: 9.2,
    sillage: 8.6,
    longevityHours: '10–12 hrs',
    sillageLabel: 'Expansive',
    occasion: 'Evening · Winter',
    bottleStyle: {
      liquidTop: '#A45A28',
      liquidBottom: '#57220D',
      glassTint: '#EFE5DC',
      capColor: '#8B1E24',
      capFinish: 'crimson',
      silhouette: 'faceted',
      labelAccent: '#8B1E24',
    },
    featuredRank: 6,
    tag: 'Bestseller',
    moods: ['nocturnal', 'sensual'],
    times: ['night', 'dusk'],
    notePrefs: ['amber-spice'],
  },
  {
    id: 'blind-spot',
    number: '07',
    name: 'Blind Spot',
    subtitle: 'Neroli bitter, petitgrain, mineral vetiver',
    family: 'Fresh',
    concentration: 'Eau de Parfum',
    description:
      'Electric citrus rind tempered by crushed green stems, cool mineral salt, and a sharp dry vetiver finish.',
    story:
      'Not a polite cologne. Blind Spot pairs sunlit Mediterranean neroli with flinty rain-on-limestone dryness for effortless tension.',
    prices: {'30ml': 108, '50ml': 155, '100ml': 225},
    notes: {
      top: ['Bitter Neroli', 'Calabrian Bergamot', 'Crushed Mint'],
      heart: ['Petitgrain Bigarade', 'Sea Salt', 'Angelica'],
      base: ['Haitian Vetiver', 'Oakmoss', 'White Ambergris'],
    },
    longevity: 7.2,
    sillage: 6.5,
    longevityHours: '6–7 hrs',
    sillageLabel: 'Moderate',
    occasion: 'Morning · Warm Weather',
    bottleStyle: {
      liquidTop: '#D6D9CE',
      liquidBottom: '#AEB6A2',
      glassTint: '#F2F3EF',
      capColor: '#3B3936',
      capFinish: 'slate',
      silhouette: 'cylindrical',
      labelAccent: '#1A1A1A',
    },
    featuredRank: 7,
    moods: ['minimal', 'bold'],
    times: ['day'],
    notePrefs: ['green-citrus'],
  },
  {
    id: 'velvet-thorn',
    number: '08',
    name: 'Velvet Thorn',
    subtitle: 'Dark damask rose, smoked oud, black pepper',
    family: 'Floral',
    secondaryFamily: 'Oud',
    concentration: 'Extrait de Parfum',
    description:
      'Velvet petals pierced by freshly cracked Malabar pepper and shadowed by leathery, resinous heartwood.',
    story:
      'Our most polarizing floral. Velvet Thorn strips rose of innocence and sets it against dry ash and crimson spice.',
    prices: {'30ml': 145, '50ml': 215, '100ml': 310},
    notes: {
      top: ['Malabar Pepper', 'Tart Cassis', 'Geranium Leaf'],
      heart: ['Damask Rose', 'Crimson Peony', 'Clove Bud'],
      base: ['Smoked Oud', 'Leather Accord', 'Myrrh'],
    },
    longevity: 9.4,
    sillage: 8.9,
    longevityHours: '10–12 hrs',
    sillageLabel: 'Unmistakable',
    occasion: 'Statement · Evening',
    bottleStyle: {
      liquidTop: '#7D202A',
      liquidBottom: '#350B11',
      glassTint: '#ECE2E2',
      capColor: '#1A1A1A',
      capFinish: 'obsidian',
      silhouette: 'apothecary',
      labelAccent: '#8B1E24',
    },
    featuredRank: 8,
    moods: ['bold', 'nocturnal'],
    times: ['dusk', 'night'],
    notePrefs: ['petal-skin', 'smoke-wood'],
  },
];

export const BOTTLE_SIZES = ['30ml', '50ml', '100ml'] as const;

export const QUIZ_STEPS = [
  {
    id: 'mood',
    title: 'What impression do you leave behind?',
    subtitle: 'Choose the mood closest to how you want to be remembered.',
    options: [
      {
        value: 'bold' as const,
        label: 'Unapologetic & Bold',
        detail: 'Commanding presence, sharp edges, instant notice.',
      },
      {
        value: 'sensual' as const,
        label: 'Warm & Magnetic',
        detail: 'Skin-close depth, velvet warmth, quiet gravity.',
      },
      {
        value: 'minimal' as const,
        label: 'Poised & Architectural',
        detail: 'Crisp restraint, clean structure, tailored calm.',
      },
      {
        value: 'nocturnal' as const,
        label: 'Dark & Nocturnal',
        detail: 'Smoky resonance, late-hour intrigue, rich shadow.',
      },
    ],
  },
  {
    id: 'time',
    title: 'When will you wear it most?',
    subtitle: 'Concentration and projection shift with the hour.',
    options: [
      {
        value: 'day' as const,
        label: 'Morning to Afternoon',
        detail: 'Bright air, close meetings, sunlit rooms.',
      },
      {
        value: 'dusk' as const,
        label: 'Golden Hour & Dusk',
        detail: 'Transitioning from tailored day into evening plans.',
      },
      {
        value: 'night' as const,
        label: 'Late Night',
        detail: 'Candlelight, heavy wool coats, unforgettable trail.',
      },
    ],
  },
  {
    id: 'notePref',
    title: 'Which raw accord draws you in?',
    subtitle: 'Select the olfactory backbone you gravitate toward.',
    options: [
      {
        value: 'smoke-wood' as const,
        label: 'Smoked Wood & Oud',
        detail: 'Birch tar, hinoki shavings, incense, cedar.',
      },
      {
        value: 'amber-spice' as const,
        label: 'Amber, Fig & Spice',
        detail: 'Red saffron, cognac resin, roasted fig, cacao.',
      },
      {
        value: 'petal-skin' as const,
        label: 'Dark Rose & Skin Musk',
        detail: 'Blackened petals, orris butter, ambrette seed.',
      },
      {
        value: 'green-citrus' as const,
        label: 'Crisp Citrus & Tea',
        detail: 'Bitter neroli, pear skin, silver needle tea.',
      },
    ],
  },
];

export function matchFragrance(answers: {
  mood: string;
  time: string;
  notePref: string;
}): Fragrance {
  let best = FRAGRANCES[0];
  let bestScore = -1;

  for (const scent of FRAGRANCES) {
    let score = 0;
    if (scent.moods.includes(answers.mood as Fragrance['moods'][number])) {
      score += 3;
    }
    if (scent.times.includes(answers.time as Fragrance['times'][number])) {
      score += 2;
    }
    if (scent.notePrefs.includes(answers.notePref as Fragrance['notePrefs'][number])) {
      score += 4;
    }
    // Gentle deterministic tie-break favoring signature extracts
    score += (10 - scent.featuredRank) * 0.05;

    if (score > bestScore) {
      bestScore = score;
      best = scent;
    }
  }

  return best;
}
