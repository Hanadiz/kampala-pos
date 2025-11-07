

// deploy/mpesa-sandbox/webhook.js
// Mock C2B callback for M-Pesa sandbox
const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/sales/webhook', (req, res) => {
  console.log('M-Pesa Webhook:', JSON.stringify(req.body, null, 2));
  
  const { Body } = req.body;
  if (Body?.stkCallback?.ResultCode === 0) {
    console.log('Payment successful:', Body.stkCallback.CallbackMetadata);
  } else {
    console.log('Payment failed:', Body?.stkCallback?.ResultDesc);
  }

  res.json({ success: true });
});

app.listen(3000, () => {
  console.log('M-Pesa webhook mock running on port 3000');
});