import { View } from "react-native";
import ControlButton from "@/components/ControlButton";
import { sendCommand } from "@/services/robotApi";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000000",
      }}
    >
      <ControlButton
        title="⬆️"
        onPressIn={() => sendCommand("forward")}
        onPressOut={() => sendCommand("stop")}
      />
      

      <View
        style={{
          flexDirection: "row",
        }}
      >
        <ControlButton
          title="⬅️"
          onPressIn={() => sendCommand("left")}
          onPressOut={() => sendCommand("stop")}
        />

        <ControlButton
          title="⏹️"
          onPressIn={() => sendCommand("stop")}
          onPressOut={() => sendCommand("stop")}
        />

        <ControlButton
          title="➡️"
          onPressIn={() => sendCommand("right")}
          onPressOut={() => sendCommand("stop")}
        />
      </View>

      <ControlButton
        title="⬇️"
        onPressIn={() => sendCommand("backward")}
        onPressOut={() => sendCommand("stop")}
      />
    </View>
  );
}