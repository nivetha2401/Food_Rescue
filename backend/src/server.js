import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import oracledb from 'oracledb';
import { closePool, initPool, query, withConnection } from './db.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 8000);

app.use(cors());
app.use(express.json());

function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password)).digest('hex');
}

function mapListingRow(row) {
  return {
    id: row.BATCH_CODE,
    title: row.TITLE,
    category: row.CATEGORY,
    dietary: row.DIETARY,
    quantityKg: Number(row.QUANTITY_KG),
    estimatedMeals: Number(row.ESTIMATED_MEALS),
    storage: row.STORAGE_CONDITION,
    donorName: row.DONOR_NAME,
    donorType: row.DONOR_TYPE,
    area: row.AREA,
    pickupAddress: row.PICKUP_ADDRESS,
    pickupWindow: row.PICKUP_WINDOW,
    hoursRemaining: Number(row.HOURS_REMAINING),
    status: row.STATUS,
    hygieneVerified: Boolean(row.HYGIENE_VERIFIED),
    notes: row.NOTES || '',
    claimedBy: row.CLAIMED_BY || null,
    volunteerName: row.VOLUNTEER_NAME || null,
    createdAt: row.CREATED_AT,
  };
}

function mapUserRow(row) {
  return {
    id: row.USER_CODE,
    name: row.FULL_NAME,
    email: row.EMAIL,
    role: row.ROLE,
    organization: row.ORGANIZATION_NAME,
    area: row.AREA,
  };
}

function mapNgoRow(row) {
  return {
    id: row.NGO_CODE,
    name: row.NAME,
    area: row.AREA,
    capacityMeals: Number(row.CAPACITY_MEALS),
    verified: Boolean(row.VERIFIED),
    contact: row.CONTACT_PHONE,
  };
}

// Health Check
app.get('/api/health', async (_req, res) => {
  try {
    const info = await query(
      `SELECT SYS_CONTEXT('USERENV', 'CON_NAME') AS container_name,
              USER AS db_user,
              (SELECT COUNT(*) FROM food_listings) AS listings_count,
              (SELECT COUNT(*) FROM rescue_audit_logs) AS audit_count
       FROM DUAL`
    );
    const row = info.rows?.[0] || {};
    res.json({
      ok: true,
      database: 'Oracle Database 21c XE',
      container: row.CONTAINER_NAME || 'XEPDB1',
      schema: row.DB_USER || 'FOOD_RESCUE',
      listingsCount: Number(row.LISTINGS_COUNT || 0),
      auditCount: Number(row.AUDIT_COUNT || 0),
    });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
});

// List all surplus food batches
app.get('/api/listings', async (_req, res) => {
  try {
    const result = await query(
      `SELECT batch_code, title, category, dietary, quantity_kg, estimated_meals,
              storage_condition, donor_name, donor_type, area, pickup_address,
              pickup_window, hours_remaining, status, hygiene_verified, notes,
              claimed_by, volunteer_name, created_at
       FROM food_listings
       ORDER BY listing_id DESC`
    );
    res.json(result.rows.map(mapListingRow));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Publish a new surplus batch
app.post('/api/listings', async (req, res) => {
  try {
    const {
      title,
      category,
      dietary,
      quantityKg,
      estimatedMeals,
      storage,
      donorName,
      donorType,
      area,
      pickupAddress,
      pickupWindow,
      hoursRemaining,
      hygieneVerified = true,
      notes = '',
    } = req.body || {};

    if (!title || !quantityKg || !pickupAddress || !area) {
      return res.status(400).json({ message: 'Missing required listing fields.' });
    }

    const seqResult = await query(
      `SELECT NVL(MAX(listing_id), 0) + 1043 AS next_num FROM food_listings`
    );
    const nextNum = Number(seqResult.rows?.[0]?.NEXT_NUM || 1043);
    const batchCode = `FR-${nextNum}`;
    const qty = Number(quantityKg);
    const meals = Number(estimatedMeals) || Math.max(1, Math.round(qty * 2.5));

    await query(
      `INSERT INTO food_listings (
         batch_code, title, category, dietary, quantity_kg, estimated_meals,
         storage_condition, donor_name, donor_type, area, pickup_address,
         pickup_window, hours_remaining, status, hygiene_verified, notes
       ) VALUES (
         :batchCode, :title, :category, :dietary, :quantityKg, :estimatedMeals,
         :storage, :donorName, :donorType, :area, :pickupAddress,
         :pickupWindow, :hoursRemaining, 'Available', :hygieneVerified, :notes
       )`,
      {
        batchCode,
        title: String(title).trim(),
        category: category || 'Cooked Meals',
        dietary: dietary || 'Vegetarian',
        quantityKg: qty,
        estimatedMeals: meals,
        storage: storage || 'Hot (65C Insulated)',
        donorName: String(donorName || 'Partner Donor').trim(),
        donorType: donorType || 'Partner Kitchen',
        area: String(area).trim(),
        pickupAddress: String(pickupAddress).trim(),
        pickupWindow: String(pickupWindow || '2:00 PM - 4:30 PM').trim(),
        hoursRemaining: Number(hoursRemaining) || 4,
        hygieneVerified: hygieneVerified ? 1 : 0,
        notes: String(notes || 'Ready for scheduled volunteer pickup.').trim(),
      }
    );

    const created = await query(
      `SELECT batch_code, title, category, dietary, quantity_kg, estimated_meals,
              storage_condition, donor_name, donor_type, area, pickup_address,
              pickup_window, hours_remaining, status, hygiene_verified, notes,
              claimed_by, volunteer_name, created_at
       FROM food_listings WHERE batch_code = :batchCode`,
      { batchCode }
    );

    res.status(201).json(mapListingRow(created.rows[0]));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Claim a batch via Oracle PL/SQL stored procedure sp_claim_food_batch
app.post('/api/listings/:batchCode/claim', async (req, res) => {
  try {
    const { batchCode } = req.params;
    const { ngoName, volunteerName } = req.body || {};

    if (!ngoName) {
      return res.status(400).json({ message: 'ngoName is required.' });
    }

    const updatedRows = await withConnection(async (conn) => {
      const result = await conn.execute(
        `BEGIN
           sp_claim_food_batch(:batchCode, :ngoName, :volunteerName, :rowsUpdated);
         END;`,
        {
          batchCode,
          ngoName: String(ngoName).trim(),
          volunteerName: String(volunteerName || 'Unassigned (Pending Dispatch)').trim(),
          rowsUpdated: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        }
      );
      return Number(result.outBinds?.rowsUpdated || 0);
    });

    if (updatedRows === 0) {
      return res.status(409).json({
        message: `Batch ${batchCode} is not available or was already claimed.`,
      });
    }

    const updated = await query(
      `SELECT batch_code, title, category, dietary, quantity_kg, estimated_meals,
              storage_condition, donor_name, donor_type, area, pickup_address,
              pickup_window, hours_remaining, status, hygiene_verified, notes,
              claimed_by, volunteer_name, created_at
       FROM food_listings WHERE batch_code = :batchCode`,
      { batchCode }
    );

    res.json(mapListingRow(updated.rows[0]));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Advance delivery status (Claimed -> In Transit -> Delivered)
app.patch('/api/deliveries/:batchCode/status', async (req, res) => {
  try {
    const { batchCode } = req.params;
    const { status, volunteerName } = req.body || {};
    const allowed = ['Available', 'Claimed', 'In Transit', 'Delivered'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `Invalid status: ${status}` });
    }

    const result = await query(
      `UPDATE food_listings
       SET status = :status,
           volunteer_name = COALESCE(:volunteerName, volunteer_name),
           updated_at = SYSTIMESTAMP
       WHERE batch_code = :batchCode`,
      {
        status,
        volunteerName: volunteerName ? String(volunteerName).trim() : null,
        batchCode,
      }
    );

    if ((result.rowsAffected || 0) === 0) {
      return res.status(404).json({ message: `Batch ${batchCode} not found.` });
    }

    const updated = await query(
      `SELECT batch_code, title, category, dietary, quantity_kg, estimated_meals,
              storage_condition, donor_name, donor_type, area, pickup_address,
              pickup_window, hours_remaining, status, hygiene_verified, notes,
              claimed_by, volunteer_name, created_at
       FROM food_listings WHERE batch_code = :batchCode`,
      { batchCode }
    );

    res.json(mapListingRow(updated.rows[0]));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Partner NGOs
app.get('/api/ngos', async (_req, res) => {
  try {
    const result = await query(
      `SELECT ngo_code, name, area, capacity_meals, verified, contact_phone
       FROM partner_ngos
       ORDER BY ngo_id ASC`
    );
    res.json(result.rows.map(mapNgoRow));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Analytics summary & Oracle audit log feed
app.get('/api/analytics/summary', async (_req, res) => {
  try {
    const kpiRes = await query(
      `SELECT NVL(SUM(quantity_kg), 0) AS total_kg,
              NVL(SUM(estimated_meals), 0) AS total_meals,
              SUM(CASE WHEN status = 'Available' THEN 1 ELSE 0 END) AS available_count,
              SUM(CASE WHEN status IN ('Claimed', 'In Transit') THEN 1 ELSE 0 END) AS active_transit_count,
              SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) AS delivered_count
       FROM food_listings`
    );

    const catRes = await query(
      `SELECT category, NVL(SUM(quantity_kg), 0) AS total_kg
       FROM food_listings
       GROUP BY category
       ORDER BY total_kg DESC`
    );

    const auditRes = await query(
      `SELECT log_id, batch_code, previous_status, new_status, actor_name, note, logged_at
       FROM rescue_audit_logs
       ORDER BY log_id DESC
       FETCH FIRST 12 ROWS ONLY`
    );

    const kpi = kpiRes.rows?.[0] || {};
    const totalKg = Number(kpi.TOTAL_KG || 0);

    res.json({
      totalKg,
      totalMeals: Number(kpi.TOTAL_MEALS || 0),
      availableCount: Number(kpi.AVAILABLE_COUNT || 0),
      activeTransitCount: Number(kpi.ACTIVE_TRANSIT_COUNT || 0),
      deliveredCount: Number(kpi.DELIVERED_COUNT || 0),
      co2SavedKg: Math.round(totalKg * 2.5),
      categories: catRes.rows.map((r) => ({
        name: r.CATEGORY,
        kg: Number(r.TOTAL_KG),
      })),
      auditLogs: auditRes.rows.map((r) => ({
        id: r.LOG_ID,
        batchCode: r.BATCH_CODE,
        previousStatus: r.PREVIOUS_STATUS,
        newStatus: r.NEW_STATUS,
        actorName: r.ACTOR_NAME,
        note: r.NOTE,
        loggedAt: r.LOGGED_AT,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, role, quickDemo } = req.body || {};

    let result;
    if (email) {
      result = await query(
        `SELECT user_code, full_name, email, password_hash, role, organization_name, area
         FROM users WHERE LOWER(email) = LOWER(:email)`,
        { email: String(email).trim() }
      );
    } else if (role) {
      result = await query(
        `SELECT user_code, full_name, email, password_hash, role, organization_name, area
         FROM users WHERE role = :role FETCH FIRST 1 ROWS ONLY`,
        { role }
      );
    }

    const row = result?.rows?.[0];
    if (!row) {
      return res.status(401).json({ message: 'No matching account found in Oracle USERS table.' });
    }

    if (!quickDemo && password && row.PASSWORD_HASH !== hashPassword(password)) {
      return res.status(401).json({ message: 'Invalid password.' });
    }

    res.json({
      user: mapUserRow(row),
      token: Buffer.from(`${row.USER_CODE}:${row.ROLE}:${Date.now()}`).toString('base64'),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Auth: Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, organization, area } = req.body || {};
    if (!name || !email || !role || !organization) {
      return res.status(400).json({ message: 'Missing required registration fields.' });
    }

    const existing = await query(
      `SELECT 1 FROM users WHERE LOWER(email) = LOWER(:email)`,
      { email: String(email).trim() }
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const seq = await query(`SELECT NVL(MAX(user_id), 0) + 400 AS next_num FROM users`);
    const userCode = `USR-${seq.rows[0].NEXT_NUM}`;

    await query(
      `INSERT INTO users (user_code, full_name, email, password_hash, role, organization_name, area)
       VALUES (:userCode, :fullName, :email, :passwordHash, :role, :orgName, :area)`,
      {
        userCode,
        fullName: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        passwordHash: hashPassword(password || 'demo1234'),
        role,
        orgName: String(organization).trim(),
        area: String(area || 'Chennai Central').trim(),
      }
    );

    const created = await query(
      `SELECT user_code, full_name, email, role, organization_name, area
       FROM users WHERE user_code = :userCode`,
      { userCode }
    );

    res.status(201).json({
      user: mapUserRow(created.rows[0]),
      token: Buffer.from(`${userCode}:${role}:${Date.now()}`).toString('base64'),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reset demo batches in Oracle DB
app.post('/api/admin/reset-demo', async (_req, res) => {
  try {
    const sampleBatches = [
      ['FR-1042', 'Corporate Buffet Surplus - Vegetable Biryani & Paneer Curry', 'Cooked Meals', 'Vegetarian', 38, 95, 'Hot (65C Insulated)', 'TechPark Grand Catering', 'Corporate Cafeteria', 'Tidel Park, Chennai', '4th Floor Service Bay, Tidel Park, Taramani', '1:30 PM - 3:15 PM', 2.2, 'Available', 1, 'Packed in food-grade stainless/foil trays. Serving spoons included.', null, null],
      ['FR-1041', 'Artisanal Sourdough, Multigrain Loaves & Croissants', 'Bakery', 'Vegetarian', 19, 52, 'Ambient (Sealed Crates)', 'Bakehouse & Co.', 'Bakery Chain', 'Adyar, Chennai', '18 Lattice Bridge Rd, Near Adyar Signal', '2:00 PM - 5:00 PM', 4.5, 'Available', 1, 'End-of-morning fresh batch, individually wrapped.', null, null],
      ['FR-1040', 'Fresh Farm Tomatoes, Spinach, Bananas & Potatoes', 'Fresh Produce', 'Vegan', 64, 140, 'Chilled (8C Cold Room)', 'GreenBasket Supermart', 'Supermarket', 'Velachery, Chennai', 'Loading Dock B, Phoenix Marketcity Annexe', '12:45 PM - 4:30 PM', 5.8, 'Claimed', 1, 'Cosmetically imperfect Grade-B produce, 100% fresh for community kitchens.', 'Hope Haven Shelter', 'Arjun Krishnan'],
      ['FR-1039', 'Wedding Banquet Surplus - Rice, Sambar, Rasam & Payasam', 'Cooked Meals', 'Vegetarian', 72, 185, 'Hot (Insulated Cambros)', 'Sri Lakshmi Convention Hall', 'Event Venue', 'Anna Nagar, Chennai', '2nd Avenue Main Gate, Anna Nagar East', '1:00 PM - 2:30 PM', 1.6, 'In Transit', 1, 'Untouched reserve trays kept under temperature control.', 'Anbagam Night Shelter', 'Priya Dharshini'],
      ['FR-1038', 'Packaged Yogurt Cups, UHT Milk Packs & Cheese Blocks', 'Dairy & Packaged', 'Vegetarian', 28, 70, 'Chilled (4C)', 'FreshMart Distribution Hub', 'Wholesale Depot', 'Guindy, Chennai', 'SIDCO Industrial Estate, Block 7, Guindy', '3:00 PM - 6:30 PM', 7.5, 'Available', 1, 'Short shelf-life (3 days remaining). Insulated van preferred.', null, null],
      ['FR-1037', 'Grilled Chicken Wraps & Herb Rice Bowls', 'Cooked Meals', 'Non-Vegetarian', 24, 60, 'Chilled (4C)', 'CloudKitchen Express', 'Restaurant', 'Nungambakkam, Chennai', '12 Khader Nawaz Khan Rd, Ground Floor Pickup', '12:30 PM - 2:15 PM', 1.8, 'Delivered', 1, 'Delivered safely to St. Joseph Youth Care Home.', 'St. Joseph Youth Care Home', 'Karthik Rajan'],
    ];

    await withConnection(async (conn) => {
      await conn.execute(`DELETE FROM rescue_audit_logs`, {}, { autoCommit: false });
      await conn.execute(`DELETE FROM food_listings`, {}, { autoCommit: false });
      for (const b of sampleBatches) {
        await conn.execute(
          `INSERT INTO food_listings (
             batch_code, title, category, dietary, quantity_kg, estimated_meals,
             storage_condition, donor_name, donor_type, area, pickup_address,
             pickup_window, hours_remaining, status, hygiene_verified, notes,
             claimed_by, volunteer_name
           ) VALUES (
             :1, :2, :3, :4, :5, :6, :7, :8, :9, :10, :11, :12, :13, :14, :15, :16, :17, :18
           )`,
          b,
          { autoCommit: false }
        );
      }
      await conn.commit();
    });

    const refreshed = await query(
      `SELECT batch_code, title, category, dietary, quantity_kg, estimated_meals,
              storage_condition, donor_name, donor_type, area, pickup_address,
              pickup_window, hours_remaining, status, hygiene_verified, notes,
              claimed_by, volunteer_name, created_at
       FROM food_listings ORDER BY listing_id DESC`
    );
    res.json(refreshed.rows.map(mapListingRow));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

initPool()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Food Rescue API listening on http://127.0.0.1:${PORT} (Oracle 21c XE)`);
    });

    const shutdown = async () => {
      server.close();
      await closePool();
      process.exit(0);
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  })
  .catch((err) => {
    console.error('Failed to connect to Oracle 21c XE:', err);
    process.exit(1);
  });
