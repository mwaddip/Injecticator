# Changelog

All notable changes to Injecticator will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-09-14

### Added
- Initial working version of Injecticator userscript
- Automatic injection of RSI (14) indicator
- EMA indicators with custom colors:
  - EMA 21 (default TradingView color)
  - EMA 55 (yellow #FFFF00)
  - EMA 89 (white #FFFFFF)
  - EMA 200 (red #FF0000)
- Dark mode theme enforcement
- 1-hour interval as default timeframe
- TradingView widget constructor hooking
- Version-specific hook detection to prevent conflicts

### Changed
- Renamed project from "TV Injector" to "Injecticator"
- Updated to semantic versioning from 0.0.040
- Improved error handling for study creation failures
- Enhanced logging with consistent tag format

### Fixed
- EMA color styling using correct TradingView API syntax (`'plot.color'` instead of nested objects)
- Consistent version references throughout codebase
- Proper hook detection flags to prevent duplicate injections

### Technical
- Tested and verified working on app.pear.garden
- Script uses `chart.createStudy()` API after chart ready event
- Mutation observer for TradingView detection
- Graceful handling of sites with/without persistence

## [Unreleased]

### Planned Features
- Dashboard UI with toggles for indicators and features
- Persistence control across different sites
- Additional indicator support (Volume, MACD, Bollinger Bands)
- Custom hotkeys and power user features
- Cross-site settings synchronization
- "God Mode" comprehensive TradingView enhancements