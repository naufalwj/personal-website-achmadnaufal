// Stand-in photographs (Wikimedia Commons, credited in the footer) in
// public/assets/img/, fetched with taste-skill's photos.mjs. Replace them with
// your own photographs of the work when you have them.
export interface Photo {
  file: string;
  width: number;
  height: number;
  alt: string;
}

const p = (id: string, width: number, height: number, alt: string): Photo => ({
  file: `photo-${id}`,
  width,
  height,
  alt,
});

export const PHOTOS = {
  services: p('f196345357', 1280, 1917, 'A white laptop and a glass of coffee on a bright desk'),
  novelship: p('f131523639', 1280, 817, 'Office towers lit at night over the rooftops of Jakarta'),
  asetku: p('f61682752', 1280, 848, 'A laptop, a keyboard and a coffee mug on a wooden desk'),
  ruangguru: p('f73627574', 1280, 835, 'A lecture-room blackboard full of equations behind a wooden lectern'),
  malang: p('f77002757', 1280, 857, 'Mount Semeru above the valley of Malang at first light'),
};

/** One photograph per project (by content id); projects without one show their title. */
export const PROJECT_PHOTOS: Record<string, Photo> = {
  'bi-dashboards-novelship': p('f26575836', 960, 636, 'Racks of servers lit blue in a data centre'),
  'checkers-alpha-beta': p('f178994048', 1280, 1080, 'Old wooden draughts pieces laid out on a pale board'),
  'weapon-image-detection': p('f3466036', 1280, 1040, 'Three security cameras on a pole against a deep blue sky'),
};
