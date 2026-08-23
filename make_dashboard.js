const fs = require('fs');

const logContent = fs.existsSync('price_history.log') 
  ? fs.readFileSync('price_history.log', 'utf8').trim().split('\n')
  : [];

const today = JSON.parse(fs.readFileSync('today.json', 'utf8'))[0];
const currentPrice = today.price ? today.price.value : today.current_price.value;

let rows = logContent.map(line => {
  const isDropped = line.includes('DROPPED');
  const color = isDropped ? 'style="color: green; font-weight: bold;"' : '';
  return `<tr ${color}><td>${line}</td></tr>`;
}).reverse().join('\n');

const html = `
<!DOCTYPE html>
<html>
<head>
  <title>KK Shoppy Price Tracker</title>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; background: #f7f7f7; }
    h1 { color: #333; }
    .card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 20px; }
    .price { font-size: 32px; color: #2a7f2a; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 10px; border-bottom: 1px solid #eee; font-size: 14px; }
    .stock { color: #2a7f2a; font-weight: bold; }
  </style>
</head>
<body>
  <h1>KK Shoppy Price Tracker</h1>
  <div class="card">
    <div>${today.product_title}</div>
    <div class="price">Rs.${currentPrice}</div>
    <div class="stock">${today.stock_availability}</div>
    <div style="color: #888; font-size: 12px; margin-top: 10px;">Source: shop.kkshoppy.com | Powered by Bright Data Scraper Studio</div>
  </div>
  <div class="card">
    <h2>History Log</h2>
    <table>
      ${rows || '<tr><td>No history yet</td></tr>'}
    </table>
  </div>
</body>
</html>
`;

fs.writeFileSync('dashboard.html', html);
console.log("Dashboard created!");