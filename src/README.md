# 3D Research Project - Code Structure

This directory contains the organized components and hooks for the 3D visualization application.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Digit.tsx       # 3D number rendering component
│   ├── InteractiveCube.tsx  # Main cube with colored faces
│   ├── CameraController.tsx # Camera movement controller
│   ├── FaceButtons.tsx # Bottom navigation buttons
│   ├── HeatmapModel.tsx     # 3D model with heatmap shader
│   └── HeatmapControls.tsx  # UI for managing hotspots
├── hooks/              # Custom React hooks
│   └── useCubeInteraction.ts # Gesture handling & state management
├── shaders/            # GLSL shader code
│   └── heatmapShader.ts     # Custom heatmap vertex/fragment shaders
├── utils/              # Utility functions and data
│   └── bodyHotspots.ts      # Body part positions & presets
└── constants/          # Shared constants
    └── colors.ts       # Color definitions for cube faces
```

---

## 🔥 HEATMAP SYSTEM (New!)

### Components

#### `HeatmapModel.tsx`

Applies custom shader material to 3D models for heatmap visualization.

**Props:**
- `uri: string` - Path to GLB/GLTF model file
- `hotspots: Hotspot[]` - Array of hotspot configurations
- `position?: [number, number, number]` - Model position in 3D space

**Features:**
- Automatically applies heatmap shader to all meshes
- Updates uniforms when hotspots change
- GPU-accelerated rendering
- Supports up to 10 simultaneous hotspots

#### `HeatmapControls.tsx`

Interactive UI for managing hotspots.

**Props:**
- `hotspots: Hotspot[]` - Current hotspots
- `onAddHotspot: (hotspot: Hotspot) => void` - Add callback
- `onRemoveHotspot: (id: string) => void` - Remove callback
- `onUpdateHotspot: (id: string, updates: Partial<Hotspot>) => void` - Update callback

**Features:**
- Adjust intensity (+/- buttons)
- Adjust radius (+/- buttons)
- Remove individual hotspots
- Add random hotspots for testing

### Shaders

#### `heatmapShader.ts`

Custom GLSL shaders for rendering heatmaps.

**Exports:**
- `heatmapVertexShader` - Passes position/normal to fragment shader
- `heatmapFragmentShader` - Calculates heatmap colors
- `createHeatmapUniforms()` - Helper to create shader uniforms
- `Hotspot` interface - TypeScript type for hotspot data

**Shader Features:**
- Multi-hotspot blending
- Smooth color gradients (blue → green → yellow → red)
- Quadratic falloff for natural appearance
- Simple directional lighting

**Uniforms:**
- `hotspots[10]` - Array of 3D positions
- `intensities[10]` - Heat intensity (0-1)
- `radii[10]` - Influence radius
- `hotspotCount` - Number of active hotspots
- `baseColor` - Base model color
- `opacity` - Material transparency

### Utilities

#### `bodyHotspots.ts`

Pre-defined body part positions and heatmap presets.

**Exports:**
- `BODY_PARTS` - Named 3D positions for body parts (head, chest, knees, etc.)
- `PRESET_HEATMAPS` - Ready-to-use heatmap configurations:
  - `headache` - Forehead hotspot
  - `backPain` - Upper & lower back
  - `shoulderPain` - Both shoulders
  - `kneePain` - Both knees
  - `fullBodyInflammation` - Multiple body parts
  - `demo` - Showcase preset

**Usage:**
```typescript
import { BODY_PARTS, PRESET_HEATMAPS } from './utils/bodyHotspots';

// Use predefined position
const hotspot = {
  position: BODY_PARTS.leftShoulder,
  intensity: 0.8,
  radius: 1.0,
};

// Load preset
setHotspots(PRESET_HEATMAPS.backPain);
```

---

## 🧩 Components

### `Digit.tsx`

Renders 3D numbers (1-6) on each cube face using basic box geometry.

- Props: `number`, `position`, `rotation`, `isSelected`
- Changes color to red when selected

### `InteractiveCube.tsx`

Main cube component with 6 colored faces and numbers.

- Props: `selectedFace`, `onFaceClick`
- Uses `MATERIAL_COLORS` from constants
- Each face has a unique color
- Handles click events on cube faces
- Shows cursor pointer on hover

### `CameraController.tsx`

Manages camera position and smooth animations.

- Props: `rotation`, `distance`, `targetRotation`
- Handles smooth transitions when navigating to faces

### `FaceButtons.tsx`

Bottom navigation with 6 buttons (one per face).

- Props: `onFacePress`
- Button colors match corresponding cube faces

## 🪝 Hooks

### `useCubeInteraction.ts`

Custom hook managing all cube interaction logic:

- **Rotation state**: Camera rotation around cube
- **Zoom state**: Camera distance (2-10 units)
- **Gesture handling**: Pan & pinch gestures
- **Face navigation**: Animate camera to specific faces
- **Selection tracking**: Currently selected face

**Returns:**

```typescript
{
  rotation: { x: number, y: number },
  distance: number,
  targetRotation: { x: number, y: number } | null,
  selectedFace: number | null,
  panResponder: PanResponderInstance,
  goToFace: (faceNumber: 1-6) => void,
  handleFaceClick: (faceNumber: number) => void
}
```

## 🎨 Constants

### `colors.ts`

Centralized color definitions:

- `CUBE_FACE_COLORS`: Named colors for each face
- `BUTTON_COLORS`: Button colors in face number order (1-6)
- `MATERIAL_COLORS`: Material colors in BoxGeometry order

## 🎮 Features

### Gesture Controls

- **Single-finger drag**: Rotate camera around cube
- **Two-finger pinch**: Zoom in/out
- **Button press**: Animate to specific face
- **Click on cube face**: Highlight that face's number

### Visual Feedback

- Selected face number turns red
- Smooth camera animations (1 second)
- Face colors match button colors

### Face Mapping

- Face 1: Front (Red)
- Face 2: Back (Cyan)
- Face 3: Right (Blue)
- Face 4: Left (Light Orange)
- Face 5: Top (Mint)
- Face 6: Bottom (Yellow)

## 🔧 Technical Details

### Camera Rotations

Uses spherical coordinates for smooth orbiting:

```typescript
x = distance * sin(y) * cos(x);
y = distance * sin(x);
z = distance * cos(y) * cos(x);
```

### BoxGeometry Face Order

Three.js `BoxGeometry` orders faces as:

1. Right (+X)
2. Left (-X)
3. Top (+Y)
4. Bottom (-Y)
5. Front (+Z)
6. Back (-Z)

This is why we need the `MATERIAL_COLORS` array to map our face numbers correctly.
