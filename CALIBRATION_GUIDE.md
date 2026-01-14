# Heatmap Calibration Guide

Since every 3D model has different proportions and positioning, you'll need to calibrate the hotspot positions to match your `human_body.glb` model.

## Quick Calibration Steps

### 1. Load the Demo Preset

Start the app and tap the **"Demo"** button. This will show hotspots at several body parts.

### 2. Identify Misaligned Hotspots

Rotate the model and check if the colored heatmap spots align with the intended body parts:
- Head
- Chest
- Elbows (left & right)
- Knees (left & right)

### 3. Find Your Model's Scale and Position

The model is currently positioned at `[0, -2, 0]` in `App.tsx`. If your model is too high or low, adjust this:

```typescript
<HeatmapModel uri={model} hotspots={hotspots} position={[0, -2, 0]} />
//                                                    ^   ^   ^
//                                                    X   Y   Z
```

### 4. Adjust Body Part Coordinates

Open `src/utils/bodyHotspots.ts` and modify the `BODY_PARTS` positions to match your model.

#### Finding Coordinates

The easiest way to find correct coordinates:

1. **Enable the "Add Random Hotspot" button** - It's already in the UI!
2. **Modify it to log positions** - Add console logging:

```typescript
// In HeatmapControls.tsx, modify the Add button
onPress={() => {
  const randomY = Math.random() * 2 - 1;
  console.log('Position:', { x: 0, y: randomY, z: 0 });
  onAddHotspot({
    id: Date.now().toString(),
    position: { x: 0, y: randomY, z: 0 } as any,
    intensity: 0.7,
    radius: 1.0,
    label: "New Hotspot",
  });
}}
```

3. **Click multiple times** and note which Y values correspond to which body parts
4. **Manually adjust X and Z** - Try values like:
   - X: -0.3 to 0.3 (left to right)
   - Y: -2 to 1 (feet to head, depending on model)
   - Z: -0.2 to 0.2 (back to front)

### 5. Update Body Parts Systematically

Start with obvious parts:

```typescript
export const BODY_PARTS: Record<string, Vector3> = {
  head: new Vector3(0, YOUR_HEAD_Y, 0),
  chest: new Vector3(0, YOUR_CHEST_Y, 0.1),
  leftKnee: new Vector3(0.15, YOUR_KNEE_Y, 0),
  rightKnee: new Vector3(-0.15, YOUR_KNEE_Y, 0),
  // ... etc
};
```

### 6. Adjust Radii

If hotspots are too large or small, modify the `radius` values in the presets:

```typescript
demo: [
  {
    id: "demo-head",
    position: BODY_PARTS.head,
    intensity: 0.8,
    radius: 0.6, // Make smaller: 0.4, Make larger: 1.0
    label: "Head",
  },
  // ...
]
```

## Tips

### Model Too Small/Large?

The shader works in world space units. If your model is at a different scale:

- **Small model** - Reduce all radii (try 0.3-0.5)
- **Large model** - Increase all radii (try 1.5-3.0)

### Hotspots Not Visible?

1. **Check model position** - Ensure it's at `[0, -2, 0]` or adjust
2. **Increase intensity** - Set to 0.9 or 1.0
3. **Increase radius** - Try doubling it
4. **Check Z position** - Hotspots behind the model won't show from front view

### Fine-tuning Left/Right Body Parts

For symmetrical parts (shoulders, elbows, knees):

```typescript
leftShoulder: new Vector3(0.3, 0.4, 0),   // Positive X = left
rightShoulder: new Vector3(-0.3, 0.4, 0), // Negative X = right
```

Keep the X values opposite and equal magnitude.

### Front vs Back Positioning

Use the Z coordinate:

```typescript
chest: new Vector3(0, 0.2, 0.1),      // Positive Z = front
upperBack: new Vector3(0, 0.2, -0.1),  // Negative Z = back
```

## Testing Workflow

1. **Modify** `bodyHotspots.ts`
2. **Reload** the app (hot reload should work)
3. **Tap "Demo"** to see your changes
4. **Rotate model** to verify from all angles
5. **Repeat** until satisfied

## Common Model Variations

### Model Starts at Origin

If your model's feet are at Y=0:

```typescript
head: new Vector3(0, 1.8, 0),
chest: new Vector3(0, 1.2, 0),
leftKnee: new Vector3(0.15, 0.5, 0),
// etc.
```

### Model Uses Different Scale

If your model is in centimeters or different units, scale all positions:

```typescript
const SCALE = 0.01; // If model is in cm, convert to meters

head: new Vector3(0, 180 * SCALE, 0),
chest: new Vector3(0, 120 * SCALE, 0),
// etc.
```

### T-Pose vs A-Pose

If arms are in different positions:

- **T-pose**: Arms horizontal, X: ±0.4 to ±0.6 for elbows
- **A-pose**: Arms angled down, X: ±0.3 to ±0.4 for elbows

## Quick Reference: Typical Proportions

For a model centered at origin with height ~2 units:

```typescript
Head:     Y = 0.8 to 1.0
Neck:     Y = 0.5 to 0.7
Chest:    Y = 0.2 to 0.4
Hips:     Y = -0.4 to -0.6
Knees:    Y = -1.0 to -1.3
Ankles:   Y = -1.7 to -1.9

Shoulders: X = ±0.3
Elbows:    X = ±0.4 to ±0.5
Hips:      X = ±0.15 to ±0.2
Knees:     X = ±0.1 to ±0.15
```

Adjust these based on your actual model!

## Advanced: Adding a Position Helper

For precise calibration, you can add a visual helper. Create a small sphere at each hotspot position:

```typescript
// In HeatmapModel.tsx, add:
{hotspots.map(hotspot => (
  <mesh key={`helper-${hotspot.id}`} position={[
    hotspot.position.x,
    hotspot.position.y,
    hotspot.position.z
  ]}>
    <sphereGeometry args={[0.05, 16, 16]} />
    <meshBasicMaterial color="yellow" />
  </mesh>
))}
```

This will show yellow dots at hotspot centers, making alignment obvious.

---

**Once calibrated, your heatmap will look professional and accurate!** 🎯


