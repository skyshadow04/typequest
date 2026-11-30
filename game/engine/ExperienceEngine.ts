
export type ExperienceReward = {
  enemyId: string;
  enemyName: string;
  experience: number;
};

export const EXPERIENCE_REWARDS: Record<
  string,
  ExperienceReward
> = {
  "goblin-warrior-01": {
    enemyId: "goblin-warrior-01",
    enemyName: "Goblin Warrior",
    experience: 50,
  },
  "mushroom-scout-01": {
    enemyId: "mushroom-scout-01",
    enemyName: "Mosscap Stalker",
    experience: 75,
  },
};

export function getExperienceReward(
  enemyId: string
): number {
  return EXPERIENCE_REWARDS[enemyId]?.experience ?? 0;
}
