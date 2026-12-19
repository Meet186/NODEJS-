const fs = require('fs');

function logRequest(filename) {
  return (req, res, next) => {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp} - ${req.method} ${req.url}\n`;
    fs.appendFileSync(filename, logEntry);
    next();
  };
}

module.exports = logRequest;