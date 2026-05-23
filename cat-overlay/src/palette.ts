// Edit these colors to match your cat's actual fur colors!
export const CAT_COLORS = {
  body: '#A0A0A0',    // main fur color
  belly: '#D4D4D4',   // lighter chest/belly fur
  stripe: '#787878',  // tabby stripe color
  dark: '#2C1A0E',    // outline / very dark
  pink: '#E8A0B0',    // nose and paw pads
  eyeIris: '#E8C840', // eye color (amber/yellow)
  eyePupil: '#1A0A05',// pupil
  white: '#F5F5F5',   // whisker area highlight
};

export const PALETTE: Record<string, string> = {
  '.': 'transparent',
  'k': CAT_COLORS.dark,
  'g': CAT_COLORS.body,
  'l': CAT_COLORS.belly,
  'p': CAT_COLORS.pink,
  'y': CAT_COLORS.eyeIris,
  'd': CAT_COLORS.eyePupil,
  's': CAT_COLORS.stripe,
  'w': CAT_COLORS.white,
  '-': CAT_COLORS.dark,  // closed-eye line
};
