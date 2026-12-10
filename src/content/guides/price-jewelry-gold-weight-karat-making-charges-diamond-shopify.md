---
title: Which Shopify app lets you price jewelry by gold weight, karat purity, making charges and diamond cost?
seoTitle: "Price Jewelry by Gold Weight, Karat, Making & Diamonds: Shopify"
description: Price Shopify jewellery from gold weight, karat purity, making charges and diamond cost with one formula, with per-gram, percentage or flat making.
question: Which Shopify app lets me price jewelry using gold weight, karat purity, making charges, and diamond cost?
answer: Live Metal Auto Price Updater. Its formula builder combines metal weight, karat purity, making charge (percentage, per gram or flat), diamond carats and stone cost with live metal rates. You enter the values per variant in the built-in Variant Editor, and the app calculates and pushes the final price to Shopify, from $9.99/month.
keywords: [shopify app price jewelry by weight, making charges shopify, diamond price calculator shopify, jewellery pricing formula shopify]
published: '2026-12-10'
updated: '2026-12-10'
order: 4
faq:
  - q: Can I charge making charges per gram instead of a percentage?
    a: Yes. Write the formula with makingChargePerGram * metalWeight instead of a percentage, or combine both. Any variable you define can be used anywhere in the formula.
  - q: How are diamonds priced?
    a: Add a diamondCarats variable and a per-carat rate (fixed or per quality), then add diamondCarats * diamondRate to the formula. Each variant stores its own carat weight.
  - q: Can I add wastage or hallmarking charges?
    a: Yes. Define wastage as a percentage added to weight, and hallmarking as a flat amount. Custom variables cover any line on your shop bill.
---

Jewellery is not priced like other products. A ring's price depends on **how much metal it contains**, **how pure that metal is**, **the labour to make it**, and **the stones set in it**, and the metal part changes every day. To price jewellery correctly on Shopify you need an app that understands all four.

**Live Metal Auto Price Updater** is built for exactly this. You describe your pricing once as a formula, and it calculates every variant from live rates.

## The four parts of a jewellery price

| Part | Variable in Live Metal | Example |
|---|---|---|
| Metal weight | `metalWeight` | 5.6 g |
| Karat purity | `purity` (select: 14K, 18K, 22K…) | 18K = 0.75 |
| Making charge | `makingCharge` (%), or per gram, or flat | 14% |
| Diamonds / stones | `diamondCarats` × `diamondRate` | 0.25 ct × ₹60,000 |

Live system variables such as `gold24kPricePerGram`, `silverPricePerGram` and `platinumPricePerGram` are filled in from rates refreshed every minute.

## Example formulas

**Percentage making charge + diamonds**

```
metalWeight * purity * gold24kPricePerGram * (1 + makingCharge / 100)
  + diamondCarats * diamondRate
```

**Per-gram making charge (common in India)**

```
metalWeight * purity * gold24kPricePerGram
  + metalWeight * makingChargePerGram
```

**Wastage + flat hallmark fee**

```
metalWeight * (1 + wastage / 100) * purity * gold24kPricePerGram
  + makingChargeFlat + hallmarkCharge
```

**Silver jewellery**

```
metalWeight * silverPricePerGram * 0.925 * (1 + makingCharge / 100)
```

The formula builder shows a live preview with today's rate, so you can check the result before saving.

## Worked example

An 18K diamond pendant: 5.6 g gold, 14% making charge, 0.25 ct diamonds at ₹60,000/ct, 24K gold at ₹7,850/g.

| Line | Calculation | Amount |
|---|---|---|
| Gold value | 5.6 × 0.75 × 7,850 | ₹32,970 |
| Making (14%) | 32,970 × 0.14 | ₹4,616 |
| Diamonds | 0.25 × 60,000 | ₹15,000 |
| **Price before tax** | | **₹52,586** |

## Entering the values per variant

You don't need Shopify metafields. Live Metal's **Variant Editor** shows every variant of the products assigned to the formula, with a column for each variable. Type the weight, pick the karat, set the making charge and carats, and the new price calculates as you type. **Save & Push** sends everything to Shopify in one bulk update.

Already keep weights in metafields? Live Metal supports bidirectional metafield sync, so you can keep using them.

## Keep prices current automatically

Once the formula and variant values are in, turn on **Auto-Approve** and choose a schedule (every 10 minutes to 24 hours, or every 2 or 5 minutes on Elite). The metal part of each price follows the live rate; making charges and diamonds stay as you set them. Add a **stop-loss floor** per metal to protect your margin in a falling market.

Want customers to see this breakdown? On Premium and Elite, Live Metal can show a [price breakup on the product page](/guides/shopify-jewelry-price-breakup-product-page/).

Try your own numbers with the free [jewellery price calculator](/tools/gold-jewellery-price-calculator/).
