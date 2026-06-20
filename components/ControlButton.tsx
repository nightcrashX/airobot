import { TouchableOpacity, Text } from "react-native";

type Props = {
  title: string;
//   onPress: () => void;
    onPressIn:()=> void;
    onPressOut:()=> void;
};

export default function ControlButton({
  title,
//   onPress
    onPressIn,
    onPressOut,
}: Props) {
  return (
    <TouchableOpacity
    //   onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      style={{
        backgroundColor: "#222",
        padding: 25,
        borderRadius: 15,
        minWidth: 80,
        alignItems: "center",
        margin: 8,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 24,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}