+++
title = "Electronic Fund transfer"

+++

## ACH

With ACH (Automatic clearing house), money transfer between banks is done electronically within a given country. They are commonly used to process direct deposits etc.. To use ACH, one needs to know the routing numbers/ ABA codes and the account numbers for the source and destination accounts.

### Reversal/ availability

The payer’s bank also has the right to reverse the transfer within a few days (5 in USA) - so funds may not be immediately available for withdrawal.

### US charges

Chase, BoA: Free pull, $3 for a push (not for chase?). PayPal, ufcu: Free push/pull.

### Between USA and India

ACH to Indian bank branches and VISA cards is free if done through ICICI bank : they make money by using a favorable exchange rate.

With ICICI, “Outward remittances” used to transfer money from India to USA: While it is free for NRI’s, for residents, ICICI charges the higher of 0.25% and Rs 1200 for such transfers. They can be done online.

## Wiring money

Suppose two banks have reciprocal accounts with each other: then, by sending a message with account and settlement information, they send money. Even if the banks do not hold reciprocal information, they act through ’corresponding’/ intermediate banks.

This is commonly used for international money transfers.

## US to India

### Current comparison (2026-12, on $128,477 USD)

| Route | INR proceeds | Notes / constraints |
|---|---|---|
| **Xoom** *(2026-12-22, "first time rate")* | **₹1,18,97,523.00** | `₹92.604/USD` blended vs `~₹92.46` live spot; watch `$50,000` per-transfer cap (verify whether promo rate applies beyond `$50K` / first transfer) and US address/income proof (`Ally` statement) |
| **Remitly** *(2026-12-22)* | **₹1,18,94,506.35** | First `$6,000` @ `₹93.21` promo + `$122,477` @ `₹92.55` (`₹92.58` blended vs `~₹92.46` live spot; `$0` Remitly/recipient fee; **Wire transfer** incurs `$20` Ally / `$15` Schwab domestic wire → `~₹1,18,92,654` net; delivers ~45 min once wired; watch US sender-address KYC / tier limits on `$100K+`) |
| **Xe.com** *(2026-12-22)* | **₹1,18,80,036.93** | `₹92.468/USD` — at live spot, `$0` transfer fee, handles full `$128.5K` without `$50K` split |
| **Xoom / Xe** *(2026-12-21)* | `₹1,18,44,706` / `₹1,18,37,742.30` | Earlier day quotes (`~₹92.14–₹92.19/USD`) |
| **Charles Schwab USD wire → IDFC FIRST (30p UCIC margin)** | **~₹1,18,32,874** *(est. on 12-21 IBR; ~₹1,18,37,000 at 12-22 spot)* | Offered **30 paise (`₹0.30/USD`)** below Interbank Rate (~0.325% spread, NIL exchange fee), minus $15 Schwab wire + `~₹2,941` FX GST — **requires pre-approved UCIC margin before sending** |
| **ICICI Money2India** *(2026-12-21)* | **₹1,18,19,884.00** | `₹92.00/USD` |
| **Charles Schwab USD wire → IDFC FIRST (Card Rate fallback)** | **~₹1,16,64,000** *(est.)* | `₹90.82/USD` Card Rate (illustrative `₹90,79,555.24` net on `$100K` after `₹2,444.76` GST) — **~₹1.7–2.3L worse** if sent before UCIC margin is configured |

### IDFC FIRST Bank inward USD wire mechanics (confirmed Dec 2026)

- **STP & pre-approved margin (critical):** IDFC FIRST uses Straight Through Processing (STP) for retail inward remittances; manual deal booking on arrival is **not** available. The branch must obtain **Preferential Rate Approval** (e.g. **30 paise/USD** over IBR) and configure the margin against the customer's **UCIC before** the wire is initiated from the US — otherwise it auto-settles at the Card Rate (`₹90.82/USD` on 2026-12-22).
- **Fees & FX GST:** Exchange fee is **NIL** (₹300 waived), **but** Indian FX conversion GST (CGST Rule 32(2)(b): 18% of deemed value `₹5,500 + 0.1%` over ₹10L) still applies (`₹2,444.76` on `$100,000` at ₹90.82; `~₹2,941` on `$128,477` at ~₹92.14).
- **SWIFT & charges:** SWIFT `IDFBINBBMUM`; correspondent bank details at [IDFC FIRST Inward Remittance](https://www.idfcfirst.bank.in/personal-banking/forex/inward-remittance/bank-details). Use charge code **`OUR`** if sender bears all wire/correspondent fees up front (otherwise correspondent banks may deduct `$15–$30` on `SHA`).
- **Compliance, DI & FIRA:** Purpose code & supporting documents per [IDFC Retail Inward Remittance Checklist](https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/account-opening/Retail-Inward-Remittance-Document-Checklist-v1.pdf). Submit **Disposal Instruction (DI)** via IDFC Mobile App (`International Payments → Inward Remittance → Pending Transaction`) or branch email. **FIRA** is issued after credit completes.
- **Takeaway vs Remitly/Xe/Xoom (2026-12-22):** **Xoom (`₹1,18,97,523`)**, **Remitly (`₹1,18,94,506` / `~₹1,18,92,654` net after `$20` wire)**, and **Xe.com (`₹1,18,80,037`, `₹92.468/USD` with `$0` fee)** all beat even an aggressive **10 paise/USD** IDFC FIRST UCIC margin (`~₹92.36` → `~₹1,18,62,000` net after `$15` wire + `~₹2,947` FX GST) by **₹18,000–₹35,000** (and beat IDFC's 30p offer by **₹44,000–₹61,000**). Note also that the funds are already at Ally, whereas Schwab→IDFC would require moving them back to Schwab first (`$20` wire or 3–5 business-day ACH hold).
- **Remitly practical notes:** For large (`$100K+`) USD → INR transfers, Remitly requires **Wire transfer** funding (`$0` Remitly fee; domestic wire fee applies at sending US bank, e.g. `$20` Ally / `$15` Schwab — subtract that `$20` from your checking balance so `Available − $20` covers the fee) and assigns a dedicated virtual Wells Fargo receiving account number (so no extra memo/special delivery instruction is required; verified on a `$228,456` transfer yielding `₹2,11,47,562.80` / `₹92.567` per USD). Remitly may request US address proof / source-of-funds matching the sender profile address — ensure sender address matches your US bank statement / ID before wiring.

### Provider notes (migrated from `sevA-vikalpAH` `$$`)

- **Rate benchmark:** [OANDA currency converter](http://www.oanda.com/currency/converter/) (interbank FX reference); older 5-way comparison chart/article: [comparison PNG](http://i.imgur.com/O44tXke.png), [Time Doctor](http://biz30.timedoctor.com/5-ways-send-money-offshore-workers-cheaper-paypal/).
- **Ally Bank:** Does not offer an outgoing international wire transfer service.
- **Xoom:** Bank-to-bank transfer ~3 hours; fee-free above $1,000 when funded from a bank account (else $3; credit/debit card funding incurs $10 fee + cash-advance charges); transfers to business entities and charitable organizations are not allowed; legacy branch-coverage note (failed once, succeeded once with Punjab National Bank).
- **ICICI Money2India:** $2.00 fee for transfer amounts up to ₹50,000 (legacy note).
- **Western Union (WU):** Bank-to-bank ~5 days; failed on a test transfer; ~0.003 exchange-rate spread observed (2016).
- **MoneyGram:** $0 extra fees, 4–5 days (2 successful transactions in 2016); requires a valid US ID for bank-account funding, otherwise requires costly credit-card payment.