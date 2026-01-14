import { useFrame, useThree } from "@react-three/fiber";
import { MutableRefObject, useRef } from "react";
import { Vector3 } from "three";

interface CameraControllerProps {
  rotationRef: MutableRefObject<{ x: number; y: number }>;
  distanceRef: MutableRefObject<number>;
  targetRotationRef: MutableRefObject<{ x: number; y: number } | null>;
}

export function CameraController({
  rotationRef,
  distanceRef,
  targetRotationRef,
}: CameraControllerProps) {
  const { camera } = useThree();
  const currentRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    // Smoothly animate to target rotation if set
    if (targetRotationRef.current) {
      currentRotation.current.x +=
        (targetRotationRef.current.x - currentRotation.current.x) * 0.1;
      currentRotation.current.y +=
        (targetRotationRef.current.y - currentRotation.current.y) * 0.1;
    } else {
      currentRotation.current.x = rotationRef.current.x;
      currentRotation.current.y = rotationRef.current.y;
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
    const x = distanceRef.current * Math.sin(phi) * Math.sin(theta);
    const y = distanceRef.current * Math.cos(phi);
    const z = distanceRef.current * Math.sin(phi) * Math.cos(theta);

    camera.position.set(x, y, z);
    camera.lookAt(new Vector3(0, 0, 0));
  });

  return null;
}
