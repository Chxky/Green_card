const mongoose = require('mongoose');
const User = require('./src/models/User');

async function promoteFirstUser() {
  await mongoose.connect('mongodb://localhost:27017/green-card');
  const user = await User.findOne();
  if (user) {
    user.role = 'admin';
    await user.save();
    console.log(`Promoted user ${user.email} to admin!`);
  } else {
    console.log('No users found in the database. Please register an account first.');
  }
  mongoose.disconnect();
}

promoteFirstUser();
