import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../components/map/MapView";
import api from "../api/axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const [geometry, setGeometry] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  const handleSave = async () => {
    if (!geometry) {
      alert("Draw a parcel first.");
      return;
    }

    try {
      await api.post("/parcels/", {
        name: "My Parcel",
        geometry: geometry.geometry,
      });

      alert("Parcel saved successfully.");
    } catch (error) {
      console.error(error.response?.data);
      alert("Error saving parcel.");
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <div className="h-14 bg-white shadow flex items-center justify-between px-6">
        <h1 className="font-bold text-lg">GeoParcel</h1>
        <button
          onClick={handleLogout}
          className="bg-black text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {/* Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-64 bg-gray-900 text-white p-4">
          <button
            onClick={handleSave}
            className="w-full bg-white text-black py-2 rounded"
          >
            Save Parcel
          </button>
        </div>

        {/* Map */}
        <div className="flex-1">
          <MapView setGeometry={setGeometry} />
        </div>
      </div>
    </div>
  );
}
