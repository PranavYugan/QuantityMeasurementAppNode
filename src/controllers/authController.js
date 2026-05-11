import { registerUser, loginUser } from '../services/authService.js';

export async function register(req, res) {
  try {
    const { firstName, lastName, email, password } = req.body;
    const id = await registerUser(firstName, lastName, email, password);
    res.status(201).json({ message: 'User registered', id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const tokens = await loginUser(email, password);
    res.json(tokens);
  } catch (err) {
    if (err.message === 'Invalid credentials') {
        return res.status(401).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
}