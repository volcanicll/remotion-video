# Director Styles Reference

## Quick Reference Table

| Director | Color Palette | Key Technique | Best For |
|----------|---------------|---------------|----------|
| Wes Anderson | Pastels (Beige, Pink, Blue) | Symmetry | Comedy, Whimsy |
| Christopher Nolan | Dark, Cool Tones | Time Bending | Sci-Fi, Thriller |
| Denis Villeneuve | Earth Tones | Epic Scale | Drama, Fantasy |
| Quentin Tarantino | Vibrant Saturated | Dynamic Shots | Action, Crime |
| Hayao Miyazaki | Bright, Magical | Fluid Motion | Animation, Fantasy |
| Stanley Kubrick | Clinical, Monochrome | One-Point Perspective | Horror, Sci-Fi |

## Color Palette Color Codes

### Wes Anderson
```
#F5E6D3 (Pastel Beige)
#FFB6C1 (Light Pink)
#87CEEB (Sky Blue)
#98D8C8 (Mint Green)
#FFD700 (Gold)
```

### Christopher Nolan
```
#1a1a1a (Deep Black)
#2d3436 (Dark Gray)
#636e72 (Medium Gray)
#b2bec3 (Light Gray)
#dfe6e9 (Off-White)
```

### Denis Villeneuve
```
#8B7355 (Earth Brown)
#A0826D (Warm Gray)
#6B7280 (Cool Gray)
#374151 (Dark Slate)
#1F2937 (Deep Navy)
```

### Quentin Tarantino
```
#FF0000 (Vivid Red)
#FFD700 (Gold)
#00FF00 (Electric Green)
#0000FF (Royal Blue)
#FF1493 (Hot Pink)
```

### Hayao Miyazaki
```
#87CEEB (Sky Blue)
#98FB98 (Pale Green)
#FFD700 (Golden Yellow)
#FFB6C1 (Light Pink)
#DDA0DD (Plum)
```

### Stanley Kubrick
```
#F5F5F5 (Clinical White)
#D3D3D3 (Light Gray)
#A9A9A9 (Dark Gray)
#696969 (Dim Gray)
#2F4F4F (Dark Slate)
```

## Shot Composition Techniques

### Centered Frame (Kubrick/Anderson)
- Subject in dead center
- Symmetrical elements
- Formal composition

### Rule of Thirds (Tarantino/Nolan)
- Subject at intersection points
- Golden ratio alignment
- Dynamic non-symmetry

### Leading Lines (Villeneuve)
- Geometric lines toward subject
- Perspective depth
- Environmental storytelling

### Dutch Tilt (Tarantino)
- Diagonal framing
- Unsettling atmosphere
- Dynamic tension

## Remotion Implementation Reference

```typescript
// Common pattern: Director style + Remotion animation
const DirectorStyleComponent = ({ frame, director }) => {
  const baseStyle = getDirectorStyle(director);
  const animation = spring({ fps: 30, frame, from: 0, to: 1 });

  return (
    <div style={{ ...baseStyle, transform: `scale(${animation})` }}>
      {/* Animated content */}
    </div>
  );
};
```
