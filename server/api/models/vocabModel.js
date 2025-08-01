const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VocabSchema = new Schema({
  english: {
    type: String,
    required: true
  },
  german: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Vocab', VocabSchema, 'vocabCollection');
