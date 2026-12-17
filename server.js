const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'User API is running',
    endpoints: 'GET, POST /users | GET, PUT, DELETE /users/:id',
  });
});

let users = [];
let nextId = 1;

function validateUser({ name, email, age }) {
  if (typeof name !== 'string' || name.trim() === '') return 'Name is required';
  if (typeof email !== 'string' || !email.includes('@')) return 'A valid email is required';
  if (!Number.isInteger(age) || age < 1) return 'Age must be a positive whole number';
  return null;
}

app.post('/users', (req, res) => {
  const body = req.body || {};
  const error = validateUser(body);
  if (error) return res.status(400).json({ error });

  const user = { id: nextId++, name: body.name, email: body.email, age: body.age };
  users.push(user);
  res.status(201).json(user);
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

app.put('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });

  const body = req.body || {};
  const error = validateUser(body);
  if (error) return res.status(400).json({ error });

  user.name = body.name;
  user.email = body.email;
  user.age = body.age;
  res.json(user);
});

app.delete('/users/:id', (req, res) => {
  const index = users.findIndex((u) => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  users.splice(index, 1);
  res.json({ message: 'User deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
