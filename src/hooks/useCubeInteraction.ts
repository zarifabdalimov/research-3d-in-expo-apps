import { useRef, useState } from "react";
import { PanResponder } from "react-native";

interface FaceRotations {
  1: { x: number; y: number };
  2: { x: number; y: number };
  3: { x: number; y: number };
  4: { x: number; y: number };
  5: { x: number; y: number };
  6: { x: number; y: number };
}

const faceRotations: FaceRotations = {
  1: { x: 0, y: 0 }, // Front (facing +Z)
  2: { x: 0, y: Math.PI }, // Back (facing -Z)
  3: { x: 0, y: Math.PI / 2 }, // Right (facing +X)
  4: { x: 0, y: -Math.PI / 2 }, // Left (facing -X)
  5: { x: Math.PI / 2, y: 0 }, // Top (facing +Y) - looking down from above
  6: { x: -Math.PI / 2, y: 0 }, // Bottom (facing -Y) - looking up from below
};

export function useCubeInteraction() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [distance, setDistance] = useState(5);
  const [targetRotation, setTargetRotation] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [selectedFace, setSelectedFace] = useState<number | null>(null);

  const currentRotation = useRef({ x: 0, y: 0 });
  const currentDistance = useRef(5);
  const gestureStartRotation = useRef({ x: 0, y: 0 });
  const gestureStartDistance = useRef(5);
  const initialPinchDistance = useRef<number | null>(null);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const goToFace = (faceNumber: 1 | 2 | 3 | 4 | 5 | 6) => {
    // Cancel any previous animation timeout
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }

    setSelectedFace(faceNumber);
    setTargetRotation(faceRotations[faceNumber]);
    currentRotation.current = faceRotations[faceNumber];

    // Clear target after animation completes
    animationTimeoutRef.current = setTimeout(() => {
      setRotation(faceRotations[faceNumber]);
      setTargetRotation(null);
      animationTimeoutRef.current = null;
    }, 1000);
  };

  // Handle click on cube face (select without navigating)
  const handleFaceClick = (faceNumber: number) => {
    setSelectedFace(faceNumber);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        // Store current rotation and distance when touch starts
        gestureStartRotation.current = { ...currentRotation.current };
        gestureStartDistance.current = currentDistance.current;
        setTargetRotation(null); // Cancel any ongoing animation
      },
      onPanResponderMove: (event, gestureState) => {
        // Single touch - rotate camera around cube
        if (event.nativeEvent.touches.length === 1) {
          // Calculate new rotation with clamping for vertical angle
          const maxVerticalAngle = Math.PI / 2 - 0.1; // Limit to prevent gimbal lock
          const rawX = gestureStartRotation.current.x - gestureState.dy * 0.005;
          const clampedX = Math.max(
            -maxVerticalAngle,
            Math.min(maxVerticalAngle, rawX),
          );

          const newRotation = {
            x: clampedX,
            y: gestureStartRotation.current.y - gestureState.dx * 0.005,
          };
          currentRotation.current = newRotation;
          setRotation(newRotation);
        }
        // Two touches - pinch to zoom
        else if (event.nativeEvent.touches.length === 2) {
          const touch1 = event.nativeEvent.touches[0];
          const touch2 = event.nativeEvent.touches[1];
          const touchDistance = Math.sqrt(
            Math.pow(touch2.pageX - touch1.pageX, 2) +
              Math.pow(touch2.pageY - touch1.pageY, 2),
          );

          if (initialPinchDistance.current === null) {
            initialPinchDistance.current = touchDistance;
          } else {
            const scale = initialPinchDistance.current / touchDistance;
            const newDistance = gestureStartDistance.current * scale;
            const clampedDistance = Math.max(2, Math.min(10, newDistance));
            currentDistance.current = clampedDistance;
            setDistance(clampedDistance);
          }
        }
      },
      onPanResponderRelease: () => {
        // Reset pinch zoom tracking
        initialPinchDistance.current = null;
      },
    }),
  ).current;

  return {
    rotation,
    distance,
    targetRotation,
    selectedFace,
    panResponder,
    goToFace,
    handleFaceClick,
  };
}
