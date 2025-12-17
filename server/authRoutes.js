import express from 'express';
import { createUser, getUserByEmail, getUserById, verifyPassword } from './database.js';
import { sendWelcomeEmail, sendLoginNotification } from './email.js';

const router = express.Router();

// Middleware to check if user is authenticated
export const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized - Please log in' });
  }
  next();
};

// Sign up route
router.post('/signup', async (req, res) => {
  try {
    const { email, password, username } = req.body;

    // Validation
    if (!email || !password || !username) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // Create user
    const result = createUser(email, password, username);
    
    // Send welcome email
    await sendWelcomeEmail(email, username);

    // Auto login after signup
    req.session.userId = result.lastInsertRowid;
    req.session.username = username;

    res.status(201).json({ 
      message: 'User created successfully',
      user: { id: result.lastInsertRowid, email, username }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Error creating user' });
  }
});

// Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Get user
    const user = getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Send login notification email
    await sendLoginNotification(email, user.username);

    // Create session
    req.session.userId = user.id;
    req.session.username = user.username;

    res.json({ 
      message: 'Login successful',
      user: { id: user.id, email: user.email, username: user.username }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Error logging in' });
  }
});

// Logout route
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Error logging out' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logout successful' });
  });
});

// Check session route (for frontend to verify auth status)
router.get('/check', (req, res) => {
  if (req.session.userId) {
    const user = getUserById(req.session.userId);
    if (user) {
      return res.json({ 
        authenticated: true, 
        user: { id: user.id, email: user.email, username: user.username }
      });
    }
  }
  res.json({ authenticated: false });
});

// Get current user profile (protected route example)
router.get('/profile', requireAuth, (req, res) => {
  const user = getUserById(req.session.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ user });
});

export default router;
