const mongoose = require('mongoose');

/**
 * Escapes regular expression metacharacters for safe inclusion in a
 * MongoDB query string. Used by the search endpoint.
 */
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Validates the `title` field for POST/PUT requests.
 * Returns true if the supplied title passes all checks.
 */
function validateTitle(title) {
  if (!title) return false;
  const trimmed = title.trim();
  if (!trimmed) return false;
  if (trimmed.length > 120) return false;
  return /^[a-zA-Z0-9 \-_]+$/.test(trimmed);
}

// Mongoose model definition (schema unchanged from existing file)
const Issue = mongoose.model('Issue', {
  title: {
    type: String,
    required: [true, 'Issue title is required'],
    trim: true,
    maxlength: [120, 'Title cannot exceed 120 characters']
  },
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved'],
    default: 'Open'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  tag: {
    type: String,
    enum: ['Bug', 'Feature', 'Enhancement'],
    default: 'Bug'
  },
  timestamps: true
});

module.exports = {
  Issue,

  // GET /issues/:id
  async findByID(req, res, next) {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, data: { error: 'Invalid object ID provided.' } });
    }
    try {
      const issue = await Issue.findById(id);
      if (!issue) {
        return res.status(404).json({ success: false, data: { error: 'Issue not found', status: 404 } });
      }
      return res.status(200).json({ success: true, data: issue });
    } catch (err) {
      return res.status(500).json({ success: false, data: { error: err.message, status: err.status || 500 } });
    }
  },

  // POST /issues
  async create(req, res, next) {
    const { title, body } = req.body;
    if (!validateTitle(title)) {
      return res.status(400).json({ success: false, data: { error: 'Title is required and must be a non-blank, ≤120-character string.' } });
    }
    const issue = new Issue({ title, ...body ?? {} });
    try {
      await issue.save();
      return res.status(201).json({ success: true, data: issue });
    } catch (err) {
      return res.status(500).json({ success: false, data: { error: err.message, status: err.status || 500 } });
    }
  },

  // PUT /issues/:id
  async update(req, res, next) {
    const { id } = req.params;
    const { title, body } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, data: { error: 'Invalid object ID provided.' } });
    }

    if (!validateTitle(title)) {
      return res.status(400).json({ success: false, data: { error: 'Title cannot be blank.' } });
    }

    let issue;
    try {
      issue = await Issue.findByIdAndUpdate(id, { title, ...body }, { new: true, runValidators: true, fresh: true });
    } catch (err) {
      if (err.code === 11000) { // duplicate key error
        return res.status(409).json({ success: false, data: { error: 'Issue already exists.' } });
      }
      throw err;
    }
    if (!issue) {
      return res.status(404).json({ success: false, data: { error: 'Issue not found.' } });
    }
    return res.status(200).json({ success: true, data: issue });
  },

  // DELETE /issues/:id
  async remove(req, res, next) {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, data: { error: 'Invalid object ID provided.' } });
    }
    try {
      const deleted = await Issue.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ success: false, data: { error: 'Issue not found.' } });
      }
      return res.status(204).json({ success: true, data: {} });
    } catch (err) {
      return res.status(500).json({ success: false, data: { error: err.message, status: err.status || 500 } });
    }
  },

  // Search
  async search(req, res, next) {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, data: { error: 'Search term is required.' } });
    }
    try {
      const escaped = escapeRegExp(q);
      const results = await Issue.find({ title: { $regex: new RegExp(escaped, 'i') } }).sort({ createdAt: -1 });
      res.json({ success: true, data: results });
    } catch (err) {
      res.status(500).json({ success: false, data: { error: err.message, status: err.status || 500 } });
    }
  }
}
