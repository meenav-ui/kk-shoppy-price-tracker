const fs = require('fs');

const today = JSON.parse(fs.readFileSync('today.json', 'utf8'))[0];
const currentPrice = today.price ? today.price.value : today.current_price.value;
const now = new Date().toLocaleString();

let logLine = `[${now}] ${today.product_title} - Rs.${currentPrice} - ${today.stock_availability}`;

console.log("Product:", today.product_title);
console.log("Current price: Rs." + currentPrice);
console.log("Stock:", today.stock_availability);

if (fs.existsSync('yesterday.json')) {
  const yesterday = JSON.parse(fs.readFileSync('yesterday.json', 'utf8'))[0];
  const oldPrice = yesterday.price ? yesterday.price.value : yesterday.current_price.value;

  if (currentPrice < oldPrice) {
    const msg = `PRICE DROPPED! Was Rs.${oldPrice}, now Rs.${currentPrice}`;
    console.log(msg);
    logLine += ` | ${msg}`;
  } else if (currentPrice > oldPrice) {
    console.log("Price went up. Was Rs." + oldPrice + ", now Rs." + currentPrice);
    logLine += ` | Price increased from Rs.${oldPrice}`;
  } else {
    console.log("No price change.");
    logLine += ` | No change`;
  }
} else {
  console.log("No previous data to compare yet.");
  logLine += ` | First run`;
}

fs.appendFileSync('price_history.log', logLine + '\n');
console.log("\nSaved to price_history.log");

fs.copyFileSync('today.json', 'yesterday.json');