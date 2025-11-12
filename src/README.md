# 3D Interactive Cube - Code Structure

This directory contains the organized components and hooks for the 3D interactive cube application.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Digit.tsx       # 3D number rendering component
│   ├── InteractiveCube.tsx  # Main cube with colored faces
│   ├── CameraController.tsx # Camera movement controller
│   └── FaceButtons.tsx # Bottom navigation buttons
├── hooks/              # Custom React hooks
│   └── useCubeInteraction.ts # Gesture handling & state management
└── constants/          # Shared constants
    └── colors.ts       # Color definitions for cube faces
```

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
