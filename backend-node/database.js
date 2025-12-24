// database.js - SQLite database setup and operations
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, 'legitai.db');
let db = null;

async function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
        return;
      }
      console.log('Connected to SQLite database');
      createTables().then(resolve).catch(reject);
    });
  });
}

function migrateTables() {
  return new Promise((resolve, reject) => {
    let migrationsCompleted = 0;
    const totalMigrations = 2;
    
    db.serialize(() => {
      // Check and add userType column to users table if it doesn't exist
      db.all("PRAGMA table_info(users)", (err, rows) => {
        if (err) {
          // Table might not exist yet, skip migration
          console.log('Users table not found, will be created with userType column');
          migrationsCompleted++;
          if (migrationsCompleted === totalMigrations) {
            resolve();
          }
          return;
        }
        
        // Check if userType column exists
        const hasUserType = rows && rows.some(col => col.name === 'userType');
        
        if (!hasUserType) {
          db.run("ALTER TABLE users ADD COLUMN userType TEXT DEFAULT 'professional'", (alterErr) => {
            if (alterErr) {
              // Column might already exist or table doesn't exist
              console.log('Note: Could not add userType to users table (may already exist)');
            } else {
              console.log('✅ Added userType column to users table');
            }
            migrationsCompleted++;
            if (migrationsCompleted === totalMigrations) {
              resolve();
            }
          });
        } else {
          migrationsCompleted++;
          if (migrationsCompleted === totalMigrations) {
            resolve();
          }
        }
      });

      // Check and add userType column to pending_requests table if it doesn't exist
      db.all("PRAGMA table_info(pending_requests)", (err, rows) => {
        if (err) {
          // Table might not exist yet, skip migration
          console.log('Pending_requests table not found, will be created with userType column');
          migrationsCompleted++;
          if (migrationsCompleted === totalMigrations) {
            resolve();
          }
          return;
        }
        
        // Check if userType column exists
        const hasUserType = rows && rows.some(col => col.name === 'userType');
        
        if (!hasUserType) {
          db.run("ALTER TABLE pending_requests ADD COLUMN userType TEXT DEFAULT 'professional'", (alterErr) => {
            if (alterErr) {
              // Column might already exist or table doesn't exist
              console.log('Note: Could not add userType to pending_requests table (may already exist)');
            } else {
              console.log('✅ Added userType column to pending_requests table');
            }
            migrationsCompleted++;
            if (migrationsCompleted === totalMigrations) {
              resolve();
            }
          });
        } else {
          migrationsCompleted++;
          if (migrationsCompleted === totalMigrations) {
            resolve();
          }
        }
      });
    });
  });
}

function createTables() {
  return new Promise((resolve, reject) => {
    let tablesCreated = 0;
    const totalTables = 3;
    let hasError = false;
    let migrationStarted = false;
    
    function checkAndMigrate() {
      if (tablesCreated === totalTables && !hasError && !migrationStarted) {
        migrationStarted = true;
        // Run migrations after all tables are created
        migrateTables().then(() => {
          console.log('✅ Database tables initialized and migrated');
          resolve();
        }).catch(reject);
      }
    }
    
    db.serialize(() => {
      // Users table (approved users only)
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fullName TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          barNumber TEXT,
          passwordHash TEXT NOT NULL,
          proofPath TEXT,
          userType TEXT DEFAULT 'professional',
          verified INTEGER DEFAULT 0,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err && !hasError) {
          hasError = true;
          console.error('Error creating users table:', err);
          reject(err);
          return;
        }
        tablesCreated++;
        checkAndMigrate();
      });

      // Pending requests table (unapproved signups)
      db.run(`
        CREATE TABLE IF NOT EXISTS pending_requests (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fullName TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          barNumber TEXT,
          passwordHash TEXT NOT NULL,
          proofPath TEXT,
          userType TEXT DEFAULT 'professional',
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err && !hasError) {
          hasError = true;
          console.error('Error creating pending_requests table:', err);
          reject(err);
          return;
        }
        tablesCreated++;
        checkAndMigrate();
      });

      // Knowledge facts table
      db.run(`
        CREATE TABLE IF NOT EXISTS knowledge (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          userId INTEGER NOT NULL,
          fact TEXT NOT NULL,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err && !hasError) {
          hasError = true;
          console.error('Error creating knowledge table:', err);
          reject(err);
          return;
        }
        tablesCreated++;
        checkAndMigrate();
      });
    });
  });
}

// Database helper functions
const dbHelpers = {
  // Pending requests operations
  createPendingRequest: (userData) => {
    return new Promise((resolve, reject) => {
      if (!db) {
        reject(new Error('Database not initialized'));
        return;
      }
      const { fullName, email, barNumber, passwordHash, proofPath, userType } = userData;
      const finalUserType = userType || 'professional';
      
      db.run(
        `INSERT INTO pending_requests (fullName, email, barNumber, passwordHash, proofPath, userType)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [fullName, email, barNumber || null, passwordHash, proofPath || null, finalUserType],
        function(err) {
          if (err) {
            console.error('Error creating pending request:', err);
            reject(err);
            return;
          }
          console.log(`Pending request created: ID ${this.lastID}, email: ${email}`);
          resolve({ id: this.lastID, ...userData });
        }
      );
    });
  },

  getPendingRequestByEmail: (email) => {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM pending_requests WHERE email = ?',
        [email],
        (err, row) => {
          if (err) {
            console.error('Error getting pending request:', err);
            reject(err);
            return;
          }
          resolve(row || null);
        }
      );
    });
  },

  getAllPendingRequests: () => {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT id, fullName, email, barNumber, proofPath, createdAt, userType 
         FROM pending_requests 
         WHERE userType = 'professional' OR userType IS NULL
         ORDER BY createdAt DESC`,
        (err, rows) => {
          if (err) {
            console.error('Error getting pending requests:', err);
            reject(err);
            return;
          }
          console.log(`Found ${rows.length} pending professional requests`);
          resolve(rows);
        }
      );
    });
  },

  deletePendingRequest: (email) => {
    return new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM pending_requests WHERE email = ?',
        [email],
        function(err) {
          if (err) {
            console.error('Error deleting pending request:', err);
            reject(err);
            return;
          }
          resolve({ deleted: this.changes > 0 });
        }
      );
    });
  },

  // User operations (approved users)
  createUser: (userData) => {
    return new Promise((resolve, reject) => {
      const { fullName, email, barNumber, passwordHash, proofPath, userType } = userData;
      const finalUserType = userType || 'professional';
      
      db.run(
        `INSERT INTO users (fullName, email, barNumber, passwordHash, proofPath, userType, verified)
         VALUES (?, ?, ?, ?, ?, ?, 1)`,
        [fullName, email, barNumber || null, passwordHash, proofPath || null, finalUserType],
        function(err) {
          if (err) {
            console.error('Error creating user:', err);
            reject(err);
            return;
          }
          console.log(`User created: ID ${this.lastID}, email: ${email}`);
          resolve({ id: this.lastID, ...userData });
        }
      );
    });
  },

  getUserByEmail: (email) => {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM users WHERE email = ?',
        [email],
        (err, row) => {
          if (err) {
            console.error('Error getting user:', err);
            reject(err);
            return;
          }
          resolve(row || null);
        }
      );
    });
  },

  getUserById: (id) => {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM users WHERE id = ?',
        [id],
        (err, row) => {
          if (err) {
            console.error('Error getting user by ID:', err);
            reject(err);
            return;
          }
          resolve(row || null);
        }
      );
    });
  },

  // Approve user: move from pending_requests to users
  approveUser: async (email) => {
    try {
      // Get pending request
      const pendingRequest = await dbHelpers.getPendingRequestByEmail(email);
      if (!pendingRequest) {
        throw new Error('Pending request not found');
      }

      // Create user in users table
      const user = await dbHelpers.createUser({
        fullName: pendingRequest.fullName,
        email: pendingRequest.email,
        barNumber: pendingRequest.barNumber,
        passwordHash: pendingRequest.passwordHash,
        proofPath: pendingRequest.proofPath,
        userType: pendingRequest.userType || 'professional'
      });

      // Delete from pending_requests
      await dbHelpers.deletePendingRequest(email);

      console.log(`User approved and moved to users table: ${email}`);
      return user;
    } catch (error) {
      console.error('Error approving user:', error);
      throw error;
    }
  },

  // Knowledge operations
  addFact: (userId, fact) => {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO knowledge (userId, fact) VALUES (?, ?)',
        [userId, fact],
        function(err) {
          if (err) {
            console.error('Error adding fact:', err);
            reject(err);
            return;
          }
          resolve({
            id: this.lastID,
            userId,
            fact,
            createdAt: new Date().toISOString()
          });
        }
      );
    });
  },

  getFactsByUser: (userId) => {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM knowledge WHERE userId = ? ORDER BY createdAt DESC',
        [userId],
        (err, rows) => {
          if (err) {
            console.error('Error getting facts:', err);
            reject(err);
            return;
          }
          resolve(rows);
        }
      );
    });
  }
};

module.exports = { db, dbHelpers, initializeDatabase };

