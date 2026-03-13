import asyncHandler from 'express-async-handler';
import Website from '../models/Website.js';

// @desc    Save a new website
// @route   POST /api/websites
// @access  Private
const createWebsite = asyncHandler(async (req, res) => {
  const { businessName, businessType, description, content, theme } = req.body;

  const website = new Website({
    user: req.user._id,
    businessName,
    businessType,
    description,
    content,
    theme,
  });

  const createdWebsite = await website.save();
  res.status(201).json(createdWebsite);
});

// @desc    Get all user websites
// @route   GET /api/websites
// @access  Private
const getMyWebsites = asyncHandler(async (req, res) => {
  const websites = await Website.find({ user: req.user._id });
  res.json(websites);
});

// @desc    Get website by ID
// @route   GET /api/websites/:id
// @access  Private
const getWebsiteById = asyncHandler(async (req, res) => {
  const website = await Website.findById(req.params.id);

  if (website && website.user.toString() === req.user._id.toString()) {
    res.json(website);
  } else {
    res.status(404);
    throw new Error('Website not found');
  }
});

// @desc    Update website
// @route   PUT /api/websites/:id
// @access  Private
const updateWebsite = asyncHandler(async (req, res) => {
  const { businessName, businessType, content, theme, isPublished, price } = req.body;

  const website = await Website.findById(req.params.id);

  if (website && website.user.toString() === req.user._id.toString()) {
    website.businessName = businessName || website.businessName;
    website.businessType = businessType || website.businessType;
    website.content = content || website.content;
    website.theme = theme || website.theme;
    website.isPublished = isPublished !== undefined ? isPublished : website.isPublished;
    website.price = price !== undefined ? price : website.price;

    const updatedWebsite = await website.save();
    res.json(updatedWebsite);
  } else {
    res.status(404);
    throw new Error('Website not found');
  }
});

// @desc    Delete website
// @route   DELETE /api/websites/:id
// @access  Private
const deleteWebsite = asyncHandler(async (req, res) => {
  const website = await Website.findById(req.params.id);

  if (website && website.user.toString() === req.user._id.toString()) {
    await website.deleteOne();
    res.json({ message: 'Website removed' });
  } else {
    res.status(404);
    throw new Error('Website not found');
  }
});

// @desc    Get all public websites (Marketplace)
// @route   GET /api/websites/marketplace
// @access  Public
const getPublicWebsites = asyncHandler(async (req, res) => {
  const websites = await Website.find({ isPublished: true }).populate('user', 'name');
  res.json(websites);
});

// @desc    Clone a website
// @route   POST /api/websites/:id/clone
// @access  Private
const cloneWebsite = asyncHandler(async (req, res) => {
  const websiteToClone = await Website.findById(req.params.id);

  if (!websiteToClone || !websiteToClone.isPublished) {
    res.status(404);
    throw new Error('Public website template not found');
  }

  const newWebsite = new Website({
    user: req.user._id,
    businessName: `${websiteToClone.businessName} (Copy)`,
    businessType: websiteToClone.businessType,
    description: websiteToClone.description,
    content: websiteToClone.content,
    theme: websiteToClone.theme,
    isPublished: false,
    price: 0,
  });

  const clonedWebsite = await newWebsite.save();
  res.status(201).json(clonedWebsite);
});

export {
  createWebsite,
  getMyWebsites,
  getWebsiteById,
  updateWebsite,
  deleteWebsite,
  getPublicWebsites,
  cloneWebsite,
};
