"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useMemo } from "react";

// Basic brand marker (default Leaflet icon used; you can customize if needed)
export default function InstitutesMap({ data = [], onMarkerClick }) {
  // Fallback center = Pakistan approx
  const center = useMemo(() => {
    if (!data.length) return [30.3753, 69.3451];
    const first = data[0].coords || { lat: 30.3753, lng: 69.3451 };
    return [first.lat, first.lng];
  }, [data]);

  return (
    <MapContainer
      center={center}
      zoom={5}
      scrollWheelZoom
      style={{ height: 500, width: "100%" }}
    >
      <TileLayer
        // Free OSM tiles
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {data.map((d) => (
        <Marker
          key={d.id}
          position={[d.coords.lat, d.coords.lng]}
          eventHandlers={{
            click: () => onMarkerClick?.(d),
          }}
        >
          <Popup>
            <div className="text-sm">
              <div className="font-[Rubik] text-[#4A0E10]">{d.name}</div>
              <div className="text-[#A55155]">{d.city} • {d.type}</div>
              <div className="mt-1">
                <button
                  onClick={() => onMarkerClick?.(d)}
                  className="text-xs px-2 py-1 rounded bg-[#88181C] text-red-500 font-[Rubik]"
                >
                  Details
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
