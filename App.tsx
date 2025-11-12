import { Canvas } from "@react-three/fiber";
import { View, StyleSheet } from "react-native";
import { InteractiveCube } from "./src/components/InteractiveCube";
import { CameraController } from "./src/components/CameraController";
import { FaceButtons } from "./src/components/FaceButtons";
import { useCubeInteraction } from "./src/hooks/useCubeInteraction";

export default function App() {
  const {
    rotation,
    distance,
    targetRotation,
    selectedFace,
    panResponder,
    goToFace,
    handleFaceClick,
  } = useCubeInteraction();

  return (
    <View style={styles.container}>
      <View style={styles.canvas} {...panResponder.panHandlers}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 75 }}
          shadows
        >
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1.5}
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <pointLight position={[-10, -10, -10]} intensity={0.3} />

          <InteractiveCube
            selectedFace={selectedFace}
            onFaceClick={handleFaceClick}
          />

          <CameraController
            rotation={rotation}
            distance={distance}
            targetRotation={targetRotation}
          />
        </Canvas>
      </View>

      <FaceButtons onFacePress={goToFace} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  canvas: {
    flex: 1,
  },
});
