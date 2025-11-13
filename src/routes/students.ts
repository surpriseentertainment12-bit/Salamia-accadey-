import express from 'express';
import bcrypt from 'bcrypt';
import { prisma } from '../prisma';

const router = express.Router();

// Create a student (creates user + student record)
router.post('/', async (req, res) => {
  try {
    const { name, email, password, phone, dob, classId, sectionId, studentId } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fields' });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ error: 'Email already exists' });

    const hash = password ? await bcrypt.hash(password, 10) : null;
    const user = await prisma.user.create({ data: { name, email, password: hash, role: 'student', phone } });
    const student = await prisma.student.create({ data: { userId: user.id, studentId, dob: dob ? new Date(dob) : undefined, classId, sectionId } });

    res.json({ student: { ...student, user } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List students
router.get('/', async (req, res) => {
  try {
    const students = await prisma.student.findMany({ include: { user: true } });
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get student by id
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const student = await prisma.student.findUnique({ where: { id }, include: { user: true } });
    if (!student) return res.status(404).json({ error: 'Not found' });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update student (and user fields)
router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, email, phone, dob, classId, sectionId, studentId } = req.body;

    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) return res.status(404).json({ error: 'Not found' });

    if (name || email || phone) {
      await prisma.user.update({ where: { id: student.userId }, data: { name, email, phone } });
    }
    const updated = await prisma.student.update({ where: { id }, data: { dob: dob ? new Date(dob) : undefined, classId, sectionId, studentId } });
    const user = await prisma.user.findUnique({ where: { id: student.userId } });
    res.json({ ...updated, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete student and linked user
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) return res.status(404).json({ error: 'Not found' });
    await prisma.student.delete({ where: { id } });
    await prisma.user.delete({ where: { id: student.userId } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
