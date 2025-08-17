// The NEW and IMPROVED server.js for deployment
const express = require('express');
const { nanoid } = require('nanoid');
const path = require('path'); // Import the 'path' module

const app = express();
// Render provides a PORT environment variable. We must use it.
const PORT = process.env.PORT || 3000;

const snippets = {};

app.use(express.json());

// --- Serve the HTML file ---
// This tells the server to send your index.html file when someone visits your site
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// --- API Endpoints (These stay the same) ---
app.post('/api/create', (req, res) => {
    const code = req.body.code;
    if (!code) {
        return res.status(400).json({ error: 'Code content cannot be empty.' });
    }
    const id = nanoid(10);
    snippets[id] = { code: code };
    res.json({ id: id });
});

app.get('/api/snippet/:id', (req, res) => {
    const id = req.params.id;
    const snippet = snippets[id];
    if (snippet) {
        res.json(snippet);
    } else {
        res.status(404).json({ error: 'Snippet not found.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});