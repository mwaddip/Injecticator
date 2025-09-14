# Injecticator

Ever get tired of endlessly configuring charts every time you visit a new trading site? Or worse, refreshing a page only to find the chart has amnesia and forgot all your carefully crafted indicators?

Injecticator is a Tampermonkey userscript that automatically injects your preferred TradingView chart defaults (indicators, settings, styles) across any site embedding TradingView charts.

It was born out of pure laziness — configuring every new chart manually was just too much. The entire thing (including this repo) was vibe-coded with the help of AI. The only human contribution? The name.

## Features

- 🎯 **Auto-inject indicators**: RSI (14), EMA 21/55/89/200 with custom colors
- 🎨 **Color-coded EMAs**: EMA55 (yellow), EMA89 (white), EMA200 (red)
- 🌙 **Dark mode default**: Consistent dark theme across all charts
- ⏱️ **1-hour interval**: Sets charts to 1H timeframe by default
- 🔧 **Works anywhere**: Compatible with any site using TradingView widgets
- ⚡ **Zero configuration**: Install and forget

## Installation

1. **Install Tampermonkey**
   - [Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/tampermonkey/)

2. **Add the Injecticator userscript**
   - Copy the script from [`userscript/TV-Injector.user.js`](userscript/TV-Injector.user.js)
   - Create a new userscript in Tampermonkey
   - Paste and save

3. **Enjoy automatic indicators** on any TradingView chart!

## How It Works

Injecticator hooks into TradingView's widget constructor before charts load, automatically adding your preferred indicators and settings. It's invisible to users but transforms every chart to match your trading setup.

## Tested Sites

- ✅ [Pear Protocol](https://app.pear.garden) - DEX with TradingView integration
- 🔄 More sites being tested...

## Upcoming Features

- 🛠️ **Sandbox Interface**: Pop-up dashboard with hotkey to build your own global set of indicators
- 🎛️ **Live Configuration**: Toggle indicators on/off without editing code
- 💾 **Cross-Site Sync**: Save your settings and apply them across all TradingView widgets
- 🚀 **God Mode**: Unlock premium features and bypass site restrictions

## Development

Want to contribute or customize? Check the [CHANGELOG.md](CHANGELOG.md) for recent changes.

## License

MIT - Built with laziness and AI assistance 🤖