import { useGLTF } from "@react-three/drei/native";
import { useFrame } from "@react-three/fiber/native";
import React, { useRef, useMemo, useEffect } from "react";
import { Mesh, ShaderMaterial, Vector3 } from "three";
import {
  createHeatmapUniforms,
  heatmapFragmentShader,
  heatmapVertexShader,
  Hotspot,
} from "../shaders/heatmapShader";

interface HeatmapModelProps {
  uri: string;
  hotspots: Hotspot[];
  position?: [number, number, number];
}

export const HeatmapModel = React.memo(function HeatmapModel({ uri, hotspots, position = [0, -2, 0] }: HeatmapModelProps) {
  const gltf = useGLTF(uri);
  const materialRef = useRef<ShaderMaterial>(null);

  // Create shader material with uniforms
  const shaderMaterial = useMemo(() => {
    const uniforms = createHeatmapUniforms(hotspots);
    return new ShaderMaterial({
      uniforms,
      vertexShader: heatmapVertexShader,
      fragmentShader: heatmapFragmentShader,
      transparent: true,
    });
  }, []);

  // Update uniforms when hotspots change
  useEffect(() => {
    if (!materialRef.current) return;

    const maxHotspots = 10;
    const positions = new Array(maxHotspots * 3).fill(0);
    const intensities = new Array(maxHotspots).fill(0);
    const radii = new Array(maxHotspots).fill(1);

    hotspots.slice(0, maxHotspots).forEach((hotspot, i) => {
      positions[i * 3] = hotspot.position.x;
      positions[i * 3 + 1] = hotspot.position.y;
      positions[i * 3 + 2] = hotspot.position.z;
      intensities[i] = hotspot.intensity;
      radii[i] = hotspot.radius;
    });

    materialRef.current.uniforms.hotspots.value = positions;
    materialRef.current.uniforms.intensities.value = intensities;
    materialRef.current.uniforms.radii.value = radii;
    materialRef.current.uniforms.hotspotCount.value = Math.min(
      hotspots.length,
      maxHotspots
    );
    materialRef.current.uniformsNeedUpdate = true;
  }, [hotspots]);

  // Apply shader material to all meshes in the model
  useEffect(() => {
    if (!gltf.scene) return;

    gltf.scene.traverse((child) => {
      if ((child as Mesh).isMesh) {
        (child as Mesh).material = shaderMaterial;
      }
    });
  }, [gltf.scene, shaderMaterial]);

  return (
    <>
      <shaderMaterial ref={materialRef} attach="material" {...shaderMaterial} />
      <primitive position={position} object={gltf.scene} />
    </>
  );
});

