# RunnerGame Difficulty Settings Guide

## 📊 Current Difficulty: EASY (Kid-Friendly)

The game has been adjusted to be 30-40% easier for children. All difficulty settings are now centralized in a `DIFFICULTY` object at the top of the game logic.

## 🎮 How to Adjust Difficulty

Find this section in `RunnerGame.jsx` (around line 390):

```javascript
const DIFFICULTY = {
  // Obstacle spawn settings
  obstacleSpawnChance: 0.35,      // Current: EASY
  obstacleSpawnInterval: 1800,    // Current: EASY
  obstacleVariety: 0.5,           // Current: MEDIUM
  
  // Collectible spawn settings
  collectibleSpawnChance: 0.6,    // Current: EASY (more collectibles)
  collectibleSpawnInterval: 1300, // Current: EASY
  
  // Speed settings
  baseSpeed: 1.0,                 // Current: NORMAL
  speedIncreaseRate: 0.1,         // Current: EASY
  speedIncreaseDistance: 250,     // Current: EASY
  
  // Invulnerability after hit
  invulnerabilityTime: 1500,      // Current: EASY (more forgiving)
};
```

## 📝 Parameter Explanations

### Obstacle Settings

#### `obstacleSpawnChance` (0.0 - 1.0)
- **What it does**: Probability of spawning an obstacle each interval
- **Current**: 0.35 (35% chance)
- **Easy**: 0.2 - 0.35
- **Medium**: 0.4 - 0.6
- **Hard**: 0.7 - 0.9
- **Effect**: Lower = fewer obstacles, easier to avoid

#### `obstacleSpawnInterval` (milliseconds)
- **What it does**: Time between obstacle spawn attempts
- **Current**: 1800ms (1.8 seconds)
- **Easy**: 1800 - 2500ms
- **Medium**: 1200 - 1800ms
- **Hard**: 800 - 1200ms
- **Effect**: Higher = more time between obstacles, easier

#### `obstacleVariety` (0.0 - 1.0)
- **What it does**: How many different obstacle types spawn at once
- **Current**: 0.5 (50% of available types)
- **Easy**: 0.3 - 0.5
- **Medium**: 0.5 - 0.7
- **Hard**: 0.7 - 1.0
- **Effect**: Lower = more predictable patterns

### Collectible Settings

#### `collectibleSpawnChance` (0.0 - 1.0)
- **What it does**: Probability of spawning a collectible each interval
- **Current**: 0.6 (60% chance)
- **Easy**: 0.5 - 0.7 (more rewards)
- **Medium**: 0.3 - 0.5
- **Hard**: 0.2 - 0.3
- **Effect**: Higher = more collectibles, more points

#### `collectibleSpawnInterval` (milliseconds)
- **What it does**: Time between collectible spawn attempts
- **Current**: 1300ms (1.3 seconds)
- **Easy**: 1000 - 1500ms
- **Medium**: 1500 - 2000ms
- **Hard**: 2000 - 3000ms
- **Effect**: Lower = more frequent collectibles

### Speed Settings

#### `baseSpeed` (multiplier)
- **What it does**: Starting game speed
- **Current**: 1.0 (normal)
- **Easy**: 0.8 - 1.0
- **Medium**: 1.0 - 1.2
- **Hard**: 1.2 - 1.5
- **Effect**: Lower = slower, easier to react

#### `speedIncreaseRate` (multiplier per interval)
- **What it does**: How much speed increases each time
- **Current**: 0.1 (10% increase)
- **Easy**: 0.05 - 0.1
- **Medium**: 0.1 - 0.15
- **Hard**: 0.15 - 0.25
- **Effect**: Lower = slower progression, stays easier longer

#### `speedIncreaseDistance` (meters)
- **What it does**: Distance traveled before speed increases
- **Current**: 250m
- **Easy**: 250 - 350m
- **Medium**: 150 - 250m
- **Hard**: 100 - 150m
- **Effect**: Higher = speed increases less often

### Player Protection

#### `invulnerabilityTime` (milliseconds)
- **What it does**: Time player is invulnerable after being hit
- **Current**: 1500ms (1.5 seconds)
- **Easy**: 1500 - 2000ms
- **Medium**: 1000 - 1500ms
- **Hard**: 500 - 1000ms
- **Effect**: Higher = more time to recover after hit

## 🎯 Preset Difficulty Levels

### VERY EASY (Ages 4-6)
```javascript
const DIFFICULTY = {
  obstacleSpawnChance: 0.25,
  obstacleSpawnInterval: 2500,
  obstacleVariety: 0.3,
  collectibleSpawnChance: 0.7,
  collectibleSpawnInterval: 1000,
  baseSpeed: 0.8,
  speedIncreaseRate: 0.05,
  speedIncreaseDistance: 350,
  invulnerabilityTime: 2000,
};
```

### EASY (Ages 6-8) - CURRENT
```javascript
const DIFFICULTY = {
  obstacleSpawnChance: 0.35,
  obstacleSpawnInterval: 1800,
  obstacleVariety: 0.5,
  collectibleSpawnChance: 0.6,
  collectibleSpawnInterval: 1300,
  baseSpeed: 1.0,
  speedIncreaseRate: 0.1,
  speedIncreaseDistance: 250,
  invulnerabilityTime: 1500,
};
```

### MEDIUM (Ages 8-10)
```javascript
const DIFFICULTY = {
  obstacleSpawnChance: 0.5,
  obstacleSpawnInterval: 1400,
  obstacleVariety: 0.6,
  collectibleSpawnChance: 0.4,
  collectibleSpawnInterval: 1800,
  baseSpeed: 1.1,
  speedIncreaseRate: 0.15,
  speedIncreaseDistance: 200,
  invulnerabilityTime: 1000,
};
```

### HARD (Ages 10+)
```javascript
const DIFFICULTY = {
  obstacleSpawnChance: 0.7,
  obstacleSpawnInterval: 1000,
  obstacleVariety: 0.8,
  collectibleSpawnChance: 0.25,
  collectibleSpawnInterval: 2200,
  baseSpeed: 1.2,
  speedIncreaseRate: 0.2,
  speedIncreaseDistance: 150,
  invulnerabilityTime: 800,
};
```

## 🎨 Visual Feedback Improvements

### Screen Flash Effects
The flash effects have been improved to be less glitchy:

- **Duration**: Increased from 200ms to 300ms (smoother)
- **Animation**: Fade in/out pattern [0 → 0.4 → 0] instead of instant
- **Gradient**: Uses gradient backgrounds instead of solid colors
- **Border**: Added animated border pulse effect
- **Glow**: Added inner shadow glow effect

**Hit Effect** (Red):
- Gradient from red-500 to red-600
- Red border pulse
- Inner red glow

**Collect Effect** (Green):
- Gradient from green-400 to emerald-400
- Green border pulse
- Inner green glow

## 💡 Tips for Balancing

1. **For younger kids**: Increase `invulnerabilityTime` and decrease `obstacleSpawnChance`
2. **For more challenge**: Decrease `speedIncreaseDistance` and increase `speedIncreaseRate`
3. **For more rewards**: Increase `collectibleSpawnChance` and decrease `collectibleSpawnInterval`
4. **For variety**: Increase `obstacleVariety` (but this makes it harder)

## 🔧 Quick Adjustments

Want to make the game **10% easier**?
- Decrease `obstacleSpawnChance` by 0.05
- Increase `obstacleSpawnInterval` by 200ms
- Increase `invulnerabilityTime` by 200ms

Want to make the game **10% harder**?
- Increase `obstacleSpawnChance` by 0.05
- Decrease `obstacleSpawnInterval` by 200ms
- Decrease `invulnerabilityTime` by 200ms

## 📊 Current Balance Summary

The game is currently balanced for **ages 6-8** with:
- ✅ Fewer obstacles (35% spawn chance)
- ✅ More time between obstacles (1.8 seconds)
- ✅ More collectibles (60% spawn chance)
- ✅ Slower speed progression (every 250m, +10%)
- ✅ Longer invulnerability (1.5 seconds)
- ✅ Smooth, non-glitchy visual feedback

This provides a fun, achievable challenge for children while still requiring skill and timing!
