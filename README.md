# KK Shoppy Price Tracker

A self-healing web scraper that tracks product pricing and stock 
availability on KK Shoppy (shop.kkshoppy.com), a local online marketplace 
serving the Kanyakumari district of Tamil Nadu. Built for the 
Into the Scrape-Verse hackathon using Bright Data's Scraper Studio.

## Problem

KK Shoppy is a hyperlocal e-commerce platform serving Kanyakumari, 
Nagercoil, and nearby areas, selling groceries, fashion, home goods, and 
local products. There's no easy way to track price changes on such 
regional platforms. This project demonstrates how Bright Data's 
self-healing scrapers can monitor pricing on smaller, local marketplaces 
that aren't covered by mainstream tracking tools.

## What it does

- Uses Bright Data's Scraper Studio to extract product title, price, and stock availability from a live product page
- Compares today's price against the previous check to detect drops
- Logs every check to a running history file
- Generates a simple HTML dashboard showing current price and history

## Tech used

- Bright Data CLI (@brightdata/cli) - scraper creation and running
- Node.js - comparison logic and dashboard generation
- Tracked product: Papaya 1kg (https://shop.kkshoppy.com/product-detail/papaya-fruit-kk-shoppy)
- Collector ID: c_mt59ukyg277yz5914u

## Setup instructions

1. Install Node.js (v18+)
2. Install the Bright Data CLI: npm install -g @brightdata/cli
3. Log in: bdata login
4. Run the scraper and save results: bdata scraper run c_mt59ukyg277yz5914u "https://shop.kkshoppy.com/product-detail/papaya-fruit-kk-shoppy" --pretty > today.json
5. Check for price changes: node check_price.js
6. Generate the dashboard: node make_dashboard.js then start dashboard.html

## Files

- check_price.js - compares today's price against the last saved price
- make_dashboard.js - generates dashboard.html from the price history
- price_history.log - running log of price checks
- today.json / yesterday.json - latest and previous scrape results
- dashboard.html - visual dashboard

## What's next

- Track multiple products across categories
- Automate daily checks with a scheduler
- Add price-drop alerts via email or messaging
- Demonstrate self-healing (bdata scraper heal) as site structure changes

## Author

Built by Meena V, a first-year BSc Computer Science student, using AI-assisted development throughout.