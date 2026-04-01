# Ark Builder Game - Image Specifications

## Quick Reference Guide

### Main Background Image

**ark-complete-silhouette.png** (1200x900px)
```
Purpose: Shows the complete assembled Ark as a light gray silhouette
Style: Simple line drawing, child-friendly
Color: Light gray (#D1D5DB) on transparent background
```

**AI Prompt**:
```
Side view illustration of Noah's Ark as a simple silhouette, showing the complete assembled ship with these distinct parts: wide flat base (keel), curved hull sides, three horizontal deck levels, rectangular cabin structure in the center, triangular peaked roof on top, tall vertical mast pole, boarding ramp on the right side, railings on both sides, and a door in the middle. Clean line drawing style, light gray color (#D1D5DB), transparent background, suitable for children's educational game, minimal detail, clear distinct sections for each part of the ship. Aspect ratio 4:3, centered composition.
```

---

## Individual Piece Images (15 total)

### Base Structure (5 pieces)

| Piece | File | Size | Description | Emoji |
|-------|------|------|-------------|-------|
| Keel | `ark-piece-keel.png` | 240x20px | Wide horizontal base plank | 🟫 |
| Hull Left | `ark-piece-hull-left.png` | 40x100px | Tall vertical left side | 🟫 |
| Hull Right | `ark-piece-hull-right.png` | 40x100px | Tall vertical right side | 🟫 |
| Hull Front | `ark-piece-hull-front.png` | 60x80px | Angled front panel | 🟫 |
| Hull Back | `ark-piece-hull-back.png` | 60x80px | Angled back panel | 🟫 |

**Prompt Template for Hull Pieces**:
```
Cartoon wooden [piece name], [orientation] plank, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly style
```

---

### Deck Levels (3 pieces)

| Piece | File | Size | Description | Emoji |
|-------|------|------|-------------|-------|
| Lower Deck | `ark-piece-deck-1.png` | 200x20px | Bottom platform | 🟫 |
| Middle Deck | `ark-piece-deck-2.png` | 200x20px | Middle platform | 🟫 |
| Upper Deck | `ark-piece-deck-3.png` | 200x20px | Top platform | 🟫 |

**Prompt for Deck Pieces**:
```
Cartoon wooden deck platform, horizontal plank with visible wood grain pattern, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly style
```

---

### Superstructure (7 pieces)

| Piece | File | Size | Description | Emoji |
|-------|------|------|-------------|-------|
| Cabin | `ark-piece-cabin.png` | 120x60px | Rectangular house structure | 🏠 |
| Roof | `ark-piece-roof.png` | 160x32px | Triangular peaked roof | 🔺 |
| Mast | `ark-piece-mast.png` | 16x140px | Tall vertical pole | 🎋 |
| Ramp | `ark-piece-ramp.png` | 80x40px | Angled boarding ramp | 📐 |
| Left Railing | `ark-piece-railing-left.png` | 12x100px | Thin vertical railing | \| |
| Right Railing | `ark-piece-railing-right.png` | 12x100px | Thin vertical railing | \| |
| Door | `ark-piece-door.png` | 40x60px | Wooden door with handle | 🚪 |

**Individual Prompts**:

**Cabin**:
```
Cartoon wooden cabin structure, rectangular house shape with small windows, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly emoji style similar to 🏠
```

**Roof**:
```
Cartoon wooden peaked roof, triangular/pyramid shape, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly emoji style similar to 🔺
```

**Mast**:
```
Cartoon wooden mast pole, tall vertical cylinder/bamboo style, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly emoji style similar to 🎋
```

**Ramp**:
```
Cartoon wooden boarding ramp, angled plank with horizontal step lines, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly emoji style similar to 📐
```

**Railings**:
```
Cartoon wooden railing, thin vertical posts with horizontal connecting bar, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, simple line style
```

**Door**:
```
Cartoon wooden door, rectangular with vertical plank pattern and round handle, brown wood texture (#8B4513), dark brown outline (#654321), flat design, transparent background, child-friendly emoji style similar to 🚪
```

---

## Simplified Puzzle Pieces (Level 6, Game 2)

For the simpler puzzle version, only 3 shape types needed:

| Shape | File | Size | Prompt |
|-------|------|------|--------|
| Triangle | `puzzle-triangle.png` | 128x128px | Simple brown triangle, wood texture, dark outline, flat design, transparent background 🔺 |
| Rectangle | `puzzle-rectangle.png` | 128x64px | Simple brown rectangle, wood texture, dark outline, flat design, transparent background 🟫 |
| Square | `puzzle-square.png` | 128x128px | Simple brown square, wood texture, dark outline, flat design, transparent background 🟫 |

---

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Wood Brown | `#8B4513` | Main piece color |
| Dark Brown | `#654321` | Outlines and borders |
| Light Gray | `#D1D5DB` | Background silhouette |
| Amber | `#F59E0B` | Accent color (optional) |

---

## Technical Requirements

### File Format
- **Format**: PNG-24 with alpha transparency
- **Compression**: Optimized for web (use TinyPNG or similar)
- **Color Space**: sRGB
- **Naming**: kebab-case (e.g., `ark-piece-keel.png`)

### Style Guidelines
- **Art Style**: Flat design, cartoon/emoji-like
- **Target Age**: 5-12 years old
- **Consistency**: All pieces should match in style and color
- **Clarity**: Clear outlines for easy recognition
- **Simplicity**: Not too detailed, easy to identify

### Directory Structure
```
public/
  images/
    games/
      ark-builder/
        ark-complete-silhouette.png
        pieces/
          ark-piece-keel.png
          ark-piece-hull-left.png
          ark-piece-hull-right.png
          ... (all 15 pieces)
        puzzle/
          puzzle-triangle.png
          puzzle-rectangle.png
          puzzle-square.png
```

---

## Current Implementation

The game currently uses **emoji fallbacks** and works without images:
- 🟫 for wooden planks/pieces
- 🏠 for cabin
- 🔺 for roof
- 🎋 for mast
- 📐 for ramp
- 🚪 for door

This allows the game to be fully playable while images are being created.

---

## Testing Checklist

When images are ready:
- [ ] All 15 piece images load correctly
- [ ] Background silhouette displays properly
- [ ] Pieces match their target positions on the silhouette
- [ ] Colors are consistent across all pieces
- [ ] Images are optimized (< 50KB each)
- [ ] Transparent backgrounds work on all backgrounds
- [ ] Images scale well on different screen sizes
- [ ] Style is child-friendly and appealing

---

## Alternative: Generate as SVG

For scalability, consider creating pieces as SVG instead of PNG:
- Infinitely scalable
- Smaller file sizes
- Can be styled with CSS
- Better for responsive design

Example SVG structure:
```svg
<svg width="240" height="20" viewBox="0 0 240 20">
  <rect x="0" y="0" width="240" height="20" 
        fill="#8B4513" stroke="#654321" stroke-width="2" rx="2"/>
</svg>
```
