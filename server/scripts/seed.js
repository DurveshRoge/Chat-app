const dotenv = require('dotenv');
dotenv.config();
const bcrypt = require('bcryptjs');
const connectDb = require('../src/lib/db');
const User = require('../src/models/User');

async function main() {
  await connectDb();
  const users = [
    { name: 'Alice', email: 'alice@example.com', password: 'password123' },
    { name: 'Bob', email: 'bob@example.com', password: 'password123' },
  ];
  for (const u of users) {
    const exists = await User.findOne({ email: u.email });
    if (!exists) {
      const passwordHash = await bcrypt.hash(u.password, 10);
      await User.create({ name: u.name, email: u.email, passwordHash });
      console.log('Created user', u.email);
    } else {
      console.log('User exists', u.email);
    }
  }
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });


