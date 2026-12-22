const express = require('express');
const fs = require('fs');
const app = express();
app.get('/', (req, res) => {
    fs.readFile('/welcome.html', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Welcome page');
        }
        res.send(data);
    });
});
app.get('/services', (req, res) => {
    fs.readFile(__dirname + '/services.html', 'utf8', (err, data) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Error loading Services page');
        }
        res.send(data);
    });
});
app.get('/gallery', (req, res) => {
    fs.readFile('/gallery.html', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Gallery page');
        }
        res.send(data);
    });
});
app.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});