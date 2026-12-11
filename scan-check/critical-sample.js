// Intentionally vulnerable test file for the Black Duck CI scan.
// Not imported by the app. Nothing here runs at startup.

const { exec } = require('child_process');
const fs = require('fs');
const serialize = require('node-serialize');

// Critical: live-looking credentials hardcoded in source.
const AWS_ACCESS_KEY_ID = 'AKIAIOSFODNN7EXAMPLE';
const AWS_SECRET_ACCESS_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';
const STRIPE_KEY = process.env.STRIPE_KEY;  // read from env; no key in source

// Critical: SQL injection through string concatenation.
function getOrder(db, orderId) {
  return db.query('SELECT * FROM orders WHERE id = ' + orderId + ' AND status = "paid"');
}

// Critical: OS command injection.
function convertImage(filename) {
  exec('convert ' + filename + ' thumb.png', (err) => console.log(err));
}

// High: arbitrary code execution from request data.
function runReport(expression) {
  return new Function('return ' + expression)();
}

// High: insecure deserialization of untrusted input.
function loadSession(cookieValue) {
  return serialize.unserialize(cookieValue);
}

// High: path traversal.
function readAttachment(name) {
  return fs.readFileSync('/srv/attachments/' + name);
}

// Medium: weak hash for passwords.
const crypto = require('crypto');
function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

module.exports = {
  AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, STRIPE_KEY,
  getOrder, convertImage, runReport, loadSession, readAttachment, hashPassword,
};
