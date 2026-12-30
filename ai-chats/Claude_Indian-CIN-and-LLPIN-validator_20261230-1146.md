> From: https://claude.ai/chat/39f454a6-d3df-3a69-9b21-26212e4fb838

# you asked

message time: 2026-12-30 10:35:57

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).  explain the project in simple words also explain the terms like CIN, LLP LLPINS in simple words with example

---

# claude response

I'll check the current CIN and LLPIN rules, then build the checker and put it online.

I created your checker as an online page: **[CIN and LLPIN checker](https://claude.ai/artifact/7wioMAxTcGs33zcnEZGBEQ)**. It's private for now, so use **Share** on the page before sending it to anyone. Press **Try examples** to see valid and invalid results.

## The project in simple words

You paste a list of ID numbers. The page reads each one piece by piece, like reading the parts of a vehicle number plate, and tells you what it means. If something is wrong, it says which part. It's a single HTML file: HTML for the layout, CSS for the look and JavaScript for the checking.

## The terms

**Company:** a business registered as its own legal "person", owned by shareholders. An example name is "ABC Foods Private Limited".

**CIN (Corporate Identification Number):** a company's ID card number. It's a 21-character code that the Ministry of Corporate Affairs (MCA) assigns to Indian companies.

Take `L17110MH1973PLC019786`:

| Part | Meaning |
|---|---|
| `L` | Listed: shares trade on a stock exchange (`U` means unlisted) |
| `17110` | Industry code (here, textiles) |
| `MH` | Maharashtra |
| `1973` | Year the company was registered |
| `PLC` | Public limited company |
| `019786` | Registration number |

Common type codes are PTC for private, PLC for public and OPC for One Person Company. GOI means a Union government company and SGC a state government company.

**LLP (Limited Liability Partnership):** a business run by partners, where each partner's personal money is generally protected if the business has debts. For example, two friends open a design firm as an LLP. If the firm can't repay a loan, they usually don't have to sell their own homes to pay it.

**LLPIN (LLP Identification Number):** the ID number of an LLP, such as `AAA-1234`: three letters, a hyphen and four digits. Unlike a CIN, it doesn't tell you the state or year.

## Two limits to mention if asked

- "Valid" means the **format** is right, not that the business really exists. You'd check that on mca.gov.in.
- Sources disagree on the code `FLC`. I used "foreign subsidiary, public", following a reproduced official notice, and the page notes the other reading.

If your teacher wants it on GitHub Pages for your portfolio, I can give you the file and the upload steps.

📦 **Files delivered** · 2026-12-30 10:36
- 📎 **[CIN and LLPIN checker](https://claude.ai/artifact/7wioMAxTcGs33zcnEZGBEQ)** · Artifact · New

---

# you asked

message time: 2026-12-30 10:36:43

Explain what each character in a CIN represents.

---

# claude response

Using `L17110MH1973PLC019786`, the 21 characters split into six parts:

| Position | Example | What it represents |
|---|---|---|
| 1 | `L` | **Listing status:** `L` is listed on a stock exchange, `U` is unlisted |
| 2–6 | `17110` | **Industry code:** the company's main business activity |
| 7–8 | `MH` | **State:** where the registered office is (here, Maharashtra) |
| 9–12 | `1973` | **Year of incorporation:** when the company was registered |
| 13–15 | `PLC` | **Company type:** here, a public limited company |
| 16–21 | `019786` | **Registration number:** given by the Registrar of Companies (ROC) |

Within a part, the characters are read together. For example, the `M` and `H` mean nothing separately, but `MH` means Maharashtra.

- **Industry code:** it follows the company's economic activity, as classified by the MCA, based on India's National Industrial Classification (NIC).
- **Company type:** other values include `PTC` (private), `OPC` (One Person Company), `GOI` (Union government), `SGC` (state government) and `NPL` (not-for-profit).

A quick way to remember the order is **listing, industry, state, year, type, number**, or 1 + 5 + 2 + 4 + 3 + 6 = 21.

---

# you asked

message time: 2026-12-30 10:36:53

Can we extract the same information from an LLPIN?

---

# claude response

No. An LLPIN such as `AAA-1234` is essentially a **serial number**, so its characters don't carry separate meanings the way a CIN's do.

| Information | From a CIN | From an LLPIN |
|---|---|---|
| Company or LLP | Yes | Yes (the format shows it's an LLP) |
| Listed or unlisted | Yes | Not applicable, since an LLP has no shares to list |
| State | Yes | No |
| Year of incorporation | Yes | No |
| Type | Yes (public, private, OPC, etc.) | Only that it's an LLP |
| Industry | Yes | No |

To find an LLP's state, incorporation date or business activity, you have to look up its LLPIN in the LLP master data on mca.gov.in.

That's why the checker shows "Not stored in an LLPIN" for state and year instead of guessing.

---

# you asked

message time: 2026-12-30 10:37:06

How can we differentiate a valid format from an actually registered company?

---

# claude response

A format check only looks at the **pattern**. To know whether a company really exists, you have to look it up in the official records of the Ministry of Corporate Affairs (MCA).

| Check | Question it answers | How |
|---|---|---|
| Format | Could this be a CIN or LLPIN? | Rules in code, such as length and allowed values |
| Registration | Does it exist, and whose is it? | A search of MCA's records |

For example, you can invent `U72900KA2015PTC999999`. It follows every format rule, but that alone doesn't show any company has that number.

To check manually:

1. Go to mca.gov.in and open **MCA Services**, then **View Company/LLP Master Data**.
2. Enter the CIN or LLPIN and complete the captcha if asked.
3. Compare the **name, registration date, registered address and status** with what you were told. A company can be registered but struck off, so existing doesn't always mean active.

Basic details are generally free to view without logging in, though the portal's menus can change.

Your checker does only the first kind of check. Automating the second would need an authorised data source or API behind the page, because a list of format rules can't know which numbers have been issued. In your project report, you could write: **"The tool validates and decodes the format; it does not verify registration."**

---

# you asked

message time: 2026-12-30 10:37:18

Give me all verified state codes and company type codes with sources.

---

# claude response

I can't honestly call any list fully verified and current, because I didn't find an up-to-date official one. The best source I found is a copy of General Circular No. 12/2000, dated 25.10.2000, from the Department of Company Affairs. It's posted on [Google Groups](https://groups.google.com/g/csmysore/c/IJXKiKugJII), not on a government site.

## State codes listed in the 2000 circular

| Code | State / UT | Code | State / UT |
|---|---|---|---|
| AN | Andaman & Nicobar | KL | Kerala |
| AP | Andhra Pradesh | LD | Lakshadweep |
| AR | Arunachal Pradesh | MP | Madhya Pradesh |
| AS | Assam | MH | Maharashtra |
| BR | Bihar | MN | Manipur |
| CH | Chandigarh | ML | Meghalaya |
| CT | Chhattisgarh | MZ | Mizoram |
| DN | Dadra & Nagar Haveli | NL | Nagaland |
| DD | Daman & Diu | OR | Odisha (Orissa) |
| DL | Delhi | PY | Puducherry |
| GA | Goa | PB | Punjab |
| GJ | Gujarat | RJ | Rajasthan |
| HR | Haryana | SK | Sikkim |
| HP | Himachal Pradesh | TN | Tamil Nadu |
| JK | Jammu & Kashmir | TR | Tripura |
| JH | Jharkhand | UR | Uttarakhand (Uttaranchal) |
| KA | Karnataka | UP | Uttar Pradesh |
| WB | West Bengal | | |

## Company type codes in the same circular

| Code | Meaning |
|---|---|
| GOI | Union government company |
| SGC | State government company |
| PLC | Public limited, non-government |
| PTC | Private limited, non-government |
| FLC | Public limited foreign company incorporated in India |
| FTC | Private limited foreign company incorporated in India |
| ULL | Public, unlimited liability |
| ULT | Private, unlimited liability |
| GAP | Guarantee and association, public |
| GAT | Guarantee and association, private |
| NPL | Section 25 not-for-profit (now Section 8) |

`OPC` (One Person Company) isn't in this circular, since it came later. A [2026 guide](https://www.incorpx.io/blog/cin-number-format-meaning-explained) lists OPC as One Person Company.

## Later state codes (weaker evidence)

- `TG` for Telangana appears in [this lookup tool's list](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/), and `TS` in [this guide](https://tradeviser.in/2026/09/26/cin-number-meaning-structure/).
- Your checker also accepts `OD`, `CG`, `UK`, `UT`, `LA` and `LH`. I haven't confirmed these against an official source, so don't present them as verified in your report.

---

# you asked

message time: 2026-12-30 10:37:32

What is LLPIN and give in detail each character describe

---

# claude response

**LLPIN** stands for **Limited Liability Partnership Identification Number**. It's the unique ID given to an LLP when it's registered, much like a roll number identifies a student.

It has **8 characters**, counting the hyphen. Take `AAB-1234`:

| Position | Character | What it is | Meaning on its own |
|---|---|---|---|
| 1 | `A` | Letter | None |
| 2 | `A` | Letter | None |
| 3 | `B` | Letter | None |
| 4 | `-` | Hyphen | Separates the letters from the digits |
| 5 | `1` | Digit | None |
| 6 | `2` | Digit | None |
| 7 | `3` | Digit | None |
| 8 | `4` | Digit | None |

The letters and digits **together** form a serial identifier. No position tells you the state, year, industry or owners, so `M` in an LLPIN doesn't mean Maharashtra, for example.

**Valid and invalid formats**

| Input | Result | Reason |
|---|---|---|
| `AAB-1234` | Valid format | 3 letters, hyphen, 4 digits |
| `AAB1234` | Invalid | Hyphen missing |
| `AB-1234` | Invalid | Only 2 letters |
| `AAB-12A4` | Invalid | A letter where a digit should be |

As with a CIN, a valid format doesn't prove the LLP exists. Search the number in MCA's master data to see its name, incorporation date and status.

---

# you asked

message time: 2026-12-30 10:37:51

give list of cin and llpin

---

# claude response

Here's a test list you can paste straight into the checker, one number per line:

```
L17110MH1973PLC019786
U72900KA2015PTC123456
U85110DL2020NPL000123
U74999TG2018OPC111222
U40100GJ2005SGC045678
AAA-1234
AAB-5678
ACD-0042
U72900XX2015PTC123456
U72900KA2090PTC123456
U72900KA2015ABC123456
U72900KA2015PTC12345
AAA1234
AA-1234
```

| Numbers | Expected result |
|---|---|
| First 5 | Valid CIN format |
| Next 3 | Valid LLPIN format |
| `U72900XX...` | Invalid: unknown state code |
| `...KA2090...` | Invalid: year is in the future |
| `...ABC...` | Invalid: unknown company type |
| `...PTC12345` | Invalid: only 20 characters |
| `AAA1234` | Invalid: hyphen missing |
| `AA-1234` | Invalid: only 2 letters |

These are **sample numbers for testing**. Apart from the first, which is the example you gave, I made them up, and any match with a registered business is coincidental. For real ones, search company or LLP names in MCA's master data on mca.gov.in.

---

# you asked

message time: 2026-12-30 10:45:25

What is MCA

---

# claude response

**MCA** stands for the **Ministry of Corporate Affairs**, the Government of India ministry that regulates companies and LLPs. Think of it as the official **record keeper and rule enforcer** for registered businesses.

Its main jobs are:

- **Registering** companies and LLPs, through offices called the Registrar of Companies (ROC), which issue CINs and LLPINs.
- **Administering laws** such as the Companies Act, 2013 and the LLP Act, 2008.
- **Collecting filings**, such as annual returns and financial statements.
- **Keeping public records** that anyone can search.

For example, if two friends want to start "ABC Foods Private Limited", they apply to the MCA. Once it's approved, the company gets its CIN.

Its website is **mca.gov.in**, where you can check whether a company or LLP is actually registered.

---

# you asked

message time: 2026-12-30 11:46:21

give long lists

---

# claude response

These are made-up test numbers in the correct formats, so any match with a registered business is coincidental. Paste any block into the checker.

**Valid CIN formats (30)**

```
U01110PB2011PTC100101
U15400GJ2014PTC100202
L24230MH1995PLC100303
U72200KA2016PTC100404
L65910TN1989PLC100505
U45200DL2008PTC100606
U51909WB2012PTC100707
L27100JH1984PLC100808
U80903UP2019NPL100909
U74999HR2020OPC101010
U40109RJ2006SGC101111
L11100DL1993GOI101212
U63040KL2013PTC101313
U55101GA2009PTC101414
L17120AS1975PLC101515
U24100AP2002PLC101616
U72900TG2021PTC101717
U85100MP2017NPL101818
U31900HP2010PTC101919
U60200BR2015OPC102020
U52100CH2018PTC102121
U27200OR2004SGC102222
L29100PY1998PLC102323
U93000JK2007GAP102424
U65999MH2011ULT102525
U74140KA2005FTC102626
U34100TN2000FLC102727
U91990DL2016GAT102828
U45400UR2022PTC102929
U70100CT2014PTC103030
```

**Valid LLPIN formats (20)**

```
AAA-1001
AAB-2043
AAC-3178
AAD-4290
AAE-5312
AAF-6475
AAG-7506
AAH-8621
AAI-9734
AAJ-1158
AAK-2267
AAL-3389
AAM-4410
AAN-5523
AAO-6634
AAP-7741
AAQ-8852
AAR-9963
ABA-0074
ACB-0185
```

**Invalid entries (15)**

```
A72900KA2015PTC123456
U7290AKA2015PTC123456
U72900ZZ2015PTC123456
U72900KA20A5PTC123456
U72900KA1800PTC123456
U72900KA2035PTC123456
U72900KA2015XYZ123456
U72900KA2015PTC12A456
U72900KA2015PTC12345
U72900KA2015PTC1234567
AAA1234
AA-1234
AAAA-1234
AAA-123
AAA-12B4
```

---
Powered by [AI Exporter](https://saveai.net) 
