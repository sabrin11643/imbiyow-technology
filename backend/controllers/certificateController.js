const Certificate = require('../models/Certificate');

const getMyCertificates = async (req, res) => {
  const certificates = await Certificate.find({ studentId: req.user._id }).populate('courseId');
  res.json(certificates);
};

const getCertificateById = async (req, res) => {
  const certificate = await Certificate.findById(req.params.id).populate('courseId');
  if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
  res.json(certificate);
};

module.exports = { getMyCertificates, getCertificateById };
