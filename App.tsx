import { Environment, OrbitControls } from "@react-three/drei/native";
import { Canvas } from "@react-three/fiber/native";
import React, { useState, useMemo, useCallback } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import model from "./assets/human_body.glb";
import { CameraController } from "./src/components/CameraController";
import { HeatmapControls } from "./src/components/HeatmapControls";
import { HeatmapModel } from "./src/components/HeatmapModel";
import { useCubeInteraction } from "./src/hooks/useCubeInteraction";
import { Hotspot } from "./src/shaders/heatmapShader";
import { PRESET_HEATMAPS } from "./src/utils/bodyHotspots";

export default function App() {
  const { rotationRef, distanceRef, targetRotationRef, panResponder, goToFace } =
    useCubeInteraction();

  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [showControls, setShowControls] = useState(true);

  const handleAddHotspot = useCallback((hotspot: Hotspot) => {
    setHotspots((prev) => [...prev, hotspot]);
  }, []);

  const handleRemoveHotspot = useCallback((id: string) => {
    setHotspots((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const handleUpdateHotspot = useCallback((id: string, updates: Partial<Hotspot>) => {
    setHotspots((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
    );
  }, []);

  const loadPreset = useCallback((presetName: keyof typeof PRESET_HEATMAPS) => {
    setHotspots(PRESET_HEATMAPS[presetName]);
  }, []);

  console.log('[debug]', 'render')
  return (
    <View style={styles.container}>
      <View style={styles.canvas} {...panResponder.panHandlers}>
        <Canvas style={{ flex: 1 }}>
          <Environment preset="apartment" />
          <HeatmapModel uri={model} hotspots={hotspots} />
          <CameraController
            rotationRef={rotationRef}
            distanceRef={distanceRef}
            targetRotationRef={targetRotationRef}
          />
        </Canvas>
      </View>

      {/* Preset buttons */}
      <View style={styles.presetContainer}>
        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => loadPreset("demo")}
        >
          <Text style={styles.presetButtonText}>Demo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => loadPreset("headache")}
        >
          <Text style={styles.presetButtonText}>Headache</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => loadPreset("backPain")}
        >
          <Text style={styles.presetButtonText}>Back Pain</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => loadPreset("shoulderPain")}
        >
          <Text style={styles.presetButtonText}>Shoulders</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.presetButton}
          onPress={() => loadPreset("kneePain")}
        >
          <Text style={styles.presetButtonText}>Knees</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.presetButton, styles.clearButton]}
          onPress={() => setHotspots([])}
        >
          <Text style={styles.presetButtonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Toggle controls button */}
      <TouchableOpacity
        style={styles.toggleButton}
        onPress={() => setShowControls(!showControls)}
      >
        <Text style={styles.toggleButtonText}>
          {showControls ? "Hide" : "Show"} Controls
        </Text>
      </TouchableOpacity>

      {/* Heatmap controls */}
      {showControls && (
        <HeatmapControls
          hotspots={hotspots}
          onAddHotspot={handleAddHotspot}
          onRemoveHotspot={handleRemoveHotspot}
          onUpdateHotspot={handleUpdateHotspot}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  canvas: {
    flex: 1,
  },
  presetContainer: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  presetButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  clearButton: {
    backgroundColor: "#FF3B30",
  },
  presetButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  toggleButton: {
    position: "absolute",
    bottom: 120,
    left: 20,
    backgroundColor: "rgba(0, 122, 255, 0.95)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },
  toggleButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});
