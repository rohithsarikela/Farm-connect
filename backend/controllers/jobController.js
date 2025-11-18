const Job = require('../models/Job');

exports.createJob = async (req, res, next) => {
  try {
    const { title, description, location, wagePerDay, startDate, endDate } = req.body;
    if (!title || !description || !location || wagePerDay === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const job = await Job.create({
      title,
      description,
      location,
      wagePerDay,
      startDate,
      endDate,
      createdBy: req.user._id
    });
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

exports.listJobs = async (req, res, next) => {
  try {
    const { location, status, role, minWage, maxWage } = req.query;
    const filter = {};
    if (location) filter.location = new RegExp(location, 'i');
    if (status) filter.status = status;
    if (minWage) filter.wagePerDay = { ...filter.wagePerDay, $gte: Number(minWage) };
    if (maxWage) filter.wagePerDay = { ...filter.wagePerDay, $lte: Number(maxWage) };

    // role=worker optional flag per your earlier note; but jobs are same resource
    const jobs = await Job.find(filter).populate('createdBy', 'name email location phone').sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

exports.getJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('createdBy', 'name email location phone').populate('applicants', 'name email location phone');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

exports.applyToJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    // Only workers can apply - middleware may also check but double-check
    if (req.user.role !== 'worker') return res.status(403).json({ message: 'Only workers can apply' });

    const already = job.applicants.find((a) => a.toString() === req.user._id.toString());
    if (already) return res.status(400).json({ message: 'Already applied' });

    job.applicants.push(req.user._id);
    await job.save();
    res.json({ message: 'Applied successfully', jobId: job._id });
  } catch (err) {
    next(err);
  }
};

exports.myJobs = async (req, res, next) => {
  try {
    // Farmer: jobs created by them
    if (req.user.role !== 'farmer') return res.status(403).json({ message: 'Only farmers can access this' });
    const jobs = await Job.find({ createdBy: req.user._id }).populate('applicants', 'name email location phone').sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

exports.myApplied = async (req, res, next) => {
  try {
    if (req.user.role !== 'worker') return res.status(403).json({ message: 'Only workers can access this' });
    const jobs = await Job.find({ applicants: req.user._id }).populate('createdBy', 'name email location phone').sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};
