import React, { useEffect } from "react";
import { MapContainer, TileLayer, useMap, GeoJSON } from "react-leaflet";
import L from "leaflet";
import "leaflet-draw";
import api from "../../api/axios";

function DrawControl({ setGeometry }) {
  const map = useMap();

  useEffect(() => {
    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);

    const drawControl = new L.Control.Draw({
      edit: { featureGroup: drawnItems },
      draw: {
        rectangle: false,
        circle: false,
        marker: false,
        polyline: false,
      },
    });

    map.addControl(drawControl);

    map.on(L.Draw.Event.CREATED, function (event) {
      const layer = event.layer;
      drawnItems.clearLayers();
      drawnItems.addLayer(layer);

      const geojson = layer.toGeoJSON();
      setGeometry(geojson);
    });
  }, [map, setGeometry]);

  return null;
}

function LoadParcels() {
  const map = useMap();

  useEffect(() => {
    const fetchParcels = async () => {
      try {
        const res = await api.get("/parcels/");
        const data = res.data;

        if (data.features.length > 0) {
          const geoLayer = L.geoJSON(data);
          geoLayer.addTo(map);
          map.fitBounds(geoLayer.getBounds());
        }
      } catch (err) {
        console.error("Error loading parcels:", err);
      }
    };

    fetchParcels();
  }, [map]);

  return null;
}

export default function MapView({ setGeometry }) {
  return (
    <MapContainer
      center={[24.8607, 67.0011]}
      zoom={13}
      className="h-full w-full"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <DrawControl setGeometry={setGeometry} />
      <LoadParcels />
    </MapContainer>
  );
}
