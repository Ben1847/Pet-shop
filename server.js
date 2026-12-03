/**
* server.js
* Express server for the Pet Shop Manager. Provides 5 CRUD routes for the
pets table.
* Author: Your Name Date: dd/mm/yyyy
*/
// Import Express to build the web server
const express = require('express');
// Import the database connection from db.js
const db = require('./db');
// Create the Express app
const app = express();
// The port number the server will listen on
const PORT = 3000;
// Allow the server to read JSON sent from the browser
app.use(express.json());
// Send the files in the public folder (HTML, CSS, JS) to the browser
app.use(express.static('public'));
/**
* READ ALL - GET /api/pets
* Sends every pet in the database as JSON.
*/
app.get('/api/pets', (req, res) => {
// Get all rows from the pets table, sorted by name
const pets = db.prepare('SELECT * FROM pets ORDER BY name').all();
// Send the rows back as JSON
res.json(pets);
});
/**
* READ ONE - GET /api/pets/:id
* Sends one pet, or 404 if it does not exist.
*/
app.get('/api/pets/:id', (req, res) => {
// Find the pet with the id from the URL
const pet = db.prepare('SELECT * FROM pets WHERE id =?').get(req.params.id);
// If no pet was found, send a 404 error
if (!pet) return res.status(404).json({ error: 'Pet not found' });
// Otherwise send the pet
res.json(pet);
});
// Start the server and show a message in the terminal
app.listen(PORT, () => {
console.log(`Pet Shop Manager running at http://localhost:${PORT}`);
});
