import express from 'express';
import { prisma } from '../prisma';

const router = express.Router();

// Create class
router.post('/', async (req, res) => {
  try {
    const { name, desc } = req.body;
    if (!name) return res.status(400).json({ error: 'Missing name' });
    const cls = await prisma.class.create({ data: { name, desc } });
    res.json(cls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List classes
router.get('/', async (req, res) => {
  try {
    const classes = await prisma.class.findMany({ include: { sections: true } });
    res.json(classes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get class by id
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const cls = await prisma.class.findUnique({ where: { id }, include: { sections: true } });
    if (!cls) return res.status(404).json({ error: 'Not found' });
    res.json(cls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update class
router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, desc } = req.body;
    const cls = await prisma.class.update({ where: { id }, data: { name, desc } });
    res.json(cls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete class
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.class.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
