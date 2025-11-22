/**
 * Simple request logging middleware
 * Logs method, URL, and status code
 */
function requestLogger(req, res, next) {
  const startTime = Date.now();

  // Override res.end to capture status code
  const originalEnd = res.end;
  res.end = function(...args) {
    const duration = Date.now() - startTime;
    console.log(`${req.method} ${req.originalUrl || req.url} ${res.statusCode} ${duration}ms`);
    originalEnd.apply(this, args);
  };

  next();
}

module.exports = requestLogger;

