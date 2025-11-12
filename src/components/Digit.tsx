interface DigitProps {
  number: number;
  position: [number, number, number];
  rotation: [number, number, number];
  isSelected?: boolean;
}

export function Digit({ number, position, rotation, isSelected }: DigitProps) {
  const thickness = 0.05;
  const width = 0.08;
  const height = 0.12;
  const digitColor = isSelected ? "red" : "white";

  return (
    <group position={position} rotation={rotation}>
      {/* Number 1 */}
      {number === 1 && (
        <>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[width, height * 3, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
        </>
      )}

      {/* Number 2 */}
      {number === 2 && (
        <>
          <mesh position={[0, height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[width * 0.85, height * 0.5, 0]}>
            <boxGeometry args={[width, height, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[-width * 0.85, -height * 0.5, 0]}>
            <boxGeometry args={[width, height, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, -height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
        </>
      )}

      {/* Number 3 */}
      {number === 3 && (
        <>
          <mesh position={[0, height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, -height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[width * 0.85, 0, 0]}>
            <boxGeometry args={[width, height * 3, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
        </>
      )}

      {/* Number 4 */}
      {number === 4 && (
        <>
          <mesh position={[-width * 0.85, height * 0.5, 0]}>
            <boxGeometry args={[width, height * 2, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[width * 0.85, 0, 0]}>
            <boxGeometry args={[width, height * 3, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
        </>
      )}

      {/* Number 5 */}
      {number === 5 && (
        <>
          <mesh position={[0, height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[-width * 0.85, height * 0.5, 0]}>
            <boxGeometry args={[width, height, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[width * 0.85, -height * 0.5, 0]}>
            <boxGeometry args={[width, height, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, -height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
        </>
      )}

      {/* Number 6 */}
      {number === 6 && (
        <>
          <mesh position={[0, height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[-width * 0.85, 0, 0]}>
            <boxGeometry args={[width, height * 3, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[width * 0.85, -height * 0.5, 0]}>
            <boxGeometry args={[width, height, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
          <mesh position={[0, -height, 0]}>
            <boxGeometry args={[width * 2.5, width, thickness]} />
            <meshStandardMaterial color={digitColor} />
          </mesh>
        </>
      )}
    </group>
  );
}

