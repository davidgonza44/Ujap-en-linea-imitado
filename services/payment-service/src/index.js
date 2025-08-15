import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
  console.error('STRIPE_SECRET_KEY no está configurado');
  process.exit(1);
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const app = express();
app.use(express.json());

app.post('/checkout', async (req, res) => {
  try {
    const { items, success_url, cancel_url } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items es requerido y debe ser un arreglo' });
    }
    if (!success_url || !cancel_url) {
      return res.status(400).json({ error: 'success_url y cancel_url son requeridos' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items,
      mode: 'payment',
      success_url,
      cancel_url
    });
    res.json({ id: session.id });
  } catch (err) {
    console.error('Error creando sesión de pago:', err.message);
    res.status(500).json({ error: 'No se pudo crear la sesión de pago' });
  }
});

app.listen(4002, () => console.log('Payment Service on port 4002'));
