import oracledb from 'oracledb';
import dotenv from 'dotenv';

dotenv.config();

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
oracledb.autoCommit = true;

let pool = null;

export async function initPool() {
  if (pool) return pool;
  pool = await oracledb.createPool({
    user: process.env.ORACLE_USER || 'food_rescue',
    password: process.env.ORACLE_PASSWORD || 'FoodRescue2026',
    connectString: process.env.ORACLE_CONNECT_STRING || 'localhost:1521/XEPDB1',
    poolMin: 1,
    poolMax: 10,
    poolIncrement: 1,
  });
  return pool;
}

export async function withConnection(fn) {
  const activePool = await initPool();
  const conn = await activePool.getConnection();
  try {
    return await fn(conn);
  } finally {
    await conn.close();
  }
}

export async function query(sql, binds = {}, options = {}) {
  return withConnection(async (conn) => {
    const result = await conn.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      autoCommit: true,
      ...options,
    });
    return result;
  });
}

export async function closePool() {
  if (pool) {
    await pool.close(0);
    pool = null;
  }
}
