# Image Requirements for Prophet Games

This document lists all the images needed for the game components to work optimally.

## BuilderGame Component

### Main Ark Silhouette/Background Image
This is the most important image for the BuilderGame - it shows the complete Ark that players are building.

**File**: `ark-complete-silhouette.png`
**Purpose**: Background silhouette showing the final assembled Ark
**Dimensions**: 1200x900px (4:3 ratio)
**Format**: PNG with transparency
**Style**: Simple line drawing or light gray silhouette

**AI Generation Prompt**:
```
"Side view illustration of Noah's Ark as a simple silhouette, showing the complete assembled ship with these distinct parts: wide flat base (keel), curved hull sides, three horizontal deck levels, rectangular cabin structure in the center, triangular peaked roof on top, tall vertical mast pole, boarding ramp on the right side, railings on both sides, and a door in the middle. Clean line drawing style, light gray color (#D1D5DB), transparent background, suitable for children's educational game, minimal detail, clear distinct sections for each part of the ship. Aspect ratio 4:3, centered composition."
```

**Key Requirements**:
- Must clearly show 15 distinct sections that match the piece positions
- Light gray (#D1D5DB) or dashed outline style
- Transparent background
- Side view (profile) of the Ark
- Simple, not too detailed
- Child-friendly illustration style

### Individual Ark Piece Images (15 pieces)
Each piece should be a separate PNG that matches its position in the complete Ark.

**Common Specifications for All Pieces**:
- Format: PNG with transparency
- Style: Cartoon wooden texture, brown tones
- Border: Dark brown outline for clarity
- Suitable for ages 5-12

#### 1. Keel (Base)
- **File**: `ark-piece-keel.png`
- **Size**: 240x20px (wide horizontal plank)
- **Prompt**: "Cartoon wooden plank, wide horizontal base piece, brown wood texture, dark brown outline, flat design, transparent background"

#### 2-3. Hull Sides (Left & Right)
- **Files**: `ark-piece-hull-left.png`, `ark-piece-hull-right.png`
- **Size**: 40x100px each (tall vertical planks)
- **Prompt**: "Cartoon wooden hull side panel, vertical curved plank, brown wood texture, dark brown outline, flat design, transparent background"

#### 4-5. Hull Front & Back
- **Files**: `ark-piece-hull-front.png`, `ark-piece-hull-back.png`
- **Size**: 60x80px each
- **Prompt**: "Cartoon wooden hull end panel, angled plank, brown wood texture, dark brown outline, flat design, transparent background"

#### 6-8. Deck Levels (Lower, Middle, Upper)
- **Files**: `ark-piece-deck-1.png`, `ark-piece-deck-2.png`, `ark-piece-deck-3.png`
- **Size**: 200x20px each (horizontal platforms)
- **Prompt**: "Cartoon wooden deck platform, horizontal plank, brown wood texture with planks pattern, dark brown outline, flat design, transparent background"

#### 9. Cabin
- **File**: `ark-piece-cabin.png`
- **Size**: 120x60px
- **Prompt**: "Cartoon wooden cabin structure, rectangular house shape, brown wood texture, windows, dark brown outline, flat design, transparent background, emoji style 🏠"

#### 10. Roof
- **File**: `ark-piece-roof.png`
- **Size**: 160x32px (triangular/peaked)
- **Prompt**: "Cartoon wooden peaked roof, triangular shape, brown wood texture, dark brown outline, flat design, transparent background, emoji style 🔺"

#### 11. Mast
- **File**: `ark-piece-mast.png`
- **Size**: 16x140px (tall vertical pole)
- **Prompt**: "Cartoon wooden mast pole, tall vertical cylinder, brown wood texture, dark brown outline, flat design, transparent background, emoji style 🎋"

#### 12. Boarding Ramp
- **File**: `ark-piece-ramp.png`
- **Size**: 80x40px (angled)
- **Prompt**: "Cartoon wooden boarding ramp, angled plank with steps, brown wood texture, dark brown outline, flat design, transparent background, emoji style 📐"

#### 13-14. Railings (Left & Right)
- **Files**: `ark-piece-railing-left.png`, `ark-piece-railing-right.png`
- **Size**: 12x100px each (thin vertical)
- **Prompt**: "Cartoon wooden railing, thin vertical posts with horizontal bar, brown wood texture, dark brown outline, flat design, transparent background"

#### 15. Main Door
- **File**: `ark-piece-door.png`
- **Size**: 40x60px
- **Prompt**: "Cartoon wooden door, rectangular with planks and handle, brown wood texture, dark brown outline, flat design, transparent background, emoji style 🚪"

### Simplified Puzzle Pieces (Level 6, Game 2)
For the simpler puzzle version, use basic geometric shapes:

#### Triangle Pieces
- **Files**: `puzzle-triangle.png`
- **Size**: 128x128px
- **Prompt**: "Simple brown triangle shape, wood texture, dark outline, flat design, transparent background, emoji style 🔺"

#### Rectangle Pieces
- **Files**: `puzzle-rectangle.png`
- **Size**: 128x64px
- **Prompt**: "Simple brown rectangle shape, wood texture, dark outline, flat design, transparent background, emoji style 🟫"

#### Square Pieces
- **Files**: `puzzle-square.png`
- **Size**: 128x128px
- **Prompt**: "Simple brown square shape, wood texture, dark outline, flat design, transparent background, emoji style 🟫"

### Alternative: Use Emoji (Current Implementation)
The game currently uses emoji as fallbacks:
- 🟫 for wooden planks/pieces
- 🏠 for cabin
- 🔺 for roof
- 🎋 for mast
- 📐 for ramp
- 🚪 for door

This works but custom images would look more polished and cohesive.

## TapCollectGame Component

### Building Supplies (Level 5, Game 2: "Gather the Wood!")
All items should be simple, colorful icons suitable for children:

1. **Wood Plank**
   - File: `wood-plank.png`
   - Size: 128x128px
   - Style: Cartoon, flat design
   - Prompt: "Cartoon wooden plank icon, brown color, simple flat design, child-friendly, transparent background"

2. **Nails**
   - File: `nails.png`
   - Size: 128x128px
   - Prompt: "Cartoon iron nails icon, metallic gray, simple flat design, child-friendly, transparent background"

3. **Rope Coil**
   - File: `rope-coil.png`
   - Size: 128x128px
   - Prompt: "Cartoon rope coil icon, beige/tan color, simple flat design, child-friendly, transparent background"

4. **Tar Bucket**
   - File: `tar-bucket.png`
   - Size: 128x128px
   - Prompt: "Cartoon wooden bucket with black tar/pitch, simple flat design, child-friendly, transparent background"

5. **Hammer**
   - File: `hammer.png`
   - Size: 128x128px
   - Prompt: "Cartoon hammer tool icon, wooden handle and metal head, simple flat design, child-friendly, transparent background"

### Wrong Items (to avoid)
6. **Rock**
   - File: `rock.png`
   - Size: 128x128px
   - Prompt: "Cartoon gray rock icon, simple flat design, child-friendly, transparent background"

7. **Leaf**
   - File: `leaf.png`
   - Size: 128x128px
   - Prompt: "Cartoon green leaf icon, simple flat design, child-friendly, transparent background"

8. **Broken Pot**
   - File: `broken-pot.png`
   - Size: 128x128px
   - Prompt: "Cartoon broken clay pot icon, cracked, simple flat design, child-friendly, transparent background"

### Animal Icons (Level 7, Game 4: "Round up the Animals!")
Note: Currently using emoji fallbacks (🐘🐰🐦🦌🐢🐱), but custom images would be better:

9-14. **Animal Icons** (elephant, rabbit, bird, deer, turtle, cat)
   - Size: 128x128px each
   - Style: Cute cartoon animals, side view
   - Prompt template: "Cute cartoon [animal] icon, side view, simple flat design, child-friendly, colorful, transparent background"

## HiddenObjectGame Component

### Scene Backgrounds
These are the most important images for the hidden object games:

1. **Village Scene** (Level 3, Game 2: "Find the Believers")
   - File: `village-busy.png` or `village-busy.jpg`
   - Size: 1920x1080px (16:9 ratio) or 1600x1200px (4:3 ratio)
   - Style: Detailed illustration, Middle Eastern village setting
   - Prompt: "Detailed illustration of a busy ancient Middle Eastern village marketplace, multiple people, buildings, market stalls, trees, well, workshop, paths, warm colors, suitable for hidden object game, children's book illustration style"

2. **Combined Landscape** (Level 7, Game 3: "Find the Animals!")
   - File: `landscape-combined.png` or `landscape-combined.jpg`
   - Size: 1920x1080px (16:9 ratio)
   - Style: Panoramic landscape with multiple biomes
   - Prompt: "Panoramic landscape illustration showing jungle, desert, mountains, and ocean in one scene, various hiding spots for animals, colorful, children's book illustration style, detailed but not cluttered"

## SortingGame Component

### Category Icons (Optional)
Currently using Lucide icons, but custom icons could enhance the theme:

1. **Ship/Ark Icon** (for "Needed for the Ark" category)
   - File: `ship-icon.svg`
   - Size: 64x64px
   - Style: Simple line icon
   - Prompt: "Simple line icon of Noah's Ark ship, minimal design, suitable for UI, monochrome"

2. **X/Cross Icon** (for "Leave Behind" category)
   - File: `x-icon.svg`
   - Size: 64x64px
   - Already available via Lucide icons

## MemoryGame Component

### Animal Pair Images
For better visual appeal than emoji:

1-8. **Animal Cards** (lion, elephant, camel, dove, horse, whale, eagle, deer)
   - Size: 256x256px each
   - Style: Cute, colorful, front-facing
   - Prompt template: "Cute cartoon [animal] portrait, front facing, colorful, simple design, children's card game style, square format, transparent or solid color background"

### Male/Female Animal Pairs (Level 7, Game 2)
9-20. **Dimorphic Animal Pairs**
   - Size: 256x256px each
   - Examples: Lion/Lioness, Peacock/Peahen, Rooster/Hen, Stag/Doe, Drake/Duck, Stallion/Mare
   - Prompt template: "Cute cartoon [male/female animal], showing sexual dimorphism, side view, colorful, children's card game style, transparent background"

## General Guidelines

### Image Specifications
- **Format**: PNG with transparency preferred (or JPG for backgrounds)
- **Color Space**: sRGB
- **Optimization**: Compress for web (use tools like TinyPNG)
- **Naming**: Use kebab-case (e.g., `wood-plank.png`)

### Style Consistency
- All game assets should use a consistent art style
- Child-friendly, colorful, not too realistic
- Clear silhouettes for easy recognition
- Appropriate for ages 5-12

### Fallback Strategy
The games currently use:
1. **Emoji** as fallbacks (works but less polished)
2. **Placeholder text** for missing scenes
3. **Lucide icons** for UI elements

### Priority Order
1. **High Priority**: Scene backgrounds for HiddenObjectGame (most visually important)
2. **Medium Priority**: TapCollectGame items (affects gameplay clarity)
3. **Low Priority**: Animal images (emoji fallbacks work reasonably well)

## Implementation Notes

### How to Add Images

1. Place images in `public/images/games/` directory
2. Reference in game config:
```javascript
gameConfig: {
  scene: '/images/games/village-busy.png',
  // or for items:
  correctItems: [
    { type: 'plank', image: '/images/games/wood-plank.png', points: 1 }
  ]
}
```

3. The components will automatically use images if paths are provided, otherwise fall back to emoji/placeholders

### Testing Without Images
All components are designed to work without images using:
- Emoji fallbacks for items/animals
- Placeholder screens for scenes
- Text labels for pieces
- Lucide icons for UI

This allows development and testing to continue while assets are being created.
