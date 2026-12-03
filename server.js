/**
* server.js
* Express server for the Pet Shop Manager. Provides 5 CRUD routes for the 
pets table.
* Author: Ben   Date: 02/12/2026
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
* * Sends every pet in the database as JSON.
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
const pet = db.prepare('SELECT * FROM pets WHERE id = ?').get(req.params.id);
// If no pet was found, send a 404 error
if (!pet) return res.status(404).json({ error: 'Pet not found' });
// Otherwise send the pet
res.json(pet);
});
/**
* Checks that pet data from the form is valid.
* @param {Object} pet - The pet data sent by the browser.
* @returns {string|null} An error message, or null if the data is valid.
*/
function validatePet(pet) {
// Name must not be empty
if (!pet.name || pet.name.trim() === '') return 'Name is required';
// Species must not be empty
if (!pet.species || pet.species.trim() === '') return 'Species is required';
// Age must be a number and 0 or more
if (isNaN(pet.age) || Number(pet.age) < 0) return 'Age must be 0 or more';
// Price must be a number and more than 0
if (isNaN(pet.price) || Number(pet.price) <= 0) return 'Price must be more than 0';
// No problems found
return null;
}
/**
* CREATE - POST /api/pets
* Adds a new pet using the data in the request body.
*/
app.post('/api/pets', (req, res) => {
// Check the data first
const error = validatePet(req.body);
// If something is wrong, send a 400 error with the message
if (error) return res.status(400).json({ error: error });
// Insert the new pet; ? placeholders protect against SQL injection
const result = db
.prepare('INSERT INTO pets (name, species, age, price, available) VALUES (?, ?, ?, ?, ?)')
.run(req.body.name, req.body.species, req.body.age, req.body.price, 
req.body.available ? 1 : 0);
// Send back 201 (Created) with the new id
res.status(201).json({ id: result.lastInsertRowid });
});
/**
* UPDATE - PUT /api/pets/:id
* Changes an existing pet.
*/
app.put('/api/pets/:id', (req, res) => {
// Check the data first
const error = validatePet(req.body);
if (error) return res.status(400).json({ error: error });
// Update the row that has this id
const result = db
.prepare('UPDATE pets SET name = ?, species = ?, age = ?, price = ?, available = ? WHERE id = ?')
.run(req.body.name, req.body.species, req.body.age, req.body.price, 
req.body.available ? 1 : 0, req.params.id);
// If no row was changed, the id does not exist
if (result.changes === 0) return res.status(404).json({ error: 'Pet not found' });
// Tell the browser it worked
res.json({ message: 'Pet updated' });
});
/**
* DELETE - DELETE /api/pets/:id
* Removes a pet.
*/
app.delete('/api/pets/:id', (req, res) => {
// Delete the row that has this id
const result = db.prepare('DELETE FROM pets WHERE id = ?').run(req.params.id);
// If no row was deleted, the id does not exist
if (result.changes === 0) return res.status(404).json({ error: 'Pet not found' });
// Tell the browser it worked
res.json({ message: 'Pet deleted' });
});
// Start the server and show a message in the terminal
app.listen(PORT, () => {
console.log(`Pet Shop Manager running at http://localhost:${PORT}`);
});