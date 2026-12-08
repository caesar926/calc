# Retro Calculator & Currency Converter

A retro handheld-style calculator with a built-in currency converter. Built with plain HTML, CSS and JavaScript: no frameworks, no build step, no API key.

**[Live demo](https://caesar926.github.io/calc/)**

## Features

**Calculator**
- Add, subtract, multiply and divide, with decimals and chained operations
- Clear (`C`) and backspace (`⌫`)
- Divide-by-zero protection
- Floating-point rounding, so `0.1 + 0.2` gives `0.3`
- Full keyboard support

**Currency converter**
- Convert between any two currencies, with a swap button
- Live exchange rates, fetched when the page loads
- Offline fallback: the last successful rates are saved in `localStorage`, and the app tells you when it is using them

**Interface**
- Retro design with 3D keys and an LCD-style screen
- Light and dark themes, with the choice remembered between visits
- Responsive layout that works on phones

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0`-`9` and `.` | Enter numbers |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last digit |
| `Esc` | Clear |

## How the converter works

The rates API returns every rate relative to USD, so each conversion is a two-step cross rate:

```
result = amount ÷ rate(from) × rate(to)
```

For example, converting from NGN to EUR divides by the NGN rate to get USD, then multiplies by the EUR rate. The rates are cached in `localStorage` after each successful fetch and loaded from there if the request fails.

## Run it locally

No installation needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/caesar926/calc.git
   ```
2. Open `index.html` in your browser, or serve the folder with the VS Code *Live Server* extension.

## Project structure

```
calc/
├── index.html      # Markup: calculator and converter views
├── calc.css        # Retro styling and light/dark themes
├── calc.js         # Calculator logic, converter, theme and keyboard handling
└── screenshots/    # Images used in this README
```

## Deploy to GitHub Pages

1. Push the repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Save. Your site will be live at `https://caesar926.github.io/calc/` after a minute or two.

## Credits

Exchange rates by [ExchangeRate-API](https://www.exchangerate-api.com).

Rates are updated about once a day and are for reference only. Don't use them for financial decisions.

## Author

Built by [caesar926](https://github.com/caesar926).
