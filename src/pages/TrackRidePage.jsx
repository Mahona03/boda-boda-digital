import { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapContainer, Marker, Polyline, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import { FiBell, FiUser } from "react-icons/fi";
import { RideContext } from "../context/RideContext";
import { locationCoordinates } from "../data/mockData";

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

export const TrackRidePage = () => {
  const { trips, riders, activeTripId } = useContext(RideContext);
  const trip = useMemo(
    () => trips.find((t) => t.id === activeTripId) || null,
    [trips, activeTripId]
  );

  const rider = useMemo(
    () => (trip?.rider ? riders.find((r) => r.name === trip.rider) : null),
    [trip, riders]
  );

  const pickupCoords = useMemo(
    () => locationCoordinates[trip?.pickup] || [-6.1722, 35.7395],
    [trip?.pickup]
  );
  const riderStart = useMemo(
    () => locationCoordinates[rider?.location] || [-6.1800, 35.7400],
    [rider?.location]
  );

  const [riderPos, setRiderPos] = useState(riderStart);

  useEffect(() => {
    const timeout = setTimeout(() => setRiderPos(riderStart), 0);
    return () => clearTimeout(timeout);
  }, [riderStart]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRiderPos((prev) => {
        const [lat, lng] = prev;
        const [tLat, tLng] = pickupCoords;
        const nextLat = lat + (tLat - lat) * 0.05;
        const nextLng = lng + (tLng - lng) * 0.05;
        return [nextLat, nextLng];
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [pickupCoords]);

  if (!trip) {
    return (
      <div className="min-h-screen bg-sand-50 text-navy-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/"
            className="text-navy-900 hover:text-amber-500 transition mb-6 inline-flex items-center gap-2"
          >
            ← Back
          </Link>
          <div className="bg-white rounded-2xl shadow-card p-6">
            <p className="text-sand-400">No active trip to track yet.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand-50 text-navy-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-sand-400">
              Track your rider
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-navy-900">
              Rider on the way
            </h1>
          </div>
          <Link
            to="/"
            className="text-navy-900 hover:text-amber-500 transition"
          >
            ← Back Home
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-300/40 flex items-center justify-center text-amber-700">
                  <FiUser />
                </div>
                <div>
                  <p className="text-xs text-sand-400">Your rider</p>
                  <p className="text-lg font-semibold text-navy-900">
                    {rider?.name || "Assigned rider"}
                  </p>
                  <p className="text-sm text-sand-400">{rider?.phone || ""}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-card p-6 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Pickup</span>
                <span className="text-navy-900 font-medium">{trip.pickup}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Destination</span>
                <span className="text-navy-900 font-medium">{trip.dropoff}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Payment</span>
                <span className="text-navy-900 font-medium">{trip.payment}</span>
              </div>
            </div>

            <div className="bg-savanna-100 text-savanna-700 rounded-2xl px-4 py-3 flex items-center gap-2">
              <FiBell /> Rider is heading to your pickup point.
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card overflow-hidden h-96 lg:h-130">
            <MapContainer
              center={pickupCoords}
              zoom={13}
              className="h-full w-full"
              attributionControl
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={pickupCoords}>
                <Popup>Pickup point</Popup>
              </Marker>
              <Marker position={riderPos}>
                <Popup>Rider location</Popup>
              </Marker>
              <Polyline positions={[riderPos, pickupCoords]} color="#F5A623" weight={3} />
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
