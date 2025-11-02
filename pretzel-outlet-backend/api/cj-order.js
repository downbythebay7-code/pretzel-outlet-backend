import axios from 'axios';

const CJ_API_KEY = process.env.CJ_API_KEY;
const CJ_BASE = 'https://api.cjdropshipping.com/api2';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { items, customer } = req.body;

  const orderData = {
    order_sn: `PO-${Date.now()}`,
    shipping_name: `${customer.firstName} ${customer.lastName}`,
    shipping_phone: customer.phone,
    shipping_email: customer.email,
    shipping_country: customer.country,
    shipping_province: customer.state,
    shipping_city: customer.city,
    shipping_address: customer.address,
    shipping_zip: customer.zip,
    remark: 'Pretzel Outlet',
    products: items.map(i => ({ product_id: i.id, quantity: i.quantity }))
  };

  try {
    const r = await axios.post(`${CJ_BASE}/Order/createOrder?access_token=${CJ_API_KEY}`, orderData);
    res.json({ success: r.data.code === 200, cjOrderId: r.data.data?.order_id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}