import type { BattlePassage } from "@/game/data/battles/goblinBattle";

export const mushroomBattlePassages = {
  "protect-village": [
    { id: "mushroom-guard", title: "Fungal Guard", description: "Hold the path against the strange red-capped creature.", difficulty: "easy", text: "You plant your feet on the forest path as the mushroom creature spits a cloud of glowing spores." },
    { id: "mushroom-block", title: "Spore Shield", description: "Push through the poisonous haze.", difficulty: "easy", text: "You hold your breath, raise your guard, and step through the sparkling spores before they can slow you down." },
    { id: "mushroom-counter", title: "Root Breaker", description: "Strike when the creature burrows.", difficulty: "medium", text: "The mushroom vanishes beneath the moss. You listen for the roots shifting and strike the instant it erupts." },
    { id: "mushroom-rally", title: "Stand Together", description: "Protect the villagers behind you.", difficulty: "medium", text: "The villagers are counting on you. You call out a warning and drive the creature away from the lantern road." },
    { id: "mushroom-final", title: "Clear the Path", description: "End the fungal threat.", difficulty: "hard", text: "You gather every lesson from the first battle and aim for the glowing heart beneath the mushroom's cap." },
  ],
  "investigate-forest": [
    { id: "mushroom-track", title: "Follow the Spores", description: "Read the trail left through the undergrowth.", difficulty: "easy", text: "A trail of blue spores leads between the trees. You follow it without disturbing the fragile forest floor." },
    { id: "mushroom-observe", title: "Study the Cap", description: "Find the creature's hidden weakness.", difficulty: "easy", text: "You watch the mushroom pulse with light and notice its roots tighten before every attack." },
    { id: "mushroom-shadow", title: "Moss Ambush", description: "Use the forest cover to your advantage.", difficulty: "medium", text: "You disappear behind a curtain of moss and wait until the creature turns its cap toward the empty path." },
    { id: "mushroom-root", title: "Sever the Roots", description: "Break the source of its power.", difficulty: "medium", text: "You trace the glowing roots to a stone beneath the soil and sever the connection with one careful strike." },
    { id: "mushroom-finish", title: "Dawn Cleaver", description: "Finish the encounter before the spores spread.", difficulty: "hard", text: "The forest holds its breath. You focus on the last bright pulse and deliver a precise final blow." },
  ],
} satisfies Record<"protect-village" | "investigate-forest", BattlePassage[]>;
