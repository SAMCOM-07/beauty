# Beauty Business Demo — Product Requirements Document

## 1. Overview

Build a fictional beauty brand website that showcases both products and
services. The site will serve as a reusable sales demo for perfume vendors,
hair vendors, salons, spas, and other beauty businesses.

Visitors should be able to browse products, place a demo order, and request
a demo appointment. No real payments, orders, or appointments will be created.

## 2. Goals

- Give prospective clients one website they can explore on any device.
- Demonstrate a complete product shopping and checkout flow.
- Demonstrate how customers could browse services and request appointments.
- Make it easy to replace the demo brand, catalogue, and contact details
  when a client wants a customized version.

## 3. Target Users

### Prospective client
A beauty business owner evaluating whether a website would suit their business.

### Customer
A visitor browsing beauty products or looking to book a service.

## 4. MVP Scope

### 4.1 Homepage

- Introduce the fictional beauty brand.
- Feature selected products and services.
- Provide clear links to the shop and services.
- Include an About section and contact information.
- Display a visible demo notice.

### 4.2 Product Catalogue

Categories:
- Perfumes
- Hair attachments and wigs
- Beauty and skincare products

Requirements:
- Browse all products or filter by category.
- View each product's image, name, price, and description.
- Open a dedicated product details page.
- Add a product to the cart.
- Show prices in Nigerian naira (₦).

### 4.3 Shopping Cart

- View products added to the cart.
- Increase or decrease quantities.
- Remove products.
- Show the subtotal and order total.
- Preserve the cart after a page refresh using local storage.
- Show an empty-cart state with a link back to the shop.

### 4.4 Demo Checkout

- Collect a name, phone number, and delivery address.
- Validate required fields before submission.
- Show an order summary and total.
- Let the visitor return to the cart to make changes.
- Provide a "Place demo order" button.
- Show a success page after submission.
- Clear the cart after a successful demo order.

Success message:
"Demo order successful. No payment was collected and no order was sent."

Do not collect card details or connect a payment gateway.

### 4.5 Services

Categories:
- Hairdressing
- Spa treatments
- Makeup
- Nails and beauty treatments

Requirements:
- Browse services by category.
- View each service's image, description, price, and duration.
- Open a service details page.
- Start a demo booking from the service page.

### 4.6 Demo Appointment Booking

- Show the selected service, price, and duration.
- Let the visitor choose a future date and a sample time slot.
- Collect a name and phone number.
- Validate required fields.
- Show a booking summary before submission.
- Display a confirmation after submission.

Confirmation message:
"Demo booking successful. No appointment has been reserved."

Sample time slots do not represent real availability.

### 4.7 About and Contact

- Introduce the fictional business.
- Show sample business hours and location.
- Clearly label fictional contact details.
- Avoid sending enquiries to real businesses or phone numbers.

## 5. Pages and Routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/shop` | All products |
| `/shop/[category]` | Products by category |
| `/shop/product/[slug]` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Demo checkout |
| `/order/success` | Demo order confirmation |
| `/services` | All services |
| `/services/[slug]` | Service details |
| `/book/[slug]` | Demo appointment form |
| `/booking/success` | Demo booking confirmation |
| `/about` | About the brand |
| `/contact` | Contact information |

## 6. Recommended Stack

| Tool | Purpose |
|---|---|
| Next.js App Router | Page routing, layouts, and product/service pages |
| TypeScript | Type-safe product, service, and cart data |
| Tailwind CSS | Responsive styling |
| shadcn/ui | Buttons, forms, cards, and cart drawer |
| motion | flexible animations |
| Zustand | Cart state and local storage persistence |
| React Hook Form | Checkout and booking forms |
| Zod | Form validation |
| Vercel | Demo deployment |

Next.js is a choice, not a requirement. Use it for familiar routing and
reusable layouts. The MVP does not need a server-side API or database.

## 7. Data

Store sample data in separate TypeScript files:

- `data/products.ts`
- `data/services.ts`
- `data/categories.ts`
- `data/brand.ts`

Each product should have:
- ID, slug, name, category, description, image, and price.

Each service should have:
- ID, slug, name, category, description, image, price, and duration.

Keep brand details, colors, and contact information separate from the
page components so they can be changed without rewriting the layout.


## 8. Motion & Animation Requirements

## Design Requirements
## Design Requirements

- Use one consistent visual identity across the shop and services.
- Design mobile-first, with clear navigation and readable prices.
- Make cart and booking actions easy to find.
- Include loading, empty, validation, and success states where applicable.
- Use product and service images that are licensed for the demo.
- Label sample testimonials as fictional, or omit them.

### 8.1 Technology
- Library: Motion (formerly Framer Motion).
- Package: `motion`.
- Import: `motion/react`.
- Use CSS transitions for simple hover effects and lightweight interactions.

### 8.2 Animation Principles
- Animations should create a premium, elegant beauty-brand experience.
- Prioritize smooth, subtle and natural movement.
- Avoid excessive animations and distracting effects.
- Maintain consistent timing and easing across the website.
- Ensure animations do not affect performance or usability.
- Respect the user's `prefers-reduced-motion` preference.

### 8.3 Global Animations
- Smooth page content entrance.
- Subtle fade-in and slide-up effects.
- Scroll-triggered section reveals.
- Staggered animations for grouped elements.
- Smooth transitions for interactive components.

### 8.4 Homepage
- Hero heading, description and CTA entrance animations.
- Smooth hero image reveal.
- Staggered featured product card animations.
- Scroll-triggered animations for featured services and promotional sections.

### 8.5 Product Catalogue
- Staggered product grid entrance animations.
- Subtle product image zoom on hover.
- Smooth category and filter transitions.
- Subtle feedback when interacting with product cards.

### 8.6 Product Details
- Smooth product image transitions.
- Staggered entrance for product information.
- Subtle image gallery transitions.
- Add-to-cart interaction feedback.

### 8.7 Shopping Cart & Checkout
- Animated cart drawer or sheet.
- Smooth cart item addition and removal.
- Subtle quantity update feedback.
- Smooth transitions between checkout states.
- Success confirmation animation after demo order submission.

### 8.8 Services & Booking
- Staggered service card animations.
- Smooth service image reveals.
- Subtle transitions when selecting a service.
- Smooth booking form entrance.
- Booking success confirmation animation.

### 8.9 Navigation & Interactions
- Smooth mobile navigation menu transitions.
- Animated dropdown menus where applicable.
- Button hover and tap feedback.
- Smooth accordion and collapsible section transitions.

### 8.10 Animation Standards

| Interaction | Duration |
|---|---|
| Button hover/tap | 150–200ms |
| Card hover | 200–300ms |
| Section reveal | 400–600ms |
| Staggered elements | 80–120ms delay |
| Drawer/sheet | 250–350ms |
| Success feedback | 300–500ms |

### 8.11 Performance & Accessibility
- Prefer GPU-friendly properties such as `transform` and `opacity`.
- Avoid unnecessary layout-triggering animations.
- Avoid animating every element on the page.
- Use viewport-based animations where appropriate.
- Prevent animations from delaying important content.
- Respect reduced-motion preferences.
- Ensure all interactive elements remain accessible.

### 8.12 Acceptance Criteria
- Animations are consistent across all major pages.
- Page and section entrances feel smooth and natural.
- Product and service grids animate without noticeable performance issues.
- Cart and booking interactions provide appropriate visual feedback.
- Animations work on both mobile and desktop.
- Reduced-motion preferences are respected.
- No animation interferes with navigation, checkout or booking functionality.

## 9. Out of Scope for the MVP

- Customer accounts and authentication
- Admin dashboard
- Database and backend API
- Real payments and payment verification
- Real appointment availability
- Order fulfillment and delivery tracking
- Email or SMS notifications
- Multi-business management

## 10. Acceptance Criteria

The MVP is ready for outreach when:

- A visitor can browse every product and service category on mobile.
- Product and service detail pages open from their listings.
- Cart quantities and totals update correctly.
- The cart survives a page refresh.
- Invalid checkout and booking forms show clear errors.
- A valid demo checkout opens the order confirmation and clears the cart.
- A valid demo booking opens the booking confirmation.
- No action collects payment or sends a real order or booking.
- Demo notices are visible before checkout and booking submission.
- All navigation links work on the deployed site.

## 11. Build Order

1. Set up the project, shared layout, and sample data.
2. Build the homepage, catalogue, and product details.
3. Implement the cart and demo checkout.
4. Build service pages and the demo booking flow.
5. Test on mobile and desktop, then deploy.
6. Use PascalCase for components and camelCase for other variables and functions.nents

## 12. Outreach Readiness

Publish one demo website. Share the most relevant page with each prospect:
the perfume catalogue for perfume vendors, the hair collection for hair
vendors, or the service page for salons and spas.

Keep the full site accessible from every page so prospects can explore
the rest of the demo.