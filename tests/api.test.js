import assert from "node:assert/strict";
import test from "node:test";
import { toRider, toTrip, toUser } from "../server/db.js";

test("maps database user rows to frontend user shape", () => {
  const user = toUser({
    id: 7,
    name: "Amina Said",
    phone: "+255 700 111 222",
    default_location: "Dodoma CBD",
    payment_methods: ["M-Pesa"],
    provider: "local",
  });

  assert.deepEqual(user, {
    id: 7,
    name: "Amina Said",
    phone: "+255 700 111 222",
    defaultLocation: "Dodoma CBD",
    paymentMethods: ["M-Pesa"],
    provider: "local",
  });
});

test("maps rider ratings to numbers for the React app", () => {
  const rider = toRider({
    id: 1,
    name: "Juma Hassan",
    phone: "+255 712 345 678",
    rating: "4.8",
    trips: 142,
    status: "online",
    location: "Jakaya Kikwete Road",
  });

  assert.equal(rider.rating, 4.8);
  assert.equal(rider.status, "online");
});

test("maps joined trip rows to API trip responses", () => {
  const trip = toTrip({
    id: 3,
    customer: "David M.",
    phone: "N/A",
    pickup: "Mlimwa Estate",
    dropoff: "Makole Market",
    fare: 1400,
    status: "pending",
    rider: null,
    time: "10:05 AM",
    payment: "Tigo Pesa",
  });

  assert.equal(trip.dropoff, "Makole Market");
  assert.equal(trip.fare, 1400);
  assert.equal(trip.rider, null);
});
