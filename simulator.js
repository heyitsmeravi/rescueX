import axios from "axios";

const BACKEND_URL = "https://accident-detection-rescue.onrender.com/api/device/live";

setInterval(async () => {
  const data = {
  deviceId: "vehicle001",
  accelerometer: {
    x: Number((Math.random() * 2 - 1).toFixed(2)),
    y: Number((Math.random() * 2 - 1).toFixed(2)),
    z: Number((9 + Math.random()).toFixed(2))
  },
  gyroscope: {
  roll: Number((Math.random() * 5).toFixed(2)),
  pitch: Number((Math.random() * 5).toFixed(2)),
  yaw: Number((Math.random() * 5).toFixed(2))
},
  timestamp: new Date().toISOString()
};

  try {
    const res = await axios.post(BACKEND_URL, data);
    console.log("✅ Data Sent:", res.status);
  } catch (err) {
    console.log(
      "❌ Error:",
      err.response?.data || err.message
    );
  }
}, 1000);