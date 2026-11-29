require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: 'user' }
}, { timestamps: true });
const User = mongoose.model('User', userSchema);

// Listings are intentionally not prefilled; add your own from the site.
(async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campus_lost_found');
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase();
  if (email && process.env.ADMIN_PASSWORD) {
    await User.findOneAndUpdate(
      { email },
      { $setOnInsert: { name: 'Portal Admin', email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12), role: 'admin' } },
      { upsert: true, new: true }
    );
    console.log('Admin account is ready.');
  } else {
    console.log('No admin created. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env if needed.');
  }
  console.log('No demo listings were added. Create listings from the website.');
  await mongoose.disconnect();
})().catch(error => { console.error(error); process.exit(1); });
