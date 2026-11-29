export type Season = 'winter' | 'spring' | 'summer' | 'autumn';

interface SeasonInfo {
  months: number[];
  image: string;
}

export const seasons: Record<Season, SeasonInfo> = {
  winter: { months: [11, 0, 1], image: 'assets/images/recipe-cinnamon-rolls.jpg' },
  spring: { months: [2, 3, 4], image: 'assets/images/recipe-pite.jpg' },
  summer: { months: [5, 6, 7], image: 'assets/images/recipe-salad.jpg' },
  autumn: { months: [8, 9, 10], image: 'assets/images/seasonal-autumn.jpg' },
};

// `override` lets you force a season for testing: index.html?season=summer
export function getCurrentSeason(override?: string | null): Season {
  if (override && override in seasons) {
    return override as Season;
  }

  const month = new Date().getMonth();
  const seasonNames = Object.keys(seasons) as Season[];

  return seasonNames.find(season => seasons[season].months.includes(month)) ?? 'winter';
}