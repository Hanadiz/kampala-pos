// deploy/mpesa-sandbox/stk-push.js
// Simulate M-Pesa STK Push (sandbox mode)
const axios = require('axios');

async function simulateSTKPush(phone, amount) {
  const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString('base64');
  
  const response = await axios.post('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
    BusinessShortCode: '174379',
    Password: Buffer.from(`174379${process.env.MPESA_PASSKEY}${new Date().toISOString().replace(/[^0-9]/g, '').slice(0,14)}`).toString('base64'),
    Timestamp: new Date().toISOString().replace(/[^0-9]/g, '').slice(0,14),
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phone.replace(/^\+?256/, '254'),
    PartyB: '174379',
    PhoneNumber: phone.replace(/^\+?256/, '254'),
    CallBackURL: 'https://hanadiz.com/api/sales/webhook',
    AccountReference: 'KAMPALA_POS',
    TransactionDesc: 'POS Payment'
  }, {
    headers: { Authorization: `Basic ${auth}` }
  });

  console.log('STK Push initiated:', response.data);
  return response.data;
}

// Test
simulateSTKPush('256781234567', 1000);