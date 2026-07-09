const rateLimit = require('express-rate-limit');

/**
 * Configure endpoint requests throttling to prevent scraping/attacks
 */
const apiLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 mins by default
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 200, // limit each IP to 200 requests per window
  message: {
    status: 'fail',
    message: 'Too many server requests from this IP addresses location. Please retry after 15 minutes.',
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

module.exports = apiLimiter;
