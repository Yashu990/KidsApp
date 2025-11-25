const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.send('KidsApp Backend is running');
});

// ---------- Example placeholder routes ----------
// Auth routes (future implementation)
app.post('/api/auth/login', (req, res) => {
    // TODO: implement login logic
    res.json({ message: 'Login endpoint (to be implemented)' });
});

app.post('/api/auth/register', (req, res) => {
    // TODO: implement registration logic
    res.json({ message: 'Register endpoint (to be implemented)' });
});

// Student portal data
app.get('/api/students/:id', (req, res) => {
    const { id } = req.params;
    // Placeholder response
    res.json({ id, name: 'Student Name', role: 'student' });
});

// Parent portal data
app.get('/api/parents/:id', (req, res) => {
    const { id } = req.params;
    res.json({ id, name: 'Parent Name', role: 'parent' });
});

// Admin portal data / stats
app.get('/api/admin/stats', (req, res) => {
    // Placeholder stats
    res.json({ users: 100, activeSessions: 5 });
});

app.listen(PORT, () => {
    console.log(`KidsApp backend listening on port ${PORT}`);
});
