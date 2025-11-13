import { Environment, OrbitControls, useGLTF } from "@react-three/drei/native";
import { Canvas } from "@react-three/fiber/native";
import { View } from "react-native";
import model from "./assets/Duck.glb";
import { CameraController } from "./src/components/CameraController";
import { FaceButtons } from "./src/components/FaceButtons";
import { useCubeInteraction } from "./src/hooks/useCubeInteraction";

export default function App() {
  const { rotation, distance, targetRotation, panResponder, goToFace } =
    useCubeInteraction();

  return (
    <View
      style={{
        flex: 1,
      }}
      {...panResponder.panHandlers}
    >
      <Canvas>
        <OrbitControls />
        <Environment preset="apartment" />
        <Model uri={model} />
        <CameraController
          rotation={rotation}
          distance={distance}
          targetRotation={targetRotation}
        />
      </Canvas>
      <FaceButtons onFacePress={goToFace} />
    </View>
  );
}

function Model({ uri }: { uri: string }) {
  const gltf = useGLTF(uri);

  return <primitive object={gltf.scene} />;
}
