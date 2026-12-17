# Project Requirements — Aurora Cycles (ENG-18575)

- **Project Name:** AURORA CYCLES – Custom Bicycle Builder
- **Ticket:** ENG-18575
- **Technology Stack:** Semantic HTML5, CSS3 (Flexbox & Grid), Vanilla JavaScript
- **Prohibited Technologies:** React, Angular, Vue, Bootstrap, Tailwind CSS, jQuery, external UI libraries

## Core Functional & Non-Functional Requirements

1. **Responsive Layout & Navigation:** Desktop, tablet, and mobile layouts with an accessible mobile menu toggle.
2. **Bicycle Builder Interface:** Structured component groups (Frameset & Finish, Drivetrain & Wheelset, Saddle & Braking, Accessories & Engraving) using sample catalog data.
3. **Search & Empty State:** Search and category filter for models; renders exact `"No data found"` text when empty.
4. **Form Validation:** Validates required fields (`customerName`, `customerEmail`, `customerPhone`, `showroomBranch`) and optional text lengths, highlights invalid fields in red, and blocks invalid submission.
5. **Security & Sanitization:** Strips `<` and `>` and control characters before storing state; renders all dynamic text via `textContent`.
6. **Loading Indicator:** Communicates async operations (catalog boot, filtering, order save) for slow 3G resilience without faking a backend.
7. **Accessibility:** Semantic landmarks, skip link, visible focus rings, `aria-live` regions, `aria-invalid` + `aria-describedby` error links.
8. **Analytics Telemetry:** Logs `[Analytics] User interacted with Custom Bicycle Builder Landing Page` on primary action completion.
