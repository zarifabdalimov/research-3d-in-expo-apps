import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { Vector3 } from "three";

interface CameraControllerProps {
  rotation: { x: number; y: number };
  distance: number;
  targetRotation: { x: number; y: number } | null;
}

export function CameraController({
  rotation,
  distance,
  targetRotation,
}: CameraControllerProps) {
  const { camera } = useThree();
  const currentRotation = useRef({ x: rotation.x, y: rotation.y });

  useFrame(() => {
    // Smoothly animate to target rotation if set
    if (targetRotation) {
      currentRotation.current.x +=
        (targetRotation.x - currentRotation.current.x) * 0.1;
      currentRotation.current.y +=
        (targetRotation.y - currentRotation.current.y) * 0.1;
    } else {
      currentRotation.current.x = rotation.x;
      currentRotation.current.y = rotation.y;
    }

    // Clamp vertical rotation to prevent gimbal lock
    // Limit to slightly less than ±90 degrees to avoid flipping
    const maxVerticalAngle = Math.PI / 2 - 0.1;
    const clampedX = Math.max(
      -maxVerticalAngle,
      Math.min(maxVerticalAngle, currentRotation.current.x),
    );

    // Use spherical coordinates for smooth camera positioning
    // Phi (vertical angle) and Theta (horizontal angle)
    const phi = Math.PI / 2 - clampedX; // Convert to spherical coordinate (0 = top, PI = bottom)
    const theta = currentRotation.current.y;

    // Calculate position using proper spherical coordinates
    const x = distance * Math.sin(phi) * Math.sin(theta);
    const y = distance * Math.cos(phi);
    const z = distance * Math.sin(phi) * Math.cos(theta);

    camera.position.set(x, y, z);
    camera.lookAt(new Vector3(0, 0, 0));
  });

  return null;
}
