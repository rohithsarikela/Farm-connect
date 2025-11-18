const express = require('express');
const router = express.Router();
const {
  createJob,
  listJobs,
  getJob,
  applyToJob,
  myJobs,
  myApplied
} = require('../controllers/jobController');
const { auth, requireRole } = require('../middleware/auth');

// Public: list and get
router.get('/', auth, listJobs); // require auth to see jobs; change if you want public
router.get('/:id', auth, getJob);

// Farmer-only: create, my-jobs
router.post('/', auth, requireRole('farmer'), createJob);
router.get('/my-jobs', auth, requireRole('farmer'), myJobs);

// Worker-only: apply, my-applied
router.post('/:id/apply', auth, requireRole('worker'), applyToJob);
router.get('/my-applied', auth, requireRole('worker'), myApplied);

module.exports = router;
