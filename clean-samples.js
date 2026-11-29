require('dotenv').config();
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({ email: String });
const itemSchema = new mongoose.Schema({ owner: mongoose.Schema.Types.ObjectId });
const claimSchema = new mongoose.Schema({ item: mongoose.Schema.Types.ObjectId });
const User = mongoose.model('User', userSchema);
const Item = mongoose.model('Item', itemSchema);
const Claim = mongoose.model('Claim', claimSchema);

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campus_lost_found');
  const sampleUser = await User.findOne({ email: 'sample@saiuniversity.edu.in' });
  if (!sampleUser) {
    console.log('No seeded sample account found; nothing to remove.');
    return;
  }
  const sampleItems = await Item.find({ owner: sampleUser._id }).select('_id');
  const itemIds = sampleItems.map(item => item._id);
  const claimsResult = await Claim.deleteMany({ item: { $in: itemIds } });
  const itemsResult = await Item.deleteMany({ owner: sampleUser._id });
  await sampleUser.deleteOne();
  console.log(`Removed ${itemsResult.deletedCount} sample listings and ${claimsResult.deletedCount} related claims. Other accounts and listings were left untouched.`);
})().catch(error => { console.error(error); process.exitCode = 1; })
  .finally(async () => { if (mongoose.connection.readyState) await mongoose.disconnect(); });
