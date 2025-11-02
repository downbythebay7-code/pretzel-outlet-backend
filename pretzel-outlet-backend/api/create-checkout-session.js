import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { items } = req.body;

  const line_items = items.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: { name: item.name },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity || 1,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items,
    mode: 'payment',
    success_url: 'https://pretzeloutlet.com/success.html',
    cancel_url: 'https://pretzeloutlet.com/cancel.html',
  });

  // Save order for CJ
  localStorage.setItem('pending_cj_order', JSON.stringify({ items, sessionId: session.id }));

  res.json({ sessionId: session.id });
}