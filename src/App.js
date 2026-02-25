import React, { useEffect, useState } from "react";
import "./App.css";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// 🔥 YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyAZJgs0W_rp-gpBWlGz0NX6OZMLNFlUS9M",
  authDomain: "examfire-abaad.firebaseapp.com",
  databaseURL: "https://examfire-abaad-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "examfire-abaad",
  storageBucket: "examfire-abaad.firebasestorage.app",
  messagingSenderId: "484243803916",
  appId: "1:484243803916:web:864b198377695a609fc329",
  measurementId: "G-HNEHCPTWEN"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

function App() {
  const [lightValue, setLightValue] = useState(0);
  const [graphData, setGraphData] = useState([]);

  useEffect(() => {
    const lightRef = ref(database, "sensors/light");

    const unsubscribe = onValue(lightRef, (snapshot) => {
      const value = snapshot.val() || 0;

      setLightValue(value);

      setGraphData((prevData) => {
        const updated = [...prevData, { value }];
        if (updated.length > 20) updated.shift();
        return updated;
      });
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="dashboard">
      <div className="card light-card">
        <h2>Light Sensor</h2>
        <h1>{lightValue}</h1>

        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={graphData}>
            <XAxis hide />
            <YAxis hide />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#ffffff"
              strokeWidth={3}
              dot={false}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;