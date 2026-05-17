import dotenv from "dotenv";
import pg from "pg";

dotenv.config({ quiet: true });

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = (text, params) => pool.query(text, params);

export const toUser = (row) =>
  row
    ? {
        id: row.id,
        name: row.name,
        phone: row.phone,
        defaultLocation: row.default_location,
        paymentMethods: row.payment_methods || [],
        provider: row.provider,
      }
    : null;

export const toRider = (row) => ({
  id: row.id,
  name: row.name,
  phone: row.phone,
  rating: Number(row.rating),
  trips: row.trips,
  status: row.status,
  location: row.location,
});

export const toTrip = (row) => ({
  id: row.id,
  customer: row.customer,
  phone: row.phone,
  pickup: row.pickup,
  dropoff: row.dropoff,
  fare: row.fare,
  status: row.status,
  rider: row.rider,
  time: row.time,
  payment: row.payment,
});

