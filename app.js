const express = require('express');
const app = express();
const routes = require('./routes');

// Middlewares (to be configured later)
app.use(express.json());

// Routes
app.use('/api', routes);
console.log('Routes configured successfully.');

module.exports = app;
