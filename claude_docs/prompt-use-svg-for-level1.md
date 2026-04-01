# Prompt for Claude Code — Use Provided SVG for Masjid al-Nabawi

I have created an SVG file for Masjid al-Nabawi. The file is attached / 
located at: /home/umer/projects/isl-game/masjid_nabwi_svg.svg

This SVG is the FINAL design for the Level 1 mosque. Do NOT modify it, 
do NOT redesign it, do NOT simplify it. Use this EXACT SVG as-is.

## What to do with this SVG:

### 1. USE IT AS THE COMPLETE MOSQUE ILLUSTRATION
- Display this SVG on the **Intro Screen** (/intro/1) as the mosque 
  illustration
- Display this SVG on the **Completion Screen** (/complete/1) as the 
  completed mosque that appears when the puzzle is finished

### 2. CREATE A SILHOUETTE VERSION
- Take this same SVG and create a **greyed-out silhouette version** 
  for the gameplay screen
- To make the silhouette: override ALL fill colors in the SVG paths 
  to a single grey color (#D1D5DB) — keep all the shapes and paths 
  identical, just change every `fill` attribute to `fill="#D1D5DB"`
- This silhouette is what the player sees on the gameplay screen 
  before placing pieces

### 3. SPLIT INTO PUZZLE PIECES FOR GAMEPLAY
This is the critical part. Analyze the SVG paths and group them into 
**7-8 logical puzzle pieces**. Each piece should be a group of SVG 
paths that form a recognizable architectural element.

Suggested piece grouping (adjust based on the actual SVG structure):
1. **Green Dome (upper)** — the top portion of the large green dome 
   (the dominant green curved paths)
2. **Green Dome (lower/base)** — the lower portion of the dome and 
   its drum/base
3. **Golden Finial** — the golden ornament/crescent at the top of 
   the dome
4. **Minaret upper** — the top section of the minaret (above any 
   balcony/ledge)
5. **Minaret lower** — the main body of the minaret
6. **Minaret balcony/cap** — the balcony ring or decorative cap 
   element on the minaret
7. **Building base/walls** — the lower architectural section visible 
   beneath the dome
8. **Background architectural details** — any remaining wall or 
   structural elements

For each piece:
- Extract the relevant SVG paths into a standalone SVG fragment
- Give each piece a unique ID (e.g., "piece-dome-upper", 
  "piece-minaret-lower")
- Each piece SVG should be viewable on its own as a recognizable shape
- Each piece must have a corresponding **drop zone** in the silhouette 
  that matches its exact position

### 4. CREATE DISTRACTOR PIECES
Create 3 simple SVG pieces that DON'T belong to this mosque:
- A **silver/grey dome** (similar shape to the green dome but wrong 
  color — use #9CA3AF)
- A **short stubby minaret** (much shorter and wider than the real one)
- A **flat rectangular roof** (a simple rectangle — wrong shape entirely)

Style these distractors in the same art style as the real pieces so 
they look plausible but are clearly wrong when compared to the 
silhouette.

### 5. PIECE LABELS (for learning-on-tap feature)
When a piece is tapped in the tray, show these descriptions:
- Green Dome (upper) → "The top of the beautiful green dome — one of 
  the most recognized domes in the world!"
- Green Dome (lower) → "The base of the green dome that curves down 
  to meet the mosque building"
- Golden Finial → "The golden ornament with a crescent moon sitting 
  on top of the dome"
- Minaret Upper → "The top of the minaret tower with its pointed cap 
  and golden crescent"
- Minaret Lower → "The tall tower body decorated with beautiful 
  geometric patterns"
- Minaret Balcony → "The balcony where the Muazzin stands to call 
  the Adhan!"
- Building Base → "Part of the mosque walls visible beneath the 
  great dome"
- Background Details → "Architectural details of Masjid al-Nabawi"
- (Distractors) → "Hmm, this piece doesn't seem to belong to this 
  mosque!"

### 6. GAMEPLAY INTEGRATION
- The **silhouette** shows in the center of the gameplay screen
- The **pieces** (8 correct + 3 distractors = 11 total) appear in a 
  scrollable tray at the bottom, in randomized order
- When a correct piece is dragged to its matching drop zone, the grey 
  area fills with the actual colored piece (snapping into place)
- When all 8 pieces are placed, the complete colored SVG is shown 
  (same as the original file)

## IMPORTANT RULES:
- Do NOT redraw or simplify the mosque SVG — use the provided file 
  exactly as it is
- The silhouette must have the SAME shapes — only the colors change 
  to grey
- Each piece's drop zone position must exactly match where that piece 
  sits in the full SVG
- Keep all pieces large enough for small fingers (minimum 60px touch 
  target in the piece tray)
- The SVG viewBox dimensions from the original file should be preserved
