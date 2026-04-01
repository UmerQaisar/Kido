/**
 * Prophet Nuh (Noah) - Complete Journey Data
 * 11 levels, 5 acts, 23 mini-games
 * Estimated play time: ~45 minutes
 */

// Act definitions with metadata
export const nuhActs = [
  {
    id: 1,
    name: "The Call",
    arabicName: "الدعوة",
    color: "from-emerald-400 to-emerald-600",
    description: "Nuh ﷺ receives the message from Allah and begins his mission.",
    levels: [1, 2],
  },
  {
    id: 2,
    name: "The Preaching",
    arabicName: "التبليغ",
    color: "from-amber-400 to-amber-600",
    description: "950 years of calling his people to Allah with patience.",
    levels: [3, 4],
  },
  {
    id: 3,
    name: "Building the Ark",
    arabicName: "بناء السفينة",
    color: "from-blue-400 to-blue-600",
    description: "Following Allah's command to build the Ark despite mockery.",
    levels: [5, 6, 7],
  },
  {
    id: 4,
    name: "The Flood",
    arabicName: "الطوفان",
    color: "from-indigo-400 to-indigo-600",
    description: "The great flood comes and the believers are saved.",
    levels: [8, 9],
  },
  {
    id: 5,
    name: "New Beginning",
    arabicName: "البداية الجديدة",
    color: "from-green-400 to-green-600",
    description: "The Ark lands and a new chapter of humanity begins.",
    levels: [10, 11],
  },
];

// Complete level data with all mini-games
export const nuhLevels = [
  // ==================== ACT 1: THE CALL ====================
  {
    id: 1,
    title: "Who is Nuh?",
    arabicTitle: "من هو نوح؟",
    act: 1,
    actName: "The Call",
    story: "Introduce Nuh ﷺ to the child — who he was, his people, and the world he lived in.",
    introText: "Long ago, in a land far away, lived a man chosen by Allah for a very special mission...",
    reward: { type: "card", id: "nuh-portrait", name: "Portrait of Nuh ﷺ" },
    games: [
      {
        id: 1,
        type: "choice",
        title: "Meet Nuh ﷺ",
        description: "An illustrated narrated scene introduces Nuh ﷺ. After each panel, tap to continue. Then answer a reflection question.",
        lesson: "Prophets are chosen by Allah — they are patient, honest people who carry a message even when it is hard.",
        gameConfig: {
          panels: [
            {
              id: 1,
              text: "Long ago, in a land far from yours, lived a man named Nuh ﷺ...",
              background: "dawn-village",
              narration: true,
            },
            {
              id: 2,
              text: "His people had forgotten Allah and worshipped idols of stone...",
              background: "village-idols",
              narration: true,
            },
            {
              id: 3,
              text: "Allah chose Nuh ﷺ to deliver a message. But why him?",
              background: "divine-light",
              narration: true,
            },
          ],
          choice: {
            question: "What kind of person do you think Allah chooses as a prophet?",
            options: [
              {
                id: "a",
                label: "Someone rich and powerful",
                response: "Prophets weren't chosen for wealth or power. Allah looks at the heart.",
                isCorrect: false,
              },
              {
                id: "b",
                label: "Someone patient and honest",
                response: "Yes! Allah chose those who were truthful, patient, and had pure hearts.",
                isCorrect: true,
              },
              {
                id: "c",
                label: "Someone with a loud voice",
                response: "A loud voice isn't what matters — it's the sincerity of the message.",
                isCorrect: false,
              },
            ],
            reflection: "Nuh ﷺ was chosen because of his patience, honesty, and love for his people. These are the qualities Allah values most.",
          },
        },
      },
      {
        id: 2,
        type: "quiz",
        title: "Who was Nuh ﷺ?",
        description: "3 simple true/false questions to check understanding. Correct answers unlock a portrait card.",
        lesson: "Foundation — knowing who Nuh ﷺ was before the story begins.",
        gameConfig: {
          questions: [
            {
              id: 1,
              type: "trueFalse",
              question: "Nuh ﷺ was a prophet of Allah.",
              answer: true,
              explanation: "Yes! Nuh ﷺ was one of the greatest prophets, sent to guide his people.",
            },
            {
              id: 2,
              type: "trueFalse",
              question: "His people already believed in Allah.",
              answer: false,
              explanation: "No, his people had forgotten Allah and worshipped idols instead.",
            },
            {
              id: 3,
              type: "trueFalse",
              question: "Nuh ﷺ was chosen because of his patience and honesty.",
              answer: true,
              explanation: "Correct! These qualities made him the right person to carry Allah's message.",
            },
          ],
          passingScore: 2,
          reward: { type: "card", id: "nuh-portrait" },
        },
      },
    ],
  },
  {
    id: 2,
    title: "Allah's Command",
    arabicTitle: "أمر الله",
    act: 1,
    actName: "The Call",
    story: "Allah reveals to Nuh ﷺ that he must call his people back to worshipping Him alone.",
    introText: "When Allah speaks to His messenger, it is a moment of great honor and responsibility...",
    games: [
      {
        id: 1,
        type: "sequence",
        title: "Arrange the Command",
        description: "Five illustrated cards are shown shuffled. Drag them into the correct sequence of events.",
        lesson: "Obedience to Allah — Nuh ﷺ accepted the mission immediately, with full trust.",
        gameConfig: {
          events: [
            {
              id: 1,
              text: "Allah speaks to Nuh ﷺ",
              image: "divine-light",
              order: 1,
            },
            {
              id: 2,
              text: "Nuh ﷺ listens carefully",
              image: "nuh-listening",
              order: 2,
            },
            {
              id: 3,
              text: "He understands his mission",
              image: "nuh-thinking",
              order: 3,
            },
            {
              id: 4,
              text: "He accepts with full trust",
              image: "nuh-bowing",
              order: 4,
            },
            {
              id: 5,
              text: "He prepares to call his people",
              image: "nuh-standing",
              order: 5,
            },
          ],
          hints: true,
          maxAttempts: 3,
        },
      },
    ],
  },

  // ==================== ACT 2: THE PREACHING ====================
  {
    id: 3,
    title: "Calling the People",
    arabicTitle: "دعوة القوم",
    act: 2,
    actName: "The Preaching",
    story: "Nuh ﷺ begins his da'wah — calling his people to worship Allah. He calls day and night, in public and in secret, for 950 years.",
    introText: "For 950 years, Nuh ﷺ never gave up on his people. He tried every way he could think of...",
    games: [
      {
        id: 1,
        type: "choice",
        title: "How Do You Call Them?",
        description: "Play as Nuh's helper. Three villagers appear — choose how to approach each one. Learn the actual da'wah methods from Surah Nuh.",
        lesson: "Nuh ﷺ called his people in every way he could — publicly, privately, gently. Da'wah requires creativity and patience.",
        gameConfig: {
          intro: "You are helping Nuh ﷺ spread the message. How will you approach each person?",
          villagers: [
            {
              id: 1,
              name: "The Merchant",
              image: "merchant",
              description: "A busy trader in the marketplace",
              approaches: [
                {
                  id: "a",
                  label: "Publicly in the market",
                  response: "The merchant is embarrassed in front of customers but hears the message.",
                  effectiveness: "medium",
                },
                {
                  id: "b",
                  label: "Privately at his stall",
                  response: "He listens more carefully when no one is watching.",
                  effectiveness: "high",
                },
                {
                  id: "c",
                  label: "Through a trusted friend",
                  response: "The friend's recommendation makes him curious.",
                  effectiveness: "high",
                },
              ],
            },
            {
              id: 2,
              name: "The Village Chief",
              image: "chief",
              description: "A proud leader who values his status",
              approaches: [
                {
                  id: "a",
                  label: "Directly and boldly",
                  response: "He feels challenged and becomes defensive.",
                  effectiveness: "low",
                },
                {
                  id: "b",
                  label: "With respect and a gift",
                  response: "He appreciates the honor and listens.",
                  effectiveness: "high",
                },
                {
                  id: "c",
                  label: "Request a private meeting",
                  response: "He agrees to hear you out of curiosity.",
                  effectiveness: "medium",
                },
              ],
            },
            {
              id: 3,
              name: "The Elder",
              image: "elder",
              description: "An old man set in his ways",
              approaches: [
                {
                  id: "a",
                  label: "Quietly at evening time",
                  response: "In the peace of evening, he reflects on your words.",
                  effectiveness: "high",
                },
                {
                  id: "b",
                  label: "At the gathering place",
                  response: "He dismisses you in front of others.",
                  effectiveness: "low",
                },
                {
                  id: "c",
                  label: "Through his grandchildren",
                  response: "Their innocent request softens his heart.",
                  effectiveness: "high",
                },
              ],
            },
          ],
          conclusion: {
            text: "Nuh ﷺ used all these methods and more! The Quran tells us in Surah Nuh (71:5-9) that he called them publicly and privately, day and night.",
            quranicReference: "Surah Nuh 71:5-9",
          },
        },
      },
      {
        id: 2,
        type: "hidden",
        title: "Find the Believers",
        description: "A busy village scene. Among many people, a small number have their hearts open — find them all.",
        lesson: "Even when the response is small, every sincere heart matters to Allah.",
        gameConfig: {
          scene: "village-busy",
          sceneDescription: "A bustling village with markets, homes, and people going about their day",
          timeLimit: 90,
          believers: [
            { id: 1, x: 15, y: 45, name: "The young shepherd", hint: "Near the sheep pen" },
            { id: 2, x: 72, y: 30, name: "The widow", hint: "By the well" },
            { id: 3, x: 45, y: 68, name: "The craftsman", hint: "In the workshop doorway" },
            { id: 4, x: 28, y: 22, name: "The traveler", hint: "Resting under the tree" },
            { id: 5, x: 85, y: 55, name: "The child", hint: "Playing near the house" },
            { id: 6, x: 55, y: 85, name: "The elderly woman", hint: "Sitting by the path" },
          ],
          totalPeople: 25,
          hintsAvailable: 2,
          glowEffect: true,
          conclusionText: "In 950 years, only a small group believed. But Allah honored every single one of them.",
        },
      },
    ],
  },
  {
    id: 4,
    title: "The Mockery",
    arabicTitle: "السخرية",
    act: 2,
    actName: "The Preaching",
    story: "The people mock Nuh ﷺ, laugh at him, and tell him he is crazy. They put their fingers in their ears. Nuh ﷺ responds only with patience.",
    introText: "Being mocked hurts. But Nuh ﷺ showed us that true strength is in patience...",
    games: [
      {
        id: 1,
        type: "choice",
        title: "How Does Nuh ﷺ Respond?",
        description: "Four mockery events play out. After each, choose Nuh's response. Fill the Sabr Meter to complete the level.",
        lesson: "Sabr (patience) is not passive — Nuh ﷺ chose patience every single time, for 950 years.",
        gameConfig: {
          sabrMeterTarget: 4,
          events: [
            {
              id: 1,
              scene: "marketplace",
              mockery: "The villagers laugh loudly: 'Look at the crazy old man talking about floods!'",
              image: "mockery-market",
              responses: [
                { id: "a", label: "Get angry and shout back", isSabr: false, consequence: "Anger only pushes them further away." },
                { id: "b", label: "Stay silent and walk away", isSabr: true, consequence: "Sometimes silence speaks louder than words." },
                { id: "c", label: "Keep calling with kindness", isSabr: true, consequence: "Your gentleness surprises them." },
                { id: "d", label: "Give up on them", isSabr: false, consequence: "A prophet never gives up on his people." },
              ],
            },
            {
              id: 2,
              scene: "gathering",
              mockery: "The chief announces: 'Why should we listen to this man followed only by the poor?'",
              image: "mockery-chief",
              responses: [
                { id: "a", label: "Defend the poor believers proudly", isSabr: true, consequence: "You show that worth isn't measured by wealth." },
                { id: "b", label: "Insult the chief back", isSabr: false, consequence: "Trading insults never wins hearts." },
                { id: "c", label: "Make du'a for guidance", isSabr: true, consequence: "You turn to Allah, the only One who can guide hearts." },
                { id: "d", label: "Abandon the poor believers", isSabr: false, consequence: "Never abandon those who believe, regardless of status." },
              ],
            },
            {
              id: 3,
              scene: "street",
              mockery: "Children throw pebbles and chant: 'Crazy Nuh! Crazy Nuh!'",
              image: "mockery-children",
              responses: [
                { id: "a", label: "Chase and scold them", isSabr: false, consequence: "Scaring children won't teach them anything good." },
                { id: "b", label: "Smile and continue walking", isSabr: true, consequence: "Your calm dignity surprises even the children." },
                { id: "c", label: "Cry out in frustration", isSabr: false, consequence: "It's okay to feel hurt, but a prophet perseveres." },
                { id: "d", label: "Pray for their guidance", isSabr: true, consequence: "Perhaps one day these children will understand." },
              ],
            },
            {
              id: 4,
              scene: "home",
              mockery: "Even some of his own family members say: 'Why won't you just stop?'",
              image: "mockery-family",
              responses: [
                { id: "a", label: "Argue with them harshly", isSabr: false, consequence: "Harsh words break family bonds." },
                { id: "b", label: "Explain gently once more", isSabr: true, consequence: "Patience with family is the hardest — and most rewarding." },
                { id: "c", label: "Make du'a for them", isSabr: true, consequence: "You can't force hearts to change, but you can ask Allah." },
                { id: "d", label: "Leave the house in anger", isSabr: false, consequence: "Running away doesn't solve problems." },
              ],
            },
          ],
          conclusion: "Nuh ﷺ faced mockery for 950 years. That's longer than most nations exist! Yet he never stopped, never gave up, and never lost his patience.",
        },
      },
    ],
  },

  // ==================== ACT 3: BUILDING THE ARK ====================
  {
    id: 5,
    title: "Allah's Blueprint",
    arabicTitle: "مخطط الله",
    act: 3,
    actName: "Building the Ark",
    story: "After centuries of calling, Allah tells Nuh ﷺ: build a great ship. The people mock him even more — why build a ship in the middle of dry land?",
    introText: "Allah's plan doesn't always make sense to us at first. But Nuh ﷺ trusted completely...",
    games: [
      {
        id: 1,
        type: "puzzle",
        title: "What Does an Ark Need?",
        description: "Sort items into two categories: needed for the Ark vs. leave behind. Learn facts about how the Ark was built.",
        lesson: "Allah gave Nuh ﷺ the knowledge of how to build — following the plan is an act of trust.",
        gameConfig: {
          categories: {
            correct: { name: "Needed for the Ark", color: "green", icon: "ship" },
            incorrect: { name: "Leave Behind", color: "red", icon: "x" },
          },
          items: [
            { id: 1, name: "Strong wooden planks", correct: true, fact: "The Ark was made of solid wood, possibly gopher wood as mentioned in some traditions." },
            { id: 2, name: "Iron nails", correct: true, fact: "Nails held the planks firmly together against the strongest waves." },
            { id: 3, name: "Tar (pitch)", correct: true, fact: "Tar sealed the Ark and made it completely waterproof." },
            { id: 4, name: "Rope", correct: true, fact: "Strong rope secured cargo and animals during the storm." },
            { id: 5, name: "Hammer", correct: true, fact: "Tools were essential — Nuh ﷺ built with his own hands." },
            { id: 6, name: "Saw", correct: true, fact: "Cutting wood to the right size required careful measurement." },
            { id: 7, name: "Gold coins", correct: false, fact: null },
            { id: 8, name: "Silk robes", correct: false, fact: null },
            { id: 9, name: "Fine jewelry", correct: false, fact: null },
            { id: 10, name: "Weapons", correct: false, fact: null },
            { id: 11, name: "Perfumes", correct: false, fact: null },
            { id: 12, name: "Measuring tools", correct: true, fact: "Allah taught Nuh ﷺ exactly how big to make the Ark." },
          ],
        },
      },
      {
        id: 2,
        type: "action",
        title: "Gather the Wood!",
        description: "Items fall from the top. Tap correct Ark materials to collect them. Avoid wrong items that waste time.",
        lesson: "Preparation and effort — Nuh ﷺ worked hard to gather everything needed.",
        gameConfig: {
          timeLimit: 60,
          targetCount: 20,
          spawnInterval: 800,
          correctItems: [
            { type: "plank", image: "wood-plank", points: 1 },
            { type: "nail", image: "nails", points: 1 },
            { type: "rope", image: "rope-coil", points: 1 },
            { type: "tar", image: "tar-bucket", points: 2 },
            { type: "tool", image: "hammer", points: 1 },
          ],
          incorrectItems: [
            { type: "rock", image: "rock", penalty: 2 },
            { type: "leaf", image: "leaf", penalty: 1 },
            { type: "pot", image: "broken-pot", penalty: 2 },
          ],
          speedIncrease: { every: 15, by: 0.1 },
        },
      },
    ],
  },
  {
    id: 6,
    title: "Constructing the Ark",
    arabicTitle: "بناء السفينة",
    act: 3,
    actName: "Building the Ark",
    story: "Nuh ﷺ and the believers build the Ark, plank by plank. The people pass by and laugh. He keeps building.",
    introText: "Building something great takes time. Every plank brought Nuh ﷺ closer to saving the believers...",
    games: [
      {
        id: 1,
        type: "build",
        title: "Build the Ark",
        description: "Drag 15 Ark pieces to their correct positions. Dismiss mockery bubbles that appear. The main building challenge!",
        lesson: "Every single plank mattered. Nuh ﷺ built with his hands and his trust in Allah.",
        gameConfig: {
          pieces: [
            { id: "keel", label: "Keel (base)", x: 50, y: 85, w: 60, h: 5, order: 1 },
            { id: "hull-left", label: "Left hull", x: 20, y: 65, w: 10, h: 25, order: 2 },
            { id: "hull-right", label: "Right hull", x: 70, y: 65, w: 10, h: 25, order: 3 },
            { id: "hull-front", label: "Front hull", x: 15, y: 70, w: 15, h: 20, order: 4 },
            { id: "hull-back", label: "Back hull", x: 70, y: 70, w: 15, h: 20, order: 5 },
            { id: "deck-1", label: "Lower deck", x: 25, y: 60, w: 50, h: 5, order: 6 },
            { id: "deck-2", label: "Middle deck", x: 25, y: 50, w: 50, h: 5, order: 7 },
            { id: "deck-3", label: "Upper deck", x: 25, y: 40, w: 50, h: 5, order: 8 },
            { id: "cabin", label: "Cabin", x: 35, y: 25, w: 30, h: 15, order: 9 },
            { id: "roof", label: "Roof", x: 30, y: 18, w: 40, h: 8, order: 10 },
            { id: "mast", label: "Mast", x: 48, y: 5, w: 4, h: 35, order: 11 },
            { id: "ramp", label: "Boarding ramp", x: 75, y: 75, w: 20, h: 10, order: 12 },
            { id: "railing-left", label: "Left railing", x: 22, y: 35, w: 3, h: 25, order: 13 },
            { id: "railing-right", label: "Right railing", x: 75, y: 35, w: 3, h: 25, order: 14 },
            { id: "door", label: "Main door", x: 45, y: 55, w: 10, h: 15, order: 15 },
          ],
          mockeryMessages: [
            "Why build a ship in the desert, fool!",
            "There's no water for miles!",
            "Has he lost his mind completely?",
            "What a waste of good wood!",
            "The sun has gotten to his head!",
          ],
          mockeryInterval: { afterPieces: 4, frequency: 3 },
          snapThreshold: 40,
        },
      },
      {
        id: 2,
        type: "puzzle",
        title: "Fit the Ark Parts",
        description: "A simpler tangram-style puzzle for younger children. 6 shapes form the Ark silhouette.",
        lesson: "Every part of the Ark had a purpose — nothing was wasted in Allah's plan.",
        gameConfig: {
          pieces: [
            { id: 1, shape: "triangle", rotation: 0, x: 20, y: 60 },
            { id: 2, shape: "rectangle", rotation: 0, x: 30, y: 70 },
            { id: 3, shape: "rectangle", rotation: 0, x: 50, y: 70 },
            { id: 4, shape: "triangle", rotation: 180, x: 70, y: 60 },
            { id: 5, shape: "square", rotation: 0, x: 45, y: 50 },
            { id: 6, shape: "rectangle", rotation: 90, x: 50, y: 30 },
          ],
          canRotate: true,
          ghostOutline: true,
          forYoungerKids: true,
        },
      },
    ],
  },
  {
    id: 7,
    title: "Gathering the Animals",
    arabicTitle: "جمع الحيوانات",
    act: 3,
    actName: "Building the Ark",
    story: "Allah commands Nuh ﷺ to take a pair — male and female — of every kind of animal. The Ark must be a sanctuary for all of creation.",
    introText: "Every creature has a place in Allah's plan. From the mighty elephant to the tiny ant...",
    reward: { type: "badge", id: "animal-guardian", name: "Guardian of Creation" },
    games: [
      {
        id: 1,
        type: "memory",
        title: "Match the Animal Pairs",
        description: "Flip cards to find matching animal pairs. When matched, they board the Ark together.",
        lesson: "Allah's mercy extended to all creatures — every animal was given protection.",
        gameConfig: {
          pairs: [
            { id: "lion", name: "Lion", image: "lion" },
            { id: "elephant", name: "Elephant", image: "elephant" },
            { id: "camel", name: "Camel", image: "camel" },
            { id: "dove", name: "Dove", image: "dove" },
            { id: "horse", name: "Horse", image: "horse" },
            { id: "whale", name: "Whale", image: "whale" },
            { id: "eagle", name: "Eagle", image: "eagle" },
            { id: "deer", name: "Deer", image: "deer" },
          ],
          gridSize: { rows: 4, cols: 4 },
          showBoardingAnimation: true,
          maxMoves: 30,
        },
      },
      {
        id: 2,
        type: "sort",
        title: "Sort Animals into Pairs",
        description: "Drag male and female animals together. Some look different (like peacock/peahen) — match them correctly!",
        lesson: "Every creature was created in pairs — this is one of the signs of Allah in creation.",
        gameConfig: {
          pairs: [
            { male: { id: "lion-m", name: "Lion", image: "lion-male" }, female: { id: "lion-f", name: "Lioness", image: "lion-female" } },
            { male: { id: "peacock", name: "Peacock", image: "peacock" }, female: { id: "peahen", name: "Peahen", image: "peahen" } },
            { male: { id: "rooster", name: "Rooster", image: "rooster" }, female: { id: "hen", name: "Hen", image: "hen" } },
            { male: { id: "deer-m", name: "Stag", image: "deer-male" }, female: { id: "deer-f", name: "Doe", image: "deer-female" } },
            { male: { id: "duck-m", name: "Drake", image: "duck-male" }, female: { id: "duck-f", name: "Duck", image: "duck-female" } },
            { male: { id: "horse-m", name: "Stallion", image: "horse-male" }, female: { id: "horse-f", name: "Mare", image: "horse-female" } },
          ],
          showBoardingAnimation: true,
        },
      },
      {
        id: 3,
        type: "hidden",
        title: "Find the Animals!",
        description: "Search a landscape scene (jungle, desert, mountains, ocean) to find 12 hidden animals before time runs out.",
        lesson: "Nuh ﷺ was trusted with the care of all of creation — an enormous responsibility.",
        gameConfig: {
          scene: "landscape-combined",
          sceneDescription: "A sweeping landscape with jungle, desert, mountains, and ocean — animals hide everywhere!",
          timeLimit: 90,
          animals: [
            { id: 1, name: "Elephant", x: 12, y: 35, hint: "In the jungle clearing" },
            { id: 2, name: "Camel", x: 38, y: 42, hint: "On the sand dune" },
            { id: 3, name: "Eagle", x: 55, y: 15, hint: "On the mountain peak" },
            { id: 4, name: "Whale", x: 85, y: 70, hint: "In the deep water" },
            { id: 5, name: "Lion", x: 25, y: 55, hint: "Resting in the grass" },
            { id: 6, name: "Snake", x: 42, y: 62, hint: "Coiled near the rocks" },
            { id: 7, name: "Monkey", x: 8, y: 25, hint: "In the tree branches" },
            { id: 8, name: "Fish", x: 78, y: 82, hint: "Near the coral" },
            { id: 9, name: "Bear", x: 62, y: 28, hint: "By the mountain cave" },
            { id: 10, name: "Owl", x: 18, y: 18, hint: "In the hollow tree" },
            { id: 11, name: "Turtle", x: 72, y: 75, hint: "On the beach" },
            { id: 12, name: "Rabbit", x: 48, y: 48, hint: "In the bushes" },
          ],
          timerTheme: "rising-water",
          hintsAvailable: 2,
        },
      },
      {
        id: 4,
        type: "action",
        title: "Round Up the Animals!",
        description: "Animals wander across the screen. Tap them to send them to the Ark before they escape!",
        lesson: "Every animal that boarded was part of Allah's plan for preserving creation.",
        gameConfig: {
          timeLimit: 60,
          targetCount: 20,
          animals: [
            { type: "elephant", speed: 0.5, size: "large", tapsRequired: 1 },
            { type: "rabbit", speed: 2, size: "small", tapsRequired: 1 },
            { type: "bird", speed: 2.5, size: "small", tapsRequired: 2 },
            { type: "deer", speed: 1.5, size: "medium", tapsRequired: 1 },
            { type: "turtle", speed: 0.3, size: "small", tapsRequired: 1 },
            { type: "cat", speed: 1.8, size: "small", tapsRequired: 1 },
          ],
          maxEscapes: 5,
          spawnInterval: 1500,
          boardingAnimation: true,
        },
      },
    ],
  },

  // ==================== ACT 4: THE FLOOD ====================
  {
    id: 8,
    title: "Board the Ark!",
    arabicTitle: "اركبوا السفينة",
    act: 4,
    actName: "The Flood",
    story: "Allah tells Nuh ﷺ the time has come. The believers board. Nuh calls to his son — but his son refuses, thinking he can find safety on a mountain.",
    introText: "The sky grows dark. The first drops of rain begin to fall. It is time...",
    games: [
      {
        id: 1,
        type: "runner",
        title: "Rush to the Ark!",
        description: "Run and jump over obstacles. Collect believers along the path. The storm is coming!",
        lesson: "The believers trusted Nuh ﷺ and ran to safety without hesitation.",
        gameConfig: {
          distance: 1000,
          character: "believer",
          obstacles: [
            { type: "rock", action: "jump", frequency: 0.3 },
            { type: "puddle", action: "jump", frequency: 0.2 },
            { type: "fence", action: "jump", frequency: 0.2 },
            { type: "branch", action: "duck", frequency: 0.15 },
            { type: "debris", action: "jump", frequency: 0.15 },
          ],
          collectibles: [
            { type: "believer", points: 10, frequency: 0.15 },
            { type: "supply", points: 5, frequency: 0.1 },
          ],
          health: 3,
          backgrounds: [
            { distance: 0, scene: "village", weather: "cloudy" },
            { distance: 300, scene: "path", weather: "drizzle" },
            { distance: 600, scene: "field", weather: "rain" },
            { distance: 850, scene: "ark-visible", weather: "storm" },
          ],
          speedIncrease: { every: 200, by: 0.15 },
        },
      },
      {
        id: 2,
        type: "choice",
        title: "Nuh Calls His Son",
        description: "The most emotional moment. Nuh ﷺ calls to his son, but he refuses. Reflect on how Nuh felt.",
        lesson: "Even a prophet cannot guide those who close their hearts. Hidayah (guidance) belongs to Allah alone.",
        gameConfig: {
          isEmotionalScene: true,
          scene: "storm-ark-mountain",
          dialogue: [
            { speaker: "narrator", text: "The rain poured down. The waters began to rise." },
            { speaker: "narrator", text: "Nuh ﷺ saw his son standing apart, refusing to board." },
            { speaker: "nuh", text: "O my son, come aboard with us and do not be with the disbelievers!" },
            { speaker: "son", text: "I will take refuge on a mountain — it will protect me from the water." },
            { speaker: "nuh", text: "There is no protector today from the decree of Allah, except for whom He gives mercy." },
            { speaker: "narrator", text: "And the waves came between them, and he was among the drowned." },
          ],
          question: "How do you think Nuh ﷺ felt in this moment?",
          options: [
            {
              id: "a",
              label: "Heartbroken, but trusting Allah",
              response: "Yes. Nuh ﷺ felt deep sorrow, but he knew that guidance is only from Allah. His heart was broken, but his faith remained.",
              isReflective: true,
            },
            {
              id: "b",
              label: "Angry at his son",
              response: "It's natural to feel frustrated, but Nuh ﷺ knew that anger wouldn't help. He had done everything he could.",
              isReflective: true,
            },
            {
              id: "c",
              label: "He gave up hope",
              response: "A prophet never gives up hope in Allah. Though heartbroken, Nuh ﷺ continued to trust in Allah's wisdom.",
              isReflective: true,
            },
          ],
          quranicAyah: {
            arabic: "وَنَادَىٰ نُوحٌ رَّبَّهُ فَقَالَ رَبِّ إِنَّ ابْنِي مِنْ أَهْلِي",
            translation: "And Nuh called to his Lord and said, 'My Lord, indeed my son is of my family.'",
            reference: "Surah Hud 11:45",
          },
          noFailState: true,
        },
      },
    ],
  },
  {
    id: 9,
    title: "The Great Flood",
    arabicTitle: "الطوفان العظيم",
    act: 4,
    actName: "The Flood",
    story: "Water bursts from the earth and pours from the sky. The flood covers everything. The Ark sails through the storm. The believers are safe inside.",
    introText: "The waters rose higher than the mountains. But inside the Ark, the believers were safe...",
    games: [
      {
        id: 1,
        type: "maze",
        title: "Navigate Through the Storm",
        description: "Steer the Ark through a maze of debris and whirlpools. Find the safe path!",
        lesson: "Allah protected those who trusted Him — the Ark sailed safely through what destroyed everything else.",
        gameConfig: {
          gridSize: { rows: 9, cols: 9 },
          theme: "flood",
          maze: [
            [0, 1, 0, 0, 0, 1, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 0],
            [1, 1, 0, 1, 1, 1, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0, 1, 1, 1, 0],
            [0, 1, 0, 0, 0, 0, 0, 1, 0],
            [0, 1, 0, 1, 1, 1, 0, 1, 0],
            [0, 0, 0, 0, 0, 1, 0, 0, 0],
          ],
          start: { row: 0, col: 0 },
          end: { row: 8, col: 8 },
          obstacles: {
            debris: "wall",
            whirlpool: "danger",
          },
          showValidPath: "subtle-glow",
          controls: "swipe-or-buttons",
          stormEffects: true,
        },
      },
      {
        id: 2,
        type: "action",
        title: "Ride the Waves!",
        description: "Tap at the right time to tilt the Ark over incoming waves. Survive 60 seconds!",
        lesson: "Through every storm, the believers held on. Faith is the steadiest anchor.",
        gameConfig: {
          duration: 60,
          health: 3,
          wavePatterns: [
            { time: 0, interval: 2500, height: "medium" },
            { time: 20, interval: 2000, height: "medium" },
            { time: 35, interval: 1800, height: "large" },
            { time: 50, interval: 1500, height: "large" },
          ],
          tapWindow: { early: 300, perfect: 150, late: 300 },
          scoring: {
            perfect: 10,
            good: 5,
            miss: -1,
          },
          visualEffects: {
            rain: true,
            lightning: true,
            waves: true,
          },
        },
      },
    ],
  },

  // ==================== ACT 5: NEW BEGINNING ====================
  {
    id: 10,
    title: "The Dove & the Waiting",
    arabicTitle: "الحمامة والانتظار",
    act: 5,
    actName: "New Beginning",
    story: "The rain stops. Nuh ﷺ sends a raven, then a dove, to see if land has appeared. The dove returns with an olive leaf — a sign of hope.",
    introText: "After the storm comes peace. After patience comes reward...",
    games: [
      {
        id: 1,
        type: "action",
        title: "Send the Dove",
        description: "Aim and launch the dove by drawing a trajectory. Land on the distant olive tree!",
        lesson: "Even after the hardest storm, Allah sends signs of hope. The olive leaf is still a symbol of peace today.",
        gameConfig: {
          launcher: { x: 10, y: 70, sprite: "ark-deck" },
          target: { x: 85, y: 45, radius: 8, sprite: "olive-tree" },
          projectile: { sprite: "dove-flying" },
          physics: {
            gravity: 9.8,
            airResistance: 0.02,
          },
          maxAttempts: 5,
          aimStyle: "draw-trajectory",
          successAnimation: "dove-returns-with-leaf",
          background: "calm-sea-distant-land",
        },
      },
      {
        id: 2,
        type: "sequence",
        title: "The Story So Far",
        description: "Arrange 10 event cards from Nuh's entire journey into the correct timeline.",
        lesson: "The whole story of Nuh ﷺ is a lesson in trusting Allah through every stage — from the call to the new beginning.",
        gameConfig: {
          events: [
            { id: 1, text: "Allah commands Nuh ﷺ", image: "command", order: 1 },
            { id: 2, text: "Nuh ﷺ calls his people", image: "dawah", order: 2 },
            { id: 3, text: "People mock and refuse", image: "mockery", order: 3 },
            { id: 4, text: "Allah commands: build the Ark", image: "blueprint", order: 4 },
            { id: 5, text: "Nuh ﷺ gathers materials", image: "gathering", order: 5 },
            { id: 6, text: "The Ark is built", image: "ark-complete", order: 6 },
            { id: 7, text: "Animals board in pairs", image: "animals-boarding", order: 7 },
            { id: 8, text: "The flood begins", image: "flood-start", order: 8 },
            { id: 9, text: "The Ark sails safely", image: "ark-sailing", order: 9 },
            { id: 10, text: "The dove returns with hope", image: "dove-leaf", order: 10 },
          ],
          layout: "horizontal-timeline",
          saveToCollection: "prophet-timeline",
          hints: true,
        },
      },
    ],
  },
  {
    id: 11,
    title: "Land! A New Beginning",
    arabicTitle: "الأرض! بداية جديدة",
    act: 5,
    actName: "New Beginning",
    story: "The Ark comes to rest on Mount Judi. Nuh ﷺ and the believers step out onto the earth — clean, fresh, full of gratitude. A new chapter of humanity begins.",
    introText: "The journey ends not with an ending, but with a beautiful new beginning...",
    reward: { type: "badge", id: "scholar-seal", name: "Scholar's Seal" },
    unlocks: "ibrahim",
    games: [
      {
        id: 1,
        type: "color",
        title: "Color the New World",
        description: "A beautiful line-art illustration to color: the Ark on the mountain, animals walking out, sun rising, rainbow in the sky.",
        lesson: "After every hardship comes ease. The new earth was a gift and a mercy from Allah.",
        gameConfig: {
          illustration: "new-world-scene",
          regions: [
            { id: "sky", name: "Sky", defaultColor: null },
            { id: "rainbow", name: "Rainbow", defaultColor: null },
            { id: "sun", name: "Sun", defaultColor: null },
            { id: "mountain", name: "Mountain", defaultColor: null },
            { id: "ark", name: "Ark", defaultColor: null },
            { id: "ground", name: "Ground", defaultColor: null },
            { id: "trees", name: "Trees", defaultColor: null },
            { id: "animals", name: "Animals", defaultColor: null },
            { id: "believers", name: "Believers", defaultColor: null },
            { id: "water", name: "Water", defaultColor: null },
          ],
          palette: [
            "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4",
            "#FFEAA7", "#DDA0DD", "#98D8C8", "#F7DC6F",
            "#BB8FCE", "#85C1E9", "#F8B500", "#2ECC71",
          ],
          tools: ["fill", "undo", "reset"],
          saveToGallery: true,
        },
      },
      {
        id: 2,
        type: "quiz",
        title: "What Did We Learn?",
        description: "5 final questions covering the whole story. Get 5/5 for the Scholar's Seal!",
        lesson: "Nuh ﷺ trusted Allah for 950 years without giving up. Sabr and tawakkul always lead to the best ending.",
        gameConfig: {
          questions: [
            {
              id: 1,
              type: "multipleChoice",
              question: "How long did Nuh ﷺ call his people to Allah?",
              options: ["100 years", "950 years", "50 years", "9 years"],
              correctIndex: 1,
              explanation: "Nuh ﷺ called his people for 950 years — almost a thousand years of patience!",
            },
            {
              id: 2,
              type: "trueFalse",
              question: "Nuh's son boarded the Ark with him.",
              answer: false,
              explanation: "Sadly, Nuh's son refused to board. He thought a mountain would save him, but only the Ark was safe.",
            },
            {
              id: 3,
              type: "multipleChoice",
              question: "What did the dove bring back?",
              options: ["A fish", "A stone", "An olive leaf", "Nothing"],
              correctIndex: 2,
              explanation: "The dove brought back an olive leaf — a sign that land had appeared and hope had returned.",
            },
            {
              id: 4,
              type: "trueFalse",
              question: "The Ark landed on Mount Judi.",
              answer: true,
              explanation: "Yes! The Quran tells us the Ark came to rest on Mount Judi (Surah Hud 11:44).",
            },
            {
              id: 5,
              type: "multipleChoice",
              question: "What is the most important lesson from Nuh's story?",
              options: [
                "Be clever",
                "Have patience and trust in Allah",
                "Build ships",
                "Avoid water",
              ],
              correctIndex: 1,
              explanation: "Nuh ﷺ teaches us that with patience (sabr) and trust in Allah (tawakkul), we can overcome any challenge.",
            },
          ],
          passingScore: 5,
          rewards: {
            perfect: { type: "badge", id: "scholar-seal", name: "Scholar's Seal" },
          },
          unlockNext: {
            prophet: "ibrahim",
            message: "You've completed the story of Nuh ﷺ! The story of Ibrahim ﷺ awaits...",
          },
        },
      },
    ],
  },
];

// Helper function to get level by ID
export const getLevelById = (levelId) => {
  return nuhLevels.find((level) => level.id === levelId);
};

// Helper function to get act by level ID
export const getActByLevelId = (levelId) => {
  const level = getLevelById(levelId);
  if (!level) return null;
  return nuhActs.find((act) => act.id === level.act);
};

// Helper function to get all games for a level
export const getGamesForLevel = (levelId) => {
  const level = getLevelById(levelId);
  return level ? level.games : [];
};

// Helper function to get total game count
export const getTotalGameCount = () => {
  return nuhLevels.reduce((sum, level) => sum + level.games.length, 0);
};

// Prophet metadata
export const nuhMeta = {
  id: "nuh",
  nameEn: "Nuh",
  nameAr: "نوح",
  title: "The Ark Builder",
  description: "The story of Prophet Nuh ﷺ — 950 years of patience, the building of the Ark, and the great flood.",
  totalLevels: nuhLevels.length,
  totalGames: getTotalGameCount(),
  totalActs: nuhActs.length,
  estimatedTime: "45 minutes",
  themes: ["patience", "trust", "perseverance", "mercy", "new beginnings"],
  quranicReferences: [
    "Surah Nuh (71)",
    "Surah Hud (11:25-49)",
    "Surah Al-Mu'minun (23:23-30)",
    "Surah Al-Qamar (54:9-17)",
  ],
};

export default {
  meta: nuhMeta,
  acts: nuhActs,
  levels: nuhLevels,
};
