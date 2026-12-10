---
title: How to bulk update Shopify jewellery prices with CSV and Excel
seoTitle: Bulk Update Shopify Jewellery Prices With CSV & Excel
description: Export Shopify jewellery variants to CSV, update gold weight, karat and making charges in Excel or Google Sheets, then import the file back. Prices follow the live gold rate.
question: Can I bulk update Shopify jewellery prices using CSV or Excel?
answer: Yes. With Live Metal Auto Price Updater you export your products and variants (with metal weight, purity, making charge and diamond carats) to a CSV file, edit it in Excel or Google Sheets, and import it back. Every variant updates in one step, and prices are recalculated from the live gold rate, so you never type prices by hand.
keywords: [bulk edit jewellery prices shopify, shopify jewellery csv import export, update gold weight excel shopify, bulk update variant prices shopify csv]
published: '2026-12-10'
updated: '2026-12-10'
order: 3
howto:
  - title: Export your products to CSV
    text: In Live Metal, export the products and variants assigned to your pricing formula. The CSV includes each variant with its pricing values such as metal weight, purity, making charge and diamond carats.
  - title: Edit the file in Excel or Google Sheets
    text: Open the CSV and fill in or change weights, karats and making charges for as many rows as you like. Use fill-down and formulas to update hundreds of variants in minutes.
  - title: Import the CSV back into Live Metal
    text: Import the edited file. Live Metal updates the values for every variant in bulk.
  - title: Push the new prices to Shopify
    text: Prices are recalculated from the live metal rate with your formula and synced to Shopify through the GraphQL bulk API, or automatically on your schedule with Auto-Approve.
faq:
  - q: What is the difference between Shopify's product CSV and Live Metal's CSV?
    a: Shopify's product CSV changes fixed prices, so you would have to recalculate and re-import every time gold moves. Live Metal's CSV updates the pricing inputs (weight, karat, making charge, carats). The price itself keeps following the live metal rate automatically.
  - q: Can I use Google Sheets instead of Excel?
    a: Yes. Any spreadsheet tool that opens and saves CSV files works, including Excel, Google Sheets, Numbers and LibreOffice.
  - q: Is CSV import useful when I first install the app?
    a: Yes. It is the fastest way to set up a large catalogue. Export once, fill in the weight and karat for every variant in a spreadsheet, and import the file instead of typing each row in the Variant Editor.
---

Setting up automatic gold pricing means every variant needs its **metal weight**, **karat** and **making charge**. With a handful of products you can type these into Live Metal's Variant Editor. With hundreds or thousands of variants, a spreadsheet is faster. That's why Live Metal supports **CSV import and export**.

## How CSV import and export works

1. **Export.** Live Metal exports the products and variants assigned to your formula to a CSV file, including each variant's pricing values.
2. **Edit.** Open the file in Excel or Google Sheets and update as many rows as you like: change weights, set karats, adjust making charges or add diamond carats.
3. **Import.** Upload the edited CSV back into Live Metal. Every variant's values update in one step.
4. **Prices follow the live rate.** Live Metal recalculates each price from the live gold, silver or platinum rate using your formula, then syncs to Shopify in bulk.

You're editing the **inputs** to the price, not the price itself. When gold moves tomorrow, you don't need another spreadsheet. The app reprices everything automatically.

## Example: updating 300 rings in Excel

A store adds 300 ring variants in 14K, 18K and 22K. Instead of opening each row:

| Product | Variant | Metal weight (g) | Purity | Making charge (%) |
|---|---|---|---|---|
| Alara Solitaire Ring | Yellow Gold / 14K | 3.6 | 14K | 15 |
| Alara Solitaire Ring | Yellow Gold / 18K | 3.9 | 18K | 15 |
| Alara Solitaire Ring | Yellow Gold / 22K | 4.2 | 22K | 12 |

The merchant fills the columns with fill-down, imports the file, and all 300 variants are priced from the live 24K rate within minutes.

## CSV vs Shopify's own product CSV

| | Shopify product CSV | Live Metal CSV |
|---|---|---|
| What you edit | Final prices | Pricing inputs (weight, karat, making, carats) |
| When gold moves | Recalculate and re-import | Nothing. Prices update automatically |
| Formula | In your spreadsheet | In the app, shared by all variants |
| Risk of stale prices | High | Low: rates refresh every minute |

## Tips

- **Keep one formula per collection** so the exported columns match the variables you need.
- **Use karat labels consistently** (14K, 18K, 22K) so purity maps correctly.
- **Export again after big changes** to keep a backup of your pricing data.
- **Set stop-loss floors** before turning on Auto-Approve.

Related: [Update 14K, 18K and 22K variant prices](/guides/update-14k-18k-22k-gold-variant-prices-shopify/) · [How jewellery prices are calculated](/guides/how-to-calculate-gold-jewellery-price/)
