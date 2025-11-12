// Face colors for the cube
// BoxGeometry face order: right(+X), left(-X), top(+Y), bottom(-Y), front(+Z), back(-Z)
export const CUBE_FACE_COLORS = {
  RIGHT: "#45B7D1", // Blue (face 3)
  LEFT: "#FFA07A", // Light Orange (face 4)
  TOP: "#98D8C8", // Mint (face 5)
  BOTTOM: "#F7DC6F", // Yellow (face 6)
  FRONT: "#FF6B6B", // Red (face 1)
  BACK: "#4ECDC4", // Cyan (face 2)
};

// Button colors in face number order (1-6)
export const BUTTON_COLORS = [
  CUBE_FACE_COLORS.FRONT, // Face 1
  CUBE_FACE_COLORS.BACK, // Face 2
  CUBE_FACE_COLORS.RIGHT, // Face 3
  CUBE_FACE_COLORS.LEFT, // Face 4
  CUBE_FACE_COLORS.TOP, // Face 5
  CUBE_FACE_COLORS.BOTTOM, // Face 6
];

// Material colors in BoxGeometry order
export const MATERIAL_COLORS = [
  CUBE_FACE_COLORS.RIGHT,
  CUBE_FACE_COLORS.LEFT,
  CUBE_FACE_COLORS.TOP,
  CUBE_FACE_COLORS.BOTTOM,
  CUBE_FACE_COLORS.FRONT,
  CUBE_FACE_COLORS.BACK,
];

