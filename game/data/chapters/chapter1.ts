
import type { StoryChapter } from "@/game/types/story";

export const chapter1: StoryChapter = {
  id: "chapter-1",
  title: "The Awakening",
  initialNodeId: "opening",
  
  nodes: {
    opening: {
      id: "opening",
      type: "narrative",
      title: "The Shattered Crystal",
      paragraphs: [
        "Long ago, beyond the mountains of Eldoria, there existed a kingdom protected by an ancient crystal.",
        "For centuries, peace prevailed. But one night, the crystal shattered, and darkness began to consume the land.",
        "The skies turned crimson. Strange creatures emerged from the forests, and the kingdom fell into chaos.",
        "You are a young adventurer living in the peaceful village of Eldoria. Tonight, your destiny is about to change."
      ],
      nextNodeId: "village-choice"
    },

    "village-choice": {
      id: "village-choice",
      type: "choice",
      title: "A Cry for Help",
      paragraphs: [
        "A wounded village guard approaches you.",
        "\"Please... you must help us. Something terrible has awakened in the forest. The villagers are in danger!\""
      ],
      choices: [
        {
          id: "protect-village",
          label: "Protect the Villagers",
          description:
            "Help defend the village and earn the guard's trust.",
          nextNodeId: "protect-scene",
          decisionKey: "first-choice",
          decisionValue: "protect-village"
        },
        {
          id: "investigate-forest",
          label: "Investigate the Forest",
          description:
            "Search for the source of the mysterious creatures.",
          nextNodeId: "forest-scene",
          decisionKey: "first-choice",
          decisionValue: "investigate-forest"
        }
      ]
    },

    "protect-scene": {
      id: "protect-scene",
      type: "narrative",
      title: "Defenders of Eldoria",
      paragraphs: [
        "You draw your weapon and stand beside the village guards.",
        "The villagers retreat behind the stone walls while you prepare to defend their homes.",
        "A group of goblins emerges from the darkness. The first battle of your journey begins!"
      ],
      nextNodeId: "goblin-encounter"
    },

    "forest-scene": {
      id: "forest-scene",
      type: "narrative",
      title: "Into the Whispering Forest",
      paragraphs: [
        "Ignoring the guard's warning, you enter the forest.",
        "The trees whisper strange words as an unnatural wind passes through the branches.",
        "You discover glowing footprints leading toward an ancient ruin. Suddenly, a goblin jumps out from behind a tree!"
      ],
      nextNodeId: "goblin-encounter"
    },

    "goblin-encounter": {
      id: "goblin-encounter",
      type: "combat",
      title: "The First Encounter",
      paragraphs: [
        "A vicious goblin warrior blocks your path.",
        "It raises its rusty blade and prepares to attack.",
        "You grip your weapon tightly. This is your first real test."
      ],
      encounterId: "goblin-warrior-01"
    },

    "goblin-aftermath": {
      id: "goblin-aftermath",
      type: "narrative",
      title: "The Ember Map",
      paragraphs: [
        "The goblin collapses, and the crimson sky briefly clears above the village.",
        "In its satchel you find a shard of the shattered crystal, still warm with impossible light.",
        "The guard recognizes the mark etched into the shard: a forgotten shrine lies beyond the forest, where the crystal was first forged."
      ],
      nextNodeId: "crystal-choice"
    },

    "crystal-choice": {
      id: "crystal-choice",
      type: "choice",
      title: "A Fork in the Ashes",
      paragraphs: [
        "The village needs time to rebuild, but the shard grows colder with every passing minute.",
        "Your next decision may decide whether Eldoria gets another sunrise."
      ],
      choices: [
        {
          id: "seek-shrine",
          label: "Seek the Forgotten Shrine",
          description: "Follow the shard's pull into the forest and uncover its origin.",
          nextNodeId: "forgotten-shrine",
          decisionKey: "shard-choice",
          decisionValue: "seek-shrine"
        },
        {
          id: "rally-village",
          label: "Rally the Village",
          description: "Return to Eldoria, gather allies, and prepare for the darkness ahead.",
          nextNodeId: "village-rally",
          decisionKey: "shard-choice",
          decisionValue: "rally-village"
        }
      ]
    },

    "forgotten-shrine": {
      id: "forgotten-shrine",
      type: "narrative",
      title: "The Shrine Beneath the Roots",
      paragraphs: [
        "You follow the shard beneath tangled roots and find a stone door glowing with the same symbol.",
        "Beyond it, an empty altar waits beneath a ceiling of stars. The crystal was not destroyed—it was divided.",
        "A voice stirs in the dark: one shard has awakened, and six more are calling."
      ],
      nextNodeId: "chapter-one-end"
    },

    "village-rally": {
      id: "village-rally",
      type: "narrative",
      title: "A Light in Every Window",
      paragraphs: [
        "You return before dawn and place the shard in the village square.",
        "Its glow reaches every window. Farmers bring tools, guards sharpen old blades, and frightened families begin to hope.",
        "When the next wave comes, Eldoria will not face it alone."
      ],
      nextNodeId: "chapter-one-end"
    },

    "chapter-one-end": {
      id: "chapter-one-end",
      type: "narrative",
      title: "The Road Ahead",
      paragraphs: [
        "The first shard is safe, but the darkness has noticed you.",
        "Beyond the mountains, six distant lights answer from the ruins of Eldoria's lost kingdoms.",
        "Chapter One complete. Your legend has only just begun."
      ],
      nextNodeId: "chapter2-opening"
    },

    "chapter2-opening": {
      id: "chapter2-opening",
      type: "narrative",
      title: "Chapter Two: The Blooming Dark",
      paragraphs: [
        "Three days after the goblin attack, the crystal shard leads you beyond Eldoria's eastern gate.",
        "The forest is brighter here, but every tree is wrapped in silver moss and the air tastes faintly sweet.",
        "At the end of the path, a red-capped creature stirs beneath the roots. Its glowing spores drift toward the road home."
      ],
      nextNodeId: "chapter2-choice"
    },

    "chapter2-choice": {
      id: "chapter2-choice",
      type: "choice",
      title: "The Sporebound Path",
      paragraphs: [
        "The creature has not attacked yet. You can protect the road or study the strange bloom before it spreads.",
        "Either way, the forest is listening."
      ],
      choices: [
        {
          id: "protect-road",
          label: "Protect the Road",
          description: "Keep the spores away from Eldoria and the travelers behind you.",
          nextNodeId: "chapter2-mushroom-encounter",
          decisionKey: "chapter-two-choice",
          decisionValue: "protect-road"
        },
        {
          id: "study-bloom",
          label: "Study the Bloom",
          description: "Trace the creature's roots and learn why the forest is changing.",
          nextNodeId: "chapter2-mushroom-encounter",
          decisionKey: "chapter-two-choice",
          decisionValue: "study-bloom"
        }
      ]
    },

    "chapter2-mushroom-encounter": {
      id: "chapter2-mushroom-encounter",
      type: "combat",
      title: "The Mosscap Stalker",
      paragraphs: [
        "The mushroom tears itself free from the roots, revealing a face beneath its crimson cap.",
        "A wave of luminous spores rolls across the forest path. You have seconds to stop it.",
        "The second guardian of the crystal is awake."
      ],
      encounterId: "mushroom-scout-01",
      enemyId: "mushroom-scout-01"
    },

    "chapter2-aftermath": {
      id: "chapter2-aftermath",
      type: "narrative",
      title: "Seeds of a Secret",
      paragraphs: [
        "The Mosscap Stalker falls silent, and the spores fade into harmless sparks.",
        "Beneath its roots you discover a second crystal fragment, fused to a seed that pulses like a heartbeat.",
        "Somewhere under the forest, something enormous shifts in its sleep."
      ],
      nextNodeId: "chapter2-end"
    },

    "chapter2-end": {
      id: "chapter2-end",
      type: "narrative",
      title: "The Forest Remembers",
      paragraphs: [
        "You return to the edge of the forest with the second fragment secured.",
        "The crystal map now shows a route north, toward an abandoned observatory swallowed by vines.",
        "Chapter Two complete. The next signal is already calling."
      ],
      nextNodeId: "chapter2-end"
    }
  }
};
