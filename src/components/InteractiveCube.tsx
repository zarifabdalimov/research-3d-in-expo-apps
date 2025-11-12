import { ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { DoubleSide, Mesh, MeshStandardMaterial } from "three";
import { MATERIAL_COLORS } from "../constants/colors";
import { Digit } from "./Digit";

// Map material index back to face number
const materialIndexToFace: { [key: number]: number } = {
  4: 1, // Front
  5: 2, // Back
  0: 3, // Right
  1: 4, // Left
  2: 5, // Top
  3: 6, // Bottom
};

interface InteractiveCubeProps {
  selectedFace: number | null;
  onFaceClick: (faceNumber: number) => void;
}

export function InteractiveCube({
  selectedFace,
  onFaceClick,
}: InteractiveCubeProps) {
  const meshRef = useRef<Mesh>(null);

  // Create materials with different colors for each face (no changes based on selection)
  const materials = useMemo(() => {
    return MATERIAL_COLORS.map((color) => {
      return new MeshStandardMaterial({
        color,
        metalness: 0.3,
        roughness: 0.4,
        side: DoubleSide,
      });
    });
  }, []);

  // Handle click on cube face
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();

    // Get the face index from the intersection
    if (event.face) {
      // BoxGeometry has 2 triangles per face (12 triangles total, 6 faces)
      // Each face uses indices: face 0 = indices 0-1, face 1 = indices 2-3, etc.
      const faceIndex = Math.floor(event.faceIndex! / 2);
      const faceNumber = materialIndexToFace[faceIndex];

      if (faceNumber) {
        onFaceClick(faceNumber);
      }
    }
  };

  return (
    <group>
      {/* Cube with different colored faces */}
      <mesh
        ref={meshRef}
        material={materials}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "default";
        }}
      >
        <boxGeometry args={[2, 2, 2]} />
      </mesh>

      {/* Numbers on each face */}
      <Digit
        number={1}
        position={[0, 0, 1.03]}
        rotation={[0, 0, 0]}
        isSelected={selectedFace === 1}
      />
      <Digit
        number={2}
        position={[0, 0, -1.03]}
        rotation={[0, Math.PI, 0]}
        isSelected={selectedFace === 2}
      />
      <Digit
        number={3}
        position={[1.03, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        isSelected={selectedFace === 3}
      />
      <Digit
        number={4}
        position={[-1.03, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        isSelected={selectedFace === 4}
      />
      <Digit
        number={5}
        position={[0, 1.03, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        isSelected={selectedFace === 5}
      />
      <Digit
        number={6}
        position={[0, -1.03, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        isSelected={selectedFace === 6}
      />
    </group>
  );
}
