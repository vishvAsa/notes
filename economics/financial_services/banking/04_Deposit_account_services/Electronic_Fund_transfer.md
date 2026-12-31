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
| **Charles Schwab USD wire → IDFC FIRST (15p UCIC margin)** | **~₹1,18,52,000** *(est. on 12-21/22 spot; after pushback from 30p)* | Offered **15 paise (`₹0.15/USD`)** below Interbank Rate (down from initial 30p offer; NIL exchange fee, valid through FY-end `31-Mar-2027`), minus $15 Schwab wire + `~₹2,945` FX GST — **requires pre-approved UCIC margin before sending** |
| **ICICI Money2India** *(2026-12-21)* | **₹1,18,19,884.00** | `₹92.00/USD` |
| **Charles Schwab USD wire → IDFC FIRST (Card Rate fallback)** | **~₹1,16,64,000** *(est.)* | `₹90.82/USD` Card Rate (illustrative `₹90,79,555.24` net on `$100K` after `₹2,444.76` GST) — **~₹1.7–2.3L worse** if sent before UCIC margin is configured |

### Amount limits: Direct SWIFT vs MTO INR-payout rails

- **Direct inward SWIFT wire (AD-I bank-to-bank, e.g. Schwab → IDFC FIRST):** **No RBI or bank upper amount limit** for personal inward remittances (IDFC FIRST Citizen's Charter confirms no upper/lower limit, subject to KYC/AML and purpose-code documentation).
- **MTO / RDA domestic INR-payout rails (Remitly, Wise, Xoom, Xe, etc.):** Overseas money transfer operators that settle locally in INR via an Indian partner bank's domestic payout rail (RDA/Vostro/NEFT) commonly hit a **`₹2,00,00,000` (`₹2 crore`) per-transaction Indian bank cap** (or lower provider caps, e.g. Xoom `$50,000`), and MTOs **cannot split** a submitted transfer on their end. Keep each MTO transfer strictly below `₹2,00,00,000` (split larger amounts into multiple tranches up front).

### IDFC FIRST Bank inward USD wire mechanics (confirmed Dec 2026)

- **STP & pre-approved margin (critical):** IDFC FIRST uses Straight Through Processing (STP) for retail inward remittances; manual deal booking on arrival is **not** available. The branch must obtain **Preferential Rate Approval** (e.g. **15–30 paise/USD** over IBR, confirmed valid through quarter/FY end for **any amount** once updated) and get written confirmation that the margin is **live on the customer's UCIC before** initiating the wire — otherwise it auto-settles at the Card Rate (`₹90.82/USD` on 2026-12-22).
- **Fees & FX GST:** IDFC FIRST levies **₹0** incoming remittance fee (confirmed Dec 2026: no bank processing fee on inward transfers), **but** Indian FX conversion GST (CGST Rule 32(2)(b): 18% of deemed value `₹5,500 + 0.1%` over ₹10L) still applies (`₹2,444.76` on `$100,000` at ₹90.82; `~₹4,657` on `$228,436` at ~₹93.55). Intermediary/correspondent banks may deduct `SHA` charges in transit (`~$0–$35`).
- **SWIFT, correspondents & `OUR` vs `SHA`:** SWIFT `IDFBINBBMUM` (Resident Indian) vs `IDFBINBBIDV` (NRI); official USD correspondents at [IDFC FIRST Inward Remittance](https://www.idfcfirst.bank.in/personal-banking/forex/inward-remittance/bank-details) include **Citibank N.A. (`CITIUS33XXX`, Nostro `36372551`)**, **JPMorgan Chase (`CHASUS33XXX`, Nostro `611925196`)**, and **Standard Chartered NY (`SCBLUS33`, Nostro `3582028744001`)**.
  - **`OUR` vs `SHA` (SWIFT Field 71A):** With **`OUR`**, the sender pays all wire and intermediary/correspondent fees up front so 100% of principal arrives. Most US retail brokerages (e.g. Charles Schwab online at `$15`, phone `$25` — **waived to `$0` for Schwab International Private Client accounts**) strictly use **`SHA`** (shared) and **cannot modify the process to `OUR`** (confirmed by Schwab internal wire team Dec 2026: sender pays sending-bank fee if any, recipient bears receiving/intermediary-bank fees `~$15–$35`).
  - **Citibank (`CITIUS33XXX`) vs JPMorgan Chase (`CHASUS33XXX`) for Schwab → IDFC (`IDFBINBBMUM`):** Prefer **Citibank `CITIUS33XXX` (Nostro `36372551`)** over Chase for Resident `IDFBINBBMUM` accounts:
    1. *Fewer hops:* Charles Schwab clears USD wires through Citibank N.A. (`CITIUS33`, ABA `021000089`; whereas ACH uses Chase `071000013`), so routing to IDFC's Citibank Nostro settles in a single internal Citibank book hop rather than a 2-hop Citi → Chase → IDFC chain.
    2. *Lower `SHA` fee (verified `2026-12-31`):* On a `$245,000.00` Schwab SWIFT wire routed via `CITIUS33XXX` → `IDFBINBBMUM`, **`$244,985.00`** arrived at IDFC FIRST in **`< 11 hours`** — meaning Citibank deducted only **`$15.00`** total `SHA` correspondent fee (`0.006%`), vs `~$15–$35+` (up to `$50` observed) on Chase.
    3. *NRI-only Chase waiver:* IDFC's advertised *"zero correspondent bank fee via JPMorgan Chase"* waiver applies **only to NRI (`NRE`/`NRO`) accounts using `IDFBINBBIDV`**, not Resident Savings accounts (`IDFBINBBMUM`). *(Confirm your own Schwab account's `Move Money → Routing Numbers → Wires to a Schwab Account` still lists `CITIUS33` before wiring.)*
- **International wire timelines (US → India):** Typically **2–4 business days** in practice (Schwab quotes **2–7 business days**): same-day dispatch before Schwab's afternoon ET cutoff (~4:00–5:30 PM ET, excluding US Fedwire/NYSE holidays), **1–2 business days** via the US correspondent to IDFC's Nostro (`+1` day if a `$100K+` transfer triggers US compliance screening), then **same Indian business day** once Disposal Instruction (DI) + purpose-code docs are submitted before FX cutoff. *(If pulling USD from Ally to Schwab via MoneyLink ACH first, add **3–4 business days** ACH settlement hold.)*
- **Compliance, DI, Schwab UI & FIRA:** Purpose code & supporting documents per [IDFC Retail Inward Remittance Checklist](https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/account-opening/Retail-Inward-Remittance-Document-Checklist-v1.pdf): use **`P1307`** (*Receipts on account of migrant transfers including Personal Effects*) for returning NRIs repatriating proceeds of foreign assets/shares originally purchased out of **foreign income while NRI** (confirmed by IDFC branch manager Dec 2026), vs **`P0001`** (*Repatriation of Indian Portfolio investment abroad*) strictly for shares/ETFs purchased with **LRS funds remitted out of India** as a Resident Indian. Submit **Disposal Instruction (DI)** via IDFC Mobile App (`International Payments → Inward Remittance → Pending Transaction`) or branch email. **FIRA** is issued after credit completes.
  - **Schwab online International Wire UI (2026):** Choose **International Wire — Fixed USD** and **Multiple bank accounts** (to include the US intermediary; skipping it risks rejection at IDFC). In **Intermediary / Correspondent bank**, `CITIUS33XXX` works if accepted (or select `Bank routing number (ABA)` → `021000089` if the form rejects US SWIFT codes). Under **Beneficiary/creditor bank information** (`IDFBINBBMUM`, optional IFSC), leave **`IBAN or Account number (optional)` unselected** (that field is the bank's Nostro, *not* the customer's account); enter the recipient's bank account number, name, and Indian address under **Beneficiary/Creditor Information** ("For further credit" / final recipient). Include the RBI purpose code (e.g. `RBI purpose code P0001 ...`) in **Message to receiving bank**.
- **Remitly practical notes (verified Dec 2026):**
  - **Wire funding & bank 2FA:** For `$100K+` USD → INR transfers, Remitly requires **Wire transfer** funding (`$0` Remitly fee; domestic wire fee applies at sending US bank, e.g. `$20` Ally / `$15` Schwab or `$0` for Schwab International Private Client — subtract any wire fee so `Available − fee` covers it) and assigns a dedicated virtual Wells Fargo receiving account number (no extra memo/special delivery instruction required). Prefer **Charles Schwab** (`$0–$15`) over **Ally Bank** (`$20`) if you lack a **non-VoIP US mobile number** (Ally requires a non-VoIP US number for its outgoing-wire SMS verification link).
  - **KYC statement hold:** Remitly may request US address proof / current-month bank statement matching the sender profile address — pre-download your current-month statement before wiring, as an unsubmitted KYC hold can cause premature transfer closure.
- **Takeaway vs Remitly/Xe/Xoom/Wise:**
  - *When Remitly/Xoom run promos (`2026-12-22`, spot `~₹92.46`):* **Xoom (`₹1,18,97,523`)**, **Remitly (`₹1,18,94,506` / `~₹1,18,92,654` net after `$20` wire)**, and **Xe.com (`₹1,18,80,037`, `₹92.468/USD` with `$0` fee)** beat IDFC's `15p` UCIC margin (`~₹1,18,56,000` net after `$15` wire + FX GST) by **₹24,000–₹41,000**.
  - *Without promos (`2026-12-30`, live spot `₹93.7053` on `$228,436`, Schwab `$0` IPC wire):* Once `15p` is live on UCIC for any amount, **IDFC `15p` UCIC (`₹93.5553` gross → `₹2,13,63,468–₹2,13,66,742` net after `₹4,657` GST and `$0–$35` SHA fee; `₹93.521–₹93.535` eff.)** beats **Western Union (`₹93.485` → `₹2,13,55,231`)**, **Remitly standard (`₹93.419` → `₹2,13,40,225`)**, and **Wise (`₹93.7053 − $761` fee → `₹2,13,34,386`)** in a **single SWIFT transfer** with no `₹2 cr` split. Note also that funds at Ally require moving to Schwab first (`$20` wire or 3–4 business-day ACH hold).

### Provider notes (migrated from `sevA-vikalpAH` `$$`)

- **Rate benchmark:** [OANDA currency converter](http://www.oanda.com/currency/converter/) (interbank FX reference); older 5-way comparison chart/article: [comparison PNG](http://i.imgur.com/O44tXke.png), [Time Doctor](http://biz30.timedoctor.com/5-ways-send-money-offshore-workers-cheaper-paypal/).
- **Ally Bank:** Does not offer an outgoing international wire transfer service; outgoing **domestic** wire transfers (`$20`) require a **non-VoIP US mobile number** to receive the SMS verification link (verified Dec 2026).
- **Xoom:** Bank-to-bank transfer ~3 hours; fee-free above $1,000 when funded from a bank account (else $3; credit/debit card funding incurs $10 fee + cash-advance charges); transfers to business entities and charitable organizations are not allowed; legacy branch-coverage note (failed once, succeeded once with Punjab National Bank). **Compliance/reactivation constraint (verified Dec 2026):** Xoom Customer Compliance requires **US address proof under the sender's own name** and **rejects VoIP phone numbers**, so accounts restricted while abroad cannot be reactivated without relocating to the US.
- **ICICI Money2India:** $2.00 fee for transfer amounts up to ₹50,000 (legacy note).
- **Western Union (WU):** Bank-to-bank ~5 days; failed on a test transfer; ~0.003 exchange-rate spread observed (2016).
- **MoneyGram:** $0 extra fees, 4–5 days (2 successful transactions in 2016); requires a valid US ID for bank-account funding, otherwise requires costly credit-card payment.