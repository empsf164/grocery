# FreshMarket - Premium Grocery eCommerce HTML5 Template

A commercial-grade, responsive, pixel-perfect static HTML5 template designed for online grocery stores, organic supermarkets, local farmers markets, and fresh produce delivery networks. Ready for ThemeForest and Creative Market distribution.

## Key Features

*   **Two Unique Homepage Layouts (Integrated):** Features an interactive layout switcher inside `index.html` transitioning dynamically between the **Organic Farm Market** layout and the **Express Delivery** layout.
*   **Persistent Theme Switching:** Seamlessly toggles between light and dark modes with complete storage preservation and zero layout shift on page loading (FOUC-free).
*   **Fully Interactive eCommerce Mockups:** Client-side cart additions, local storage wishlist preservation, checkout calendars/delivery schedule selectors, catalog filter engines, rating star inputs, and Accordion search.
*   **GSAP-Powered Animations:** Smooth scroll entrance triggers, counter animations, stagger arrays, and fade transitions.
*   **Premium Visual Assets:** Direct local high-resolution Unsplash imagery optimized for fast page loads.
*   **WCAG 2.1 AA Compliant Contrast:** Text elements and background boundaries are fully checked for compliance in both modes.

## Folder Directory Structure

```text
/grocery/
│
├── index.html                  # Homepage (Organic + Express switcher)
├── shop.html                   # Product catalog (Grid/List & Advanced Filter)
├── product-details.html        # Product information, nutrition specs, tabs, reviews
├── wishlist.html               # Wishlist list with active Add-to-Cart
├── cart.html                   # Shopping cart subtotal calculation & promo code inputs
├── checkout.html               # Multistep billing details, delivery selectors
├── about.html                  # Core story, animated counters, timeline
├── blog.html                   # Recipe and health tips articles directory
├── blog-details.html           # Full reading view with recipe direct purchases
├── faq.html                    # Searchable FAQ accordion
├── contact.html                # Contact email form validation, styled delivery maps
├── login.html                  # Secure credentials card & OAuth simulation
├── signup.html                 # Registration and grocery feeding preference
├── 404.html                    # Spilt cart error graphics and catalog search bar
│
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css   # Minified Bootstrap 5.3 Grid & Utility CSS
│   │   ├── style.css           # Custom variables and Light Mode layouts
│   │   ├── dark.css            # Dark mode customized properties overrides
│   │   └── animations.css      # Keyframes transition triggers & skeletons
│   │
│   ├── js/
│   │   ├── main.js             # Core commerce calculation logics
│   │   ├── theme-toggle.js     # Light/Dark controller script
│   │   └── animations.js       # GSAP entrance registers & timelines
│   │
│   ├── images/
│   │   ├── hero/               # Fresh hero banners
│   │   ├── products/           # Crop product photos
│   │   ├── banners/            # Promo cards backgrounds
│   │   ├── blog/               # Recipe images
│   │   ├── brands/             # Partner logo references
│   │   └── produce/            # Secondary assets folder
│   │
│   ├── icons/                  # SVG graphic folders
│   └── fonts/                  # Custom font imports
│
└── README.md                   # Project instructions
```

## Setup & Local Running

1.  Clone this repository to your local directory or open the folder directly in your preferred IDE.
2.  Double-click `index.html` to run in any modern browser (Chrome, Firefox, Safari, Edge).
3.  **Local Server (Recommended):** Run using any local development server (e.g., Live Server in VS Code, or python HTTP server: `python -m http.server 8000`) to guarantee complete JavaScript cross-origin policy safety.
