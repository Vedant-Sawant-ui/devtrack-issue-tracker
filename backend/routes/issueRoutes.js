const express = require('express');
const router = express.Router();
const {
  getIssues,
  getStats,
  createIssue,
  updateIssue,
  deleteIssue,
} = require('../controllers/issueController');

router.get('/stats', getStats);
router.route('/').get(getIssues).post(createIssue);
router.route('/:id').put(updateIssue).delete(deleteIssue);

module.exports = router;