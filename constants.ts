
import { Preset, BeardColor, BeardDensity } from './types';

export const HAIR_COLORS: BeardColor[] = [
  { id: 'match', label: 'Match Hair', value: 'matching the subject\'s natural hair color', hex: 'linear-gradient(45deg, #a18cd1 0%, #fbc2eb 100%)' },
  { id: 'black', label: 'Jet Black', value: 'jet black', hex: '#09090b' },
  { id: 'dark_brown', label: 'Dark Brown', value: 'dark brown', hex: '#3f2a1d' },
  { id: 'brown', label: 'Brown', value: 'brown', hex: '#5d4037' },
  { id: 'light_brown', label: 'Light Brown', value: 'light brown', hex: '#8d6e63' },
  { id: 'blonde', label: 'Blonde', value: 'golden blonde', hex: '#e6c67c' },
  { id: 'platinum', label: 'Platinum', value: 'platinum blonde', hex: '#f5f5f5' },
  { id: 'ginger', label: 'Ginger', value: 'vibrant ginger red', hex: '#b75233' },
  { id: 'auburn', label: 'Auburn', value: 'deep auburn', hex: '#78261f' },
  { id: 'grey', label: 'Grey', value: 'grey', hex: '#9ca3af' },
  { id: 'white', label: 'White', value: 'white', hex: '#ffffff' },
  { id: 'salt_pepper', label: 'Salt & Pepper', value: 'salt and pepper', hex: 'linear-gradient(45deg, #000 25%, #fff 25%, #fff 50%, #000 50%, #000 75%, #fff 75%, #fff 100%)' },
];

export const DENSITIES: BeardDensity[] = [
  { id: 'sparse', label: 'Sparse', value: 'sparse, patchy' },
  { id: 'natural', label: 'Natural', value: 'natural density' },
  { id: 'thick', label: 'Thick', value: 'thick, bushy, dense' },
];

export const BEARD_PRESETS: Preset[] = [
  { id: 'clean_shaven', label: 'Clean Shaven', prompt: 'Remove all facial hair in the area. Make the skin smooth and clean shaven.', icon: 'clean' },
  // Classics
  { id: 'stubble', label: 'Stubble', prompt: 'Add heavy 5 o\'clock shadow stubble.', icon: 'stubble' },
  { id: 'full', label: 'Full Beard', prompt: 'Add a well-groomed full beard.', icon: 'full' },
  { id: 'goatee', label: 'Goatee', prompt: 'Add a stylish goatee.', icon: 'goatee' },
  { id: 'moustache', label: 'Classic Stache', prompt: 'Add a chevron moustache.', icon: 'moustache' },
  
  // Vintage & Stylized
  { id: 'handlebar', label: 'Handlebar', prompt: 'Add a curled handlebar moustache.', icon: 'handlebar' },
  { id: 'mutton', label: 'Mutton Chops', prompt: 'Add vintage mutton chop sideburns.', icon: 'chops' },
  { id: 'vandyke', label: 'Van Dyke', prompt: 'Add a Van Dyke style (detached moustache and goatee).', icon: 'anchor' },
  { id: 'circle', label: 'Circle Beard', prompt: 'Add a neat circle beard connecting moustache and chin.', icon: 'circle' },
  { id: 'horseshoe', label: 'Horseshoe', prompt: 'Add a horseshoe moustache extending to jawline.', icon: 'horseshoe' },
  { id: 'garibaldi', label: 'Garibaldi', prompt: 'Add a wide, rounded Garibaldi beard.', icon: 'garibaldi' },

  // New Additions
  { id: 'verdi', label: 'Verdi', prompt: 'Add a Verdi beard: short rounded bottom with a distinctively styled moustache.', icon: 'garibaldi' },
  { id: 'bandholz', label: 'Bandholz', prompt: 'Add a Bandholz beard: very long, full, and thick beard with a connected moustache.', icon: 'full' },
  { id: 'imperial', label: 'Imperial', prompt: 'Add an Imperial moustache: thick and connecting to hair on the cheeks, but chin clean.', icon: 'handlebar' },
  { id: 'french_fork', label: 'French Fork', prompt: 'Add a French Fork beard: a full beard that splits into two points at the chin.', icon: 'full' },
  { id: 'ducktail', label: 'Ducktail', prompt: 'Add a Ducktail beard: full beard trimmed to a point at the chin.', icon: 'goatee' },
  { id: 'chinstrap', label: 'Chin Strap', prompt: 'Add a Chin Strap beard: a line of hair tracing the jawline from ear to ear.', icon: 'curtain' },
  { id: 'chin_curtain', label: 'Chin Curtain', prompt: 'Add a Chin Curtain beard: full hair along the jawline but no moustache.', icon: 'curtain' },
  { id: 'soul_patch', label: 'Soul Patch', prompt: 'Add a Soul Patch: a small patch of hair just below the bottom lip.', icon: 'patch' },
  { id: 'zappa', label: 'The Zappa', prompt: 'Add a Frank Zappa style: thick moustache with a wide soul patch.', icon: 'moustache' },
  { id: 'walrus', label: 'Walrus', prompt: 'Add a Walrus moustache: bushy, drooping moustache covering the mouth.', icon: 'moustache' },
  { id: 'pencil', label: 'Pencil', prompt: 'Add a Pencil moustache: a very thin line of hair just above the upper lip.', icon: 'moustache' },
  { id: 'dali', label: 'Dali', prompt: 'Add a Dali moustache: thin with long points curved steeply upward.', icon: 'handlebar' },
  { id: 'english', label: 'English', prompt: 'Add an English moustache: narrow moustache with long straight wings.', icon: 'moustache' },
  { id: 'fumanchu', label: 'Fu Manchu', prompt: 'Add a Fu Manchu: long, thin ends hanging down past the chin.', icon: 'horseshoe' },
  { id: 'balbo', label: 'Balbo', prompt: 'Add a Balbo beard: a floating moustache and a beard on the chin (no sideburn connection).', icon: 'anchor' },
  { id: 'anchor', label: 'Anchor', prompt: 'Add an Anchor beard: pointed beard tracing the jawline coupled with a moustache.', icon: 'anchor' },
  { id: 'short_boxed', label: 'Short Boxed', prompt: 'Add a Short Boxed beard: neatly trimmed, square-cut full beard.', icon: 'full' },
  { id: 'corporate', label: 'Corporate', prompt: 'Add a Corporate beard: short, evenly trimmed full beard (about 1/2 inch).', icon: 'full' },
  { id: 'hollywoodian', label: 'Hollywoodian', prompt: 'Add a Hollywoodian beard: full beard integrated with a moustache but no sideburns.', icon: 'full' },
  { id: 'hulihee', label: 'Hulihee', prompt: 'Add Hulihee chops: friendly mutton chops that are longer and wavier.', icon: 'chops' },
];

export const GEMINI_FLASH_IMAGE_MODEL = 'gemini-2.5-flash-image';
export const GEMINI_PRO_ANALYSIS_MODEL = 'gemini-3-pro-preview';
