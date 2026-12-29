/**
 * Development helper: log in and create a test folder via the API.
 * Requires the backend to be running on http://localhost:3000.
 *
 *   node scripts/test-folder-creation.js
 */
const API_URL = process.env.API_URL || 'http://localhost:3000';
const email = process.env.TEST_EMAIL || 'test@example.com';
const password = process.env.TEST_PASSWORD || 'password123';

async function testFolderCreation() {
  try {
    console.log('Logging in...');
    const loginRes = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const loginData = await loginRes.json();
    if (!loginRes.ok) {
      throw new Error(loginData.error || `Login failed (${loginRes.status})`);
    }

    const token = loginData.token;
    console.log('Logged in successfully');

    console.log('\nCreating folder...');
    const folderRes = await fetch(`${API_URL}/api/folders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: 'Test Folder',
        description: 'This is a test folder',
        parentId: '',
      }),
    });

    const folderData = await folderRes.json();
    if (!folderRes.ok) {
      throw new Error(folderData.error || `Folder creation failed (${folderRes.status})`);
    }

    console.log('Folder created successfully:');
    console.log(JSON.stringify(folderData, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testFolderCreation();
