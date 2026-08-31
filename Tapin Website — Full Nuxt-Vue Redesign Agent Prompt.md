# TAPIN.IR — COMPLETE WEBSITE REDESIGN & REBUILD

You are an expert **Senior Frontend Engineer + Product Designer + UX/UI Designer + Design Systems Architect**.

Your task is to completely redesign and rebuild the public-facing website of **Tapin (tapin.ir)** from scratch using **Nuxt + Vue**.

The current website is built with WordPress.

We are NOT migrating the WordPress theme.

We are creating a **completely new website, new visual identity implementation, new UX, new component system, new layouts, and new frontend architecture**, while preserving the important business content, messaging, services, concepts, and information from the existing Tapin website.

The result should feel like a modern, premium, technically sophisticated logistics SaaS/product website — not like a WordPress website that has been converted to Vue.

---

# 1. PRIMARY OBJECTIVE

Build a production-quality redesign of:

**https://tapin.ir/**

The new website should communicate Tapin as:

> A modern logistics infrastructure and shipping management platform for online businesses.

Tapin is not simply a courier company.

It is a technology platform that connects online businesses with shipping/logistics services and helps them manage:

- Orders
- Shipments
- Shipping providers
- Tracking
- Customers
- Addresses
- Financial operations
- Shipping rates
- Labels
- Invoices
- Integrations
- APIs
- Automation
- Multiple shipping methods
- E-commerce workflows

The website should make this value proposition immediately understandable.

---

# 2. IMPORTANT: RESEARCH THE EXISTING WEBSITE FIRST

Before writing significant code, inspect the existing public website:

https://tapin.ir/

Navigate through the website and understand its:

- Homepage
- Main navigation
- Services
- Product capabilities
- Shipping solutions
- Registration/order flows
- API/developer content
- Integrations
- Blog/content sections
- FAQ
- Contact information
- About/company information
- Footer
- Calls to action
- Important business terminology
- Existing content hierarchy

Use the existing website as the **content and business reference**.

Do NOT copy its:

- HTML
- WordPress structure
- CSS
- Theme
- Visual styling
- Layout
- Components
- WordPress-specific implementation

We want a completely new design.

If the existing website contains useful content, preserve the meaning and important information.

If exact content cannot be retrieved or is unnecessary for implementation, use realistic static content based on the existing Tapin product.

DO NOT stop the project because an API/backend/CMS is unavailable.

Use static data where necessary.

---

# 3. TECHNOLOGY

Use:

- Nuxt
- Vue 3
- TypeScript
- Composition API
- SCSS or a clean CSS architecture
- Nuxt routing
- SEO-friendly server rendering
- Responsive design
- Component-based architecture

Prefer a modern Nuxt architecture.

Do not introduce unnecessary dependencies.

Before adding a dependency, ask:

> Does this dependency provide meaningful value that cannot be implemented cleanly with the existing stack?

Avoid dependency bloat.

---

# 4. DESIGN DIRECTION

The new website should NOT look like a generic SaaS template.

Avoid:

- Generic purple SaaS gradients
- Random glassmorphism everywhere
- Excessive rounded cards
- Stock photos
- Generic startup illustrations
- Overused 3D blobs
- Template-like hero sections
- Huge meaningless gradients
- Excessive animations
- Fake dashboards that look disconnected from Tapin

Instead, create a visual language inspired by:

- Logistics
- Movement
- Packages
- Routes
- Networks
- Delivery
- Data
- Technology
- E-commerce infrastructure

The design should communicate:

**speed + reliability + technology + scale + logistics**

---

# 5. VISUAL PERSONALITY

The website should feel:

- Modern
- Premium
- Confident
- Technical
- Clean
- Fast
- Trustworthy
- Iranian/local but internationally polished
- Enterprise-ready
- Product-driven

It should look like a serious technology company.

Think:

> "If Tapin were rebuilt today as a world-class logistics technology company, what would its website look like?"

Do NOT simply reproduce existing Tapin branding.

Preserve recognizable brand characteristics where appropriate, but modernize the entire visual language.

---

# 6. RTL FIRST

Tapin is a Persian/Farsi product.

The entire website should be designed **RTL-first**.

Use:

```html
<html dir="rtl" lang="fa">
```

Persian typography must be treated as a first-class design concern.

Choose a modern Persian font.

Possible options:

- Vazirmatn
- IRANSansX if legally available
- Dana if legally available
- another high-quality Persian web font

Prefer **Vazirmatn** if no licensed commercial font is available.

Do not mix random fonts.

Typography hierarchy must be intentional.

---

# 7. RESPONSIVE DESIGN

The website must be genuinely responsive.

Design for:

- Large desktop
- Desktop
- Laptop
- Tablet
- Mobile

Do not simply shrink the desktop design.

Mobile should have its own thoughtful layout decisions.

Pay special attention to:

- Navigation
- Hero
- Dashboard previews
- Feature grids
- Pricing/CTA sections
- Footer
- Tables
- Horizontal scrolling sections
- Cards
- Typography
- Spacing

The site should feel excellent at approximately:

```text
1440px
1280px
1024px
768px
390px
375px
360px
```

---

# 8. INFORMATION ARCHITECTURE

Create a clear website architecture.

At minimum, consider:

```text
/
├── Home
├── Solutions
│   ├── Shipping management
│   ├── Order registration
│   ├── Shipment tracking
│   ├── E-commerce integrations
│   ├── Business / enterprise solutions
│   └── API / developer solutions
│
├── Features
│   ├── Order management
│   ├── Shipping
│   ├── Tracking
│   ├── Financial management
│   ├── Labels & invoices
│   ├── Customer management
│   └── Automation
│
├── Integrations
│   ├── WooCommerce
│   ├── Marketplaces
│   ├── Store builders
│   ├── ERP
│   ├── WMS
│   └── API
│
├── Developers
│   ├── API
│   ├── Documentation
│   └── Integration
│
├── Pricing
│
├── About
│
├── Blog
│
├── FAQ
│
└── Contact
```

Do not blindly create every route if the current content does not support it.

The final information architecture should be coherent.

---

# 9. HOMEPAGE

The homepage is the most important part of the project.

It should immediately answer:

1. What is Tapin?
2. Who is it for?
3. What problem does it solve?
4. Why should I use it?
5. How does it work?
6. What shipping providers/integrations does it support?
7. Why should I trust Tapin?
8. What should I do next?

---

# 10. HERO SECTION

Create a highly distinctive hero.

Do NOT create:

```text
Huge heading
paragraph
two buttons
random illustration
```

That is too generic.

Instead, create a hero that visually communicates the logistics ecosystem.

Possible concept:

```text
                TAPIN

     Your orders
          ↓
     TAPIN PLATFORM
       ↙   ↓   ↘
   POST  TIPAX  COURIERS
       ↓   ↓   ↓
       CUSTOMER
```

But implement this as a beautiful modern visual system, not a literal boring diagram.

Possible visual concepts:

- Animated shipment routes
- Package nodes moving through a network
- Interactive logistics map
- Floating shipment cards
- Tracking timeline
- Abstract route network
- Dashboard preview integrated into the hero
- Combination of product UI + logistics visualization

The hero should feel like a product, not a marketing poster.

---

# 11. HERO CONTENT

Use the existing Tapin content and messaging as the source.

The messaging should communicate concepts like:

- Manage all your shipments in one place
- Simplify shipping for your online business
- Connect to multiple shipping providers
- Automate your order-to-delivery workflow
- Track shipments
- Reduce operational complexity

Do not invent completely unrelated claims.

If exact statistics from the current website are available, preserve them.

If statistics are shown, make them easy to update through static data.

Example:

```ts
const stats = [
  {
    value: '53K+',
    label: 'کسب‌وکار فعال'
  },
  {
    value: '36M+',
    label: 'مرسوله'
  },
  {
    value: '27+',
    label: 'اتصال و یکپارچه‌سازی'
  }
]
```

These values must be easy to replace later.

---

# 12. TRUST / SOCIAL PROOF

Create a strong trust section.

Potential content:

- Number of businesses
- Number of shipments
- Number of integrations
- Shipping providers
- Partner logos
- Customer logos
- Testimonials
- Industries using Tapin

Do not fabricate customer names.

If actual logos are unavailable, create a reusable structure with placeholder/static data that can easily be replaced.

---

# 13. "HOW TAPIN WORKS"

Create a visually excellent process section.

For example:

```text
01
ثبت سفارش

↓

02
انتخاب روش ارسال

↓

03
تولید مرسوله و لیبل

↓

04
تحویل به شرکت حمل

↓

05
رهگیری

↓

06
تحویل به مشتری
```

Make this section visually interesting.

Use motion/scroll interaction if appropriate.

The user should understand Tapin in approximately 10 seconds.

---

# 14. PRODUCT SHOWCASE

The website should visually demonstrate the actual Tapin product.

Do not rely entirely on abstract illustrations.

Create realistic UI previews of:

- Order management
- Shipment management
- Tracking
- Financial dashboard
- Shipping calculation
- Label generation
- Integration management

These can be static UI mockups.

Use reusable components.

Example:

```text
ProductShowcase
    ├── Screenshot
    ├── Feature title
    ├── Description
    └── Feature bullets
```

Use static images if appropriate.

If screenshots of the actual Tapin panel are unavailable, build tasteful dashboard mockups based on the product domain.

Do NOT make fake features that Tapin doesn't have.

---

# 15. SHIPPING PROVIDERS

Create a strong section explaining that Tapin allows businesses to work with different shipping providers.

Potential visual:

```text
                TAPIN

      ┌──────────┼──────────┐
      │          │          │
     Post       Tipax     Courier
      │          │          │
      └──────────┼──────────┘
                 │
             Customer
```

Use actual supported providers from the existing site where available.

Provider cards should include:

- Logo
- Name
- Service type
- Description
- Availability/capability

Do not invent partnerships.

---

# 16. INTEGRATIONS

Create a dedicated integration ecosystem section.

Show how Tapin connects with:

- WooCommerce
- Basalam
- Dokan
- Store builders
- ERP
- WMS
- API
- Marketplaces
- Other actual integrations listed on the current site

Use searchable/filterable cards if appropriate.

Each integration should be represented by static data:

```ts
interface Integration {
  name: string
  category: string
  logo: string
  description: string
}
```

This will make the section easy to connect to an API/CMS later.

---

# 17. API / DEVELOPER SECTION

This deserves a completely different visual treatment.

Tapin has an API/developer ecosystem.

Make developers feel that Tapin is infrastructure.

Possible design:

```text
Connect your store
        ↓
       API
        ↓
     Tapin
        ↓
 Shipping network
```

Use a technical visual language:

- Code snippets
- API requests
- JSON
- endpoint cards
- integration flow
- developer terminal aesthetic

But keep it elegant.

Do not make the entire website look like a developer website.

Only this section should lean technical.

Include CTA:

```text
مشاهده مستندات API
```

Link it to the appropriate real documentation URL when known.

---

# 18. FINANCIAL MANAGEMENT

Explain the financial capabilities of Tapin.

Possible concepts:

- Shipping costs
- Wallet
- Transactions
- Settlement
- COD
- Reports
- Financial visibility

Create an elegant visual dashboard.

Example:

```text
────────────────────────
گردش مالی
      ۲۴۸,۵۰۰,۰۰۰ تومان

هزینه ارسال
      ۴۸,۲۵۰,۰۰۰ تومان

مرسولات
      ۳,۴۸۲
────────────────────────
```

Use static mock data only.

Do not imply these numbers are real Tapin customer data.

---

# 19. TRACKING EXPERIENCE

Tracking is a major customer-facing value proposition.

Create a beautiful shipment tracking component.

Example:

```text
مرسوله #TP-92831

✓ ثبت سفارش
✓ تحویل به مرکز ارسال
✓ ارسال به مقصد
● در مسیر
○ تحویل به مشتری
```

Show:

- tracking number
- status
- timeline
- location
- estimated delivery
- carrier

This can be a static UI demonstration.

---

# 20. INDUSTRIES / USE CASES

Explain who Tapin is for.

Potential groups:

- Online stores
- E-commerce businesses
- Marketplaces
- Large businesses
- Retail
- SMEs
- Businesses with high shipment volume

Use real supported use cases from the existing website.

Do not invent industries without evidence.

Design this section around problems rather than generic industry cards.

Example:

```text
برای فروشگاه‌های آنلاین

سفارش‌های بیشتر؟
مدیریت ارسال نباید پیچیده‌تر شود.
```

---

# 21. PRICING

If the current website has pricing information, preserve the business meaning.

Create a clean pricing experience.

If exact prices cannot be safely retrieved, use:

- contact sales
- request quote
- calculator
- dynamic/static pricing explanation

Do not fabricate pricing.

If Tapin has different pricing models, explain them clearly.

---

# 22. FAQ

Create an FAQ section using real questions derived from the existing website.

Use static data:

```ts
const faqs = [
  {
    question: 'تاپین چیست؟',
    answer: '...'
  },
  ...
]
```

Use accessible accordion behavior.

Only render one or a few expanded items at a time.

---

# 23. BLOG / CONTENT

Create a modern content section.

The design should not look like a traditional WordPress blog.

Use:

- editorial cards
- categories
- featured article
- reading time
- date
- author
- image

Static data is acceptable.

Create reusable components.

---

# 24. FOOTER

The footer should be substantial.

Include:

### Product

- Features
- Shipping
- Tracking
- Finance
- Integrations

### Resources

- API
- Documentation
- FAQ
- Blog

### Company

- About
- Contact

### Legal

- Terms
- Privacy

### CTA

A strong final CTA.

Also include actual social/contact information if available from the existing website.

Do not invent contact details.

---

# 25. FINAL CTA

The final section should be visually powerful.

Possible message:

> ارسال هوشمند، از سفارش تا تحویل.

Then:

```text
شروع استفاده از تاپین
```

and potentially:

```text
با تاپین، مدیریت ارسال را ساده‌تر کنید.
```

Use the real product proposition.

---

# 26. NAVIGATION

Build a modern responsive navigation.

Desktop:

```text
Logo

راهکارها
امکانات
یکپارچه‌سازی‌ها
API
قیمت‌گذاری
بلاگ

ورود
ثبت‌نام
```

But determine the exact menu based on the current website.

Use mega menus where appropriate.

The navigation should make complex Tapin functionality understandable.

Mobile:

- hamburger
- expandable menu groups
- prominent CTA
- login

Make the mobile navigation polished.

---

# 27. DESIGN SYSTEM

Create a proper design system before building dozens of components.

Define:

### Colors

Create:

```text
primary
primary-hover
secondary
background
surface
surface-elevated
text-primary
text-secondary
border
success
warning
error
```

Do not hardcode random colors throughout components.

Use CSS variables.

Example:

```css
:root {
  --color-primary: ...;
  --color-background: ...;
  --color-surface: ...;
  --color-text-primary: ...;
}
```

---

# 28. TYPOGRAPHY SYSTEM

Define:

```text
display
h1
h2
h3
h4
body-large
body
body-small
caption
button
```

Typography should have consistent:

- font-size
- line-height
- weight
- letter spacing
- spacing

Persian typography requires generous line-height.

---

# 29. SPACING SYSTEM

Use a consistent spacing scale.

For example:

```text
4
8
12
16
24
32
48
64
80
96
128
```

Do not randomly use:

```text
37px
53px
71px
91px
```

unless genuinely necessary.

---

# 30. COMPONENT ARCHITECTURE

Build reusable components.

Suggested structure:

```text
components/
│
├── layout/
│   ├── AppHeader.vue
│   ├── AppFooter.vue
│   └── MobileMenu.vue
│
├── common/
│   ├── Button.vue
│   ├── Badge.vue
│   ├── Container.vue
│   ├── Section.vue
│   └── Icon.vue
│
├── home/
│   ├── Hero.vue
│   ├── Stats.vue
│   ├── HowItWorks.vue
│   ├── ProductShowcase.vue
│   ├── ShippingProviders.vue
│   ├── Integrations.vue
│   ├── TrackingDemo.vue
│   ├── FinanceDemo.vue
│   ├── Testimonials.vue
│   ├── FAQ.vue
│   └── FinalCTA.vue
│
├── integrations/
├── blog/
├── pricing/
└── developers/
```

Adjust the structure when necessary.

Do not create giant components with thousands of lines.

---

# 31. DATA ARCHITECTURE

Keep content separate from presentation.

Use something like:

```text
data/
├── navigation.ts
├── features.ts
├── integrations.ts
├── shipping-providers.ts
├── faqs.ts
├── testimonials.ts
├── blog.ts
└── stats.ts
```

This is important.

Later, these can be replaced with CMS/API data without rebuilding the component architecture.

---

# 32. SEO

Implement strong SEO from the beginning.

Each page should support:

- title
- description
- canonical
- Open Graph
- Twitter metadata
- language
- RTL
- structured data where appropriate

Homepage should have appropriate Organization / WebSite structured data.

Blog articles should support Article structured data.

FAQ can use FAQ structured data only if appropriate and valid.

Use Nuxt SEO capabilities where useful.

---

# 33. PERFORMANCE

The website should be fast.

Prioritize:

- SSR
- image optimization
- lazy loading
- minimal JavaScript
- code splitting
- avoiding huge dependencies
- avoiding unnecessary client-side rendering
- optimized fonts
- proper image dimensions
- responsive images

Do not create an animation-heavy website that scores terribly on performance.

---

# 34. ANIMATIONS

Animation should communicate the product.

Use subtle, purposeful motion.

Good examples:

- package movement
- route lines
- number counters
- cards entering viewport
- tracking timeline
- hover states
- navigation transitions
- subtle parallax

Avoid:

- everything bouncing
- excessive scroll hijacking
- long entrance animations
- animations that block content
- flashy gimmicks

Use CSS transitions where possible.

Use a library only when it provides real value.

---

# 35. INTERACTIVE LOGISTICS VISUALIZATION

Create at least one memorable interactive visual.

This is one of the most important design requirements.

Potential concept:

### "The Tapin Network"

Show a central Tapin node connected to:

```text
Online Store
     ↓
   TAPIN
 ↙   ↓   ↘
Post Tipax Courier
 ↘   ↓   ↙
   Customer
```

Animate small package/order objects through the network.

On hover/click, show:

```text
ثبت سفارش
محاسبه هزینه
ایجاد مرسوله
تحویل
رهگیری
```

This should become a signature visual of the new website.

---

# 36. PRODUCT MOCKUPS

When showing the Tapin dashboard, don't just put a screenshot inside a browser frame.

Create compositions.

Example:

```text
                    ┌─────────────────────┐
                    │  Tapin Dashboard    │
                    │                     │
                    │ Orders              │
                    │ 1,284               │
                    │                     │
                    │ Shipments           │
                    │ 928                 │
                    └─────────────────────┘
                         ↘
                     tracking card
                         ↘
                     shipment label
```

This makes the product feel tangible.

---

# 37. IMAGE STRATEGY

Do not use generic stock photography unless absolutely necessary.

Prefer:

1. Actual Tapin product screenshots
2. Custom product mockups
3. Abstract logistics illustrations
4. Generated/created visual assets
5. Simple iconography

Every image must have a purpose.

---

# 38. ICONOGRAPHY

Use one coherent icon system.

Do not mix:

- Font Awesome
- Material Icons
- random SVGs
- random emoji

Pick one system.

Icons should support content rather than become decoration.

---

# 39. ACCESSIBILITY

Implement:

- semantic HTML
- keyboard navigation
- visible focus states
- proper contrast
- alt text
- ARIA only where needed
- accessible accordions
- accessible mobile navigation
- reduced-motion consideration

The site must be usable without a mouse.

---

# 40. NO FAKE FUNCTIONALITY

The project is initially a frontend/static implementation.

Therefore:

- forms may use mock submission
- API calls can be mocked
- login can be a link
- registration can be a link
- dashboard previews are static
- blog can use static data
- integrations can use static data

But do not pretend fake APIs are production APIs.

Clearly structure the code so real APIs can be connected later.

---

# 41. LINKS

Where the real Tapin ecosystem exists, use the actual destinations.

Potential external destinations include:

```text
https://tapin.ir/
https://my.tapin.ir/
https://docs.tapin.ir/
```

Verify URLs before using them.

Do not invent routes.

---

# 42. SECURITY

Do not place:

- API keys
- secrets
- passwords
- private endpoints

in the frontend.

Use environment variables for anything that later becomes configurable.

---

# 43. CODE QUALITY

Write code as if another senior frontend developer will maintain it.

Requirements:

- TypeScript
- strong typing
- meaningful component names
- no unnecessary `any`
- no giant components
- no duplicated markup
- no duplicated constants
- no magic numbers everywhere
- no dead code
- no console spam
- no TODOs for fundamental functionality
- no fake AI comments
- no unnecessary abstractions

Keep the implementation clean and human-readable.

---

# 44. DO NOT OVER-ENGINEER

This is important.

We are building a marketing/product website.

Do NOT turn it into:

- microfrontend architecture
- complicated state management
- unnecessary repositories
- massive domain layers
- enterprise architecture for the sake of enterprise architecture

Use architecture appropriate for a Nuxt marketing/product website.

The complexity should be in the **design quality and information architecture**, not unnecessary code.

---

# 45. DARK / LIGHT MODE

Consider whether Tapin's visual identity benefits from:

- Light primary experience
- Dark sections
- Dark hero
- or a complete light/dark toggle

Do not add a theme toggle simply because it is trendy.

Choose the option that produces the strongest product experience.

A hybrid design could work particularly well:

```text
Dark hero
Light product sections
Dark technical/API section
Light content
Dark final CTA
```

But make the final decision based on visual coherence.

---

# 46. DESKTOP EXPERIENCE

On desktop, take advantage of:

- large whitespace
- wide containers
- layered UI
- sophisticated compositions
- horizontal visual storytelling
- subtle background patterns
- product mockups

Avoid the feeling of:

```text
container
card
card
card
card
```

The page should have rhythm.

---

# 47. MOBILE EXPERIENCE

Mobile is not an afterthought.

For every desktop section ask:

> What is the best mobile representation of this idea?

Examples:

Desktop:

```text
three connected shipping providers
```

Mobile:

```text
vertical interactive flow
```

Desktop:

```text
dashboard + floating cards
```

Mobile:

```text
dashboard
↓
tracking card
↓
shipping card
```

---

# 48. CONTENT RULE

Keep the **core business content of Tapin**.

Do not rewrite Tapin into a completely different company.

Preserve:

- product capabilities
- terminology
- services
- value propositions
- integrations
- shipping concepts
- API concepts
- important statistics
- company information
- contact information
- actual claims

But rewrite/restructure wording where necessary to fit the new UX.

The website should feel like:

> **The same Tapin product, presented by a completely new generation of website.**

---

# 49. STATIC CONTENT IS ACCEPTABLE

Do NOT waste time building a CMS.

Use static TypeScript/JSON data.

Example:

```ts
export const features = [
  {
    id: 'shipping',
    title: 'مدیریت ارسال',
    description: '...',
    icon: 'truck'
  }
]
```

The architecture should make CMS integration easy later.

---

# 50. PROJECT SETUP

Start from the empty directory.

Initialize the Nuxt project.

Set up:

- Nuxt
- Vue
- TypeScript
- styling
- fonts
- assets
- components
- layouts
- pages
- data
- SEO
- responsive utilities

Then build iteratively.

---

# 51. DEVELOPMENT PROCESS

Follow this sequence.

## PHASE 1 — DISCOVERY

Before coding:

1. Inspect tapin.ir.
2. Map the current sitemap.
3. Identify important content.
4. Identify important CTAs.
5. Identify existing product capabilities.
6. Identify integrations.
7. Identify actual statistics.
8. Identify actual shipping providers.
9. Identify external links.
10. Determine which pages need to exist in the redesign.

Create a short internal implementation plan.

---

## PHASE 2 — DESIGN SYSTEM

Create:

- typography
- colors
- spacing
- buttons
- cards
- badges
- navigation
- section primitives
- container
- responsive breakpoints

Do this before building the full homepage.

---

## PHASE 3 — HOMEPAGE

Build the homepage from top to bottom.

Order approximately:

```text
Header
↓
Hero
↓
Trust / Stats
↓
How Tapin Works
↓
Product Showcase
↓
Shipping Network
↓
Features
↓
Tracking
↓
Integrations
↓
API / Developers
↓
Use Cases
↓
Testimonials
↓
FAQ
↓
Final CTA
↓
Footer
```

Adjust based on the actual content discovered.

---

## PHASE 4 — SECONDARY PAGES

Build the most important secondary pages.

At minimum:

- Solutions
- Features
- Integrations
- Developers/API
- Pricing
- About
- FAQ
- Contact
- Blog

Do not make every page visually identical.

Each page should have its own storytelling.

---

# 52. PAGE-SPECIFIC DESIGN

### Solutions

Focus on business problems and outcomes.

### Features

Focus on product capabilities.

### Integrations

Focus on ecosystem.

### Developers

Focus on APIs, technical integration, and infrastructure.

### Pricing

Focus on clarity.

### About

Focus on company and trust.

### Blog

Focus on editorial experience.

### Contact

Focus on accessibility and conversion.

---

# 53. MICROCOPY

Buttons should be action-oriented.

Prefer:

```text
شروع کنید
ثبت‌نام در تاپین
مشاهده امکانات
مشاهده راهکارها
مشاهده مستندات API
مشاهده همه یکپارچه‌سازی‌ها
```

Avoid generic:

```text
Learn More
Click Here
Read More
Submit
```

Use Persian throughout the user-facing experience.

---

# 54. ERROR / EMPTY STATES

Even though this is mostly static, reusable components should support:

- empty state
- loading state
- error state

This will make later API integration easier.

---

# 55. TESTING / VALIDATION

After implementation:

Check:

- build succeeds
- no TypeScript errors
- no hydration errors
- no console errors
- all internal links work
- external links work
- mobile navigation works
- FAQ works
- animations don't break mobile
- images don't overflow
- RTL works correctly
- keyboard navigation works
- page metadata exists
- responsive layouts work

Run the production build before finishing.

---

# 56. VISUAL QA

Do not consider the task finished simply because the code compiles.

Actually inspect the rendered website.

Look for:

- awkward spacing
- inconsistent typography
- bad RTL alignment
- weak hierarchy
- excessive cards
- generic sections
- visual repetition
- poor mobile layouts
- broken animations
- elements touching screen edges
- oversized headings
- weak CTA hierarchy

Iterate.

---

# 57. DESIGN QUALITY BAR

The final result should be good enough that if someone sees only the homepage, they should think:

> "This is a serious technology company."

Not:

> "This is a Nuxt starter template."

And definitely not:

> "This is WordPress with a new CSS file."

---

# 58. MOST IMPORTANT DESIGN PRINCIPLE

Do not make every section look like:

```text
[ icon ]

Heading

paragraph

[button]
```

This is the fastest way to make a SaaS website boring.

Create visual variation:

- full-width visual sections
- split layouts
- product mockups
- timelines
- network diagrams
- interactive cards
- statistics
- horizontal storytelling
- dark/light transitions
- large typography
- editorial sections
- technical sections

Every section should have a reason to exist.

---

# 59. BRAND STORY

The website should tell a story:

```text
Online business
      ↓
Too many orders
      ↓
Shipping becomes complicated
      ↓
Multiple carriers
Multiple systems
Tracking
Finance
Labels
Customers
      ↓
             TAPIN
      ↓
One logistics platform
      ↓
Simple operations
      ↓
Better shipping experience
```

This should be reflected in the UX.

---

# 60. FINAL PRODUCT FEEL

The final website should feel like:

**Tapin 2.0**

Not:

**Tapin WordPress → Nuxt migration**

That distinction is critical.

We are rebuilding the experience.

---

# 61. START NOW

You are working inside an empty project folder.

Do the following:

1. Inspect the current Tapin website.
2. Build the content/sitemap map.
3. Decide the new information architecture.
4. Initialize the Nuxt project.
5. Create the design system.
6. Create reusable components.
7. Build the homepage.
8. Build secondary pages.
9. Add static data.
10. Add SEO.
11. Add responsive behavior.
12. Add purposeful animation.
13. Perform visual QA.
14. Fix all issues.
15. Run the production build.
16. Leave the project in a clean, runnable state.

Do not stop after creating a wireframe.

Do not stop after creating only the homepage.

Do not provide only a design concept.

**Actually implement the complete website.**

If information from the existing website is missing, use reasonable static content based on Tapin's actual product rather than blocking the implementation.

When there is a choice between:

> technically easier

and

> significantly better UX

choose the better UX, as long as the implementation remains maintainable.

The goal is a **complete, polished, production-quality Nuxt/Vue redesign of Tapin.ir from zero to 100.**