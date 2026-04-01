// Level data for all 5 mosques
export const levels = [
  {
    id: 1,
    name: 'Masjid al-Nabawi',
    nameArabic: 'المسجد النبوي',
    city: 'Medina',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    introText:
      "This is Masjid al-Nabawi in Medina. Prophet Muhammad ﷺ and his companions built it with their own hands. It's one of the most beloved mosques in the world. Let's build it together!",
    completionFact:
      'Masjid al-Nabawi was first built using palm tree trunks and mud. Today it can hold over 1 million people!',
    totalPieces: 10,
    // SVG component key for rendering
    svgComponent: 'MasjidNabawi',
    pieces: [
      {
        id: 'nabawi-minaret-cap',
        pieceKey: 'minaretCap',
        name: 'Minaret Cap',
        description: 'The pointed top of the minaret with the golden crescent — it reaches up to the sky!',
        isDistractor: false,
      },
      {
        id: 'nabawi-minaret-upper',
        pieceKey: 'minaretUpper',
        name: 'Minaret Upper',
        description: 'The decorated upper section of the minaret with beautiful patterns',
        isDistractor: false,
      },
      {
        id: 'nabawi-minaret-balcony',
        pieceKey: 'minaretBalcony',
        name: 'Minaret Balcony',
        description: 'The balcony where the Muazzin stands to call the Adhan!',
        isDistractor: false,
      },
      {
        id: 'nabawi-minaret-body',
        pieceKey: 'minaretBody',
        name: 'Minaret Body',
        description: 'The tall tower body decorated with beautiful geometric zigzag patterns',
        isDistractor: false,
      },
      {
        id: 'nabawi-dome-finial',
        pieceKey: 'domeFinial',
        name: 'Dome Finial',
        description: 'The pointed spire on top of the green dome — it points to the heavens!',
        isDistractor: false,
      },
      {
        id: 'nabawi-dome-upper',
        pieceKey: 'domeUpper',
        name: 'Dome Upper',
        description: 'The top of the beautiful green dome — one of the most recognized domes in the world!',
        isDistractor: false,
      },
      {
        id: 'nabawi-dome-lower',
        pieceKey: 'domeLower',
        name: 'Dome Lower',
        description: 'The base of the green dome that curves down to meet the mosque building',
        isDistractor: false,
      },
      {
        id: 'nabawi-building-left',
        pieceKey: 'buildingLeft',
        name: 'Building Left',
        description: 'The left side of the mosque with beautiful arched colonnades',
        isDistractor: false,
      },
      {
        id: 'nabawi-building-right',
        pieceKey: 'buildingRight',
        name: 'Building Right',
        description: 'The right side of the mosque with matching arched architecture',
        isDistractor: false,
      },
      {
        id: 'nabawi-building-base',
        pieceKey: 'buildingBase',
        name: 'Building Base',
        description: 'The foundation of Masjid al-Nabawi — strong and beautiful!',
        isDistractor: false,
      },
      // Distractors
      {
        id: 'nabawi-wrong-dome',
        pieceKey: 'silverDome',
        name: 'Silver Dome',
        description: 'This dome is the wrong color — the famous dome is green, not silver!',
        isDistractor: true,
      },
      {
        id: 'nabawi-wrong-minaret',
        pieceKey: 'stubbyMinaret',
        name: 'Short Minaret',
        description: 'This minaret is too short and stubby — the real one is tall and elegant!',
        isDistractor: true,
      },
      {
        id: 'nabawi-wrong-roof',
        pieceKey: 'flatRoof',
        name: 'Flat Roof',
        description: 'This flat roof piece doesn\'t belong — the mosque has a beautiful round dome!',
        isDistractor: true,
      },
    ],
  },
  {
    id: 2,
    name: 'Faisal Mosque',
    nameArabic: 'مسجد فيصل',
    city: 'Islamabad',
    country: 'Pakistan',
    flag: '🇵🇰',
    introText:
      "This is Faisal Mosque in Islamabad, Pakistan. It looks like a giant tent in the mountains! A Turkish architect named Vedat Dalokay designed it. It's very different from other mosques — let's see why!",
    completionFact:
      "Faisal Mosque doesn't have a traditional dome! Its unique tent shape was inspired by a Bedouin tent, and it sits at the foot of the beautiful Margalla Hills.",
    totalPieces: 10,
    pieces: [
      {
        id: 'faisal-tent',
        name: 'Tent Structure',
        description: "Shaped like a Bedouin tent — not all mosques have round domes!",
        isDistractor: false,
      },
      {
        id: 'faisal-minaret-1',
        name: 'Tall Minaret',
        description: 'These are the tallest minarets in South Asia',
        isDistractor: false,
      },
      {
        id: 'faisal-minaret-2',
        name: 'Tall Minaret',
        description: 'These are the tallest minarets in South Asia',
        isDistractor: false,
      },
      {
        id: 'faisal-minaret-3',
        name: 'Tall Minaret',
        description: 'These are the tallest minarets in South Asia',
        isDistractor: false,
      },
      {
        id: 'faisal-minaret-4',
        name: 'Tall Minaret',
        description: 'These are the tallest minarets in South Asia',
        isDistractor: false,
      },
      {
        id: 'faisal-base',
        name: 'Base Platform',
        description: 'The foundation of the mosque',
        isDistractor: false,
      },
      {
        id: 'faisal-steps',
        name: 'Entrance Steps',
        description: 'The stairs leading to the prayer hall',
        isDistractor: false,
      },
      {
        id: 'faisal-courtyard',
        name: 'Courtyard',
        description: 'The open area where people gather before prayer',
        isDistractor: false,
      },
      {
        id: 'faisal-hall',
        name: 'Prayer Hall',
        description: 'The main area where people pray together',
        isDistractor: false,
      },
      {
        id: 'faisal-panels',
        name: 'Triangular Panels',
        description: 'Decorative triangular elements',
        isDistractor: false,
      },
      // Distractors
      {
        id: 'faisal-wrong-dome',
        name: 'Round Dome',
        description: 'Wrong shape for this mosque',
        isDistractor: true,
      },
      {
        id: 'faisal-short-minaret',
        name: 'Short Minaret',
        description: 'Too short for Faisal Mosque',
        isDistractor: true,
      },
      {
        id: 'faisal-wrong-arch',
        name: 'Traditional Arch',
        description: "Doesn't fit this modern design",
        isDistractor: true,
      },
      {
        id: 'faisal-extra-panel',
        name: 'Square Panel',
        description: 'Wrong shape for this mosque',
        isDistractor: true,
      },
    ],
  },
  {
    id: 3,
    name: 'Sultan Ahmed Mosque',
    nameArabic: 'جامع السلطان أحمد',
    subtitle: 'Blue Mosque',
    city: 'Istanbul',
    country: 'Turkey',
    flag: '🇹🇷',
    introText:
      "Welcome to the Blue Mosque in Istanbul, Turkey! It's called 'Blue' because the inside is decorated with over 20,000 beautiful blue tiles. It also has 6 minarets, which is very special. Ready to build?",
    completionFact:
      'The Blue Mosque has more than 20,000 handmade blue tiles inside! When it was built with 6 minarets, it caused surprise because only Masjid al-Haram had that many at the time.',
    totalPieces: 14,
    pieces: [
      {
        id: 'blue-central-dome',
        name: 'Central Dome',
        description: 'The biggest dome sits right in the middle',
        isDistractor: false,
      },
      {
        id: 'blue-semi-dome-1',
        name: 'Semi-Dome',
        description: 'These half-domes support the big dome and create a cascade',
        isDistractor: false,
      },
      {
        id: 'blue-semi-dome-2',
        name: 'Semi-Dome',
        description: 'These half-domes support the big dome and create a cascade',
        isDistractor: false,
      },
      {
        id: 'blue-semi-dome-3',
        name: 'Semi-Dome',
        description: 'These half-domes support the big dome and create a cascade',
        isDistractor: false,
      },
      {
        id: 'blue-semi-dome-4',
        name: 'Semi-Dome',
        description: 'These half-domes support the big dome and create a cascade',
        isDistractor: false,
      },
      {
        id: 'blue-minaret-1',
        name: 'Minaret',
        description: 'Most mosques have 2 or 4 minarets — this one has 6!',
        isDistractor: false,
      },
      {
        id: 'blue-minaret-2',
        name: 'Minaret',
        description: 'Most mosques have 2 or 4 minarets — this one has 6!',
        isDistractor: false,
      },
      {
        id: 'blue-minaret-3',
        name: 'Minaret',
        description: 'Most mosques have 2 or 4 minarets — this one has 6!',
        isDistractor: false,
      },
      {
        id: 'blue-minaret-4',
        name: 'Minaret',
        description: 'Most mosques have 2 or 4 minarets — this one has 6!',
        isDistractor: false,
      },
      {
        id: 'blue-minaret-5',
        name: 'Minaret',
        description: 'Most mosques have 2 or 4 minarets — this one has 6!',
        isDistractor: false,
      },
      {
        id: 'blue-minaret-6',
        name: 'Minaret',
        description: 'Most mosques have 2 or 4 minarets — this one has 6!',
        isDistractor: false,
      },
      {
        id: 'blue-walls',
        name: 'Main Structure',
        description: 'The main building walls',
        isDistractor: false,
      },
      {
        id: 'blue-courtyard',
        name: 'Entrance Courtyard',
        description: 'The open area at the entrance',
        isDistractor: false,
      },
      {
        id: 'blue-windows',
        name: 'Arched Windows',
        description: 'Over 200 windows let light pour inside',
        isDistractor: false,
      },
      // Distractors
      {
        id: 'blue-wrong-dome-1',
        name: 'Small Dome',
        description: 'Wrong size for the central dome',
        isDistractor: true,
      },
      {
        id: 'blue-wrong-dome-2',
        name: 'Flat Dome',
        description: 'Wrong shape',
        isDistractor: true,
      },
      {
        id: 'blue-wrong-minaret',
        name: 'Thick Minaret',
        description: 'Wrong style for Blue Mosque',
        isDistractor: true,
      },
      {
        id: 'blue-flat-roof',
        name: 'Flat Roof',
        description: "Doesn't belong on Blue Mosque",
        isDistractor: true,
      },
      {
        id: 'blue-extra-section',
        name: 'Modern Section',
        description: 'Wrong architectural style',
        isDistractor: true,
      },
    ],
  },
  {
    id: 4,
    name: 'Masjid al-Haram',
    nameArabic: 'المسجد الحرام',
    city: 'Makkah',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    introText:
      "This is Masjid al-Haram in Makkah — the holiest mosque in the world! In its center stands the Kaaba, which every Muslim faces during prayer. Millions of people visit it for Hajj every year. Let's build this incredible mosque!",
    completionFact:
      'Masjid al-Haram is the largest mosque in the world and can hold up to 4 million people during Hajj! The Kaaba has been rebuilt several times but has stood in the same spot for thousands of years.',
    totalPieces: 18,
    pieces: [
      {
        id: 'haram-kaaba',
        name: 'Kaaba',
        description:
          'The House of Allah — Muslims all around the world face toward it when they pray',
        isDistractor: false,
      },
      {
        id: 'haram-mataaf',
        name: 'Mataaf',
        description: 'The area around the Kaaba where pilgrims walk during Tawaf',
        isDistractor: false,
      },
      {
        id: 'haram-hajar',
        name: 'Hajar al-Aswad',
        description: 'The special black stone on the corner of the Kaaba',
        isDistractor: false,
      },
      {
        id: 'haram-wall-1',
        name: 'Arcaded Wall',
        description: 'The walls with beautiful arches',
        isDistractor: false,
      },
      {
        id: 'haram-wall-2',
        name: 'Arcaded Wall',
        description: 'The walls with beautiful arches',
        isDistractor: false,
      },
      {
        id: 'haram-wall-3',
        name: 'Arcaded Wall',
        description: 'The walls with beautiful arches',
        isDistractor: false,
      },
      {
        id: 'haram-wall-4',
        name: 'Arcaded Wall',
        description: 'The walls with beautiful arches',
        isDistractor: false,
      },
      {
        id: 'haram-minaret-1',
        name: 'Minaret',
        description: 'Masjid al-Haram has the most minarets of any mosque',
        isDistractor: false,
      },
      {
        id: 'haram-minaret-2',
        name: 'Minaret',
        description: 'Masjid al-Haram has the most minarets of any mosque',
        isDistractor: false,
      },
      {
        id: 'haram-minaret-3',
        name: 'Minaret',
        description: 'Masjid al-Haram has the most minarets of any mosque',
        isDistractor: false,
      },
      {
        id: 'haram-minaret-4',
        name: 'Minaret',
        description: 'Masjid al-Haram has the most minarets of any mosque',
        isDistractor: false,
      },
      {
        id: 'haram-gate-1',
        name: 'Gate',
        description: 'There are many gates, each with a special name',
        isDistractor: false,
      },
      {
        id: 'haram-gate-2',
        name: 'Gate',
        description: 'There are many gates, each with a special name',
        isDistractor: false,
      },
      {
        id: 'haram-courtyard-1',
        name: 'Courtyard Section',
        description: 'Part of the vast courtyard',
        isDistractor: false,
      },
      {
        id: 'haram-courtyard-2',
        name: 'Courtyard Section',
        description: 'Part of the vast courtyard',
        isDistractor: false,
      },
      {
        id: 'haram-gallery-1',
        name: 'Upper Gallery',
        description: 'The upper level for more worshippers',
        isDistractor: false,
      },
      {
        id: 'haram-gallery-2',
        name: 'Upper Gallery',
        description: 'The upper level for more worshippers',
        isDistractor: false,
      },
      {
        id: 'haram-base',
        name: 'Foundation',
        description: 'The base of the mosque',
        isDistractor: false,
      },
      // Distractors
      {
        id: 'haram-wrong-gate',
        name: 'Modern Gate',
        description: 'Wrong style',
        isDistractor: true,
      },
      {
        id: 'haram-wrong-dome',
        name: 'Large Dome',
        description: "Doesn't belong here",
        isDistractor: true,
      },
      {
        id: 'haram-wrong-tower',
        name: 'Clock Tower',
        description: 'Not part of the mosque itself',
        isDistractor: true,
      },
      {
        id: 'haram-wrong-minaret',
        name: 'Short Minaret',
        description: 'Wrong style',
        isDistractor: true,
      },
      {
        id: 'haram-random-wall',
        name: 'Plain Wall',
        description: "Doesn't match the architecture",
        isDistractor: true,
      },
      {
        id: 'haram-extra-section',
        name: 'Extra Building',
        description: 'Not part of the main mosque',
        isDistractor: true,
      },
    ],
  },
  {
    id: 5,
    name: 'Al-Aqsa Compound',
    nameArabic: 'المسجد الأقصى',
    city: 'Jerusalem',
    country: 'Palestine',
    flag: '🇵🇸',
    introText:
      'This is the blessed Al-Aqsa compound in Jerusalem — one of the three holiest sites in Islam. It has two famous buildings: the silver-domed Al-Aqsa Mosque and the golden Dome of the Rock. This is where Prophet Muhammad ﷺ was taken on the Night Journey (Al-Isra wal-Mi\'raj). This is the biggest challenge — are you ready?',
    completionFact:
      'Al-Aqsa was the first direction (Qibla) that Muslims faced during prayer before it was changed to Makkah. Prophet Muhammad ﷺ traveled here miraculously in one night during Al-Isra wal-Mi\'raj!',
    totalPieces: 25,
    pieces: [
      // Dome of the Rock
      {
        id: 'aqsa-golden-dome',
        name: 'Golden Dome',
        description:
          "The Dome of the Rock — its golden dome is one of the most famous in the world",
        isDistractor: false,
      },
      {
        id: 'aqsa-octagonal-base',
        name: 'Octagonal Base',
        description: 'The Dome of the Rock has 8 sides — an octagon!',
        isDistractor: false,
      },
      {
        id: 'aqsa-rock-arcade',
        name: 'Arched Columns',
        description: 'Beautiful columns supporting the structure',
        isDistractor: false,
      },
      {
        id: 'aqsa-rock-platform',
        name: 'Raised Platform',
        description: 'The elevated platform where the Dome stands',
        isDistractor: false,
      },
      // Al-Aqsa Mosque
      {
        id: 'aqsa-silver-dome',
        name: 'Silver Dome',
        description: 'The main Al-Aqsa mosque has a silver/grey dome, not golden',
        isDistractor: false,
      },
      {
        id: 'aqsa-mosque-structure',
        name: 'Mosque Building',
        description: 'The main prayer hall of Al-Aqsa',
        isDistractor: false,
      },
      {
        id: 'aqsa-mosque-facade',
        name: 'Arched Facade',
        description: 'The front of Al-Aqsa Mosque with beautiful arches',
        isDistractor: false,
      },
      {
        id: 'aqsa-qibla-wall',
        name: 'Qibla Wall',
        description: 'Al-Aqsa was the first Qibla — Muslims first prayed facing here',
        isDistractor: false,
      },
      // Compound elements
      {
        id: 'aqsa-wall-1',
        name: 'Compound Wall',
        description: 'The walls surrounding the holy compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-wall-2',
        name: 'Compound Wall',
        description: 'The walls surrounding the holy compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-wall-3',
        name: 'Compound Wall',
        description: 'The walls surrounding the holy compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-wall-4',
        name: 'Compound Wall',
        description: 'The walls surrounding the holy compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-qanatir-1',
        name: 'Qanatir',
        description: 'These arched gateways lead up to the raised platform',
        isDistractor: false,
      },
      {
        id: 'aqsa-qanatir-2',
        name: 'Qanatir',
        description: 'These arched gateways lead up to the raised platform',
        isDistractor: false,
      },
      {
        id: 'aqsa-minaret-1',
        name: 'Minaret',
        description: 'The call to prayer echoes from here',
        isDistractor: false,
      },
      {
        id: 'aqsa-minaret-2',
        name: 'Minaret',
        description: 'The call to prayer echoes from here',
        isDistractor: false,
      },
      {
        id: 'aqsa-minaret-3',
        name: 'Minaret',
        description: 'The call to prayer echoes from here',
        isDistractor: false,
      },
      {
        id: 'aqsa-minaret-4',
        name: 'Minaret',
        description: 'The call to prayer echoes from here',
        isDistractor: false,
      },
      {
        id: 'aqsa-gate-1',
        name: 'Gate',
        description: 'One of the many gates to the compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-gate-2',
        name: 'Gate',
        description: 'One of the many gates to the compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-stairs-1',
        name: 'Staircase',
        description: 'Steps leading to the platform',
        isDistractor: false,
      },
      {
        id: 'aqsa-stairs-2',
        name: 'Staircase',
        description: 'Steps leading to the platform',
        isDistractor: false,
      },
      {
        id: 'aqsa-courtyard-1',
        name: 'Courtyard',
        description: 'The open space of the compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-courtyard-2',
        name: 'Courtyard',
        description: 'The open space of the compound',
        isDistractor: false,
      },
      {
        id: 'aqsa-trees',
        name: 'Olive Trees',
        description: 'Ancient trees in the compound',
        isDistractor: false,
      },
      // Distractors
      {
        id: 'aqsa-wrong-gold',
        name: 'Wrong Golden Dome',
        description: 'Wrong placement - gold dome goes on Dome of the Rock only',
        isDistractor: true,
      },
      {
        id: 'aqsa-wrong-silver',
        name: 'Wrong Silver Dome',
        description: 'Wrong size',
        isDistractor: true,
      },
      {
        id: 'aqsa-wrong-wall-1',
        name: 'Modern Wall',
        description: 'Wrong style',
        isDistractor: true,
      },
      {
        id: 'aqsa-wrong-wall-2',
        name: 'Brick Wall',
        description: 'Wrong material',
        isDistractor: true,
      },
      {
        id: 'aqsa-wrong-structure',
        name: 'Extra Building',
        description: "Doesn't belong in the compound",
        isDistractor: true,
      },
      {
        id: 'aqsa-wrong-gate',
        name: 'Iron Gate',
        description: 'Wrong style of gate',
        isDistractor: true,
      },
      {
        id: 'aqsa-wrong-minaret',
        name: 'Tall Minaret',
        description: 'Wrong style for Al-Aqsa',
        isDistractor: true,
      },
      {
        id: 'aqsa-extra-dome',
        name: 'Blue Dome',
        description: 'Wrong color',
        isDistractor: true,
      },
    ],
  },
];

// Helper to get level by ID
export const getLevelById = (id) => levels.find((level) => level.id === id);

// Get correct pieces for a level (excluding distractors)
export const getCorrectPieces = (levelId) => {
  const level = getLevelById(levelId);
  return level?.pieces.filter((piece) => !piece.isDistractor) || [];
};

// Get all pieces for a level (including distractors, shuffled)
export const getAllPieces = (levelId) => {
  const level = getLevelById(levelId);
  if (!level) return [];
  // Shuffle pieces
  return [...level.pieces].sort(() => Math.random() - 0.5);
};
