# CIN Checker

A simple web page that validates and decodes Indian company (CIN) and LLP (LLPIN) identification numbers. Paste one number or a whole list and get the result for each.

A valid format does not prove that a company or LLP exists. Verify registration on the [MCA portal](https://www.mca.gov.in/).

## Features

- Bulk checking, one number per line
- Clear error messages that say what is wrong with an invalid number
- Listing status, industry code, state, incorporation year, company type and registration number for CINs
- Filters for All, Valid and Not valid, with results shown 50 at a time
- Download of all results as CSV, Word, text or PDF
- Built-in format guide and responsive layout
- Runs entirely in the browser, so the numbers you enter are not sent to a server

## Getting started

No installation or build step is needed.


git clone https://github.com/Srividhya903/CIN-CHECKER.git
cd CIN-CHECKER


Then open `index.html` in a modern browser.

## Usage

1. Paste CINs or LLPINs into the box, one per line.
2. Click **Check numbers** (or press `Ctrl` + `Enter`, `Cmd` + `Enter` on Mac).
3. Filter the results if needed.
4. Click **Download** and pick a format. The file contains every result, whatever filter is selected.

### Example

| Input | Result |
|---|---|
| `L17110MH1973PLC019786` | Valid: listed company, Maharashtra, 1973, public limited |
| `AAB-1234` | Valid LLPIN |
| `AAB1234` | Not valid: hyphen missing |
| `L17110XX1973PLC019786` | Not valid: unknown state code |

## Number formats

### CIN (21 characters)

Example: `L17110MH1973PLC019786`

| Position | Example | Meaning |
|---|---|---|
| 1 | `L` | Listing status: `L` listed, `U` unlisted |
| 2–6 | `17110` | Industry code |
| 7–8 | `MH` | State code |
| 9–12 | `1973` | Year of incorporation |
| 13–15 | `PLC` | Company type |
| 16–21 | `019786` | Registration number |

### LLPIN (8 characters)

Three letters, a hyphen and four digits, such as `AAB-1234`. An LLPIN does not contain the state or year.

### Company type codes

| Code | Company type |
|---|---|
| `PLC` | Public limited |
| `PTC` | Private limited |
| `OPC` | One-person company |
| `GOI` | Central government |
| `SGC` | State government |
| `NPL` | Non-profit |
| `PLN` | Nidhi company |
| `FLC` | Foreign-owned public |
| `FTC` | Foreign-owned private |
| `ULL` | Unlimited public |
| `ULT` | Unlimited private |
| `GAP` | Public limited by guarantee |
| `GAT` | Private limited by guarantee |

## Tech stack

- HTML, CSS and vanilla JavaScript
- [jsPDF](https://github.com/parallax/jsPDF) and [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) for PDF export
- [fflate](https://github.com/101arrowz/fflate) for Word export

The libraries are included in `vendor/` with their licenses.

## Project structure


CIN-CHECKER/
├── index.html      # Page layout
├── style.css       # Styling
├── checker.js      # Validation, decoding and results display
├── downloads.js    # CSV, Word, text and PDF export
├── vendor/         # Third-party libraries
└── ai-chats/       # Exported AI chats from development


## Limitations

- Checks the format and embedded codes only; it does not query MCA records.
- The industry code is checked for being 5 digits, not against an industry list.
- The registration number is checked for being 6 digits only.

## Author

[Srividhya903](https://github.com/Srividhya903)
