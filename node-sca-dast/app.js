const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Внедряем Content Security Policy (CSP) для защиты от XSS атак
app.use((req, res, next) => {
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self';"
    );
    next();
});

const db = new sqlite3.Database('./comments.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        comment TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

const sanitizeHtml = (input) => {
    if (!input) return '';
    return input
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
};

app.get('/', (req, res) => {
    db.all(`SELECT * FROM comments ORDER BY created_at DESC`, (err, comments) => {
        if (err) {
            res.status(500).send('Database error');
            return;
        }
        res.render('index', { comments: comments, error: null });
    });
});

app.post('/comment', (req, res) => {
    let { username, comment } = req.body;
    
    username = sanitizeHtml(username || 'Anonymous');
    comment = sanitizeHtml(comment || '');
    
    db.run(`INSERT INTO comments (username, comment) VALUES (?, ?)`, 
        [username, comment], 
        function(err) {
            if (err) {
                res.status(500).send('Error saving comment');
                return;
            }
            res.redirect('/');
        });
});

app.get('/api/comments', (req, res) => {
    const sortParam = req.query.sort || 'created_at DESC';
    const allowedSort = [
        'created_at DESC',
        'created_at ASC',
        'username ASC',
        'username DESC'
    ];
    
    if (!allowedSort.includes(sortParam)) {
        return res.status(400).json({ error: 'Недопустимый параметр сортировки!' });
    }
    
    db.all(`SELECT * FROM comments ORDER BY ${sortParam}`, (err, comments) => {
        if (err) {
            res.status(500).json({ error: 'Database error' });
            return;
        }
        res.json(comments);
    });
});

app.get('/api/search', (req, res) => {
    const search = req.query.q || '';
    db.all(`SELECT * FROM comments WHERE comment LIKE ?`, [`%${search}%`], (err, comments) => {
        if (err) {
            res.status(500).json({ error: 'Database error' });
            return;
        }
        res.json(comments);
    });
});

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});