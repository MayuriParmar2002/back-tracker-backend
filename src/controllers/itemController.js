import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';

// GET /api/items — Get all items (lost + found)
export const getAllItems = async (req, res) => {
  try {
    const lostItems = await LostItem.find().populate('reportedBy', 'name email');
    const foundItems = await FoundItem.find().populate('foundBy', 'name email');

    const allItems = [
      ...lostItems.map(item => ({ ...item.toObject(), itemType: 'lost' })),
      ...foundItems.map(item => ({ ...item.toObject(), itemType: 'found' })),
    ];

    // Optionally sort by createdAt
    allItems.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.status(200).json(allItems);
  } catch (error) {
    console.error('Error fetching all items:', error);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
};

// GET /api/items/search?type=lost&title=phone&location=park
export const searchItems = async (req, res) => {
  try {
    const { type, title, location, status } = req.query;

    let Model;
    if (type === 'lost') {
      Model = LostItem;
    } else if (type === 'found') {
      Model = FoundItem;
    } else {
      return res.status(400).json({ error: 'Invalid type. Use "lost" or "found".' });
    }

    const query = {};

    if (title) {
      query.title = { $regex: title, $options: 'i' }; // case-insensitive
    }

    if (location) {
      if (type === 'lost') {
        query.location = { $regex: location, $options: 'i' };
      } else {
        query.locationFound = { $regex: location, $options: 'i' };
      }
    }

    if (status) {
      query.status = status;
    }

    const items = await Model.find(query).sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    console.error('Error searching items:', error);
    res.status(500).json({ error: 'Search failed' });
  }
};
