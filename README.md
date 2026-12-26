# PhoneSwap (Kinetic Hardware Exchange)

A static prototype of a peer-to-peer marketplace for buying, selling and swapping smartphones.

This is a front-end prototype. There is no backend, no accounts and no payments. All listings, sellers and prices are made-up sample data.

## Features

- **Buy & Sell**: browse and list phones with condition and diagnostics details
- **Swap Calculator**: Real-time swap value estimation
- **Device Listings**: Detailed specs, condition, and seller info
- **Dark Theme**: Custom property-based design system

## Tech Stack

- Vite 5 (multi-page app)
- Vanilla ESM JavaScript
- CSS design system with custom properties/tokens
- animejs ^3.2.2 (for animations)

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173/`.

## Pages

- `index.html` — Homepage with featured devices and stats
- `browse.html` — Browse all devices with filters
- `list-device.html` — List a device for sale
- `listing.html` — View detailed device listing
- `swap-simulator.html` — Interactive swap calculator

## Sample Data

Includes 12 made-up device listings across iPhone, Samsung, Google Pixel, OnePlus, Oppo, Vivo, Xiaomi, and Redmi with full diagnostics, seller info, and IMEI/lock/FRP state.

## License

Licensed under the [Apache License 2.0](LICENSE). Copyright 2026 Saiful Kabir Reza.
If you share this project or something built from it, keep the [NOTICE](NOTICE) file, which credits the author.

---

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>