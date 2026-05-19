import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

interface Student {
  id: string;
  name: string;
  age: number;
  grade: string;
}

const students: Student[] = [
  { id: '1', name: 'John Doe', age: 20, grade: 'A' },
  { id: '2', name: 'Jane Smith', age: 22, grade: 'B+' },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // GET all students
  app.get('/students', (req, res) => {
    res.json(students);
  });

  // POST new student
  app.post('/students', (req, res) => {
    const { name, age, grade } = req.body;
    if (!name || !age || !grade) {
      return res.status(400).json({ error: 'Name, age, and grade are required' });
    }
    const newStudent: Student = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      age,
      grade,
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
  });

  // PUT update student
  app.put('/students/:id', (req, res) => {
    const { id } = req.params;
    const { name, age, grade } = req.body;
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }
    students[index] = { ...students[index], name, age, grade };
    res.json(students[index]);
  });

  // DELETE student
  app.delete('/students/:id', (req, res) => {
    const { id } = req.params;
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }
    const deleted = students.splice(index, 1);
    res.json(deleted[0]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
