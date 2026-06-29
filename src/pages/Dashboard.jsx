import { useEffect, useState } from "react";

import { getDetections } from "../api/detectionApi";
import DetectionCard from "../components/DetectionCard";

function Dashboard() {

  const [detections, setDetections] =
    useState([]);

  useEffect(() => {

    const loadData = async () => {

      try {

        const data =
          await getDetections();

        setDetections(data);

      } catch (error) {

        console.error(error);

      }
    };

    loadData();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Smart Farm Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {detections.map(
          (detection) => (
            <DetectionCard
              key={detection.id}
              detection={detection}
            />
          )
        )}

      </div>

    </div>

  );
}

export default Dashboard;