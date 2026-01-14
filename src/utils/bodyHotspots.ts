import { Vector3 } from "three";
import { Hotspot } from "../shaders/heatmapShader";

// Predefined body part positions for common hotspot locations
// These coordinates are calibrated for human_body.glb model positioned at [0, -2, 0]
export const BODY_PARTS: Record<string, Vector3> = {
  // Head
  head: new Vector3(0, 0, 0),
  forehead: new Vector3(0, 0.1, 0.15),

  // Upper body
  neck: new Vector3(0, -0.3, 0),
  leftShoulder: new Vector3(0.3, -0.4, 0),
  rightShoulder: new Vector3(-0.3, -0.4, 0),
  chest: new Vector3(0, -0.6, 0.1),
  upperBack: new Vector3(0, -0.5, -0.15),

  // Arms
  leftElbow: new Vector3(0.4, -0.9, 0),
  rightElbow: new Vector3(-0.4, -0.9, 0),
  leftWrist: new Vector3(0.45, -1.4, 0),
  rightWrist: new Vector3(-0.45, -1.4, 0),

  // Core
  abdomen: new Vector3(0, -1.0, 0.1),
  lowerBack: new Vector3(0, -1.0, -0.15),
  leftHip: new Vector3(0.2, -1.3, 0),
  rightHip: new Vector3(-0.2, -1.3, 0),

  // Legs
  leftKnee: new Vector3(0.15, -1.8, 0),
  rightKnee: new Vector3(-0.15, -1.8, 0),
  leftAnkle: new Vector3(0.15, -2.4, 0),
  rightAnkle: new Vector3(-0.15, -2.4, 0),
};

// Predefined hotspot presets for common scenarios
export const PRESET_HEATMAPS: Record<string, Hotspot[]> = {
  headache: [
    {
      id: "headache-1",
      position: BODY_PARTS.forehead,
      intensity: 0.9,
      radius: 0.8,
      label: "Headache",
    },
  ],
  backPain: [
    {
      id: "back-upper",
      position: BODY_PARTS.upperBack,
      intensity: 0.8,
      radius: 1.2,
      label: "Upper Back Pain",
    },
    {
      id: "back-lower",
      position: BODY_PARTS.lowerBack,
      intensity: 0.9,
      radius: 1.0,
      label: "Lower Back Pain",
    },
  ],
  shoulderPain: [
    {
      id: "shoulder-left",
      position: BODY_PARTS.leftShoulder,
      intensity: 0.85,
      radius: 0.9,
      label: "Left Shoulder",
    },
    {
      id: "shoulder-right",
      position: BODY_PARTS.rightShoulder,
      intensity: 0.85,
      radius: 0.9,
      label: "Right Shoulder",
    },
  ],
  kneePain: [
    {
      id: "knee-left",
      position: BODY_PARTS.leftKnee,
      intensity: 0.7,
      radius: 0.7,
      label: "Left Knee",
    },
    {
      id: "knee-right",
      position: BODY_PARTS.rightKnee,
      intensity: 0.7,
      radius: 0.7,
      label: "Right Knee",
    },
  ],
  fullBodyInflammation: [
    {
      id: "inflammation-1",
      position: BODY_PARTS.neck,
      intensity: 0.6,
      radius: 0.8,
      label: "Neck",
    },
    {
      id: "inflammation-2",
      position: BODY_PARTS.chest,
      intensity: 0.5,
      radius: 1.2,
      label: "Chest",
    },
    {
      id: "inflammation-3",
      position: BODY_PARTS.leftElbow,
      intensity: 0.7,
      radius: 0.6,
      label: "Left Elbow",
    },
    {
      id: "inflammation-4",
      position: BODY_PARTS.rightElbow,
      intensity: 0.7,
      radius: 0.6,
      label: "Right Elbow",
    },
    {
      id: "inflammation-5",
      position: BODY_PARTS.leftHip,
      intensity: 0.6,
      radius: 0.8,
      label: "Left Hip",
    },
    {
      id: "inflammation-6",
      position: BODY_PARTS.rightHip,
      intensity: 0.6,
      radius: 0.8,
      label: "Right Hip",
    },
  ],
  demo: [
    {
      id: "demo-head",
      position: BODY_PARTS.head,
      intensity: 0.8,
      radius: 0.6,
      label: "Head",
    },
    {
      id: "demo-chest",
      position: BODY_PARTS.chest,
      intensity: 0.6,
      radius: 1.0,
      label: "Chest",
    },
    {
      id: "demo-elbow-left",
      position: BODY_PARTS.leftElbow,
      intensity: 0.9,
      radius: 0.5,
      label: "Left Elbow",
    },
    {
      id: "demo-elbow-right",
      position: BODY_PARTS.rightElbow,
      intensity: 0.9,
      radius: 0.5,
      label: "Right Elbow",
    },
    {
      id: "demo-knee-left",
      position: BODY_PARTS.leftKnee,
      intensity: 0.7,
      radius: 0.6,
      label: "Left Knee",
    },
    {
      id: "demo-knee-right",
      position: BODY_PARTS.rightKnee,
      intensity: 0.7,
      radius: 0.6,
      label: "Right Knee",
    },
  ],
};

