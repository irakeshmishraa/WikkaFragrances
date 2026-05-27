# Wikka Fragrance Solutions - Deployment & Integration Guide

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 16 (App Router) | Server-side rendering, static generation |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Utility-first CSS |
| Animations | Framer Motion | Smooth scroll animations |
| Icons | Lucide React | Consistent icon system |
| Deployment | Vercel (recommended) | Edge CDN, auto-scaling |

## Deployment Options

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```
- Automatic HTTPS
- Edge CDN (fastest in India)
- Preview deployments for every PR
- Built-in analytics

### Option 2: AWS Amplify
```bash
# Connect GitHub repo
# Configure build: npm run build
# Output: .next
```

### Option 3: Docker
```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
RUN npm ci --production
EXPOSE 3000
CMD ["npm", "start"]
```

## Domain Configuration

1. Point `wikkafragrances.com` to deployment platform
2. Configure www redirect
3. Enable HTTPS (auto on Vercel)
4. Set up domain verification for search console

## Environment Variables

```env
# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=919999999999

# Form Integrations
FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxx
GOOGLE_SHEETS_WEBHOOK=https://script.google.com/macros/s/xxxxx/exec

# Email (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=notifications@wikkafragrances.com
SMTP_PASS=xxxxx

# CRM
CRM_API_KEY=xxxxx
CRM_WEBHOOK_URL=https://api.crm.com/webhooks/leads
```

## Integration Architecture

### Form → Lead Pipeline
```
User submits form
  → Client-side validation
  → API Route (/api/leads)
    → Save to Google Sheets (via Apps Script webhook)
    → Send to CRM (HubSpot/Zoho webhook)
    → Send email notification (Nodemailer/SendGrid)
    → Send WhatsApp notification (WhatsApp Business API)
    → Send auto-response email to user
```

### Google Sheets Integration
```javascript
// Google Apps Script (deploy as web app)
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.name,
    data.email,
    data.phone,
    data.company,
    data.industry,
    data.message,
    data.source
  ]);
  return ContentService.createTextOutput("OK");
}
```

### WhatsApp Notification (via WhatsApp Business API / Twilio)
```typescript
// /api/whatsapp-notify.ts
async function sendWhatsAppNotification(lead: Lead) {
  await fetch('https://api.twilio.com/...', {
    method: 'POST',
    body: JSON.stringify({
      to: `whatsapp:+91${ADMIN_NUMBER}`,
      body: `New Lead: ${lead.name} from ${lead.company} - ${lead.industry}`
    })
  });
}
```

### Email Automation
```
Lead submitted → Instant auto-response email
  → 24hr follow-up email (if no reply)
  → 72hr second follow-up
  → Added to monthly newsletter
```

## Performance Optimization

### Current Implementation
- ✅ Static page generation (SSG)
- ✅ Font optimization (next/font)
- ✅ Code splitting (automatic with Next.js)
- ✅ Tree shaking
- ✅ CSS purging (Tailwind)

### Recommended Additions
- [ ] Image optimization with next/image + CDN
- [ ] Lazy loading for below-fold sections
- [ ] Service worker for offline support
- [ ] Resource preloading for critical paths
- [ ] Edge caching rules

### Target Metrics
| Metric | Target |
|--------|--------|
| Lighthouse Performance | 95+ |
| First Contentful Paint | <1.2s |
| Largest Contentful Paint | <2.5s |
| Total Blocking Time | <200ms |
| Cumulative Layout Shift | <0.1 |

## CMS Integration Options

### Option A: Sanity.io (Recommended)
- Real-time preview
- Customizable studio
- Excellent for structured content
- Free tier available
- Best for: Blog, Case Studies, Products

### Option B: Strapi
- Self-hosted
- Full control
- REST + GraphQL APIs
- Best for: Full custom solution

### Option C: Shopify (for E-commerce)
- Headless Shopify via Storefront API
- Cart, checkout, payments handled
- Best for: D2C shop functionality

## Analytics & Tracking

### Google Analytics 4
```typescript
// Track key events
gtag('event', 'demo_form_submit', { industry: 'hotel' });
gtag('event', 'whatsapp_click', { page: '/solutions' });
gtag('event', 'add_to_cart', { product: 'lavender-oil', value: 1299 });
```

### Key Events to Track
- Demo form submissions
- Contact form submissions
- WhatsApp button clicks
- Product add-to-cart
- Newsletter signups
- Page scroll depth
- Time on page
- Exit intent popup interactions

## Security

- ✅ No sensitive data in client-side code
- ✅ Environment variables for secrets
- ✅ Form spam protection (honeypot + rate limiting)
- ✅ HTTPS enforced
- [ ] Add reCAPTCHA v3 to forms
- [ ] Rate limiting on API routes
- [ ] CSP headers
- [ ] Input sanitization

## Go-Live Checklist

- [ ] Domain DNS configured
- [ ] SSL certificate active
- [ ] All environment variables set
- [ ] Google Analytics configured
- [ ] Google Search Console verified
- [ ] Sitemap submitted to GSC
- [ ] Social media meta tags verified
- [ ] Forms tested end-to-end
- [ ] WhatsApp integration tested
- [ ] Mobile responsiveness verified
- [ ] Page speed optimized (Lighthouse 90+)
- [ ] 404 page configured
- [ ] Redirect rules for old URLs
- [ ] Backup/monitoring configured
