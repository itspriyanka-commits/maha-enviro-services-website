'use strict';

const { handleCareer } = require('../lib/form-mailer');

module.exports = handleCareer;

// Vercel's hard request-body limit is 4.5 MB. A 3 MB resume becomes
// approximately 4 MB after Base64 encoding, leaving room for JSON fields.
module.exports.config = {
  api: {
    bodyParser: {
      sizeLimit: '4.5mb'
    }
  }
};
