# AURORA CYCLES – Custom Bicycle Builder

**Ticket:** ENG-18575  
**Stack:** HTML5, CSS3, Vanilla JavaScript (Zero external frameworks)

## Overview

Aurora Cycles Custom Bicycle Builder is a responsive, accessible, frontend-only web application for configuring custom bicycles, searching and filtering sample bicycle models, validating customer order details, and persisting builds locally in `localStorage`.

## Project Structure

```text
Aurora-Cycles-Builder/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── bicycle.js
│   ├── storage.js
│   └── validation.js
├── assets/
│   ├── icons/
│   │   └── aurora-mark.svg
│   └── images/
│       └── hero-bicycle.jpg
└── docs/
    ├── project-requirements.md
    ├── data-dictionary.md
    ├── application-architecture.md
    └── ui-ux-design.md
```

## Key Features

- **Monochromatic Corporate UI:** Clean black, white, and neutral grey palette with consistent `16px` and `32px` spacing.
- **Responsive Navigation:** Accessible sticky header with keyboard-navigable mobile toggle menu (`Escape` to close).
- **Search & Category Filtering:** Live search and category dropdown with exact `"No data found"` empty state.
- **Structured Builder:** Frameset, drivetrain, wheelset, saddle, brakes, accessories, and optional frame engraving with live total calculation.
- **Input Sanitization & Validation:** XSS-safe `textContent` rendering, input sanitization, red error highlighting, and `role="alert"` validation messages.
- **Slow 3G Loading Indicator:** Visual loading overlay (`role="status"`) during asynchronous operations.
- **Analytics Telemetry:** Logs `[Analytics] User interacted with Custom Bicycle Builder Landing Page` on completed primary actions.

## Running Locally

Open `D:\Aurora-Cycles-Builder\index.html` directly in a modern browser, or serve it with any static HTTP server:

```powershell
cd D:\Aurora-Cycles-Builder
python -m http.server 8080
```

Then open `http://localhost:8080`.
