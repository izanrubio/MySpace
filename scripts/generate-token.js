/**
 * Development helper: mint a JWT for a local user.
 * Run from the repo root after installing backend dependencies:
 *   node scripts/generate-token.js [email]
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, '../backend');
const require = createRequire(path.join(backendRoot, 'package.json'));

require('dotenv').config({ path: path.join(backendRoot, '.env') });

const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();
const email = process.argv[2] || 'admin@myspace.com';

async function generateTestToken() {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log(`User ${email} not found`);
      console.log('\nAvailable users:');
      const allUsers = await prisma.user.findMany({
        select: { email: true, id: true, name: true },
      });
      allUsers.forEach((u) => {
        console.log(`  - ${u.email} (${u.name})`);
      });
      return;
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    console.log('\nToken generated for:', user.email);
    console.log('\nJWT:');
    console.log(token);
    console.log('\nCopy this token into the frontend:');
    console.log('\n1. Open the browser console (F12)');
    console.log('2. Run: localStorage.setItem("token", "' + token + '")');
    console.log('3. Reload the page');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

generateTestToken();
