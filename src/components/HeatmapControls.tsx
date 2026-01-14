import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Hotspot } from "../shaders/heatmapShader";

interface HeatmapControlsProps {
  hotspots: Hotspot[];
  onAddHotspot: (hotspot: Hotspot) => void;
  onRemoveHotspot: (id: string) => void;
  onUpdateHotspot: (id: string, updates: Partial<Hotspot>) => void;
}

export const HeatmapControls = React.memo(function HeatmapControls({
  hotspots,
  onAddHotspot,
  onRemoveHotspot,
  onUpdateHotspot,
}: HeatmapControlsProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heatmap Controls</Text>

      <ScrollView style={styles.hotspotList}>
        {hotspots.map((hotspot) => (
          <View key={hotspot.id} style={styles.hotspotItem}>
            <View style={styles.hotspotHeader}>
              <Text style={styles.hotspotLabel}>
                {hotspot.label || `Hotspot ${hotspot.id}`}
              </Text>
              <TouchableOpacity
                onPress={() => onRemoveHotspot(hotspot.id)}
                style={styles.removeButton}
              >
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>
                Intensity: {(hotspot.intensity * 100).toFixed(0)}%
              </Text>
              <View style={styles.sliderButtons}>
                <TouchableOpacity
                  onPress={() =>
                    onUpdateHotspot(hotspot.id, {
                      intensity: Math.max(0, hotspot.intensity - 0.1),
                    })
                  }
                  style={styles.sliderButton}
                >
                  <Text>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    onUpdateHotspot(hotspot.id, {
                      intensity: Math.min(1, hotspot.intensity + 0.1),
                    })
                  }
                  style={styles.sliderButton}
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>
                Radius: {hotspot.radius.toFixed(1)}
              </Text>
              <View style={styles.sliderButtons}>
                <TouchableOpacity
                  onPress={() =>
                    onUpdateHotspot(hotspot.id, {
                      radius: Math.max(0.1, hotspot.radius - 0.2),
                    })
                  }
                  style={styles.sliderButton}
                >
                  <Text>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    onUpdateHotspot(hotspot.id, {
                      radius: Math.min(3, hotspot.radius + 0.2),
                    })
                  }
                  style={styles.sliderButton}
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.addButtonsContainer}>
        <TouchableOpacity
          style={[styles.addButton, { flex: 1 }]}
          onPress={() => {
            // Add hotspot at head level
            const y = 2.9;
            onAddHotspot({
              id: Date.now().toString(),
              position: { x: 0, y: y, z: 0 } as any,
              intensity: 0.7,
              radius: 0.8,
              label: `Head Y=${y}`,
            });
          }}
        >
          <Text style={styles.addButtonText}>+ Head</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addButton, { flex: 1, marginLeft: 8 }]}
          onPress={() => {
            // Add hotspot at chest level
            const y = 0.5;
            onAddHotspot({
              id: Date.now().toString(),
              position: { x: 0, y: y, z: 0.1 } as any,
              intensity: 0.7,
              radius: 1.0,
              label: `Chest Y=${y}`,
            });
          }}
        >
          <Text style={styles.addButtonText}>+ Chest</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 120,
    left: 20,
    right: 20,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    maxHeight: "50%",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  hotspotList: {
    maxHeight: 400,
  },
  hotspotItem: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  hotspotHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  hotspotLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  removeButton: {
    backgroundColor: "#ff4444",
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  removeButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  sliderContainer: {
    marginTop: 8,
  },
  sliderLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  sliderButtons: {
    flexDirection: "row",
    gap: 8,
  },
  sliderButton: {
    backgroundColor: "#007AFF",
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 40,
  },
  addButtonsContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  addButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});

