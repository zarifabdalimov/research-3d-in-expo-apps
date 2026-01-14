import { Vector3 } from 'three';

export const heatmapVertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;

  void main() {
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const heatmapFragmentShader = `
  uniform vec3 hotspots[10];
  uniform float intensities[10];
  uniform float radii[10];
  uniform int hotspotCount;
  uniform vec3 baseColor;
  uniform float opacity;

  varying vec3 vPosition;
  varying vec3 vNormal;

  // Color interpolation for heatmap (blue -> green -> yellow -> red)
  vec3 getHeatColor(float intensity) {
    vec3 color1 = vec3(0.0, 0.0, 0.8); // Blue (cold)
    vec3 color2 = vec3(0.0, 0.8, 0.0); // Green
    vec3 color3 = vec3(1.0, 1.0, 0.0); // Yellow
    vec3 color4 = vec3(1.0, 0.0, 0.0); // Red (hot)

    if (intensity < 0.33) {
      return mix(color1, color2, intensity / 0.33);
    } else if (intensity < 0.66) {
      return mix(color2, color3, (intensity - 0.33) / 0.33);
    } else {
      return mix(color3, color4, (intensity - 0.66) / 0.34);
    }
  }

  void main() {
    float totalIntensity = 0.0;
    
    // Calculate combined intensity from all hotspots
    for (int i = 0; i < 10; i++) {
      if (i >= hotspotCount) break;
      
      vec3 hotspot = hotspots[i];
      float radius = radii[i];
      float maxIntensity = intensities[i];
      
      float dist = distance(vPosition, hotspot);
      
      // Smooth falloff using smoothstep
      float influence = 1.0 - smoothstep(0.0, radius, dist);
      influence = influence * influence; // Quadratic falloff for smoother look
      
      totalIntensity += influence * maxIntensity;
    }
    
    // Clamp intensity to [0, 1]
    totalIntensity = clamp(totalIntensity, 0.0, 1.0);
    
    // Mix base color with heat color
    vec3 heatColor = getHeatColor(totalIntensity);
    vec3 finalColor = mix(baseColor, heatColor, totalIntensity);
    
    // Simple lighting
    vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
    float diffuse = max(dot(vNormal, lightDir), 0.0) * 0.5 + 0.5;
    finalColor *= diffuse;
    
    gl_FragColor = vec4(finalColor, opacity);
  }
`;

export interface Hotspot {
  position: Vector3;
  intensity: number; // 0 to 1
  radius: number; // World space units
  id: string;
  label?: string;
}

export const createHeatmapUniforms = (hotspots: Hotspot[] = []) => {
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

  return {
    hotspots: { value: positions },
    intensities: { value: intensities },
    radii: { value: radii },
    hotspotCount: { value: Math.min(hotspots.length, maxHotspots) },
    baseColor: { value: [0.9, 0.9, 0.9] }, // Light gray base
    opacity: { value: 1.0 },
  };
};


