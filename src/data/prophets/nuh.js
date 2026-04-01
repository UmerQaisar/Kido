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
    description: "Let's meet Prophet Nuh! Allah chose him for a very special job.",
    levels: [1, 2],
  },
  {
    id: 2,
    name: "The Preaching",
    arabicName: "التبليغ",
    color: "from-amber-400 to-amber-600",
    description: "Nuh never gave up! He kept trying to help his people for 950 years!",
    levels: [3, 4],
  },
  {
    id: 3,
    name: "Building the Ark",
    arabicName: "بناء السفينة",
    color: "from-blue-400 to-blue-600",
    description: "Time to build! Allah told Nuh to make a giant ship. Let's help him!",
    levels: [5, 6, 7],
  },
  {
    id: 4,
    name: "The Flood",
    arabicName: "الطوفان",
    color: "from-indigo-400 to-indigo-600",
    description: "The big storm is here! The believers are safe inside the Ark.",
    levels: [8, 9],
  },
  {
    id: 5,
    name: "New Beginning",
    arabicName: "البداية الجديدة",
    color: "from-green-400 to-green-600",
    description: "The storm is over! A beautiful new world is waiting.",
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
    story: "Meet Nuh! He was a very kind and patient man who lived a long, long time ago. Allah chose him to do something very important!",
    introText: "Are you ready to meet a special prophet? Let's travel back in time to a land far, far away...",
    reward: { type: "card", id: "nuh-portrait", name: "Portrait of Nuh ﷺ" },
    games: [
      {
        id: 1,
        type: "choice",
        title: "Meet Nuh ﷺ",
        description: "Travel back in time to meet Prophet Nuh! Watch his story unfold and answer a question at the end.",
        lesson: "Allah chooses prophets who are patient, honest, and kind — just like Nuh!",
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
                response: "Hmm, not quite! Allah doesn't look at how rich someone is. He looks at their heart!",
                isCorrect: false,
              },
              {
                id: "b",
                label: "Someone patient and honest",
                response: "Yes, that's right! Allah loves people who tell the truth and are patient.",
                isCorrect: true,
              },
              {
                id: "c",
                label: "Someone with a loud voice",
                response: "A loud voice isn't what matters — it's being kind and truthful that counts!",
                isCorrect: false,
              },
            ],
            reflection: "Nuh ﷺ was chosen because he was patient, honest, and cared about his people. These are the things Allah loves most!",
          },
        },
      },
      {
        id: 2,
        type: "quiz",
        title: "Who was Nuh ﷺ?",
        description: "Let's see what you remember! Answer these three questions about Nuh.",
        lesson: "Now you know who Nuh was! He was a prophet chosen by Allah.",
        gameConfig: {
          questions: [
            {
              id: 1,
              type: "trueFalse",
              question: "Nuh ﷺ was a prophet of Allah.",
              answer: true,
              explanation: "Yes! Nuh ﷺ was one of the greatest prophets sent to guide people.",
            },
            {
              id: 2,
              type: "trueFalse",
              question: "His people already believed in Allah.",
              answer: false,
              explanation: "No, his people had forgotten Allah. They prayed to statues instead!",
            },
            {
              id: 3,
              type: "trueFalse",
              question: "Nuh ﷺ was chosen because of his patience and honesty.",
              answer: true,
              explanation: "That's right! Allah chose him because he had a good heart.",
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
    story: "Allah spoke to Nuh and gave him a very important job: tell the people to worship Allah alone! It was a big responsibility, but Nuh was ready.",
    introText: "Imagine hearing a message from Allah! That's what happened to Nuh. Let's see what Allah told him...",
    games: [
      {
        id: 1,
        type: "sequence",
        title: "Arrange the Command",
        description: "These cards are all mixed up! Can you put them in the right order to tell the story?",
        lesson: "When Allah tells us to do something, we should listen right away — just like Nuh did!",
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
    story: "Nuh started telling everyone about Allah! He tried during the day and at night. He talked to big groups and to people alone. He kept trying for 950 years — can you imagine?",
    introText: "For 950 years, Nuh never gave up on his people. That's longer than anyone lives today! He tried every way he could think of...",
    games: [
      {
        id: 1,
        type: "choice",
        title: "How Do You Call Them?",
        description: "You're Nuh's helper! Three people need to hear about Allah. How will you talk to each one?",
        lesson: "Nuh tried lots of different ways to help people! Sometimes being gentle works best.",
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
        description: "Look at this busy village! Can you find the people who believed in Allah? They're hiding among everyone else.",
        lesson: "Even when only a few people listened, every single believer was special to Allah!",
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
          conclusionText: "In 950 years, only a small group believed. But Allah loved every single one of them!",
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
    story: "Some people were mean to Nuh. They laughed at him and called him names. They covered their ears so they wouldn't hear him! But Nuh stayed patient and kind.",
    introText: "Being laughed at really hurts. But Nuh showed us something amazing — he never got angry or gave up. Let's see what he did...",
    games: [
      {
        id: 1,
        type: "choice",
        title: "How Does Nuh ﷺ Respond?",
        description: "People are being mean to Nuh! Help him choose the patient response each time. Fill up the Patience Meter!",
        lesson: "Being patient when people are mean is really hard! But Nuh did it for 950 years. That's super-powered patience!",
        gameConfig: {
          sabrMeterTarget: 4,
          events: [
            {
              id: 1,
              scene: "marketplace",
              mockery: "The villagers laugh loudly: 'Look at the crazy old man talking about floods!'",
              image: "mockery-market",
              responses: [
                { id: "a", label: "Get angry and shout back", isSabr: false, consequence: "Getting angry just makes things worse!" },
                { id: "b", label: "Stay silent and walk away", isSabr: true, consequence: "Sometimes walking away is the smartest thing to do." },
                { id: "c", label: "Keep calling with kindness", isSabr: true, consequence: "Being kind when others are mean? That takes real strength!" },
                { id: "d", label: "Give up on them", isSabr: false, consequence: "Prophets never give up on people!" },
              ],
            },
            {
              id: 2,
              scene: "gathering",
              mockery: "The chief announces: 'Why should we listen to this man followed only by the poor?'",
              image: "mockery-chief",
              responses: [
                { id: "a", label: "Defend the poor believers proudly", isSabr: true, consequence: "You showed that being rich doesn't make you better!" },
                { id: "b", label: "Insult the chief back", isSabr: false, consequence: "Trading insults doesn't help anyone." },
                { id: "c", label: "Make du'a for guidance", isSabr: true, consequence: "Asking Allah for help is always a great choice!" },
                { id: "d", label: "Abandon the poor believers", isSabr: false, consequence: "Never leave behind people who believe!" },
              ],
            },
            {
              id: 3,
              scene: "street",
              mockery: "Children throw pebbles and chant: 'Crazy Nuh! Crazy Nuh!'",
              image: "mockery-children",
              responses: [
                { id: "a", label: "Chase and scold them", isSabr: false, consequence: "Scaring kids won't teach them anything good." },
                { id: "b", label: "Smile and continue walking", isSabr: true, consequence: "Your calm smile surprises even the children!" },
                { id: "c", label: "Cry out in frustration", isSabr: false, consequence: "It's okay to feel sad, but we keep going!" },
                { id: "d", label: "Pray for their guidance", isSabr: true, consequence: "Maybe one day these kids will understand." },
              ],
            },
            {
              id: 4,
              scene: "home",
              mockery: "Even some of his own family members say: 'Why won't you just stop?'",
              image: "mockery-family",
              responses: [
                { id: "a", label: "Argue with them harshly", isSabr: false, consequence: "Harsh words hurt families." },
                { id: "b", label: "Explain gently once more", isSabr: true, consequence: "Being patient with family is the hardest — but so important!" },
                { id: "c", label: "Make du'a for them", isSabr: true, consequence: "We can always ask Allah to help people we love." },
                { id: "d", label: "Leave the house in anger", isSabr: false, consequence: "Running away doesn't fix anything." },
              ],
            },
          ],
          conclusion: "Nuh ﷺ was patient for 950 years. That's longer than most countries have existed! He never stopped, never gave up, and never lost his cool!",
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
    story: "After many, many years, Allah told Nuh to build a huge ship — a giant boat called an Ark! The people laughed even more. 'A ship in the desert? How silly!' But Nuh trusted Allah.",
    introText: "Sometimes Allah's plans don't make sense at first. Build a ship where there's no water? But Nuh believed in Allah completely...",
    games: [
      {
        id: 1,
        type: "puzzle",
        title: "What Does an Ark Need?",
        description: "Help Nuh pack! Drag the things he needs to one side, and leave the rest behind.",
        lesson: "Allah taught Nuh exactly how to build the Ark. Following Allah's plan is always the right choice!",
        gameConfig: {
          categories: {
            correct: { name: "Needed for the Ark", color: "green", icon: "ship" },
            incorrect: { name: "Leave Behind", color: "red", icon: "x" },
          },
          items: [
            { id: 1, name: "Strong wooden planks", correct: true, fact: "The Ark was made of really strong wood!" },
            { id: 2, name: "Iron nails", correct: true, fact: "Nails held all the planks together super tight." },
            { id: 3, name: "Tar (pitch)", correct: true, fact: "Tar is sticky and keeps water out — like glue!" },
            { id: 4, name: "Rope", correct: true, fact: "Strong rope held everything in place during the storm." },
            { id: 5, name: "Hammer", correct: true, fact: "Nuh built the Ark with his own hands!" },
            { id: 6, name: "Saw", correct: true, fact: "He had to cut the wood to just the right size." },
            { id: 7, name: "Gold coins", correct: false, fact: null },
            { id: 8, name: "Silk robes", correct: false, fact: null },
            { id: 9, name: "Fine jewelry", correct: false, fact: null },
            { id: 10, name: "Weapons", correct: false, fact: null },
            { id: 11, name: "Perfumes", correct: false, fact: null },
            { id: 12, name: "Measuring tools", correct: true, fact: "Allah told Nuh exactly how big to make the Ark!" },
          ],
        },
      },
      {
        id: 2,
        type: "action",
        title: "Gather the Wood!",
        description: "Things are falling from the sky! Tap on the building supplies to collect them. Don't tap the wrong stuff!",
        lesson: "Nuh worked really hard to get everything he needed. Hard work pays off!",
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
    story: "Nuh and the believers started building! Piece by piece, plank by plank. People walked by and laughed at them, but they kept working. Every piece brought them closer to finishing!",
    introText: "Building something big takes time and teamwork. Let's help Nuh build his amazing Ark!",
    games: [
      {
        id: 1,
        type: "build",
        title: "Build the Ark",
        description: "Drag each piece of the Ark to where it belongs. When people make fun of you, just tap away their mean words!",
        lesson: "Every single piece mattered! Nuh built with his hands and his trust in Allah.",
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
        description: "Put these shapes together to make an Ark! It's like a jigsaw puzzle.",
        lesson: "Every part of the Ark had a job to do. Nothing was wasted in Allah's plan!",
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
    story: "Allah told Nuh to bring two of every animal — one boy and one girl. Lions and rabbits, eagles and turtles — every creature would be safe on the Ark!",
    introText: "Animals of all sizes are coming! From the biggest elephant to the tiniest ant. Let's help them all get on board!",
    reward: { type: "badge", id: "animal-guardian", name: "Guardian of Creation" },
    games: [
      {
        id: 1,
        type: "memory",
        title: "Match the Animal Pairs",
        description: "Flip the cards to find matching animal pairs. When you match them, they walk onto the Ark together!",
        lesson: "Allah's kindness reached every creature — every animal was given a spot on the Ark!",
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
        description: "Find the boy and girl of each animal and put them together! Some look different — like the colorful peacock and the brown peahen.",
        lesson: "Allah made animals in pairs! This is one of the amazing things about creation.",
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
        description: "Animals are hiding everywhere — in the jungle, the desert, the mountains, and the ocean! Can you find them all before time runs out?",
        lesson: "Nuh took care of ALL the animals. What an amazing job!",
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
        description: "The animals are running everywhere! Tap on them to help them get to the Ark before they run away!",
        lesson: "Every animal that got on the Ark was part of Allah's plan to keep creation safe.",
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
    story: "Allah told Nuh it was time! The believers hurried onto the Ark. Nuh called out to his son, 'Come with us!' But his son said no — he thought he could climb a mountain to be safe. That made Nuh very sad.",
    introText: "Dark clouds are gathering. Rain is starting to fall. It's time to get on the Ark!",
    games: [
      {
        id: 1,
        type: "runner",
        title: "Rush to the Ark!",
        description: "Run and jump over rocks and puddles! Help the believers reach the Ark before the storm gets worse!",
        lesson: "The believers trusted Nuh and ran to the Ark right away. They didn't wait!",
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
        description: "This is a sad part of the story. Nuh called to his son, but his son said no. Let's think about how Nuh felt.",
        lesson: "Even a prophet couldn't make his son believe. Only Allah can change hearts.",
        gameConfig: {
          isEmotionalScene: true,
          scene: "storm-ark-mountain",
          dialogue: [
            { speaker: "narrator", text: "The rain poured down. The water started rising." },
            { speaker: "narrator", text: "Nuh ﷺ saw his son standing far away, not getting on the Ark." },
            { speaker: "nuh", text: "My son, please come with us! Don't stay with those who don't believe!" },
            { speaker: "son", text: "I'll climb up a mountain. The water won't reach me there." },
            { speaker: "nuh", text: "There is no safe place today except with Allah's help." },
            { speaker: "narrator", text: "But the waves came... and his son was lost in the flood." },
          ],
          question: "How do you think Nuh ﷺ felt in this moment?",
          options: [
            {
              id: "a",
              label: "Very sad, but still trusting Allah",
              response: "Yes. Nuh's heart was broken, but he knew that Allah knows best. He kept his faith strong even when he was sad.",
              isReflective: true,
            },
            {
              id: "b",
              label: "Angry at his son",
              response: "It's normal to feel upset. But Nuh knew he had done his best. Sometimes we can't make people listen.",
              isReflective: true,
            },
            {
              id: "c",
              label: "He gave up hope",
              response: "A prophet never gives up hope in Allah! Even though Nuh was heartbroken, he kept trusting Allah.",
              isReflective: true,
            },
          ],
          quranicAyah: {
            arabic: "وَنَادَىٰ نُوحٌ رَّبَّهُ فَقَالَ رَبِّ إِنَّ ابْنِي مِنْ أَهْلِي",
            translation: "And Nuh called to his Lord and said, 'My Lord, my son is from my family.'",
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
    story: "Water burst up from the ground! Rain poured down from the sky! The water covered everything — even the tallest mountains. But inside the Ark, everyone was safe and dry.",
    introText: "The biggest storm ever! Water everywhere! But don't worry — the believers are safe inside the Ark...",
    games: [
      {
        id: 1,
        type: "maze",
        title: "Navigate Through the Storm",
        description: "Help steer the Ark through the storm! Avoid the floating things and find the safe path.",
        lesson: "Allah protected the Ark. It sailed safely through the scariest storm ever!",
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
        description: "Big waves are coming! Tap at the right time to help the Ark ride over each wave. Don't let it tip over!",
        lesson: "Through every storm, the believers held on tight. Their faith kept them strong!",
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
    story: "The rain finally stopped! Nuh sent out a dove to look for dry land. The dove flew back with an olive leaf in its beak — that meant land was near! It was a sign of hope!",
    introText: "After the big storm, everything was calm. Now it was time to wait and see if the land was dry...",
    games: [
      {
        id: 1,
        type: "action",
        title: "Send the Dove",
        description: "Aim carefully and send the dove flying! Can you help it land on the olive tree far away?",
        lesson: "After the hardest storm, Allah sends signs of hope. The olive leaf is still a sign of peace today!",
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
        description: "Put all the story cards in order — from the very beginning to now! Can you remember everything that happened?",
        lesson: "Nuh's whole story teaches us to trust Allah through everything — good times and hard times!",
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
    story: "The Ark landed on a mountain called Judi! Nuh and all the believers stepped out onto fresh, clean earth. The sun was shining, and there was even a rainbow! A brand new start for everyone!",
    introText: "The adventure doesn't end — it's a beautiful new beginning! Let's celebrate with Nuh!",
    reward: { type: "badge", id: "scholar-seal", name: "Scholar's Seal" },
    unlocks: "ibrahim",
    games: [
      {
        id: 1,
        type: "color",
        title: "Color the New World",
        description: "Look at this beautiful picture! The Ark on the mountain, animals coming out, the sun rising, and a rainbow in the sky. Color it however you like!",
        lesson: "After every hard time, good times come. The new earth was a gift from Allah!",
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
        description: "Final quiz time! Answer all 5 questions about Nuh's story. Get them all right to earn the Scholar's Seal!",
        lesson: "Nuh trusted Allah for 950 years and never gave up. Patience and trust always lead to the best ending!",
        gameConfig: {
          questions: [
            {
              id: 1,
              type: "multipleChoice",
              question: "How long did Nuh ﷺ call his people to Allah?",
              options: ["100 years", "950 years", "50 years", "9 years"],
              correctIndex: 1,
              explanation: "Nuh ﷺ called his people for 950 years — that's almost a thousand years of never giving up!",
            },
            {
              id: 2,
              type: "trueFalse",
              question: "Nuh's son got on the Ark with him.",
              answer: false,
              explanation: "Sadly, Nuh's son said no. He thought a mountain would keep him safe, but only the Ark was protected.",
            },
            {
              id: 3,
              type: "multipleChoice",
              question: "What did the dove bring back?",
              options: ["A fish", "A stone", "An olive leaf", "Nothing"],
              correctIndex: 2,
              explanation: "The dove brought back an olive leaf! That meant dry land was near. Hope!",
            },
            {
              id: 4,
              type: "trueFalse",
              question: "The Ark landed on Mount Judi.",
              answer: true,
              explanation: "Yes! The Quran tells us the Ark came to rest on Mount Judi.",
            },
            {
              id: 5,
              type: "multipleChoice",
              question: "What is the biggest lesson from Nuh's story?",
              options: [
                "Be clever",
                "Have patience and trust in Allah",
                "Build ships",
                "Avoid water",
              ],
              correctIndex: 1,
              explanation: "Nuh teaches us that with patience and trusting Allah, we can get through anything!",
            },
          ],
          passingScore: 5,
          rewards: {
            perfect: { type: "badge", id: "scholar-seal", name: "Scholar's Seal" },
          },
          unlockNext: {
            prophet: "ibrahim",
            message: "Amazing! You finished the story of Nuh ﷺ! Next up: the story of Ibrahim ﷺ!",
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
  description: "Join Prophet Nuh on his amazing adventure! Learn about his 950 years of patience, how he built the Ark, and survived the great flood.",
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
