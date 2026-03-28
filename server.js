const express = require('express');
const app = express();

app.get('/receipt', (req, res) => {
    const {
        name = 'N/A',
        email = '',
        credit = '0.00',
        currency = 'USD',
        date = new Date().toLocaleString()
    } = req.query;

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 302px;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      padding: 10px;
    }
    .center  { text-align: center; }
    .bold    { font-weight: bold; }
    .large   { font-size: 20px; }
    .divider { border-top: 1px dashed #000; margin: 8px 0; }
    .row     { margin: 3px 0; }

    @media print {
      body { width: 100%; }
    }
  </style>
</head>
<body>
  <div class="center bold" style="font-size:15px; margin-bottom:4px">
    STORE CREDIT RECEIPT
  </div>

  <div class="divider"></div>

  <div class="row">Date     : ${escHtml(date)}</div>

  <div class="divider"></div>

  <div class="row">Customer : ${escHtml(name)}</div>
  <div class="row">Email    : ${escHtml(email)}</div>

  <div class="divider"></div>

  <div class="center bold large">$${escHtml(credit)} ${escHtml(currency)}</div>
  <div class="center row">Store Credit Balance</div>

  <div class="divider"></div>

  <div class="center row">Thank you for shopping with us!</div>
  <br><br>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.send(html);
});

// Simple HTML escape to prevent param injection
function escHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

app.listen(process.env.PORT || 3000, () => {
    console.log('Receipt server running');
});