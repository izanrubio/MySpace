/**
 * Development helper: reassign every resource to the first user in the database.
 * Run from the repo root after installing backend dependencies:
 *   node scripts/fix-user-projects.js
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, '../backend');
const require = createRequire(path.join(backendRoot, 'package.json'));

require('dotenv').config({ path: path.join(backendRoot, '.env') });

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixUserProjects() {
  try {
    const users = await prisma.user.findMany();
    console.log(`\nUsers found: ${users.length}`);
    users.forEach((user, index) => {
      console.log(`  ${index + 1}. ${user.email} (ID: ${user.id})`);
    });

    if (users.length === 0) {
      console.log('\nNo users in the database.');
      console.log('Register in the app first.');
      return;
    }

    const mainUser = users[0];
    console.log(`\nPrimary user selected: ${mainUser.email}`);

    const allProjects = await prisma.project.findMany({
      include: {
        user: true,
      },
    });

    console.log(`\nTotal projects: ${allProjects.length}`);

    const projectsByUser = {};
    allProjects.forEach((project) => {
      const userId = project.userId;
      if (!projectsByUser[userId]) {
        projectsByUser[userId] = [];
      }
      projectsByUser[userId].push(project);
    });

    console.log('\nProject distribution by user:');
    Object.entries(projectsByUser).forEach(([userId, projects]) => {
      const user = users.find((u) => u.id === userId);
      console.log(`  - ${user?.email || 'Deleted user'}: ${projects.length} projects`);
    });

    console.log(`\nAssigning all projects to: ${mainUser.email}...`);

    const updateResult = await prisma.project.updateMany({
      where: {
        userId: {
          not: mainUser.id,
        },
      },
      data: {
        userId: mainUser.id,
      },
    });

    console.log(`${updateResult.count} projects updated`);

    const reposUpdate = await prisma.repository.updateMany({
      where: { userId: { not: mainUser.id } },
      data: { userId: mainUser.id },
    });
    console.log(`${reposUpdate.count} repositories updated`);

    const foldersUpdate = await prisma.folder.updateMany({
      where: { userId: { not: mainUser.id } },
      data: { userId: mainUser.id },
    });
    console.log(`${foldersUpdate.count} folders updated`);

    const languagesUpdate = await prisma.language.updateMany({
      where: { userId: { not: mainUser.id } },
      data: { userId: mainUser.id },
    });
    console.log(`${languagesUpdate.count} languages updated`);

    console.log('\nAll resources now belong to a single user.');
    console.log(`\nSign in with: ${mainUser.email}`);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

fixUserProjects();
