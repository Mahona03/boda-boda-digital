import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { pool, query, toRider, toTrip, toUser } from "./db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const __dirname = dirname(fileURLToPath(import.meta.url));

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json());

const initDatabase = async () => {
  const schema = await readFile(join(__dirname, "schema.sql"), "utf8");
  await query(schema);
};

const getBootstrapData = async () => {
  const [ridersResult, tripsResult, userResult] = await Promise.all([
    query("SELECT * FROM riders ORDER BY id"),
    query("SELECT t.*, r.name AS rider FROM trips t LEFT JOIN riders r ON r.id = t.rider_id ORDER BY t.id"),
    query("SELECT * FROM users ORDER BY id DESC LIMIT 1"),
  ]);

  return {
    riders: ridersResult.rows.map(toRider),
    trips: tripsResult.rows.map(toTrip),
    currentUser: toUser(userResult.rows[0]),
  };
};

app.get("/api/health", async (_req, res, next) => {
  try {
    await query("SELECT 1");
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    next(error);
  }
});

app.get("/api/bootstrap", async (_req, res, next) => {
  try {
    res.json(await getBootstrapData());
  } catch (error) {
    next(error);
  }
});

app.post("/api/users", async (req, res, next) => {
  try {
    const { name, phone, defaultLocation, paymentMethods = [], provider = "local" } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: "Name and phone are required." });
    }

    const result = await query(
      `INSERT INTO users (name, phone, default_location, payment_methods, provider)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, phone, defaultLocation || "Dodoma CBD", paymentMethods, provider]
    );

    res.status(201).json(toUser(result.rows[0]));
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/google", async (_req, res, next) => {
  try {
    const result = await query(
      `INSERT INTO users (name, phone, default_location, payment_methods, provider)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      ["Google User", "+255 700 000 000", "Dodoma CBD", [], "google"]
    );

    res.status(201).json(toUser(result.rows[0]));
  } catch (error) {
    next(error);
  }
});

app.patch("/api/users/:id", async (req, res, next) => {
  try {
    const { name, phone, defaultLocation, paymentMethods = [] } = req.body;
    const result = await query(
      `UPDATE users
       SET name = $1, phone = $2, default_location = $3, payment_methods = $4, updated_at = NOW()
       WHERE id = $5
       RETURNING *`,
      [name, phone, defaultLocation, paymentMethods, req.params.id]
    );

    if (!result.rowCount) return res.status(404).json({ error: "User not found." });
    res.json(toUser(result.rows[0]));
  } catch (error) {
    next(error);
  }
});

app.post("/api/trips", async (req, res, next) => {
  try {
    const {
      customer,
      phone,
      pickup,
      dropoff,
      fare,
      status = "pending",
      riderId,
      time,
      payment,
    } = req.body;

    if (!customer || !pickup || !dropoff || !fare) {
      return res.status(400).json({ error: "Customer, pickup, dropoff, and fare are required." });
    }

    const result = await query(
      `INSERT INTO trips (customer, phone, pickup, dropoff, fare, status, rider_id, time, payment)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [customer, phone || "N/A", pickup, dropoff, fare, status, riderId || null, time, payment || "Cash"]
    );

    const trip = await query(
      "SELECT t.*, r.name AS rider FROM trips t LEFT JOIN riders r ON r.id = t.rider_id WHERE t.id = $1",
      [result.rows[0].id]
    );

    res.status(201).json(toTrip(trip.rows[0]));
  } catch (error) {
    next(error);
  }
});

app.patch("/api/trips/:id/accept", async (req, res, next) => {
  try {
    const { riderId } = req.body;
    if (!riderId) return res.status(400).json({ error: "riderId is required." });

    await query("UPDATE riders SET status = 'on_trip' WHERE id = $1", [riderId]);
    await query("UPDATE trips SET status = 'in_progress', rider_id = $1 WHERE id = $2", [
      riderId,
      req.params.id,
    ]);

    res.json(await getBootstrapData());
  } catch (error) {
    next(error);
  }
});

app.patch("/api/trips/:id/complete", async (req, res, next) => {
  try {
    const { riderId } = req.body;
    if (!riderId) return res.status(400).json({ error: "riderId is required." });

    await query("UPDATE trips SET status = 'completed' WHERE id = $1", [req.params.id]);
    await query(
      `UPDATE riders
       SET status = 'online', trips = trips + 1
       WHERE id = $1`,
      [riderId]
    );

    res.json(await getBootstrapData());
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _unusedNext) => {
  console.error(error);
  res.status(500).json({ error: "Server error. Check the API logs for details." });
});

initDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`BodaBoda Digital API running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Database initialization failed", error);
    process.exit(1);
  });

process.on("SIGTERM", async () => {
  await pool.end();
  process.exit(0);
});

