# Screenshot gallery

These screens come from an isolated demo build of the product that runs on **synthetic data only**. Every case number (`2099타경…`), address (`합성특별시 …`, "Synthetic City"), court name and amount is made up.

- The product UI is in Korean. Each image has an English description below it.
- The header shows "나도경매 / NADO AUCTION", the product's earlier development name. The dotcity. brand has not been applied to the product UI yet.
- Status labels: **Implemented** = runs in local development and is covered by tests. Nothing here is a deployed service.

[← Back to README](../README.md)

---

## 1. Auction search

![Auction search results](../screenshots/01-search-results.png)

**Implemented · synthetic data**

Search court auction listings by region, property type and minimum sale price. Each card is one official sale unit (one case + item number), shown the way the court lists it. Cards show the appraised value, the minimum sale price, the number of failed sale rounds and the sale date. "Rights need separate checking" is shown on every card, because a low price alone says nothing about risk.

---

## 2. Sale-condition statement summary

![Sale-condition statement summary](../screenshots/03-sale-statement-summary.png)

**Implemented · synthetic data**

A structured summary of the court's sale-condition statement (매각물건명세서). It shows the rights that the statement says survive the sale, the occupant and tenant table (deposit, move-in date, claim for distribution) and a "needs checking" note when a tenant moved in before the earliest registered right. The screen states clearly what it does **not** decide: whether the buyer must take over a deposit is left open until it is confirmed.

---

## 3. Registry certificate summary

![Registry certificate summary](../screenshots/04-registry-summary.png)

**Implemented · synthetic data**

A summary of the registry certificate (등기사항증명서). Rights are split into those the sale is expected to clear and those that may stay with the buyer. Key facts — current owner (masked), exclusive area, land-right share and the auction-commencement entry — are linked to their entries. The certificate is attached to the listing only after an identity check against the court record.

---

## 4. Rights analysis in the bid calculator

![Rights analysis in the calculator](../screenshots/05-rights-burden-held.png)

**Implemented (stage 6-A) · synthetic data**

The calculator uses the rights-analysis result for the amount the buyer may have to take over. When the documents are not enough to fix that amount, the calculator **holds the result instead of using zero**. It lists the sources it used and the facts that are still unconfirmed. The user can also choose another clearly labelled assumption, such as the deposit stated in the documents, or enter their own figure.

---

## 5. Profit simulation

![Profit simulation](../screenshots/06-profit-target-price.png)

**Implemented · synthetic data · simulation based on user assumptions**

Profit for one scenario: here, a bid of 230,000,000 KRW and a target sale price of 258,000,000 KRW that **the user typed in**. The screen adds acquisition costs, holding costs, loan interest and brokerage, then shows the required equity and the estimated profit before and after a simplified tax. These figures are a simulation, not a forecast or a guarantee, and the screen says so.

---

## 6. Saved bid plans

![Saved bid plans](../screenshots/07-bid-plans.png)

**Implemented · synthetic data**

One plan per sale unit, stored in the browser. The plan keeps the saved scenario (bid, sale price, holding period, loan, equity, profit) together with the time it was saved. It reminds the user that market data and court records may have changed since then.

---

## 7. Beginner guide

![Beginner guide](../screenshots/09-auction-guide.png)

**Implemented**

The court auction process in plain language, step by step — for example, how to find where the sale takes place and what to check against the official sale notice. It can be read without saving a listing first.

---

## Not shown here

- **Map search** is a prototype on synthetic data. See [ROADMAP.md](../ROADMAP.md).
- **Real-transaction comparison** and **PDF upload** are implemented but not shown, because the demo build has no synthetic transaction data and does not run the PDF processing.
