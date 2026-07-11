import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

const RoutingEngine = ({ userLat, userLng, tradeLat, tradeLng }) => {
  const map = useMap();

  useEffect(() => {
    if (userLat == null || userLng == null || tradeLat == null || tradeLng == null) return;

    const control = L.Routing.control({
      waypoints: [
        L.latLng(userLat, userLng),
        L.latLng(tradeLat, tradeLng),
      ],
      routeWhileDragging: false,
      showAlternatives: false,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [
          { color: "#fd651e", opacity: 0.85, weight: 5 },
        ],
      },
      createMarker: () => null,
      router: L.Routing.osrmv1({
        language: "es",
        profile: "driving",
      }),
      formatter: new L.Routing.Formatter({
        unitFormatter: (d) => d >= 1000
          ? { text: (d / 1000).toFixed(1) + " km", unit: "km" }
          : { text: Math.round(d) + " m", unit: "m" },
      }),
    }).addTo(map);

    return () => {
      map.removeControl(control);
    };
  }, [map, userLat, userLng, tradeLat, tradeLng]);

  return null;
};

export default RoutingEngine;
