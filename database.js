// Database layer for the Gallery Notebook.
// Every SQL query the app uses is listed in this file, each with a label.
// The functions hand their results back to the routes in app.js,
// which decide what page to show.

const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// The database is one file in the project folder.
const DB_PATH = path.join(__dirname, 'notebook.db');

// Open the file for reading and writing; create it if it is missing.
// The app cannot do its job without the database, so if the file cannot be
// opened we report the problem and stop, rather than leave pages waiting.
const db = new sqlite3.Database(
  DB_PATH,
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  (err) => {
    if (err) {
      console.error('Could not open the database:', err.message);
      process.exit(1);
    }
  }
);

// Run statements one at a time, in the order they are issued.
db.serialize();

/* ---------- QUERY: create the users table (runs at startup) ---------- */
// One row per account. The password itself is never stored, only a hash of it
// (see the Register route in app.js). COLLATE NOCASE makes "Ada" and "ada" the
// same name, so two people cannot hold names that differ only by capitals.
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT    NOT NULL,
    created_at    TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

/* ---------- QUERY: create the notes table (runs at startup) ---------- */
// IF NOT EXISTS leaves an existing table and its data untouched.
// rating may be empty, or a whole number from 1 to 5.
// user_id says whose note it is: the id of a row in the users table.
db.run(`
  CREATE TABLE IF NOT EXISTS notes (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER REFERENCES users(id),
    artwork_id INTEGER NOT NULL,
    title      TEXT    NOT NULL,
    artist     TEXT,
    image_id   TEXT,
    note       TEXT    NOT NULL,
    rating     INTEGER CHECK (rating BETWEEN 1 AND 5),
    created_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

/* ---------- QUERY: add the owner column to an older notes table ---------- */
// A database file made before accounts existed has a notes table without
// user_id. CREATE TABLE IF NOT EXISTS leaves that table as it is, so the
// column is added here when it is missing.
db.all(`PRAGMA table_info(notes)`, (err, columns) => {
  if (err) {
    console.error('Could not read the notes table:', err.message);
    process.exit(1);
  }
  if (!columns.some((column) => column.name === 'user_id')) {
    db.run(`ALTER TABLE notes ADD COLUMN user_id INTEGER REFERENCES users(id)`);
  }
});

/* ---------- Helpers ---------- */
// sqlite3 reports results through callbacks. These three helpers wrap its
// methods in Promises so that routes can use "await".
//   run: INSERT, UPDATE and DELETE
//   all: SELECT that returns many rows
//   get: SELECT that returns one row
// The "?" marks in each query are filled in from the params list. This is a
// parameterized query, which protects against SQL injection.

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) {
        return reject(err);
      }
      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
  });
}

/* ---------- QUERY 1: CREATE - save a new note ---------- */
// entry is an object: { userId, artworkId, title, artist, imageId, note, rating }
// Resolves with { id, changes }, where id is the new note's id.
function createNote(entry) {
  return run(
    `INSERT INTO notes (user_id, artwork_id, title, artist, image_id, note, rating)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [entry.userId, entry.artworkId, entry.title, entry.artist, entry.imageId, entry.note, entry.rating]
  );
}

/* ---------- QUERY 2: RETRIEVE - list one user's notes, newest first ---------- */
function getNotesByUser(userId) {
  return all(
    `SELECT id, artwork_id, title, artist, image_id, note, rating, created_at
     FROM notes
     WHERE user_id = ?
     ORDER BY created_at DESC, id DESC`,
    [userId]
  );
}

/* ---------- QUERY 3: RETRIEVE - fetch one of a user's notes by its id ---------- */
// Resolves with the row, or undefined when that user has no note with that id.
// Asking for the owner as well as the id is what keeps one user from opening
// another user's note by typing its number into the address.
function getNoteById(id, userId) {
  return get(
    `SELECT id, artwork_id, title, artist, image_id, note, rating, created_at
     FROM notes
     WHERE id = ? AND user_id = ?`,
    [id, userId]
  );
}

/* ---------- QUERY 4: UPDATE - change a note's text and rating ---------- */
// Resolves with { changes }, which is 1 when the note existed and was the user's.
function updateNote(id, userId, note, rating) {
  return run(
    `UPDATE notes
     SET note = ?, rating = ?
     WHERE id = ? AND user_id = ?`,
    [note, rating, id, userId]
  );
}

/* ---------- QUERY 5: DELETE - remove one of a user's notes ---------- */
function deleteNote(id, userId) {
  return run(`DELETE FROM notes WHERE id = ? AND user_id = ?`, [id, userId]);
}

/* ---------- QUERY 6: DELETE - remove every note (used by reset-db.js) ---------- */
// Also restarts the id numbering at 1.
async function deleteAllNotes() {
  await run(`DELETE FROM notes`);
  await run(`DELETE FROM sqlite_sequence WHERE name = 'notes'`);
}

/* ---------- QUERY 7: CREATE - add a new user ---------- */
// passwordHash is the hash made by bcrypt, never the password itself.
// Resolves with { id, changes }, where id is the new user's id.
// Rejects if the username is already taken (the UNIQUE rule on the column).
function createUser(username, passwordHash) {
  return run(
    `INSERT INTO users (username, password_hash)
     VALUES (?, ?)`,
    [username, passwordHash]
  );
}

/* ---------- QUERY 8: RETRIEVE - find a user by username ---------- */
// Used when someone logs in, and to see whether a new name is free.
function getUserByUsername(username) {
  return get(
    `SELECT id, username, password_hash
     FROM users
     WHERE username = ?`,
    [username]
  );
}

/* ---------- QUERY 9: RETRIEVE - find a user by id ---------- */
// Used on every request from a logged-in visitor: the session remembers only
// the id, and this fetches the name that goes with it.
function getUserById(id) {
  return get(
    `SELECT id, username
     FROM users
     WHERE id = ?`,
    [id]
  );
}

/* ---------- QUERY 10: DELETE - remove every user (used by reset-db.js) ---------- */
async function deleteAllUsers() {
  await run(`DELETE FROM users`);
  await run(`DELETE FROM sqlite_sequence WHERE name = 'users'`);
}

// Close the database file. Used by scripts that finish and exit.
function close() {
  return new Promise((resolve, reject) => {
    db.close((err) => (err ? reject(err) : resolve()));
  });
}

module.exports = {
  createNote,
  getNotesByUser,
  getNoteById,
  updateNote,
  deleteNote,
  deleteAllNotes,
  createUser,
  getUserByUsername,
  getUserById,
  deleteAllUsers,
  close
};
