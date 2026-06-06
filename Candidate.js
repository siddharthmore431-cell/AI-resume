import mongoose from 'mongoose';

const CandidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  atsScore: Number
});

export default mongoose.model('Candidate', CandidateSchema);
