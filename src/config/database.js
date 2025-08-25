const { Sequelize } = require('sequelize');
const dotenv  = require ('dotenv');
dotenv.config();

const db = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS ?? '',   // kirim string kosong kalau undefined
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: (process.env.DB_LOGGING || 'false') === 'true',
    timezone: process.env.DB_TIMEZONE || '+07:00',
    // dialectModule: require('mysql2'), // opsional, kalau perlu
  }
);

// uji koneksi (dibungkus IIFE async)
(async () => {
  try {
    await db.authenticate();
    console.log('DB connected ✅');
  } catch (e) {
    console.error('DB connect error ❌', e.message);
  }
})();

module.exports = db;