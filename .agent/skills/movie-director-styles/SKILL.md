---
name: movie-director-styles
description: Guide for popular movie directors' shooting styles, cinematography techniques, and visual aesthetics for video creation
---

# Movie Director Shooting Styles

## Overview
This skill provides comprehensive knowledge of popular movie directors' shooting styles, cinematography techniques, and visual aesthetics. Use this to inform Remotion video creation with authentic cinematic techniques.

## Director Styles

### 1. Wes Anderson - Symmetrical & Pastel Aesthetic

**Key Characteristics:**
- Perfectly centered compositions
- Symmetrical framing
- Pastel color palettes
- Static camera movements
- Deadpan performances
- Chapter cards and title sequences

**Shooting Techniques:**
- **Camera:** Centered, eye-level shots
- **Lighting:** Soft, even lighting
- **Color:** Desaturated pastels (pinks, yellows, blues)
- **Framing:** Characters centered, symmetrical backgrounds
- **Movement:** Minimal camera movement, precise blocking

**Remotion Implementation:**
```typescript
// Symmetrical composition
const WesAndersonStyle = ({ frame }) => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F5E6D3', // Pastel beige
      height: '100vh',
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
      }}>
        <h1 style={{ fontFamily: 'serif', color: '#8B4513' }}>
          Centered Title
        </h1>
      </div>
    </div>
  );
};
```

**Color Palette:**
- `#F5E6D3` - Pastel Beige
- `#FFB6C1` - Light Pink
- `#87CEEB` - Sky Blue
- `#98D8C8` - Mint Green
- `#FFD700` - Gold

### 2. Christopher Nolan - Practical & Time-Bending

**Key Characteristics:**
- Practical effects over CGI
- Non-linear storytelling
- IMAX format
- Time manipulation
- Dark, moody lighting
- Hans Zimmer scores

**Shooting Techniques:**
- **Camera:** Wide shots, practical locations
- **Lighting:** High contrast, natural light
- **Color:** Desaturated, cool tones
- **Framing:** Environmental context
- **Movement:** Steady, purposeful camera work

**Remotion Implementation:**
```typescript
// Time-bending effect
const NolanStyle = ({ frame, duration }) => {
  const timeScale = interpolate(frame, [0, duration/2, duration], [1, 0.5, 1]);

  return (
    <div style={{
      filter: `contrast(1.2) brightness(0.9)`,
      transform: `scale(${1 + (frame % 60) / 100})`,
    }}>
      {/* Content */}
    </div>
  );
};
```

**Color Palette:**
- `#1a1a1a` - Deep Black
- `#2d3436` - Dark Gray
- `#636e72` - Medium Gray
- `#b2bec3` - Light Gray
- `#dfe6e9` - Off-White

### 3. Denis Villeneuve - Epic & Atmospheric

**Key Characteristics:**
- Epic scale and scope
- Atmospheric fog and dust
- Monumental architecture
- Slow, deliberate pacing
- Naturalistic lighting
- Minimalist dialogue

**Shooting Techniques:**
- **Camera:** Wide-angle lenses
- **Lighting:** Natural, diffused
- **Color:** Earth tones, muted colors
- **Framing:** Environmental scale
- **Movement:** Slow dolly, steady cam

**Remotion Implementation:**
```typescript
// Atmospheric scale
const VilleneuveStyle = ({ frame }) => {
  const fogOpacity = interpolate(frame, [0, 100, 200], [0, 0.3, 0.1]);
  const scale = interpolate(frame, [0, 50], [1, 1.2]);

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      backgroundColor: '#8B7355', // Earth tone
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(to bottom, transparent, rgba(255,255,255,${fogOpacity}))`,
        transform: `scale(${scale})`,
      }} />
      {/* Content */}
    </div>
  );
};
```

**Color Palette:**
- `#8B7355` - Earth Brown
- `#A0826D` - Warm Gray
- `#6B7280` - Cool Gray
- `#374151` - Dark Slate
- `#1F2937` - Deep Navy

### 4. Quentin Tarantino - Dynamic & Stylized

**Key Characteristics:**
- Non-linear storytelling
- Chapter cards
- Close-ups on feet/hands
- Violent action
- Pop culture references
- Long takes

**Shooting Techniques:**
- **Camera:** Low angles, Dutch tilts
- **Lighting:** High contrast, colored gels
- **Color:** Saturated, vibrant
- **Framing:** Extreme close-ups
- **Movement:** Tracking shots, whip pans

**Remotion Implementation:**
```typescript
// Dynamic close-up
const TarantinoStyle = ({ frame }) => {
  const zoom = interpolate(frame, [0, 30], [1, 1.5]);
  const rotation = interpolate(frame, [0, 15], [0, -5]);

  return (
    <div style={{
      transform: `scale(${zoom}) rotate(${rotation}deg)`,
      filter: 'contrast(1.3) saturate(1.2)',
    }}>
      {/* Extreme close-up content */}
    </div>
  );
};
```

**Color Palette:**
- `#FF0000` - Vivid Red
- `#FFD700` - Gold
- `#00FF00` - Electric Green
- `#0000FF` - Royal Blue
- `#FF1493` - Hot Pink

### 5. Hayao Miyazaki - Whimsical & Hand-Drawn

**Key Characteristics:**
- Hand-drawn animation style
- Nature and environmental themes
- Flying sequences
- Strong female protagonists
- Whimsical creatures
- Soft, warm lighting

**Shooting Techniques:**
- **Camera:** Dynamic, fluid movements
- **Lighting:** Soft, natural
- **Color:** Vibrant, saturated
- **Framing:** Environmental integration
- **Movement:** Smooth, flowing

**Remotion Implementation:**
```typescript
// Flying sequence
const MiyazakiStyle = ({ frame }) => {
  const float = Math.sin(frame / 20) * 10;
  const rotation = Math.sin(frame / 30) * 2;

  return (
    <div style={{
      transform: `translateY(${float}px) rotate(${rotation}deg)`,
      filter: 'brightness(1.1) saturate(1.1)',
    }}>
      {/* Flying character */}
    </div>
  );
};
```

**Color Palette:**
- `#87CEEB` - Sky Blue
- `#98FB98` - Pale Green
- `#FFD700` - Golden Yellow
- `#FFB6C1` - Light Pink
- `#DDA0DD` - Plum

### 6. Stanley Kubrick - Symmetrical & Unsettling

**Key Characteristics:**
- Perfect symmetry
- One-point perspective
- Slow zooms
- Unsettling atmosphere
- Technical precision
- Natural lighting

**Shooting Techniques:**
- **Camera:** Centered, symmetrical
- **Lighting:** Natural, even
- **Color:** Desaturated, clinical
- **Framing:** Geometric precision
- **Movement:** Slow zooms, steady

**Remotion Implementation:**
```typescript
// Symmetrical one-point perspective
const KubrickStyle = ({ frame }) => {
  const zoom = interpolate(frame, [0, 100], [1, 1.3]);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      transform: `scale(${zoom})`,
      filter: 'contrast(1.1) brightness(0.95)',
    }}>
      {/* Centered content */}
    </div>
  );
};
```

**Color Palette:**
- `#F5F5F5` - Clinical White
- `#D3D3D3` - Light Gray
- `#A9A9A9` - Dark Gray
- `#696969` - Dim Gray
- `#2F4F4F` - Dark Slate

## Cinematic Techniques

### Shot Composition

**Rule of Thirds:**
```typescript
const RuleOfThirds = ({ frame }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gridTemplateRows: '1fr 1fr 1fr',
      height: '100vh',
    }}>
      <div style={{ gridColumn: 2, gridRow: 2 }}>
        {/* Subject at intersection */}
      </div>
    </div>
  );
};
```

**Leading Lines:**
```typescript
const LeadingLines = ({ frame }) => {
  const lineProgress = interpolate(frame, [0, 100], [0, 100]);

  return (
    <div style={{ position: 'relative', height: '100vh' }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${lineProgress}%`,
        height: '2px',
        background: 'white',
      }} />
      {/* Subject at end of line */}
    </div>
  );
};
```

### Color Theory

**Complementary Colors:**
- Red & Green
- Blue & Orange
- Yellow & Purple

**Analogous Colors:**
- Blue, Blue-Green, Green
- Red, Red-Orange, Orange

**Monochromatic:**
- Various shades of one color

### Lighting Styles

**Three-Point Lighting:**
- Key Light (main source)
- Fill Light (softens shadows)
- Back Light (separates subject)

**Natural Light:**
- Golden Hour (warm, soft)
- Blue Hour (cool, moody)
- Overcast (diffused, even)

## Integration with Remotion

**Combine with remotion-best-practices:**
- Use Wes Anderson symmetry with Remotion's `Sequence` component
- Apply Nolan's time-bending with Remotion's `interpolate`
- Match Villeneuve's scale with Remotion's `spring` animations
- Use Tarantino's dynamic shots with Remotion's `transform`

**Example Workflow:**
1. Choose director style from this skill
2. Apply Remotion patterns from remotion-best-practices
3. Create video segments following both guides
4. Test and iterate

## References

- [Cinematography Theory](https://en.wikipedia.org/wiki/Cinematography)
- [Film Color Theory](https://www.studiobinder.com/blog/color-theory-in-film/)
- [Directing Styles](https://www.masterclass.com/articles/learn-directing-film-directing-styles)
