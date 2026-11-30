const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
require('dotenv').config();

// Database configuration
const { connectDB, getDB } = require('./config/database');

// Firebase configuration
const { initializeFirebaseAdmin } = require('./config/firebaseAdmin');
const { getAuth } = require('firebase-admin/auth');

// Authentication modules
const createAuthMiddleware = require('./middleware/authMiddleware');
const createUserModel = require('./models/userModel');
const createAuthService = require('./services/authService');
const createAuthController = require('./controllers/authController');
const createAuthRoutes = require('./routes/authRoutes');

// API documentation
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
const PORT = process.env.PORT || 3000;

// GLOBAL MIDDLEWARE
app.use(cors());
app.use(express.json());

// SQLITE DATABASE
const db = new Database('cropsaathi.db');

db.pragma('journal_mode = WAL');

// CREATE SCANS TABLE
db.exec(`
  CREATE TABLE IF NOT EXISTS scans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    crop TEXT NOT NULL,
    disease TEXT NOT NULL,
    predictedClass TEXT NOT NULL,
    confidence REAL NOT NULL,
    date TEXT NOT NULL
  )
`);

// SWAGGER DOCUMENTATION
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CropSaathi API',
      version: '1.0.0',
      description: 'API documentation for CropSaathi.'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local development server'
      }
    ],
    paths: {
      '/api/health': {
        get: {
          summary: 'Check backend health',
          responses: {
            200: {
              description: 'Backend is running'
            }
          }
        }
      },
      '/api/auth/register': {
        post: {
          summary: 'Register a new user',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            201: {
              description: 'Registration successful'
            },
            401: {
              description: 'Authentication required'
            },
            409: {
              description: 'User already registered'
            }
          }
        }
      },
      '/api/scans': {
        get: {
          summary: 'Get all saved scan records',
          responses: {
            200: {
              description: 'List of saved scans'
            }
          }
        },
        post: {
          summary: 'Save a completed disease scan',
          responses: {
            201: {
              description: 'Scan saved successfully'
            },
            400: {
              description: 'Invalid scan data'
            }
          }
        },
        delete: {
          summary: 'Delete all saved scan records',
          responses: {
            200: {
              description: 'All scan records deleted'
            }
          }
        }
      },
      '/api/scans/{id}': {
        delete: {
          summary: 'Delete one scan record',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'integer'
              }
            }
          ],
          responses: {
            200: {
              description: 'Scan deleted successfully'
            },
            404: {
              description: 'Scan not found'
            }
          }
        }
      }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CropSaathi backend is running!',
    database: 'SQLite'
  });
});

// SAVE SCAN
app.post('/api/scans', (req, res) => {
  try {
    const {
      crop,
      disease,
      predictedClass,
      confidence,
      date
    } = req.body;

    const validCrops = ['Tomato', 'Potato', 'Maize', 'Rice'];

    if (!crop || !validCrops.includes(crop)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid crop.'
      });
    }

    if (
      typeof disease !== 'string' ||
      !disease.trim() ||
      typeof predictedClass !== 'string' ||
      !predictedClass.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Disease information is required.'
      });
    }

    if (
      typeof confidence !== 'number' ||
      !Number.isFinite(confidence) ||
      confidence <= 60 ||
      confidence > 100
    ) {
      return res.status(400).json({
        success: false,
        message: 'Only predictions above 60% confidence can be saved.'
      });
    }

    const scanDate = date || new Date().toISOString();

    const result = db.prepare(`
      INSERT INTO scans
      (crop, disease, predictedClass, confidence, date)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      crop,
      disease.trim(),
      predictedClass.trim(),
      confidence,
      scanDate
    );

    res.status(201).json({
      success: true,
      message: 'Scan saved successfully.',
      scanId: result.lastInsertRowid
    });

  } catch (error) {
    console.error('Save scan error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to save scan.'
    });
  }
});

// GET ALL SCANS
app.get('/api/scans', (req, res) => {
  try {
    const scans = db.prepare(`
      SELECT * FROM scans ORDER BY id DESC
    `).all();

    res.json({
      success: true,
      total: scans.length,
      scans
    });

  } catch (error) {
    console.error('Fetch scans error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve scans.'
    });
  }
});

// DELETE ONE SCAN
app.delete('/api/scans/:id', (req, res) => {
  try {
    const scanId = Number(req.params.id);

    if (!Number.isInteger(scanId) || scanId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid scan ID.'
      });
    }

    const result = db.prepare(
      'DELETE FROM scans WHERE id = ?'
    ).run(scanId);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Scan not found.'
      });
    }

    res.json({
      success: true,
      message: 'Scan deleted successfully.'
    });

  } catch (error) {
    console.error('Delete scan error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to delete scan.'
    });
  }
});

// DELETE ALL SCANS
app.delete('/api/scans', (req, res) => {
  try {
    const deleteAllScans = db.transaction(() => {
      return db.prepare('DELETE FROM scans').run().changes;
    });

    const deletedCount = deleteAllScans();

    res.json({
      success: true,
      message: 'All scan history deleted successfully.',
      deletedCount
    });

  } catch (error) {
    console.error('Clear scans error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to clear scan history.'
    });
  }
});

// START SERVER
async function startServer() {
  let mongoConnected = false;
  let firebaseReady = false;

  // INITIALIZE FIREBASE
  try {
    const firebaseApp = initializeFirebaseAdmin();
    const firebaseAuth = getAuth(firebaseApp);

    app.locals.requireAuth = createAuthMiddleware(
      (idToken) => firebaseAuth.verifyIdToken(idToken)
    );

    firebaseReady = true;

    console.log('Firebase Authentication Ready!');

  } catch (error) {
    console.error(
      'Firebase initialization error:',
      error.message
    );
  }

  // CONNECT MONGODB
  try {
    await connectDB();

    mongoConnected = true;

    const database = getDB();

    const userModel = createUserModel(database);

    await userModel.createIndexes();

    console.log('MongoDB User Indexes Ready!');

    // INITIALIZE AUTH SERVICE
    const authService = createAuthService(userModel);

    // INITIALIZE AUTH CONTROLLER
    const authController = createAuthController(authService);

    // REGISTER AUTH ROUTES ONLY WHEN BOTH SERVICES ARE READY
    if (firebaseReady) {
      app.use(
        '/api/auth',
        createAuthRoutes({
          authController,
          requireAuth: app.locals.requireAuth
        })
      );
    }

  } catch (error) {
    console.error(
      'MongoDB initialization error:',
      error.message
    );
  }

  // AUTH SERVICE UNAVAILABLE FALLBACK
  if (!mongoConnected || !firebaseReady) {
    app.use('/api/auth', (req, res) => {
      res.status(503).json({
        success: false,
        message: 'Authentication service is currently unavailable.'
      });
    });
  }

  // START EXPRESS SERVER
  app.listen(PORT, '0.0.0.0', () => {
    console.log('================================');
    console.log(' CropSaathi Backend Started');
    console.log(` Port: ${PORT}`);
    console.log(' Database: SQLite');
    console.log(
      ` MongoDB: ${mongoConnected ? 'Connected' : 'Unavailable'}`
    );
    console.log(
      ` Firebase Admin: ${firebaseReady ? 'Ready' : 'Unavailable'}`
    );
    console.log('================================');
  });
}

startServer();