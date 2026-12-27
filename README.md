# Inventory & Forecast Tool

A small, dependency-free web tool for small distributors and retailers who plan stock in spreadsheets.

Enter monthly demand history, current stock, supplier lead time, service level, order cost and holding cost. It calculates:

- **Next-month forecast** — 3-month moving average and a weighted forecast (recent months count more)
- **Safety stock** — z × σ daily × √lead time
- **Reorder point** — average daily demand × lead time + safety stock
- **Days of cover** at current stock
- **EOQ** (economic order quantity) and orders per year
- A plain-language status: **STOCK OK / REORDER SOON / REORDER NOW**

## Run it

Open `index.html` in any browser. No build step, no server, no dependencies.

## Test the maths

```bash
node test.js
```

## Why

Forecast trust and inventory balance are two of the biggest pains in supply chain, especially for smaller operators in Africa working with long and variable lead times. This tool turns the standard formulas into a one-screen decision: *do I reorder now, and how much?*

Sample numbers in the demo are fictional.
