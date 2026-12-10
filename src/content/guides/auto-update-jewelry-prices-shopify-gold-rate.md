---
title: How to automatically update jewelry prices on Shopify based on daily gold rates
seoTitle: Auto-Update Jewelry Prices on Shopify With Daily Gold Rates
description: Step-by-step guide to updating Shopify jewellery prices automatically from the daily gold rate with a formula, per-variant karat and scheduled sync.
question: How do I automatically update jewelry prices on Shopify based on daily gold rates?
answer: Install a gold price app such as Live Metal Auto Price Updater, create a formula (weight × purity × live gold rate + making charge), assign it to your jewellery products and enter each variant's weight and karat. The app fetches gold rates every minute and pushes recalculated prices to Shopify automatically, every 10 minutes to once a day.
keywords: [auto update gold price shopify, shopify app to update jewellery price daily with gold rate, auto update price with gold shopify, gold price updater shopify]
published: '2026-12-10'
updated: '2026-12-10'
order: 1
howto:
  - title: Install Live Metal Auto Price Updater
    text: Install the app from the Shopify App Store and approve read and write access to products. The 7-day free trial starts automatically with no credit card.
  - title: Check the live metal rates
    text: The dashboard loads live gold, silver, platinum and palladium rates from IBJA, MintJewels and eBullion. Leave each metal on AUTO, or switch to MANUAL to lock your own counter rate.
  - title: Create a pricing formula
    text: Go to Formulas → New Formula and write your expression, for example metalWeight * purity * gold24kPricePerGram * (1 + makingCharge / 100).
  - title: Assign the formula to products
    text: Target a collection, product tags or specific products. Each product belongs to one formula only.
  - title: Fill in weight and karat per variant
    text: Open the Variant Editor and enter metal weight, purity and making charge for each variant. The new price is calculated instantly.
  - title: Push and turn on Auto-Approve
    text: Click Save & Push to update Shopify in seconds, then enable Auto-Approve and choose a sync schedule so prices follow the daily gold rate on their own.
faq:
  - q: How often should jewelry prices update on Shopify?
    a: Most jewellers sync once or several times a day. Gold moves during the trading day, so Live Metal fetches rates every minute and lets you sync every 10 minutes to 24 hours, or every 2 or 5 minutes on Elite.
  - q: Can I update gold prices on Shopify without an app?
    a: Only by hand, by editing each variant or re-importing a CSV every time the rate moves. Shopify has no built-in link to metal prices, so automation needs an app.
  - q: Will my prices change without my approval?
    a: Only if you turn on Auto-Approve. Otherwise the app shows a before-and-after preview of every change and waits for you to confirm.
---

Gold rates change every trading day, and sometimes several times a day. If your Shopify jewellery prices are typed in by hand, they are almost always wrong: too high and you lose sales, too low and you lose margin. The fix is to price each variant from a **formula** that reads the **live gold rate**, and let an app push the result to Shopify on a schedule.

This guide shows the exact setup with [Live Metal Auto Price Updater](/), a Shopify app built for this job.

## Why Shopify needs an app for this

Shopify stores a fixed price on each variant. It has no idea what gold costs today. Without an app you have two options:

- **Edit prices by hand** every time the rate moves. A store with 500 variants can spend hours a week on this.
- **Re-import a CSV** with new prices. Faster, but you still rebuild the spreadsheet every day, and one formula error reprices the whole catalogue.

A gold price app replaces both. It stores your formula and each variant's weight and karat, fetches the live rate, recalculates, and updates Shopify through the API.

## What you need before you start

- A Shopify store on any plan (Basic, Shopify, Advanced or Plus).
- For each product variant: **metal weight** (grams), **purity / karat**, and **making charge** (percentage, per gram or flat). Add **diamond carats** if the piece has stones.
- About 15 minutes for the first formula.

## Step-by-step setup

### 1. Install the app

Install [Live Metal from the Shopify App Store](https://apps.shopify.com/live-metal-auto-price-updater). It asks for read and write access to products, which it needs to read your catalogue and write new prices. The 7-day free trial starts straight away, with no credit card.

### 2. Check the live rates

The dashboard loads gold (24K, 22K, 18K, 14K), silver (999, 925), platinum and palladium rates. Rates refresh **every minute** from IBJA (India), MintJewels (UAE), eBullion and other providers.

Each metal can be in **AUTO** mode (live feed) or **MANUAL** mode, where you type a fixed rate, for example to match the rate you quote in your physical shop.

### 3. Write your pricing formula

Open **Formulas → New Formula**. A typical gold jewellery formula looks like this:

```
metalWeight * purity * gold24kPricePerGram * (1 + makingCharge / 100)
```

`gold24kPricePerGram` is a system variable filled with the live rate. `metalWeight`, `purity` and `makingCharge` are your own variables, entered per variant. Add more if you need them, such as `wastage`, `diamondCarats * diamondRate` or `hallmarkCharge`. The live preview shows the real result as you type.

### 4. Assign the formula to products

Pick a **collection** (for example "Gold Jewellery"), **product tags** or **hand-picked products**. Each product can only belong to one formula, so two rules never fight over the same price.

### 5. Fill in the Variant Editor

The Variant Editor lists every variant of the assigned products, with a column for each variable. Type the weight, pick the karat and set the making charge, and the **New Price** column updates instantly. Rows with missing values are flagged and skipped, so a half-filled product is never pushed with a wrong price.

### 6. Push, then automate

Click **Save & Push**. Live Metal sends all new prices through Shopify's GraphQL bulk API, which is up to 90× faster than one-by-one REST updates, so hundreds of variants update in seconds.

Then open **Settings**:

- Choose a **sync schedule**: every 10 minutes to every 24 hours (every 2 or 5 minutes on Elite).
- Turn on **Auto-Approve** so updates go live without review, or leave it off to approve each batch.
- Set **stop-loss floors** per metal so a sudden market drop never takes a price below cost.
- Turn on **volatility smoothing** (7-day moving average) if you want steadier retail prices.

From now on, when the gold rate moves, every assigned variant is repriced and synced on your schedule.

## A worked example

A 22K gold bangle weighs 12.4 g. The live 24K rate is ₹7,850/g and the making charge is 12%.

| Step | Calculation | Result |
|---|---|---|
| Pure gold content | 12.4 g × 0.916 | 11.36 g |
| Metal value | 11.36 g × ₹7,850 | ₹89,163 |
| Making charge (12%) | ₹89,163 × 0.12 | ₹10,700 |
| **Price before tax** | | **₹99,863** |

If the rate rises to ₹7,950/g, the app recalculates the bangle to about ₹1,01,135 and syncs it, along with every other variant on the formula.

## Common mistakes to avoid

- **Using the 22K rate *and* a purity factor.** Use the 24K rate × purity, or the karat-specific rate on its own, not both.
- **Forgetting making charges on light pieces.** Small items often need a per-gram or flat minimum making charge.
- **No floor price.** Always set a stop-loss floor before turning on Auto-Approve.
- **Mixing currencies.** Live Metal converts rates to your store's base currency with daily Frankfurter FX rates, so keep formulas in one currency.

Want to test numbers first? Use the free [gold jewellery price calculator](/tools/gold-jewellery-price-calculator/).
