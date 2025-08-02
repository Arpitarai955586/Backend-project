const mongoose = require('mongoose');
//  TO CREATE THE SCHEMA
const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// TO CREATE THE MODEL
module.exports = mongoose.model('User', userSchema);
