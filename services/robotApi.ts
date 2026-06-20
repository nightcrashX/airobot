import axios from "axios";

const ESP32_IP = "10.235.195.140";

export const sendCommand = async (
  command: string
) => {
  try {
    const response = await axios.get(
      `http://${ESP32_IP}/${command}`
    );

    console.log(response.data);
  } catch (error) {
    console.log(error);
  }
};