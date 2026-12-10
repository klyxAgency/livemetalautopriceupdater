---
title: How to automatically update 14K, 18K and 22K gold variant prices on Shopify
seoTitle: Auto-Update 14K, 18K & 22K Gold Variant Prices on Shopify
description: Price 14K, 18K and 22K versions of the same Shopify product from one live gold rate. Purity factors, a ready-to-use formula and bulk variant sync explained.
question: How do I automatically update prices for 14k, 18k, and 22k gold ring variants on Shopify when gold prices change?
answer: Use one formula with a purity variable, then set each variant's karat in the Variant Editor (14K = 0.583, 18K = 0.75, 22K = 0.916). When the 24K gold rate changes, Live Metal recalculates every karat variant from its own weight and purity and syncs them all to Shopify in one bulk update.
keywords: [14k 18k 22k gold price shopify, shopify gold ring variants price, update variant prices gold rate shopify]
published: '2026-12-10'
updated: '2026-12-10'
order: 2
faq:
  - q: What purity factor should I use for 14K, 18K and 22K gold?
    a: 24K = 0.999, 22K = 0.916, 18K = 0.750, 14K = 0.583, 10K = 0.417, 9K = 0.375. Multiply the 24K rate by the factor to get the rate for that karat.
  - q: Do I need a separate formula for each karat?
    a: No. One formula with a purity variable covers every karat. Each variant stores its own purity, so one product can mix 14K, 18K and 22K options.
  - q: Can different karat variants have different weights?
    a: Yes. Weight is entered per variant, so an 18K ring can weigh 4.1 g while the 22K version weighs 4.4 g.
---

Most gold rings, chains and earrings on Shopify are sold in several karats, for example a ring with **14K**, **18K** and **22K** variants, often in yellow, white and rose gold too. Each karat contains a different amount of pure gold, so each variant needs its own price, and all of them need to move when the gold rate moves.

## The rule: price from the 24K rate × purity

Gold is quoted as a 24K (pure) rate per gram. Every other karat is a fraction of that:

| Karat | Gold content | Purity factor | Example rate if 24K = ₹7,850/g |
|---|---|---|---|
| 24K | 99.9% | 0.999 | ₹7,842 |
| 22K | 91.6% | 0.916 | ₹7,191 |
| 18K | 75.0% | 0.750 | ₹5,888 |
| 14K | 58.3% | 0.583 | ₹4,577 |
| 10K | 41.7% | 0.417 | ₹3,273 |
| 9K | 37.5% | 0.375 | ₹2,944 |

So a variant's metal value is **weight × purity × 24K rate**. Store the purity on each variant and one formula prices all of them.

## Set it up in Live Metal

### 1. One formula for every karat

```
metalWeight * purity * gold24kPricePerGram * (1 + makingCharge / 100)
```

`purity` is a **select** variable with options such as 14K (58.3%), 18K (75%) and 22K (91.6%), so nobody has to type decimals.

### 2. Assign it to the product, collection or tag

Assign the formula to your rings collection or to a tag like `gold-ring`. Every variant of every matching product appears in the Variant Editor.

### 3. Set karat and weight per variant

In the Variant Editor each row is one variant, for example **Yellow Gold / 14K**, **Yellow Gold / 18K**, **Rose Gold / 22K**. Pick the purity, enter the weight and making charge, and the new price appears instantly. Variants with missing values are flagged and skipped.

### 4. Push and automate

**Save & Push** updates all variants through Shopify's GraphQL bulk API in seconds. Turn on **Auto-Approve** with a sync schedule (every 10 minutes to 24 hours, or every 2 or 5 minutes on Elite) and every karat variant follows the gold rate on its own.

## Example: one ring, three karats

Ring weight 4.2 g, making charge 15%, 24K rate ₹7,850/g:

| Variant | Metal value | + 15% making | Price |
|---|---|---|---|
| 14K | 4.2 × 0.583 × 7,850 = ₹19,222 | ₹2,883 | **₹22,105** |
| 18K | 4.2 × 0.750 × 7,850 = ₹24,728 | ₹3,709 | **₹28,437** |
| 22K | 4.2 × 0.916 × 7,850 = ₹30,201 | ₹4,530 | **₹34,731** |

If gold rises 2%, all three prices rise by 2% at the next sync. No manual edits.

## Tips for karat variants

- **Use Shopify option names consistently** ("14K", "18K", "22K") so it is easy to scan the Variant Editor.
- **Weights often differ by karat.** Higher karats are denser, so enter the real weight of each variant.
- **White gold and rose gold** use the same karat purity; only the alloy differs. Add a fixed `rhodiumCharge` variable if you plate white gold.
- **Set stop-loss floors** for gold so a sharp dip never pushes your 14K pieces below cost.

Related: [How jewellery prices are calculated](/guides/how-to-calculate-gold-jewellery-price/) · [Automatic updates from daily gold rates](/guides/auto-update-jewelry-prices-shopify-gold-rate/)
