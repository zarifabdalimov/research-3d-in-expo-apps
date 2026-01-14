# Quick Start Guide

Get your heatmap system running in 3 minutes!

## 1. Run the App

```bash
# iOS
pnpm ios

# Android
pnpm android
```

## 2. Try the Presets

Once the app loads, you'll see buttons at the bottom:

- **Demo** - Shows multiple hotspots (head, chest, elbows, knees)
- **Headache** - Single hotspot on the forehead
- **Back Pain** - Upper and lower back hotspots
- **Shoulders** - Both shoulder hotspots
- **Knees** - Both knee hotspots
- **Clear** - Remove all hotspots

**Tap "Demo" first** to see the full effect!

## 3. Interact with the Model

- **Rotate**: Drag with one finger to rotate the model
- **Zoom**: Pinch to zoom in/out
- **Pan**: Drag with two fingers to move the model

## 4. Adjust Hotspots

Tap **"Show/Hide Controls"** (top-left) to open the control panel.

For each hotspot you can:
- **Adjust Intensity** (+/- buttons) - Changes how "hot" it appears
- **Adjust Radius** (+/- buttons) - Changes the size of the affected area
- **Remove** (✕ button) - Deletes the hotspot

## 5. Add Custom Hotspots

Click **"+ Add Random Hotspot"** in the controls panel to add a new hotspot at a random position.

## What You Should See

The heatmap uses a color gradient:
- 🔵 **Blue** = No heat (base color)
- 🟢 **Green** = Low heat
- 🟡 **Yellow** = Medium heat
- 🔴 **Red** = High heat

Multiple hotspots blend together naturally!

## First Time Calibration

The demo hotspots are positioned for a standard human model. If they don't align with your model:

1. See **CALIBRATION_GUIDE.md** for detailed adjustment instructions
2. Modify positions in `src/utils/bodyHotspots.ts`
3. The app will hot-reload automatically

## Need More Info?

- **HEATMAP_USAGE.md** - Complete API and usage guide
- **CALIBRATION_GUIDE.md** - How to adjust for your specific model
- **HEATMAP_IMPLEMENTATION.md** - Technical details and architecture

## Troubleshooting

### Hotspots not visible?
- Try the "Demo" preset first
- Increase intensity to 1.0
- Make sure the model is visible
- Check that you're looking at the front of the model

### Model looks wrong?
- The model position is `[0, -2, 0]` in `App.tsx`
- Adjust if your model is too high/low

### Controls panel in the way?
- Tap "Hide Controls" button (top-left)
- The panel is draggable in future versions

## What's Next?

Now that it's working, you can:

1. **Create custom presets** for your specific use case
2. **Adjust colors** to match your app's theme
3. **Add more body parts** to the position library
4. **Integrate with your data** - connect hotspot data to your backend

Enjoy your new heatmap visualization system! 🎉


