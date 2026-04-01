# Mosque Builder — Puzzle Game for Muslim Kids (Ages 5–8)

## Prompt for Claude Code

Build a **detailed, interactive wireframe/prototype** of a puzzle game called **"Mosque Builder"** using **React**. Use as many existing libraries as possible instead of building custom solutions. The prototype should be fully functional in the browser and demonstrate the complete game flow across 5 levels.

---

## Game Concept

A drag-and-drop assembly puzzle where kids see a **shadow/silhouette** of a famous real-world mosque on screen. Below the silhouette, a **tray of architectural pieces** is displayed — some correct, some distractors. The child drags the correct pieces onto the silhouette to build the mosque. When all pieces are correctly placed, the mosque **fills with color**, a **fun fact + learning card** appears, and the **next level unlocks**.

---

## Target Audience

- **Age group:** 5–8 years (early learners)
- **Design principles:**
  - Big, chunky, easy-to-tap/drag pieces (mobile-friendly sizes)
  - Bright, warm colors — greens, golds, whites, blues, Islamic geometric patterns
  - No timers, no pressure, no harsh failure states
  - Encouraging feedback on every action ("Mashallah!", "Great job!", "Try again!" on wrong picks)
  - Locked levels should show a blurry/greyed preview to build curiosity

---

## Tech Stack & Libraries to Use

- **React** (functional components, hooks)
- **react-dnd** or **@dnd-kit/core** — for drag-and-drop mechanics (prefer @dnd-kit as it's more modern and touch-friendly)
- **framer-motion** — for animations (piece snapping, mosque lighting up, transitions between screens)
- **react-confetti** or similar — for celebration effects on level completion
- **zustand** or **React Context** — for game state management (current level, completed levels, unlocked levels, stars earned)
- **lucide-react** or **react-icons** — for UI icons (lock icon on levels, stars, arrows, etc.)
- **tailwindcss** — for styling
- **react-router-dom** — for navigation between screens (home, level select, gameplay, completion)
- Use **SVG-based mosque illustrations** — each mosque and its pieces should be SVG so they scale cleanly and can be colored/animated
- **howler.js** or **use-sound** — for sound effects (optional but nice-to-have: snap sound, completion sound, wrong piece sound)

---

## Game Screens & Flow

### Screen 1: Home / Welcome Screen
- Game title: **"Mosque Builder"** with Islamic-themed decorative elements
- A large **"Start Building!"** button
- A small **"Architect's Notebook"** button (collection of learned facts)
- Warm, inviting design — maybe a skyline of mosque silhouettes in the background

### Screen 2: Level Select Screen
- Show **5 level cards** in a horizontal or grid layout
- Each card shows:
  - A small preview/thumbnail of the mosque
  - Mosque name + city/country + country flag emoji
  - Star rating (0-3 stars based on performance — 3 stars = no wrong picks, 2 stars = 1-2 wrong, 1 star = 3+ wrong)
  - **Lock icon** on levels not yet unlocked (levels unlock sequentially)
- Level 1 is unlocked by default; others unlock only after completing the previous level

### Screen 3: Pre-Level Intro Screen (Storybook Page)
- Before each puzzle, show a **brief, warm, storybook-style intro**
- Mosque image/illustration on top
- 2–3 sentences of age-appropriate historical context (see level details below)
- A **"Let's Build!"** button to start the puzzle

### Screen 4: Gameplay Screen (Core Puzzle)
- **Top area:** The mosque **silhouette/shadow** (grey, semi-transparent SVG outline) showing where pieces need to go. Each drop zone within the silhouette should have a subtle dotted outline or glow to hint at piece placement
- **Bottom area:** A scrollable/wrapping **piece tray** with all available pieces (correct pieces + distractor pieces)
- **Piece behavior:**
  - Each piece is an SVG element that can be **dragged** from the tray
  - When a piece is dragged over the **correct drop zone**, the zone highlights (green glow)
  - When dropped correctly: piece **snaps into place** with a smooth animation, a small particle/sparkle effect plays, and encouraging text appears briefly ("Mashallah!", "Beautiful!", "Perfect!")
  - When dropped incorrectly: piece **gently bounces back** to the tray with a soft shake animation and text like "Not quite, try again!"
  - **Distractor pieces:** These are similar-looking but wrong pieces (e.g., a pointed dome vs a round dome). When dragged to any zone, they bounce back with the same gentle feedback
- **Learning on tap:** When a child **taps/clicks a piece** (without dragging), show a **tooltip/popover** with:
  - The piece name (e.g., "Dome", "Minaret", "Mihrab")
  - A one-line kid-friendly description (e.g., "Minaret — The tall tower where the Adhan is called!")
- **Progress indicator:** Show how many pieces are placed vs total needed (e.g., "3 / 8 pieces placed" with a simple progress bar)
- **Top bar:** Level name, a back/home button, and the star tracker

### Screen 5: Level Completion Screen
- The completed mosque transitions from silhouette to **full color with a glow/shine animation**
- **Celebration effects** — confetti, sparkles, or stars raining down
- Display **"Mashallah! You built [Mosque Name]!"**
- Show the **fun fact card** with 1–2 interesting facts about the mosque
- Show **stars earned** (1–3 based on wrong attempts)
- Two buttons: **"Next Level →"** (if not the last level) and **"Level Select"**

### Screen 6: Architect's Notebook (Collection/Gallery)
- A scrollable gallery of **all completed mosques** displayed as beautiful cards
- Each card shows:
  - The completed mosque illustration (in color)
  - Mosque name, city, country, flag
  - The fun fact they unlocked
  - A labeled diagram showing the architectural parts they learned (dome, minaret, mihrab, etc.)
- Mosques not yet completed show as **locked/greyed cards**
- This acts as a **progress tracker and learning reference**

---

## The 5 Levels — Detailed Specifications

### Level 1: Masjid al-Nabawi (المسجد النبوي) — Medina, Saudi Arabia 🇸🇦
- **Pieces needed:** 7–8 (dome, green dome, 2 minarets, main wall/facade, entrance arch, base/platform, courtyard section)
- **Distractor pieces:** 2–3 (wrong dome shape, extra minaret in different style, a window that doesn't belong)
- **Total pieces in tray:** ~10–11
- **Key learning:** Basic mosque parts — dome, minaret, entrance, walls
- **Piece labels to teach:**
  - Dome → "The rounded roof of the mosque"
  - Green Dome → "The special green dome above where Prophet Muhammad ﷺ rests"
  - Minaret → "The tall tower where the Muazzin calls the Adhan"
  - Entrance/Arch → "The doorway that welcomes everyone to pray"
- **Intro text:** "This is Masjid al-Nabawi in Medina. Prophet Muhammad ﷺ and his companions built it with their own hands. It's one of the most beloved mosques in the world. Let's build it together!"
- **Completion fun fact:** "Masjid al-Nabawi was first built using palm tree trunks and mud. Today it can hold over 1 million people!"

### Level 2: Faisal Mosque — Islamabad, Pakistan 🇵🇰
- **Pieces needed:** 10–12 (triangular main structure/tent shape, 4 tall minarets, base platform, entrance steps, courtyard, interior prayer hall section, decorative triangular panels)
- **Distractor pieces:** 3–4 (round dome — wrong shape for this mosque, short minarets, traditional arch — doesn't fit this design)
- **Total pieces in tray:** ~14–16
- **Key learning:** Mosques don't all look the same — Faisal Mosque has NO traditional dome, it's shaped like a desert tent
- **Piece labels to teach:**
  - Tent Structure → "Shaped like a Bedouin tent — not all mosques have round domes!"
  - Tall Minarets → "These are the tallest minarets in South Asia"
  - Courtyard → "The open area where people gather before prayer"
- **Intro text:** "This is Faisal Mosque in Islamabad, Pakistan. It looks like a giant tent in the mountains! A Turkish architect named Vedat Dalokay designed it. It's very different from other mosques — let's see why!"
- **Completion fun fact:** "Faisal Mosque doesn't have a traditional dome! Its unique tent shape was inspired by a Bedouin tent, and it sits at the foot of the beautiful Margalla Hills."

### Level 3: Sultan Ahmed Mosque (Blue Mosque) — Istanbul, Turkey 🇹🇷
- **Pieces needed:** 14–16 (1 large central dome, 4 semi-domes/half-domes cascading, 6 minarets, main structure walls, entrance courtyard, arched windows, base/platform, small decorative domes)
- **Distractor pieces:** 4–5 (domes of wrong sizes, minarets of wrong style, flat roof sections)
- **Total pieces in tray:** ~18–21
- **Key learning:** Multiple domes and symmetry, cascading dome architecture, what makes it "blue"
- **Piece labels to teach:**
  - Central Dome → "The biggest dome sits right in the middle"
  - Semi-Domes → "These half-domes support the big dome and create a cascade"
  - 6 Minarets → "Most mosques have 2 or 4 minarets — this one has 6!"
  - Arched Windows → "Over 200 windows let light pour inside"
- **Intro text:** "Welcome to the Blue Mosque in Istanbul, Turkey! It's called 'Blue' because the inside is decorated with over 20,000 beautiful blue tiles. It also has 6 minarets, which is very special. Ready to build?"
- **Completion fun fact:** "The Blue Mosque has more than 20,000 handmade blue tiles inside! When it was built with 6 minarets, it caused surprise because only Masjid al-Haram had that many at the time."

### Level 4: Masjid al-Haram (المسجد الحرام) — Makkah, Saudi Arabia 🇸🇦
- **Pieces needed:** 18–20 (Kaaba in center, Mataaf/Tawaf circle area, multiple arcaded walls/sections forming the rectangle, multiple minarets (9 total — use 4-6 for simplicity), entrance gates, courtyard sections, upper gallery/roof sections, Hajar al-Aswad marker on Kaaba)
- **Distractor pieces:** 5–6 (wrong gate styles, domes that don't belong, random towers)
- **Total pieces in tray:** ~24–26
- **Key learning:** The Kaaba, Tawaf, Qibla direction, Hajj
- **Piece labels to teach:**
  - Kaaba → "The House of Allah — Muslims all around the world face toward it when they pray"
  - Mataaf → "The area around the Kaaba where pilgrims walk during Tawaf"
  - Minarets → "Masjid al-Haram has the most minarets of any mosque"
  - Gates → "There are many gates, each with a special name"
  - Hajar al-Aswad → "The special black stone on the corner of the Kaaba"
- **Intro text:** "This is Masjid al-Haram in Makkah — the holiest mosque in the world! In its center stands the Kaaba, which every Muslim faces during prayer. Millions of people visit it for Hajj every year. Let's build this incredible mosque!"
- **Completion fun fact:** "Masjid al-Haram is the largest mosque in the world and can hold up to 4 million people during Hajj! The Kaaba has been rebuilt several times but has stood in the same spot for thousands of years."

### Level 5: Masjid al-Aqsa (المسجد الأقصى) & Dome of the Rock — Jerusalem, Palestine 🇵🇸
- **Pieces needed:** 25–30 (Dome of the Rock: golden dome + octagonal base + arched columns/arcade + platform; Al-Aqsa Mosque: silver/lead dome + rectangular structure + arched facade; shared compound walls, Qibli Mosque section, staircases/qanatir (arched gates to platform), trees/courtyard elements, multiple arched windows, minarets (4), gates)
- **Distractor pieces:** 6–8 (wrong dome colors — gold dome on wrong building, wrong wall shapes, extra structures)
- **Total pieces in tray:** ~33–38
- **Key learning:** The compound contains TWO major structures, Al-Isra wal-Mi'raj, importance as the first Qibla
- **Piece labels to teach:**
  - Golden Dome → "The Dome of the Rock — its golden dome is one of the most famous in the world"
  - Silver Dome → "The main Al-Aqsa mosque has a silver/grey dome, not golden"
  - Octagonal Base → "The Dome of the Rock has 8 sides — an octagon!"
  - Qibla Wall → "Al-Aqsa was the first Qibla — Muslims first prayed facing here"
  - Qanatir → "These arched gateways lead up to the raised platform"
- **Intro text:** "This is the blessed Al-Aqsa compound in Jerusalem — one of the three holiest sites in Islam. It has two famous buildings: the silver-domed Al-Aqsa Mosque and the golden Dome of the Rock. This is where Prophet Muhammad ﷺ was taken on the Night Journey (Al-Isra wal-Mi'raj). This is the biggest challenge — are you ready?"
- **Completion fun fact:** "Al-Aqsa was the first direction (Qibla) that Muslims faced during prayer before it was changed to Makkah. Prophet Muhammad ﷺ traveled here miraculously in one night during Al-Isra wal-Mi'raj!"

---

## SVG Mosque Design Guidelines

Since we're creating SVGs for each mosque and its pieces:

- Design each mosque as a **complete SVG illustration** first, then **split it into individual piece SVGs** that fit together like a puzzle
- Use a **consistent art style** across all 5 mosques — flat design, clean geometric shapes, warm color palette
- Each piece should have a **clear, recognizable shape** even when separated from the whole
- The **silhouette version** is the same SVG but filled with a single grey/shadow color
- Pieces should be **generous in size** — minimum 60x60px touch target for mobile friendliness
- Color palette: Islamic greens (#2D8B4E, #1B5E32), golds (#D4A843, #F5D06C), whites, sky blues (#87CEEB), warm greys for silhouettes
- Add subtle **Islamic geometric patterns** as decorative elements on borders and backgrounds (not on the puzzle pieces themselves to avoid visual clutter)

---

## State Management

Track the following in global state (zustand or Context):

```
{
  currentLevel: 1,
  unlockedLevels: [1],         // levels the player can access
  completedLevels: {},          // { levelId: { stars: 3, wrongAttempts: 0 } }
  currentPuzzle: {
    placedPieces: [],           // IDs of correctly placed pieces
    wrongAttempts: 0,           // count of wrong drops in current level
  },
  notebook: {                   // Architect's Notebook data
    learnedParts: [],           // architectural terms learned
    factsUnlocked: [],          // fun facts collected
  }
}
```

---

## Star Rating Logic

- **3 Stars:** 0 wrong attempts (perfect!)
- **2 Stars:** 1–2 wrong attempts
- **1 Star:** 3+ wrong attempts
- Stars display on the level select screen and on the completion screen

---

## Animation & Feedback Specifications

- **Correct piece placement:** Smooth spring animation snapping into position (framer-motion spring transition), brief sparkle/glow effect on the placed piece, small encouraging text fades in and out ("Mashallah!", "Beautiful!", "Well done!")
- **Wrong piece drop:** Gentle shake animation + piece slides back to tray, text: "Not quite, try again!"
- **Distractor piece:** Same as wrong piece behavior
- **Level completion:** All pieces glow, mosque transitions from grey to full color (color fill animation sweeping across the SVG), confetti burst, stars animate in one by one
- **Level unlock:** Lock icon breaks/falls away, card brightens
- **Screen transitions:** Smooth page transitions (slide or fade)

---

## Responsive Design

- Design **mobile-first** (portrait orientation)
- The puzzle area and piece tray should work well on tablet and phone screens
- Pieces should be large enough for small fingers
- The piece tray should be scrollable horizontally if pieces overflow

---

## Important Notes

- This is a **prototype/wireframe** — focus on functional game mechanics and flow over pixel-perfect art
- For the mosque SVGs in the prototype, use **simplified geometric representations** — they don't need to be photorealistic, just recognizable
- Every interaction should feel **gentle, encouraging, and fun** — no negative feedback, no fail states, no game-overs
- The overall tone is warm, educational, and celebratory
- Use **Islamic design sensibilities** in the UI — geometric patterns, arches in UI frames, crescent moon motifs — but keep it clean and not cluttered
- All Arabic text should be properly formatted with right-to-left support where shown
- The prototype should work in a standard web browser with no backend required
