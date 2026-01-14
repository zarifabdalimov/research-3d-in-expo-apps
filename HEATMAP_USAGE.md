# 3D Body Heatmap System

This document explains how to use and customize the heatmap visualization system for 3D human body models.

## Features

✅ **Custom Shader-Based Rendering** - Smooth, performant heatmap visualization using WebGL shaders  
✅ **Multiple Hotspots** - Support for up to 10 simultaneous hotspots  
✅ **Real-Time Updates** - Dynamic intensity and radius adjustments  
✅ **Preset Templates** - Pre-configured heatmaps for common scenarios  
✅ **Interactive Controls** - Add, remove, and modify hotspots on the fly  
✅ **Color Gradients** - Blue (cold) → Green → Yellow → Red (hot) color mapping  

## How It Works

The heatmap system uses custom GLSL shaders to render colored gradients on the 3D model surface. Each hotspot has:

- **Position** - 3D coordinates in world space
- **Intensity** - Heat level from 0 (none) to 1 (maximum)
- **Radius** - Influence area in world units
- **Label** - Optional descriptive name

Multiple hotspots blend together naturally using quadratic falloff curves.

## Usage

### Quick Start with Presets

The app includes several preset heatmaps accessible via buttons:

```typescript
// Available presets
- Headache
- Back Pain
- Shoulder Pain
- Knee Pain
- Full Body Inflammation
```

Tap any preset button to load that heatmap configuration.

### Custom Hotspots

#### Adding Hotspots Programmatically

```typescript
import { Vector3 } from 'three';
import { Hotspot } from './src/shaders/heatmapShader';

const customHotspot: Hotspot = {
  id: 'custom-1',
  position: new Vector3(0, 0.5, 0), // World coordinates
  intensity: 0.8, // 0 to 1
  radius: 1.0, // World units
  label: 'Neck Pain',
};

setHotspots([...hotspots, customHotspot]);
```

#### Using Body Part Positions

Pre-defined body part coordinates are available:

```typescript
import { BODY_PARTS } from './src/utils/bodyHotspots';

const hotspot: Hotspot = {
  id: 'elbow-pain',
  position: BODY_PARTS.leftElbow,
  intensity: 0.9,
  radius: 0.7,
  label: 'Left Elbow',
};
```

Available body parts:
- Head: `head`, `forehead`
- Upper Body: `neck`, `leftShoulder`, `rightShoulder`, `chest`, `upperBack`
- Arms: `leftElbow`, `rightElbow`, `leftWrist`, `rightWrist`
- Core: `abdomen`, `lowerBack`, `leftHip`, `rightHip`
- Legs: `leftKnee`, `rightKnee`, `leftAnkle`, `rightAnkle`

### Interactive Controls

The control panel (top-right) allows you to:

1. **Adjust Intensity** - Use +/- buttons to change heat level
2. **Adjust Radius** - Increase or decrease the affected area
3. **Remove Hotspots** - Click the ✕ button
4. **Add Random Hotspot** - For testing purposes

### Creating Custom Presets

Add your own presets in `src/utils/bodyHotspots.ts`:

```typescript
export const PRESET_HEATMAPS = {
  // ... existing presets
  myCustomPreset: [
    {
      id: 'custom-1',
      position: BODY_PARTS.neck,
      intensity: 0.7,
      radius: 0.9,
      label: 'Custom Pain Point',
    },
    // Add more hotspots...
  ],
};
```

## Customization

### Changing Color Scheme

Edit the `getHeatColor` function in `src/shaders/heatmapShader.ts`:

```glsl
vec3 getHeatColor(float intensity) {
  vec3 color1 = vec3(0.0, 0.0, 0.8); // Blue (cold)
  vec3 color2 = vec3(0.0, 0.8, 0.0); // Green
  vec3 color3 = vec3(1.0, 1.0, 0.0); // Yellow
  vec3 color4 = vec3(1.0, 0.0, 0.0); // Red (hot)
  // ... interpolation logic
}
```

### Adjusting Falloff Curve

In the fragment shader, modify the influence calculation:

```glsl
float influence = 1.0 - smoothstep(0.0, radius, dist);
influence = influence * influence; // Quadratic (change to linear, cubic, etc.)
```

### Base Model Color

Change the base color in shader uniforms:

```typescript
baseColor: { value: [0.9, 0.9, 0.9] }, // RGB (light gray)
```

### Maximum Hotspot Count

Currently limited to 10 for performance. To increase:

1. Update `maxHotspots` in `createHeatmapUniforms`
2. Update array sizes in shader uniforms: `uniform vec3 hotspots[10];`

## Performance Notes

- Shader calculations run on the GPU for excellent performance
- Up to 10 hotspots render smoothly on most devices
- Uniforms update only when hotspot data changes
- No per-frame recalculations needed

## Integration with Other Models

To use this system with different 3D models:

1. Import your model GLB/GLTF file
2. Adjust body part positions in `bodyHotspots.ts` to match your model's proportions
3. Use the `HeatmapModel` component:

```typescript
<HeatmapModel 
  uri={yourModelPath} 
  hotspots={hotspots}
  position={[0, 0, 0]}
/>
```

## API Reference

### `Hotspot` Interface

```typescript
interface Hotspot {
  id: string;           // Unique identifier
  position: Vector3;    // 3D world position
  intensity: number;    // 0 to 1
  radius: number;       // Influence radius in world units
  label?: string;       // Optional display name
}
```

### `HeatmapModel` Component Props

```typescript
interface HeatmapModelProps {
  uri: string;                          // Path to GLB/GLTF model
  hotspots: Hotspot[];                  // Array of hotspots
  position?: [number, number, number];  // Model position (default: [0, -2, 0])
}
```

### `HeatmapControls` Component Props

```typescript
interface HeatmapControlsProps {
  hotspots: Hotspot[];
  onAddHotspot: (hotspot: Hotspot) => void;
  onRemoveHotspot: (id: string) => void;
  onUpdateHotspot: (id: string, updates: Partial<Hotspot>) => void;
}
```

## Use Cases

This heatmap system is perfect for:

- 🏥 **Medical Apps** - Pain tracking, symptom visualization
- 💪 **Fitness Apps** - Muscle soreness, workout intensity
- 🧘 **Wellness Apps** - Stress points, relaxation zones
- 🎮 **Gaming** - Damage visualization, character status
- 📊 **Health Analytics** - Body metrics, temperature mapping

## Troubleshooting

**Hotspots not visible?**
- Check that intensity > 0
- Verify position coordinates match your model's scale
- Ensure radius is appropriate for model size

**Colors look wrong?**
- Adjust color gradient in shader
- Check lighting setup in scene
- Verify base color setting

**Performance issues?**
- Reduce number of hotspots
- Decrease model polygon count
- Lower radius values

## Future Enhancements

Possible improvements:
- Touch-to-add hotspots on model surface
- Animation/pulsing effects
- Import/export hotspot data
- Time-based heatmap changes
- Multi-view (front/back/side) preset buttons


