import FoundItem from '../models/FoundItem.js';
import { cloudinary } from '../config/cloudinary.js'; // Assuming this is how your cloudinary setup is exported
import fs from 'fs';

// POST /api/found-items — Create a new found item
export const createFoundItem = async (req, res) => {
  try {
    const {
      title,
      description,
      locationFound,
      dateFound,
      foundBy,
      metadata,
    } = req.body;

    let imageUrl = null;

    if (req.file) {
      // Upload image to Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'found_items',
      });

      imageUrl = result.secure_url;

      // Remove temp file after upload
      fs.unlinkSync(req.file.path);
    }

    const newItem = new FoundItem({
      title,
      description,
      locationFound,
      dateFound,
      foundBy,
      images: imageUrl ? [imageUrl] : [],
      metadata: metadata ? JSON.parse(metadata) : {},
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error) {
    console.error('Error creating found item:', error);
    res.status(500).json({ error: 'Failed to create found item' });
  }
};

// GET /api/found-items — Retrieve list of found items
export const getFoundItems = async (req, res) => {
  try {
    const items = await FoundItem.find()
      .populate('foundBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    console.error('Error fetching found items:', error);
    res.status(500).json({ error: 'Failed to fetch found items' });
  }
};
