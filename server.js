// This is the code for server.js
const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');

const app = express();
const PORT = 3000;

const snippets = {};

app.use(cors());
app.use(express.json());

app.post('/api/create', (req, res) => {
    const code = req.body.code;
    if (!code) {
        return res.status(400).json({ error: 'Code content cannot be empty.' });
    }
    const id = nanoid(10);
    snippets[id] = { code: code };
    console.log(`Snippet created with ID: ${id}`);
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
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});