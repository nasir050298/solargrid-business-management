import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import { users, stats, products, orders, dealers, serviceTickets, installations, revenue, quotationPackages } from './data/demo.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'SolarGrid CRM API' }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid email or password' });
  const { password: _pw, ...safeUser } = user;
  res.json({ token: `demo-token-${safeUser.id}`, user: safeUser });
});

app.get('/api/dashboard', (_req, res) => {
  res.json({ stats, revenue, orders: orders.slice(0, 4), serviceTickets: serviceTickets.slice(0, 3) });
});

app.get('/api/products', (_req, res) => res.json(products));
app.get('/api/orders', (_req, res) => res.json(orders));
app.get('/api/dealers', (_req, res) => res.json(dealers));
app.get('/api/service-tickets', (_req, res) => res.json(serviceTickets));
app.get('/api/installations', (_req, res) => res.json(installations));
app.get('/api/quotations', (_req, res) => res.json(quotationPackages));

io.on('connection', socket => {
  socket.emit('notification', { title: 'SolarGrid online', message: 'Realtime business console connected.' });
});

setInterval(() => {
  io.emit('notification', {
    title: 'Live sales update',
    message: `New solar inquiry received at ${new Date().toLocaleTimeString()}`
  });
}, 30000);

server.listen(PORT, () => {
  console.log(`SolarGrid CRM API running at http://localhost:${PORT}`);
});
