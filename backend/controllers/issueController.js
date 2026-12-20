const Issue = require('../models/Issue');

// GET /api/issues?status=Open&priority=High&search=login
exports.getIssues = async (req, res, next) => {
  try {
    const { status, priority, tag, search } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (tag) filter.tag = tag;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: issues.length, data: issues });
  } catch (err) {
    next(err);
  }
};

// GET /api/issues/stats
exports.getStats = async (req, res, next) => {
  try {
    const [total, open, inProgress, resolved] = await Promise.all([
      Issue.countDocuments(),
      Issue.countDocuments({ status: 'Open' }),
      Issue.countDocuments({ status: 'In Progress' }),
      Issue.countDocuments({ status: 'Resolved' }),
    ]);

    res.status(200).json({
      success: true,
      data: { total, open, inProgress, resolved },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/issues
exports.createIssue = async (req, res, next) => {
  try {
    const issue = await Issue.create(req.body);
    res.status(201).json({ success: true, data: issue });
  } catch (err) {
    next(err);
  }
};

// PUT /api/issues/:id
exports.updateIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    res.status(200).json({ success: true, data: issue });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/issues/:id
exports.deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};