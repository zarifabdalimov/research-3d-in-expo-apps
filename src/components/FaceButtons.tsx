import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BUTTON_COLORS } from "../constants/colors";

interface FaceButtonsProps {
  onFacePress: (faceNumber: 1 | 2 | 3 | 4 | 5 | 6) => void;
}

export function FaceButtons({ onFacePress }: FaceButtonsProps) {
  return (
    <View style={styles.buttonContainer}>
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <TouchableOpacity
          key={num}
          style={[styles.button, { backgroundColor: BUTTON_COLORS[num - 1] }]}
          onPress={() => onFacePress(num as 1 | 2 | 3 | 4 | 5 | 6)}
        >
          <Text style={styles.buttonText}>{num}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: "#0f0f1e",
    borderTopWidth: 1,
    borderTopColor: "#2a2a3e",
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
