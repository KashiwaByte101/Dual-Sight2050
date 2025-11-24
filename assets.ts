
// This file manages image URLs. In a real app, these would point to local assets or a CDN.
// We use picsum for placeholders as requested.

export const Backgrounds = {
  MENU: 'src/cover.jpg',
  // Level images are now handled via Videos object for transitions
  // We keep these if needed for static fallbacks in GameView, though GameView uses question.imageUrl
};


export const Videos = {
  // --- MALE CAMPAIGN (Organic, Gritty, Survival) ---
  MALE_LEVEL_1: 'src/MV/lv1.mp4', // Slums
  MALE_LEVEL_2: 'src/MV/lv2.mp4', // Pollution/Fog
  MALE_LEVEL_3: 'src/MV/lv3.mp4', // Infiltration/Dark
  MALE_LEVEL_4: 'src/MV/lv4.mp4', // Bio Lab
  MALE_LEVEL_5: 'src/MV/lv5.mp4', // Chaos/Core
  
  MALE_ENDING_GOOD: 'src/MV/ending-good.mp4', // Nature/Freedom (Contrast to city)
  MALE_ENDING_NEUTRAL: 'src/MV/ending-neutral.mp4', // Empty/Survival
  MALE_ENDING_BAD: 'src/MV/ending-bad.mp4', // Ruin/Despair

  // --- FEMALE CAMPAIGN (Logic, Tech, Data) ---
  FEMALE_LEVEL_1: 'src/FV/lv1.mp4', // City/Neon
  FEMALE_LEVEL_2: 'src/FV/lv2.mp4', // Data Stream/Safe Path
  FEMALE_LEVEL_3: 'src/FV/lv3.mp4', // Upper City
  FEMALE_LEVEL_4: 'src/FV/lv4.mp4', // Data Center
  FEMALE_LEVEL_5: 'src/FV/lv5.mp4', // Logic Core
  
  FEMALE_ENDING_GOOD: 'src/FV/ending-good.mp4', // New Horizon/Harmony
  FEMALE_ENDING_NEUTRAL: 'src/FV/ending-neutral.mp4', // City continues/Cold
  FEMALE_ENDING_BAD: 'src/FV/ending-bad.mp4', // Glitch/System Failure
};


export const Characters = {
  MALE_PORTRAIT: 'https://picsum.photos/seed/male_hero_portrait/800/1200',
  MALE_GIF: 'https://picsum.photos/seed/male_hero_action/800/1200', 
  // Cyberpunk Male Video
  MALE_BG_VIDEO: 'src/MV/male-cg.mp4',
  
  FEMALE_PORTRAIT: 'https://picsum.photos/seed/female_hero_portrait/800/1200',
  FEMALE_GIF: 'https://picsum.photos/seed/female_hero_action/800/1200', 
  // Cyberpunk Female Video
  FEMALE_BG_VIDEO: 'src/FV/female-cg.mp4', 
  
  SISTER: 'https://picsum.photos/seed/sister/300/300',
  BROTHER: 'https://picsum.photos/seed/brother/300/300',
  BOSS: 'https://picsum.photos/seed/boss_ai/500/500',
};

// Helper to get a specific image for a question context
export const getQuestionImage = (char: string, level: number, qIndex: number) => {
  return `src/${char}/L${level}_Q${qIndex}.png`;
};

export const getOptionImage = (char: string, level: number, qIndex: number, oIndex: string) => {
  return `src/${char}/L${level}_Q${qIndex}_${oIndex}.png`;
};
