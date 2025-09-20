import LostItem from '../models/LostItem.js';
import { cloudinary } from '../config/cloudinary.js';
import fs from 'fs';

// POST /api/lost-items — Create a new lost item
export const createLost = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      dateLost,
      reportedBy,
      metadata,
    } = req.body;

    let imageUrl = null;

    if (req.file) {
      // Upload image to Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'lost_items',
      });

      imageUrl = result.secure_url;

      // Remove temp file after upload
      fs.unlinkSync(req.file.path);
    }

    const newItem = new LostItem({
      title,
      description,
      location,
      dateLost,
      reportedBy,
      images: imageUrl ? [imageUrl] : [],
      metadata: metadata ? JSON.parse(metadata) : {},
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error) {
    console.error('Error creating lost item:', error);
    res.status(500).json({ error: 'Failed to create lost item' });
  }
};

// GET /api/lost-items — Retrieve all lost items
export const getLost = async (req, res) => {
  try {
    const items = await LostItem.find()
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    console.error('Error fetching lost items:', error);
    res.status(500).json({ error: 'Failed to fetch lost items' });
  }
};
