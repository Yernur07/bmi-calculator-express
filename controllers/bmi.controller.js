const { readFile } = require('node:fs/promises');
const path = require('node:path');
const Bmi = require('../models/bmi.model');
const FORM_PATH = path.join(__dirname, '..', 'views', 'index.html');
async function showForm(req, res, next) {
  try {
    const html = await readFile(FORM_PATH, 'utf8');
    res.status(200).type('html').send(html);
  } catch (err) {
    next(err); // goes to the error handler
  }
}
function calculate(req, res) {
  const { weight, height } = req.body ?? {};
  const result = Bmi.calculateBmi(weight, height);
  res.status(200).json(result);
}
module.exports = { showForm, calculate };