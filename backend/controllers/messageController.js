const Message = require('../models/Message');
const Job = require('../models/Job');
const User = require('../models/User');

exports.sendMessage = async (req, res, next) => {
  try {
    const { body, receiverId } = req.body;
    const jobId = req.params.jobId;

    if (!body || !receiverId) return res.status(400).json({ message: 'body and receiverId required' });

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Ensure sender and receiver are involved with the job in some way (either creator or applicant) OR allow messaging generally
    // For now allow messaging between job creator and any user who applied or the creator (simple)
    const receiver = await User.findById(receiverId);
    if (!receiver) return res.status(404).json({ message: 'Receiver not found' });

    const isAllowed =
      job.createdBy.toString() === req.user._id.toString() ||
      job.createdBy.toString() === receiverId ||
      job.applicants.find((a) => a.toString() === req.user._id.toString()) ||
      job.applicants.find((a) => a.toString() === receiverId);

    if (!isAllowed) {
      // Still allow messages between user and farmer if either applied or created - otherwise reject
      return res.status(403).json({ message: 'Not allowed to message for this job' });
    }

    const message = await Message.create({
      job: jobId,
      sender: req.user._id,
      receiver: receiverId,
      body
    });

    // For future: broadcast via WebSocket here

    res.status(201).json(message);
  } catch (err) {
    next(err);
  }
};

exports.getMessagesForJob = async (req, res, next) => {
  try {
    const jobId = req.params.jobId;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Restrict to users involved in the job (creator or applicant)
    const isInvolved =
      job.createdBy.toString() === req.user._id.toString() ||
      job.applicants.find((a) => a.toString() === req.user._id.toString());

    if (!isInvolved) return res.status(403).json({ message: 'Not allowed to view messages for this job' });

    const messages = await Message.find({ job: jobId }).populate('sender', 'name role').populate('receiver', 'name role').sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    next(err);
  }
};
