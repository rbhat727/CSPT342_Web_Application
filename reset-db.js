// Resets notebook.db to one demo account holding three sample notes.
// Run with:  npm run reset-db
// Warning: this removes every account and every note currently in the database.

const bcrypt = require('bcryptjs');
const db = require('./database');

// The demo account lets anyone look around without registering. Its name and
// password are public on purpose: they are printed on the Log in page.
const DEMO_USERNAME = 'demo';
const DEMO_PASSWORD = 'gallery-demo';

const samples = [
  {
    artworkId: 16568,
    title: 'Water Lilies',
    artist: 'Claude Monet',
    imageId: '3c27b499-af56-f0d5-93b5-a7f2f1ad5813',
    note: 'No horizon at all, only water. Step back to see the shadow across the top third.',
    rating: 5
  },
  {
    artworkId: 16571,
    title: 'Arrival of the Normandy Train, Gare Saint-Lazare',
    artist: 'Claude Monet',
    imageId: '0f1cc0e0-e42e-be16-3f71-2022da38cb93',
    note: 'The steam does most of the work. The people on the platform are barely sketched in.',
    rating: 4
  },
  {
    artworkId: 111628,
    title: 'Nighthawks',
    artist: 'Edward Hopper',
    imageId: '831a05de-d3f6-f4fa-a460-23008dd58dda',
    note: 'Come back to this one. Look for the door into the diner; there is none.',
    rating: null
  }
];

async function reset() {
  await db.deleteAllNotes();
  await db.deleteAllUsers();

  // Store a hash of the demo password, as the Register route does.
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const demo = await db.createUser(DEMO_USERNAME, passwordHash);

  for (const sample of samples) {
    await db.createNote({ ...sample, userId: demo.id });
  }

  const notes = await db.getNotesByUser(demo.id);
  console.log(`notebook.db now holds the "${DEMO_USERNAME}" account with ${notes.length} sample notes.`);
  await db.close();
}

reset().catch((err) => {
  console.error('Reset failed:', err.message);
  process.exit(1);
});
