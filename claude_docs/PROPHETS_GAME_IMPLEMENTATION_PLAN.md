Key transformations made:

1. Act descriptions - Now engaging and inviting
   - Before: "Nuh ﷺ receives the message from Allah and begins his mission."
   - After: "Let's meet Prophet Nuh! Allah chose him for a very special job."
2. Level stories - Direct address to kids
   - Before: "Introduce Nuh ﷺ to the child — who he was, his people..."
   - After: "Meet Nuh! He was a very kind and patient man who lived a long, long time ago."
3. Intro texts - Exciting and inviting
   - Before: "When Allah speaks to His messenger, it is a moment of great honor..."
   - After: "Imagine hearing a message from Allah! That's what happened to Nuh."
4. Game descriptions - Interactive instructions
   - Before: "Drag items into two categories: needed for the Ark vs. leave behind."
   - After: "Help Nuh pack! Drag the things he needs to one side, and leave the rest behind."
5. Lessons - Simple, direct takeaways
   - Before: "Obedience to Allah — Nuh ﷺ accepted the mission immediately, with full trust."
   - After: "When Allah tells us to do something, we should listen right away — just like Nuh did!"
6. Prophet meta description - Welcoming invitation
   - Before: "The story of Prophet Nuh ﷺ — 950 years of patience, the building of the Ark..."
   - After: "Join Prophet Nuh on his amazing adventure! Learn about his 950 years of patience..."

All 23 game descriptions, 11 level stories, 5 act descriptions, and all lesson texts are now written from a kid's perspective with simple vocabulary, direct engagement ("you", "we",
"let's"), and an exciting, story-like tone.




# Prophets Quest Implementation Plan - Prophet Nuh (Noah)


This document contains step-by-step prompts for implementing the Prophet Stories game mode, starting with Prophet Nuh. Each step is designed to be completed in a single session.

---

## Overview

**Current State**: Mosque Builder game with level selection and gameplay
**Target State**: Two game modes - Mosque Builder + Prophet Stories, with Prophet Nuh's complete journey (11 levels, 23 mini-games)

---

## PHASE 1: APP STRUCTURE & NAVIGATION

### Step 1.1: Create Game Mode Selection Screen

```
PROMPT:
Create a new GameModeScreen that will be the first screen users see. It should offer two choices:

1. "Mosque Builder" - with a mosque icon/illustration
2. "Prophet Stories" - with a book/scroll icon/illustration

Design requirements:
- Kid-friendly, colorful design matching the existing HomeScreen style
- Use motion animations from framer-motion
- Each option should be a large, tappable card with an illustration and title
- Mosque Builder navigates to the existing HomeScreen (/home)
- Prophet Stories navigates to a new /prophets route

Update the routing:
- "/" should now show GameModeScreen
- "/home" should show the existing HomeScreen (Mosque Builder)
- Create placeholder for "/prophets" route

Keep the same visual style (Islamic geometric patterns, sky gradient background, decorative elements).
```

---

### Step 1.2: Create Prophet Selection Screen

```
PROMPT:
Create a ProphetsListScreen that shows a grid/list of prophets. For now, only show 5-6 prophets:

1. Prophet Nuh (Noah) - UNLOCKED
2. Prophet Ibrahim (Abraham) - LOCKED
3. Prophet Musa (Moses) - LOCKED
4. Prophet Yusuf (Joseph) - LOCKED
5. Prophet Isa (Jesus) - LOCKED
6. Prophet Muhammad (PBUH) - LOCKED (coming soon badge)

Design requirements:
- Each prophet shown as a card with:
  - An illustrated portrait placeholder (use a silhouette or simple icon for now)
  - Name in English and Arabic
  - A brief tagline (e.g., "The Ark Builder", "The Friend of Allah")
  - Lock icon overlay for locked prophets
  - Progress indicator for unlocked ones (e.g., "3/11 levels completed")
- Locked cards should be visually dimmed with a padlock
- Tapping unlocked prophet goes to their journey screen (/prophet/:prophetId)
- Back button to return to game mode selection

Create route: /prophets
Create placeholder route: /prophet/:prophetId
```

---

### Step 1.3: Create Prophet Journey Map Screen (Nuh)

```
PROMPT:
Create a ProphetJourneyScreen for Prophet Nuh. This is a vertical scrolling "journey map" showing all 11 levels organized in 5 acts.

Design requirements:
- A winding path/road visual connecting levels (like a board game map)
- Each level is a circular node on the path
- Levels are grouped by acts with act headers:
  - Act 1: The Call (Levels 1-2)
  - Act 2: The Preaching (Levels 3-4)
  - Act 3: Building the Ark (Levels 5-7)
  - Act 4: The Flood (Levels 8-9)
  - Act 5: New Beginning (Levels 10-11)

Level node states:
- Completed: Gold/green with checkmark, number visible
- Current (unlocked): Glowing, pulsing animation, larger
- Locked: Grey, lock icon

Level data to display (from the design doc):
1. "Who is Nuh?" - 2 mini-games
2. "Allah's Command" - 1 mini-game
3. "Calling the People" - 2 mini-games
4. "The Mockery" - 1 mini-game
5. "Allah's Blueprint" - 2 mini-games
6. "Constructing the Ark" - 2 mini-games
7. "Gathering the Animals" - 4 mini-games
8. "Board the Ark!" - 2 mini-games
9. "The Great Flood" - 2 mini-games
10. "The Dove & the Waiting" - 2 mini-games
11. "Land! A New Beginning" - 2 mini-games

Tapping a level opens the level intro screen.
Store progress in zustand store (create prophetsStore.js).
```

---

## PHASE 2: DATA STRUCTURES & STATE MANAGEMENT

### Step 2.1: Create Prophet Nuh Data Structure

```
PROMPT:
Create the complete data structure for Prophet Nuh's journey in a new file: src/data/prophets/nuh.js

The structure should include all 11 levels with their mini-games. Each level needs:
- id, title, story description, act number, act name
- Array of mini-games, each with:
  - id, type (quiz, sequence, choice, memory, puzzle, action, build, runner, maze, hidden, sort, color)
  - title, description
  - lesson (the learning takeaway)
  - gameConfig object (specific configuration for that game type)

Use the detailed specifications from claude_docs/nuh-game-design.html for content.

Export the data structure and also create a helper file src/data/prophets/index.js that exports all prophets (just Nuh for now).
```

---

### Step 2.2: Create Prophets Progress Store

```
PROMPT:
Create a zustand store for managing prophet game progress: src/store/prophetsStore.js

Store should manage:
- unlockedProphets: ['nuh'] (array of prophet IDs)
- prophetProgress: {
    nuh: {
      currentLevel: 1,
      completedLevels: [],
      levelProgress: {
        1: { completedGames: [], currentGame: 0 }
      },
      collectedItems: [], // portrait cards, badges, etc.
      totalStars: 0
    }
  }

Actions:
- completeGame(prophetId, levelId, gameId, stars)
- completeLevel(prophetId, levelId)
- unlockNextLevel(prophetId)
- unlockProphet(prophetId)
- addCollectedItem(prophetId, item)

Persist to localStorage.

Update src/store/index.js to export both stores.
```

---

## PHASE 3: MINI-GAME FRAMEWORK

### Step 3.1: Create Mini-Game Container & Base Components

```
PROMPT:
Create a reusable mini-game framework with these components:

1. MiniGameContainer (src/components/prophets/MiniGameContainer.jsx)
   - Wrapper for all mini-games
   - Shows game title, instructions, progress indicator
   - Has consistent header with back button, pause button
   - Handles completion state and transitions
   - Passes onComplete callback to game components

2. LevelIntroScreen (src/screens/prophets/LevelIntroScreen.jsx)
   - Shows level story/intro before games begin
   - Animated narrated panels that advance on tap
   - "Start Level" button
   - Route: /prophet/:prophetId/level/:levelId/intro

3. LevelCompleteScreen (src/screens/prophets/LevelCompleteScreen.jsx)
   - Shows when all games in a level are complete
   - Displays lesson learned, stars earned
   - "Continue Journey" button
   - Route: /prophet/:prophetId/level/:levelId/complete

4. GameScreen wrapper (src/screens/prophets/GameScreen.jsx)
   - Loads the appropriate mini-game component based on game type
   - Route: /prophet/:prophetId/level/:levelId/game/:gameId

Update App.js with these new routes.
```

---

### Step 3.2: Create Quiz Game Component

```
PROMPT:
Create a reusable QuizGame component (src/components/prophets/games/QuizGame.jsx)

Props:
- questions: Array of { question, type: 'trueFalse' | 'multipleChoice', options?, answer }
- onComplete: (score, totalPossible) => void
- title: string

Features:
- Shows one question at a time
- True/False questions: Two large buttons
- Multiple choice: 3-4 option buttons
- Visual feedback on answer (green flash for correct, gentle red for incorrect)
- Brief explanation shown after each answer
- Progress bar showing questions completed
- Final score with star rating (1-3 stars based on performance)
- Kid-friendly animations

This will be used in:
- Level 1, Game 2: "Who was Nuh?" quiz
- Level 11, Game 2: Final quiz
```

---

### Step 3.3: Create Story Choice Game Component

```
PROMPT:
Create a StoryChoiceGame component (src/components/prophets/games/StoryChoiceGame.jsx)

Props:
- panels: Array of { text, background, choices?: Array<{label, consequence}> }
- onComplete: (choicesMade) => void
- title: string

Features:
- Full-screen illustrated panels (background image/color)
- Narrated text that appears with typing animation
- Tap to advance to next panel
- When choices array exists, show 2-3 choice buttons
- Each choice shows its consequence as a follow-up panel
- No wrong answers - all choices are valid with different reflections
- Final panel shows the lesson
- Gentle background music cue option

This will be used in:
- Level 1, Game 1: "Meet Nuh"
- Level 3, Game 1: "How do you call them?"
- Level 4, Game 1: "How does Nuh respond?"
- Level 8, Game 2: "Nuh calls his son"
```

---

### Step 3.4: Create Sequence Game Component

```
PROMPT:
Create a SequenceGame component (src/components/prophets/games/SequenceGame.jsx)

Props:
- events: Array of { id, text, image }
- onComplete: (attempts) => void
- title: string

Features:
- Display shuffled event cards on one side
- Numbered slots (1, 2, 3...) on the other side
- Drag-and-drop using @dnd-kit/core (install if not present)
- Cards snap into slots
- Visual feedback: green glow for correct position
- If placed wrong, card bounces back with hint
- Progress bar fills as correct placements are made
- Celebration animation when complete
- Stars based on attempts (fewer retries = more stars)

This will be used in:
- Level 2, Game 1: "Arrange the command"
- Level 10, Game 2: "The story so far" (10 cards)
```

---

### Step 3.5: Create Memory/Flip Card Game Component

```
PROMPT:
Create a MemoryGame component (src/components/prophets/games/MemoryGame.jsx)

Props:
- pairs: Array of { id, name, image }
- onComplete: (moves, pairs) => void
- title: string

Features:
- Grid of face-down cards (4x4 for 8 pairs)
- Tap to flip card, reveals animal/item image
- Match two of the same to make a pair
- Matched pairs stay face up with a glow
- Mismatched cards flip back after 1 second
- Move counter
- When pair matched, show small "boarding" animation
- Stars based on move efficiency
- Celebration when all pairs found

This will be used in:
- Level 7, Game 1: "Match the animal pairs"
```

---

### Step 3.6: Create Hidden Object Game Component

```
PROMPT:
Create a HiddenObjectGame component (src/components/prophets/games/HiddenObjectGame.jsx)

Props:
- backgroundImage: string (scene illustration)
- targets: Array of { id, x, y, radius, name }
- onComplete: (timeRemaining, found) => void
- timeLimit: number (seconds)
- title: string
- hint: string (what to find)

Features:
- Large illustrated scene (SVG or image)
- Timer counting down
- Counter showing "Found X of Y"
- Tap detection within target hitboxes
- Found items glow/highlight and add to counter
- Optional hint button (shows one item briefly)
- Zoom/pan support for detailed scenes
- Stars based on time remaining

This will be used in:
- Level 3, Game 2: "Find the believers"
- Level 7, Game 3: "Find the animals!"
```

---

### Step 3.7: Create Sorting/Drag-Drop Game Component

```
PROMPT:
Create a SortingGame component (src/components/prophets/games/SortingGame.jsx)

Props:
- items: Array of { name, correct: boolean, fact?: string }
- categories: { correct: { name, color }, incorrect: { name, color } }
- onComplete: (correctCount, total) => void
- title: string

Features:
- Items displayed as draggable cards
- Two drop zones (baskets/boxes)
- Drag item to correct category
- Correct: green flash + optional fact popup
- Incorrect: item bounces back with gentle feedback
- Progress bar
- Stars based on accuracy

This will be used in:
- Level 5, Game 1: "What does an Ark need?"
- Level 7, Game 2: "Sort animals into pairs"
```

---

### Step 3.8: Create Action/Tapping Game Component

```
PROMPT:
Create a TapCollectGame component (src/components/prophets/games/TapCollectGame.jsx)

Props:
- items: Array of { type, image, isCorrect, spawnRate, speed }
- targetCount: number
- timeLimit: number
- onComplete: (collected, missed) => void
- title: string

Features:
- Items spawn at top and fall down
- Tap correct items to collect (+1 to score)
- Wrong items: tapping wastes time or -points
- Progress bar for collection goal
- Timer
- Speed increases gradually
- Visual/audio feedback on tap
- Stars based on efficiency

This will be used in:
- Level 5, Game 2: "Gather the wood!"
- Level 7, Game 4: "Round up the animals!"
```

---

### Step 3.9: Create Build/Assembly Game Component

```
PROMPT:
Create a BuilderGame component (src/components/prophets/games/BuilderGame.jsx)

Props:
- pieces: Array of { id, label, shape, targetX, targetY, targetW, targetH }
- outline: SVG path or image (ghost outline of final build)
- onComplete: (piecesPlaced, mockeryDismissed) => void
- title: string
- mockeryMessages?: Array<string> (optional speech bubbles to dismiss)

Features:
- Display Ark outline/silhouette
- Pieces panel on the side
- Drag pieces to match their position on outline
- Snap into place when close enough (within 40px)
- Satisfying snap sound/animation
- Occasional mockery speech bubbles pop up (tap X to dismiss)
- Progress indicator
- Stars based on placement accuracy

This will be used in:
- Level 6, Game 1: "Build the Ark"
- Level 6, Game 2: "Fit the Ark parts" (simpler version)
```

---

### Step 3.10: Create Runner/Side-Scroller Game Component

```
PROMPT:
Create a RunnerGame component (src/components/prophets/games/RunnerGame.jsx)

Props:
- obstacles: Array of { type: 'jump' | 'duck', sprite }
- collectibles: Array of { type, sprite, points }
- distance: number (goal distance)
- onComplete: (collected, distance) => void
- title: string

Features:
- Character runs automatically from left
- Tap/hold to jump (avoid ground obstacles)
- Swipe down to duck (avoid high obstacles)
- Collect believers along the path (+1 counter)
- Background parallax scrolling (rain begins, ark gets closer)
- Distance meter filling up
- 3 hearts health (hit obstacle = -1 heart)
- Game over if hearts = 0 (retry)
- Stars based on collection and health remaining

This will be used in:
- Level 8, Game 1: "Rush to the Ark!"
```

---

### Step 3.11: Create Maze Navigation Game Component

```
PROMPT:
Create a MazeGame component (src/components/prophets/games/MazeGame.jsx)

Props:
- maze: 2D array (0 = path, 1 = wall/debris)
- start: { row, col }
- end: { row, col }
- theme: 'flood' | 'default'
- onComplete: (moves, timeSpent) => void
- title: string

Features:
- Top-down view of flood waters (for Ark theme)
- Ark icon as player
- Swipe or arrow buttons to move
- Move cell by cell with smooth animation
- Walls shown as debris/whirlpools
- Valid path has faint glow hint
- Move counter
- Timer
- Celebration when reaching exit
- Stars based on efficiency

This will be used in:
- Level 9, Game 1: "Navigate through the storm"
```

---

### Step 3.12: Create Wave/Reflex Game Component

```
PROMPT:
Create a WaveSurvivorGame component (src/components/prophets/games/WaveSurvivorGame.jsx)

Props:
- duration: number (seconds to survive)
- wavePatterns: Array of { timing, height: 'medium' | 'large' }
- onComplete: (healthRemaining, survived) => void
- title: string

Features:
- Ark displayed in center, bobbing on water
- Waves approach from right side
- Tap to tilt ark up (ride over wave)
- Timing matters: too early or late = damage
- 3 hearts health
- Wave rhythm patterns (predictable but faster)
- Timer showing survival time
- Survive full duration = win
- Health = 0 = retry
- Stars based on health remaining

This will be used in:
- Level 9, Game 2: "Ride the waves!"
```

---

### Step 3.13: Create Target/Aiming Game Component

```
PROMPT:
Create a AimLaunchGame component (src/components/prophets/games/AimLaunchGame.jsx)

Props:
- launcher: { x, y, sprite }
- target: { x, y, radius, sprite }
- projectile: { sprite }
- maxAttempts: number
- onComplete: (attemptsUsed, hit) => void
- title: string

Features:
- Touch and drag to aim (draw trajectory line)
- Release to launch
- Parabolic flight path (physics simulation)
- Target highlighted
- Multiple attempts allowed
- Success: projectile reaches target, celebration
- Miss: projectile falls, "try again" feedback
- Stars based on attempts (1st try = 3 stars, 2nd = 2, 3rd = 1)

This will be used in:
- Level 10, Game 1: "Send the dove"
```

---

### Step 3.14: Create Coloring Game Component

```
PROMPT:
Create a ColoringGame component (src/components/prophets/games/ColoringGame.jsx)

Props:
- illustration: SVG with named regions/paths
- palette: Array of color hex codes
- onComplete: (coloredRegions) => void
- title: string

Features:
- SVG illustration with distinct fillable regions
- Color palette at bottom (12 colors)
- Tap a region, then tap a color to fill
- Or: tap color first, then tap regions (paint bucket mode)
- Undo button (last fill)
- Reset button (clear all)
- "Done" button to save
- Saves colored image to gallery/localStorage
- Stars: automatic 3 stars (creative activity)

This will be used in:
- Level 11, Game 1: "Colour the new world"
```

---

## PHASE 4: IMPLEMENTING LEVELS (ACT 1 - THE CALL)

### Step 4.1: Implement Level 1 - "Who is Nuh?"

```
PROMPT:
Implement Level 1 of Prophet Nuh's journey: "Who is Nuh?"

This level has 2 games:

Game 1: "Meet Nuh" (Story Choice)
- Use StoryChoiceGame component
- 3 narrated panels introducing Nuh:
  Panel 1: "Long ago, in a land far from yours, lived a man named Nuh..."
  Panel 2: "His people had forgotten Allah and worshipped idols of stone..."
  Panel 3: "Allah chose Nuh to deliver a message. But why him?"
- Choice question: "What kind of person do you think Allah chooses as a prophet?"
  - "Someone rich and powerful"
  - "Someone patient and honest"
  - "Someone with a loud voice"
- All answers lead to reflection connecting to truth

Game 2: "Who was Nuh?" (Quiz)
- Use QuizGame component
- 3 true/false questions:
  1. "Nuh was a prophet of Allah" (true)
  2. "His people already believed in Allah" (false)
  3. "Nuh was chosen because of his patience" (true)
- Completing quiz unlocks portrait card

Create level assets:
- Background illustrations (can be placeholder gradients for now)
- Simple level intro animation

Lesson: "Prophets are chosen by Allah — they are patient, honest people who carry a message even when it is hard."
```

---

### Step 4.2: Implement Level 2 - "Allah's Command"

```
PROMPT:
Implement Level 2 of Prophet Nuh's journey: "Allah's Command"

This level has 1 game:

Game 1: "Arrange the command" (Sequence)
- Use SequenceGame component
- 5 illustrated event cards to arrange:
  1. "Allah speaks to Nuh"
  2. "Nuh listens carefully"
  3. "He understands his mission"
  4. "He accepts with full trust"
  5. "He prepares to call his people"
- Cards are shuffled, drag into correct numbered slots
- Progress line fills as each card is placed correctly

Create level intro:
- Brief narration about Allah revealing the mission to Nuh

Lesson: "Obedience to Allah — Nuh accepted the mission immediately, with full trust."
```

---

## PHASE 5: IMPLEMENTING LEVELS (ACT 2 - THE PREACHING)

### Step 5.1: Implement Level 3 - "Calling the People"

```
PROMPT:
Implement Level 3 of Prophet Nuh's journey: "Calling the People"

This level has 2 games:

Game 1: "How do you call them?" (Story Choice)
- Use StoryChoiceGame component
- Child plays as Nuh's helper
- 3 villagers appear one at a time:
  - The Merchant: approaches ["Publicly in the market", "Privately at his stall", "Through a friend"]
  - The Village Chief: approaches ["Directly and boldly", "With a gift first", "Ask for a meeting"]
  - The Elder: approaches ["Quietly at evening", "In the mosque", "Through his grandchildren"]
- Each choice shows a different reaction (no wrong answers)
- Final reflection connects to Quranic da'wah methods (Surah Nuh 71:5-9)

Game 2: "Find the believers" (Hidden Object)
- Use HiddenObjectGame component
- Busy village scene illustration
- 6-8 believers hidden with subtle warm glow
- Find all believers before time runs out (90 seconds)
- Each found believer "lights up"

Lesson: "Nuh called his people in every way he could — publicly, privately, gently. Da'wah requires creativity and patience."
```

---

### Step 5.2: Implement Level 4 - "The Mockery"

```
PROMPT:
Implement Level 4 of Prophet Nuh's journey: "The Mockery"

This level has 1 game:

Game 1: "How does Nuh respond?" (Story Choice with Sabr Meter)
- Extended StoryChoiceGame with a "Sabr Meter" (patience meter)
- 4 mockery events play out:
  - Event 1: Villagers laugh at Nuh in the marketplace
  - Event 2: The chief calls him crazy
  - Event 3: Children throw things
  - Event 4: Even friends turn away
- After each event, choose response:
  - "Get angry"
  - "Stay silent"
  - "Keep calling"
  - "Make du'a"
- Correct responses (keep calling, make du'a, stay patient) fill Sabr Meter
- Wrong responses show consequence but no penalty
- Full meter = level complete

Create Sabr Meter component - 4 stars that fill progressively.

Lesson: "Sabr (patience) is not passive — Nuh chose patience every single time, for 950 years."
```

---

## PHASE 6: IMPLEMENTING LEVELS (ACT 3 - BUILDING THE ARK)

### Step 6.1: Implement Level 5 - "Allah's Blueprint"

```
PROMPT:
Implement Level 5 of Prophet Nuh's journey: "Allah's Blueprint"

This level has 2 games:

Game 1: "What does an Ark need?" (Sorting)
- Use SortingGame component
- 12 items to sort:
  Correct: Strong wooden planks, Iron nails, Tar (pitch), Rope, Hammer, Saw
  Incorrect: Gold coins, Silk robes, Fine jewelry, Weapons, Perfumes, Wine
- Two baskets: "Needed for the Ark" vs "Leave behind"
- Correct sorts show brief facts about Ark construction
- Facts: "Allah told Nuh to use gopher wood", "Tar makes it waterproof", etc.

Game 2: "Gather the wood!" (Tap Collect)
- Use TapCollectGame component
- Items fall from top: logs, planks, nails, tools (correct) + trash, random objects (incorrect)
- Collect 20 correct items before 60 second timer
- Wrong items cost 2 seconds
- Progress bar fills with correct collection

Lesson: "Allah gave Nuh the knowledge of how to build — following the plan is an act of trust."
```

---

### Step 6.2: Implement Level 6 - "Constructing the Ark"

```
PROMPT:
Implement Level 6 of Prophet Nuh's journey: "Constructing the Ark"

This level has 2 games:

Game 1: "Build the Ark" (Builder - Main)
- Use BuilderGame component
- 15 Ark pieces: keel, hull sections, deck, mast, cabin, ramp, railings
- Ark outline shown as ghost/silhouette
- Drag pieces from side panel to correct positions
- Pieces snap when close enough
- After 8 pieces: mockery speech bubbles appear
  - "Why build a ship in the desert, you fool!"
  - "There's no water for miles!"
  - Tap X to dismiss each one
- Complete all 15 pieces to finish

Game 2: "Fit the Ark parts" (Builder - Simple, for younger kids)
- Simpler version with 6 geometric pieces
- Tangram-style fitting
- Tap piece to rotate 90°
- Ghost outline shows where pieces go
- No mockery messages (simpler experience)

Create Ark SVG assets:
- Outline/silhouette for ghost
- Individual piece shapes

Lesson: "Every single plank mattered. Nuh built with his hands and his trust in Allah."
```

---

### Step 6.3: Implement Level 7 - "Gathering the Animals"

```
PROMPT:
Implement Level 7 of Prophet Nuh's journey: "Gathering the Animals"

This level has 4 games (biggest level!):

Game 1: "Match the animal pairs" (Memory)
- Use MemoryGame component
- 8 animal pairs (16 cards): lion, elephant, camel, dove, horse, whale, eagle, deer
- When pair matched, show small "boarding Ark" animation
- Beautiful animal illustrations (can use emojis/icons as placeholders)

Game 2: "Sort animals into pairs" (Sorting)
- Modified SortingGame for pairing
- Male animals on left, females on right
- Drag matching pairs together
- Some tricky: peacock/peahen look different
- Correct pairs trigger boarding animation

Game 3: "Find the animals!" (Hidden Object)
- Use HiddenObjectGame component
- Landscape scene: jungle, desert, mountains, ocean areas
- 12 animals hidden throughout
- 90 second timer shown as "rising water" meter
- Hint button available (1 free hint)

Game 4: "Round up the animals!" (Tap Collect)
- Animals wander randomly on screen
- Tap to send them to Ark
- Animals move at different speeds (elephant slow, birds fast)
- Birds need 2 taps (call + direct)
- Collect 20 in 60 seconds
- Animals escaping off-screen = lost

Lesson: "Allah's mercy extended to all creatures — every animal was given protection."
```

---

## PHASE 7: IMPLEMENTING LEVELS (ACT 4 - THE FLOOD)

### Step 7.1: Implement Level 8 - "Board the Ark!"

```
PROMPT:
Implement Level 8 of Prophet Nuh's journey: "Board the Ark!"

This level has 2 games:

Game 1: "Rush to the Ark!" (Runner)
- Use RunnerGame component
- Character auto-runs right to left (or left to right)
- Rain begins falling, sky darkens
- Tap to jump over obstacles: rocks, fences, puddles
- Swipe down to duck under branches
- Collect scattered believers along path (+1 to counter)
- Ark visible in background, getting closer
- Distance meter: 0 → 1000
- 3 hearts health system
- Background parallax with intensifying storm

Game 2: "Nuh calls his son" (Emotional Story Choice)
- Special emotional StoryChoiceGame
- Illustrated scene: Nuh on Ark, son on hill
- Dialogue sequence:
  - Nuh: "O my son, come aboard with us!"
  - Son: "I will take refuge on a mountain..."
  - Nuh: "There is no protector today from Allah's decree..."
- Question: "How do you think Nuh felt?"
  - "Heartbroken but trusting Allah"
  - "Angry at his son"
  - "He gave up"
- All choices valid with reflection
- Show actual Quran verse (Surah Hud 11:42-43)
- No fail state - purely narrative

Lesson: "Even a prophet cannot guide those who close their hearts. Hidayah (guidance) belongs to Allah alone."
```

---

### Step 7.2: Implement Level 9 - "The Great Flood"

```
PROMPT:
Implement Level 9 of Prophet Nuh's journey: "The Great Flood"

This level has 2 games:

Game 1: "Navigate through the storm" (Maze)
- Use MazeGame component
- Top-down view of flood waters
- Ark as player icon
- Maze with debris, whirlpools as walls
- Suggested maze: 7x7 grid
- Swipe or arrow buttons to move
- Valid path has faint glow
- Whirlpools animate (spinning CSS)
- Reach exit to complete
- Storm visual effects (rain, lightning flashes)

Game 2: "Ride the waves!" (Wave Survivor)
- Use WaveSurvivorGame component
- Ark bobs vertically on screen
- Waves approach from right
- Tap to tilt Ark up (time it with waves)
- Too early/late = damage
- 3 hearts health
- Survive 60 seconds
- Waves come in patterns, speed increases
- Visual: stormy sky, massive waves

Lesson: "Allah protected those who trusted Him — the Ark sailed safely through what destroyed everything else."
```

---

## PHASE 8: IMPLEMENTING LEVELS (ACT 5 - NEW BEGINNING)

### Step 8.1: Implement Level 10 - "The Dove & the Waiting"

```
PROMPT:
Implement Level 10 of Prophet Nuh's journey: "The Dove & the Waiting"

This level has 2 games:

Game 1: "Send the dove" (Aim Launch)
- Use AimLaunchGame component
- Ark on left side, olive tree in distance (right side)
- Dove as projectile
- Touch and drag to draw trajectory
- Release to launch
- Parabolic physics (gravity = 9.8)
- Target: land on olive tree (40px radius)
- Multiple attempts allowed
- Success: dove returns with olive leaf animation
- Peaceful music/atmosphere

Game 2: "The story so far" (Sequence Review)
- Use SequenceGame component
- 10 illustrated event cards from entire story:
  1. Allah commands Nuh
  2. Nuh calls his people
  3. People mock and refuse
  4. Allah commands: build the Ark
  5. Nuh gathers materials
  6. The Ark is built
  7. Animals board in pairs
  8. The flood begins
  9. The Ark sails safely
  10. The dove returns with hope
- Horizontal scrolling timeline
- Complete timeline becomes part of "Prophet Map" collection

Lesson: "Even after the hardest storm, Allah sends signs of hope. The olive leaf is still a symbol of peace today."
```

---

### Step 8.2: Implement Level 11 - "Land! A New Beginning"

```
PROMPT:
Implement Level 11 of Prophet Nuh's journey: "Land! A New Beginning"

This level has 2 games:

Game 1: "Colour the new world" (Coloring)
- Use ColoringGame component
- Beautiful line-art SVG illustration:
  - Ark resting on mountain (Mount Judi)
  - Animals walking out in pairs
  - Sun rising
  - Rainbow in sky
  - Nuh and believers in foreground
- 12 color palette
- Tap region + color to fill
- Save to gallery (localStorage)
- Peaceful, creative ending

Game 2: "What did we learn?" (Final Quiz)
- Use QuizGame component
- 5 comprehensive questions:
  1. MC: "How long did Nuh call his people?" [100/950/50/9 years] → 950
  2. T/F: "Nuh's son boarded the Ark" → False
  3. MC: "What did the dove bring back?" [Fish/Stone/Olive leaf/Nothing] → Olive leaf
  4. T/F: "The Ark landed on Mount Judi" → True
  5. MC: "What lesson does Nuh's story teach most?" [Be clever/Have patience & trust Allah/Build ships/Avoid water] → Patience & trust
- 5/5 correct: Scholar's Seal badge
- Unlock screen: "Ibrahim World is now open" (preview)

Lesson: "Nuh trusted Allah for 950 years without giving up. Sabr and tawakkul always lead to the best ending."

Create final celebration screen with:
- All lessons recap
- Badges/items collected
- Journey complete certificate
- Link to Prophet Ibrahim (coming soon)
```

---

## PHASE 9: POLISH & COMPLETION

### Step 9.1: Add Sound Effects & Music

```
PROMPT:
Add audio to the Prophet Nuh game:

1. Background music:
- Menu/journey map: Peaceful ambient Islamic nasheeds (instrumental)
- Story panels: Soft background melody
- Action games: Upbeat but not stressful
- Flood levels: Dramatic but appropriate for kids

2. Sound effects:
- UI: Button taps, transitions
- Games: Correct answer chime, wrong answer gentle buzz
- Collection: Coin/star pickup sounds
- Completion: Celebration fanfare
- Specific: Wave crashes, dove cooing, ark creaking, rain

3. Create AudioManager utility:
- Play/pause music
- Mute toggle (persistent)
- Volume control
- Sound effect player with pooling

4. Add sound toggle button to all game screens

Use royalty-free sounds or placeholder sounds for now.
```

---

### Step 9.2: Add Achievements & Collection System

```
PROMPT:
Create an achievements and collection system for Prophet Stories:

1. Prophet Collection Screen (accessible from journey map)
- Portrait cards collected
- Badges earned (Scholar's Seal, etc.)
- Colored illustrations saved
- Timeline completed

2. Achievement types:
- Story achievements: Complete each act
- Skill achievements: Perfect scores on games
- Collection achievements: Find all hidden items
- Patience achievements: Complete without hints

3. Achievement notifications:
- Toast-style popup when earned
- Animation and sound
- View in collection

4. Create CollectionScreen component
- Route: /prophet/:prophetId/collection
- Grid display of items
- Locked items shown as silhouettes
- Tap to view full item

5. Persist to localStorage alongside progress
```

---

### Step 9.3: Add Parental/Teacher Dashboard

```
PROMPT:
Create a simple parental dashboard:

1. Access via long-press on settings icon (simple gate)
2. Dashboard shows:
- Time played per session
- Levels completed
- Quiz scores and accuracy
- Games that needed retries (areas to review)
- Lessons learned summary

3. Settings:
- Timer limits (optional)
- Disable specific game types
- Reset progress (with confirmation)
- Export progress report

4. Simple, clean design
- Not kid-accessible through normal navigation
- Password or pattern lock option

Route: /parent-dashboard
```

---

### Step 9.4: Testing & Bug Fixes

```
PROMPT:
Review and test the complete Prophet Nuh journey:

1. Play through all 11 levels checking:
- Game mechanics work correctly
- Progress saves properly
- Transitions are smooth
- No console errors
- All text is readable
- Touch targets are large enough for kids

2. Fix any bugs found

3. Test on mobile viewport sizes

4. Verify localStorage persistence works

5. Check all lessons display correctly

6. Ensure back navigation works properly throughout

7. Test level locking/unlocking logic

8. Verify completion state and certificate
```

---

### Step 9.5: Final Integration & Optimization

```
PROMPT:
Final integration and optimization:

1. Optimize assets:
- Lazy load game components
- Compress images
- Use SVGs where possible

2. Add loading states:
- Loading spinner for game load
- Skeleton screens for lists

3. Error boundaries:
- Catch game crashes gracefully
- Offer retry option

4. PWA features (if not already):
- Offline support for played levels
- Install prompt

5. Final code review:
- Remove console.logs
- Clean up unused imports
- Consistent code style

6. Update README with new features

7. Create demo video or screenshots
```

---

## SUMMARY

**Total Steps**: 28 prompts
**Estimated Sessions**: 28+ (some steps may take multiple sessions)

**Phase Breakdown**:
- Phase 1: App Structure (3 steps)
- Phase 2: Data & State (2 steps)
- Phase 3: Mini-Game Framework (14 steps)
- Phase 4: Act 1 Levels (2 steps)
- Phase 5: Act 2 Levels (2 steps)
- Phase 6: Act 3 Levels (3 steps)
- Phase 7: Act 4 Levels (2 steps)
- Phase 8: Act 5 Levels (2 steps)
- Phase 9: Polish (5 steps)

---

## HOW TO USE THIS PLAN

1. Copy the prompt from each step
2. Paste it to Claude in a new session
3. Claude will implement that step
4. Review and test the changes
5. Commit to git
6. Move to next step

Each step builds on previous work. Complete them in order.

**Important**: Before each step, briefly mention what was completed in previous steps so Claude has context.

---

*Document created for ISL-Game Prophets Quest feature*
*Based on detailed game design from claude_docs/nuh-game-design.html*
