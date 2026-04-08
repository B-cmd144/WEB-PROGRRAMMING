import { Router } from 'express';
import Skill from '../models/Skill.js';

const router = Router();

router.get('/featured', async (_req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: -1 }).limit(8);
    return res.json(skills);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, category, level, availability, ownerName } = req.body;

    if (!title || !category || !ownerName) {
      return res.status(400).json({ message: 'title, category and ownerName are required' });
    }

    const skill = await Skill.create({ title, category, level, availability, ownerName });
    return res.status(201).json(skill);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;