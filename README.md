# ⚖️ Kanyi J. & Company Advocates — Digital Legal Experience

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Georgia&weight=600&size=25&pause=1200&color=C9A86A&center=true&vCenter=true&width=850&lines=Kanyi+J.+%26+Company+Advocates;Trusted+Legal+Representation;Professional+Service.+Accessible+Legal+Guidance." alt="Kanyi Advocates animated introduction" />
</p>

<p align="center">
  **A modern digital presence for a distinguished legal practice in Mombasa, Kenya.**
  <br/>
  A responsive, conversion-focused law firm website designed to make legal services easier to discover, understand, and access.
</p>

<p align="center">
  <a href="https://kanyij-advocates.co.ke/">
    <img src="https://img.shields.io/badge/🌐_Visit_Website-Kanyi_Advocates-C9A86A?style=for-the-badge&labelColor=171717" alt="Visit Kanyi Advocates" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-App_Router-000000?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-Strict_Typing-3178C6?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?style=for-the-badge&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Firebase-App_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Design-Premium_Editorial-C9A86A?style=flat-square" />
  <img src="https://img.shields.io/badge/Analytics-Consent_Based-2E8B57?style=flat-square" />
  <img src="https://img.shields.io/badge/Experience-Fully_Responsive-blue?style=flat-square" />
</p>

---

## ✨ Overview

The **Kanyi J. & Company Advocates website** is a modern digital experience developed to strengthen the firm's online presence, communicate its legal capabilities, and make it easier for prospective and existing clients to access legal services.

Rather than functioning as a conventional law firm brochure, the platform combines professional firm presentation with structured legal-service discovery, contextual enquiries, office-specific information, and carefully designed conversion pathways.

The experience is built around three principles:

- ⚖️ **Professional credibility:** Present the firm's history, advocates, legal capabilities, and office information with clarity.
- 🧭 **Accessible legal discovery:** Help visitors identify relevant legal services through searchable practice areas and plain-language information.
- 💬 **Meaningful client engagement:** Connect visitors to appropriate enquiry and consultation pathways without creating misleading appointment confirmations.

**Live website:** [kanyij-advocates.co.ke](https://kanyij-advocates.co.ke/)

## 🌟 Core Features

### ⚖️ Firm Profile & Professional Presentation

A structured presentation of the law firm's identity and capabilities.

- Firm history and background.
- Attorney profiles.
- Legal practice areas.
- Office information.
- Professional editorial presentation.

### 🔎 Legal Service Finder

A searchable service-discovery experience designed to help prospective clients navigate the firm's legal capabilities.

- Searchable practice-area discovery.
- Direct access to relevant service information.
- Contextual enquiry options.
- Clear pathways from legal-service discovery to contact.

### 📚 Dedicated Practice-Area Pages

Nine populated legal-service pages provide more detailed information about the firm's areas of practice.

Each page incorporates:

- Plain-language service explanations.
- Relevant legal matters.
- First-enquiry guidance.
- Contextual contact actions.
- Relevant service-specific enquiry pathways.

The objective is to help visitors understand which services may be relevant before initiating contact with the firm.

### 📅 Consultation Requests

A structured consultation-request experience allows visitors to provide relevant information before the firm reviews their enquiry.

Supported details include:

- Requested legal service.
- Preferred office.
- Optional preferred date.
- Optional preferred time.

<badge color="warning">Important</badge>

Consultation requests are submitted for review by the firm. They are not automatically confirmed appointments.

### 💬 Contextual WhatsApp Enquiries

WhatsApp contact pathways preserve useful enquiry context.

Where applicable, enquiry messages can include:

- Selected legal service.
- Preferred office.
- Website section that initiated the contact.

This helps the firm understand the visitor's intended enquiry before responding.

### 📍 Office Profiles & Location Discovery

Dedicated office pages provide location-specific information for:

| Office | Location |
|---|---|
| 🏢 Mombasa | Mombasa, Kenya |
| 📍 Kilifi | Kilifi, Kenya |
| 📍 Malindi | Malindi, Kenya |

Each office experience includes:

- Location-specific introductions.
- Published contact information.
- Directions and location access.
- Links to the firm's other offices.

### 📰 Legal Insights & FAQs

An information experience designed to improve legal-service understanding and support organic discovery.

- Six firm-information articles based on the existing website.
- Individual article pages.
- Ten plain-language frequently asked questions.
- Structured navigation between related information.

Legal updates and legal guidance remain subject to advocate review before publication.

### 📊 Privacy-First Analytics

The website incorporates conversion tracking while respecting visitor consent.

Tracked interaction categories include:

- Legal-service discovery.
- Consultation requests.
- Contact actions.

The analytics implementation follows these principles:

- Google Analytics 4 loads only after visitor consent.
- Google Tag Manager is used for tag management.
- Enquiry contents and contact details are not sent to analytics.
- Conversion events are designed around interaction measurement rather than collecting private enquiry information.

### 🔍 Search Engine Visibility

The website includes foundational technical SEO features:

- Page-specific metadata.
- Canonical URLs.
- XML sitemap.
- Robots rules.
- Firm structured data.

These support search-engine discovery and help search engines understand the firm's website structure.

### 🌗 Responsive Design & Accessibility

The experience supports:

- Mobile, tablet, and desktop layouts.
- Light and dark themes.
- Motion-led interactions.
- Reduced-motion preferences.
- Responsive navigation and contact pathways.

### 🔐 Existing Client Portal

The existing client portal link is retained.

Portal functionality is outside the scope of the current website uplift and remains part of the existing external client-portal experience.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and App Router |
| React | Component-based interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| ShadCN UI | Reusable interface components |
| Framer Motion | Animations and transitions |
| Lucide React | Iconography |
| Google Tag Manager | Analytics tag management |
| Google Analytics 4 | Consent-based visitor analytics |
| PHP | Existing enquiry-delivery endpoint |
| Firebase App Hosting | Application deployment |

## 🏗️ Application Architecture

The project follows a modern Next.js App Router architecture with reusable components and structured business information.

The implementation is organised around several responsibilities:

- **Application layer:** Routes, layouts, metadata, and page rendering.
- **Component layer:** Reusable interface components and interactions.
- **Layout layer:** Shared navigation, header, and footer.
- **Section layer:** Homepage content and client-acquisition experiences.
- **Analytics layer:** Provider-neutral conversion event tracking.
- **Data layer:** Canonical firm information, analytics utilities, and shared application data.
- **Integration layer:** Existing PHP contact endpoint for enquiry delivery.

### Project Structure

```text
.
├── public/
│   ├── images/                 # Public imagery and assets
│   ├── fonts/                  # Font assets, where applicable
│   └── contact.php             # PHP enquiry endpoint
│
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root application layout
│   │   ├── page.tsx            # Homepage
│   │   └── ...                 # Service, office and article routes
│   │
│   ├── components/
│   │   ├── layout/             # Header and footer
│   │   ├── sections/           # Homepage and acquisition features
│   │   ├── analytics/          # Conversion event tracking
│   │   └── ui/                 # ShadCN UI components
│   │
│   └── lib/
│       └── ...                 # Firm data, analytics and utilities
│
└── ...
```

*This is a conceptual representation of the documented project areas, not an exhaustive directory listing.*

## 🚀 Getting Started

### Prerequisites

Ensure your development environment includes:

- Node.js 20.9 or newer.
- npm or Yarn.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create the local environment file:

```bash
cp .env.example .env.local
```

Configure the canonical production site origin:

```env
NEXT_PUBLIC_SITE_URL=https://kanyij-advocates.co.ke
```

The supplied Google Tag Manager container is:

```env
NEXT_PUBLIC_GTM_ID=GTM-NDH9BMFV
```

The container ID can be overridden through the environment variable where required.

Configure the firm's GA4 Measurement ID inside Google Tag Manager.

**Analytics consent:** GA4 remains disabled until a visitor opts in.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser.

## 📬 Enquiry Delivery Integration

The website retains the firm's existing PHP contact endpoint as its primary enquiry-delivery integration.

The updated endpoint is maintained at:

```text
public/contact.php
```

### Production deployment requirement

The updated `public/contact.php` must also be deployed to the form subdomain host:

```text
form.kanyij-advocates.co.ke/contact.php
```

This is necessary for the consultation-request fields to be processed correctly in production.

The frontend deployment alone does not update the separately hosted PHP endpoint.

Before releasing changes affecting enquiries, verify:

- The PHP endpoint is deployed.
- The frontend submits to the correct endpoint.
- Consultation-request fields are processed correctly.
- Validation and error handling work.
- Enquiry delivery reaches the intended firm contact channel.

## 🔐 Privacy & Analytics Architecture

Privacy is a core consideration in the website's conversion implementation.

The analytics architecture separates visitor interaction measurement from private enquiry information.

### Analytics principles

1. Obtain visitor consent before optional GA4 analytics loads.
2. Use Google Tag Manager for controlled analytics configuration.
3. Track meaningful conversion interactions.
4. Exclude enquiry contents and personal contact details from analytics payloads.
5. Preserve a functional contact experience independently of optional analytics consent.

This ensures that visitors can access the firm's legal services and enquiry pathways without being required to opt into analytics.

## 🔎 SEO & Search Visibility

The website includes technical SEO foundations designed to support organic search discovery.

Key implementation areas:

- Unique page metadata.
- Canonical URL configuration.
- XML sitemap generation.
- Robots directives.
- Firm structured data.
- Dedicated legal-service pages.
- Individual office and information pages.

Search visibility should be maintained through accurate legal content, consistent business information, and regular technical verification.

## 🧪 Development & Quality Assurance

Run the available project checks before submitting changes.

**Type checking**

```bash
npm run typecheck
```

**Production build**

```bash
npm run build
```

### Release readiness checklist

- [ ] TypeScript checks pass.
- [ ] Production build completes successfully.
- [ ] Homepage and internal routes render correctly.
- [ ] All nine practice-area pages are accessible.
- [ ] Legal Service Finder works correctly.
- [ ] Consultation requests submit correctly.
- [ ] WhatsApp contextual messages contain the expected information.
- [ ] Mombasa, Kilifi, and Malindi office pages work.
- [ ] Articles and FAQs are accessible.
- [ ] Light and dark themes render correctly.
- [ ] Reduced-motion preferences are respected.
- [ ] Mobile and tablet layouts are verified.
- [ ] Consent-based analytics behaves correctly.
- [ ] No enquiry contents or contact details leak into analytics.
- [ ] Sitemap, canonical URLs, and metadata are verified.
- [ ] Updated PHP endpoint is deployed and tested separately.
- [ ] Existing client portal link remains functional.

## 🌍 Deployment

The project targets **Next.js server deployment through Firebase App Hosting**.

It is not configured as a static export.

### Production release workflow

1. Install dependencies.
2. Configure the production environment.
3. Verify canonical site URL and GTM configuration.
4. Run TypeScript checks.
5. Generate and verify the production build.
6. Deploy through Firebase App Hosting.
7. Deploy the updated PHP endpoint separately to the form subdomain host.
8. Verify consultation requests and contact pathways.
9. Test analytics consent and production navigation.
10. Perform final responsive and functional checks.

## 🧭 Project Philosophy

A law firm's website should do more than look professional.

It should make legal services easier to understand, help prospective clients identify relevant areas of practice, and create clear, trustworthy pathways to professional assistance.

This project is built around five principles:

- ⚖️ **Credibility:** Reflect the professionalism and identity of the legal practice.
- 🧭 **Clarity:** Make legal information easier to navigate and understand.
- 💬 **Accessibility:** Reduce friction when initiating contact with the firm.
- 🔐 **Privacy:** Respect visitor consent and protect enquiry information.
- 📈 **Conversion:** Connect relevant legal information to meaningful client enquiries.

The result is a digital experience designed to support the firm's relationship with both existing and prospective clients.

## 🤝 Built & Maintained by Hempon Group

This website was developed by **[Hempon Group](https://hempongroup.co.ke/)** as part of its digital experience and web engineering work.

### Explore

- ⚖️ **[Kanyi J. & Company Advocates](https://kanyij-advocates.co.ke/)**
- 🏢 **[Hempon Group](https://hempongroup.co.ke/)**
- 💼 **[Hempon Portfolio](https://portfolio.hempongroup.co.ke/)**

---

<p align="center">
  <strong>KANYI J. & COMPANY ADVOCATES</strong>
  <br/>
  <sub>Professional Legal Services. Accessible Digital Experiences.</sub>
  <br/><br/>
  Designed & Developed by <a href="https://hempongroup.co.ke/">Hempon Group</a>.
</p>

<p align="center">
  <sub>© Kanyi J. & Company Advocates. All rights reserved.</sub>
</p>
