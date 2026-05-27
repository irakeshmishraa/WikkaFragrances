# Wikka Fragrance Solutions - CRM & Automation Workflows

## Lead Management Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     LEAD SOURCES                             │
├─────────────┬──────────────┬──────────────┬────────────────┤
│ Demo Form   │ Contact Form │ WhatsApp     │ Shop Orders    │
│ Franchise   │ Newsletter   │ Phone Calls  │ Chat Widget    │
└──────┬──────┴──────┬───────┴──────┬───────┴───────┬────────┘
       │             │              │               │
       ▼             ▼              ▼               ▼
┌─────────────────────────────────────────────────────────────┐
│                    API ROUTES (Next.js)                       │
│  /api/leads/demo  /api/leads/contact  /api/leads/franchise   │
└──────────────────────────┬──────────────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Google Sheets│  │   CRM        │  │   Email      │
│ (Backup DB)  │  │ (HubSpot/   │  │ (SendGrid/   │
│              │  │  Zoho)       │  │  Nodemailer)  │
└──────────────┘  └──────────────┘  └──────────────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ WhatsApp     │  │ Auto-Response│  │  Admin       │
│ Notification │  │ Email        │  │  Dashboard   │
└──────────────┘  └──────────────┘  └──────────────┘
```

## Google Sheets Integration

### Setup
1. Create Google Sheet with columns:
   - Timestamp, Name, Email, Phone, Company, Industry, City, Message, Source, Status

2. Deploy Google Apps Script as web app:
```javascript
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  
  try {
    const sheet = SpreadsheetApp.openById('SHEET_ID').getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.company || '',
      data.industry || '',
      data.city || '',
      data.message || '',
      data.source || 'website',
      'New'
    ]);
    
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

3. Next.js API route:
```typescript
// /api/leads/route.ts
export async function POST(request: Request) {
  const data = await request.json();
  
  // Save to Google Sheets
  await fetch(process.env.GOOGLE_SHEETS_WEBHOOK!, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  // Send to CRM
  await sendToCRM(data);
  
  // Send notifications
  await Promise.all([
    sendEmailNotification(data),
    sendWhatsAppNotification(data),
    sendAutoResponse(data),
  ]);
  
  return Response.json({ success: true });
}
```

## Email Automation Flows

### Flow 1: Demo Request Auto-Response
```
Trigger: Demo form submission
Delay: Immediate

Subject: "Your Fragrance Consultation is Confirmed - Wikka"
Body:
  - Thank you message
  - What to expect
  - Consultant will contact within 24hrs
  - Quick links to case studies
  - WhatsApp direct link
```

### Flow 2: Lead Nurture Sequence
```
Trigger: Any B2B lead (no conversion in 7 days)

Day 1: Welcome + Brand introduction
Day 3: Industry-specific case study
Day 7: "5 Benefits of Scent Marketing" guide
Day 14: Exclusive consultation offer
Day 30: Monthly newsletter enrollment
```

### Flow 3: D2C Welcome Series
```
Trigger: First purchase or newsletter signup

Immediate: Welcome + 10% off first order (WELCOME10)
Day 2: Brand story + founder message
Day 5: Product usage tips + care guide
Day 10: Review request
Day 15: Loyalty program introduction
Day 30: Subscription offer (15% recurring discount)
```

### Flow 4: Cart Abandonment
```
Trigger: Cart abandoned (items in cart, no purchase)

1 hour: "Did you forget something?" (show cart items)
24 hours: "Your items are selling fast" (scarcity)
72 hours: "Here's 5% off to complete your order"
7 days: Final reminder (last chance messaging)
```

## WhatsApp Automation

### Business API Setup (via Twilio/WATI)
```typescript
async function sendWhatsAppMessage(to: string, template: string, vars: string[]) {
  await fetch('https://api.twilio.com/2010-04-01/Accounts/{SID}/Messages.json', {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${SID}:${TOKEN}`).toString('base64')}` },
    body: new URLSearchParams({
      To: `whatsapp:+${to}`,
      From: `whatsapp:+${WIKKA_WHATSAPP}`,
      ContentSid: template,
      ContentVariables: JSON.stringify(vars),
    }),
  });
}
```

### Templates
1. **Lead Confirmation**: "Hi {name}, thanks for your interest in Wikka. Our team will contact you within 24 hours."
2. **Admin Alert**: "New lead: {name} | {company} | {industry} | {phone}"
3. **Order Confirmation**: "Your Wikka order #{id} is confirmed! Track: {link}"
4. **Delivery Update**: "Your Wikka order is out for delivery today!"

## Zapier/Make.com Workflows

### Workflow 1: Form → Multi-destination
```
Trigger: Webhook (form submission)
Actions:
  1. Create Google Sheets row
  2. Create HubSpot/Zoho contact
  3. Send Slack notification to sales team
  4. Send email via SendGrid
  5. Add to Mailchimp list
```

### Workflow 2: New Order → Notifications
```
Trigger: Shopify/WooCommerce new order
Actions:
  1. Update Google Sheet (orders)
  2. Send order confirmation email
  3. Send WhatsApp order confirmation
  4. Create support ticket (for follow-up)
  5. Update CRM deal stage
```

### Workflow 3: Review Request
```
Trigger: Order delivered (7 days after)
Actions:
  1. Send review request email
  2. If no response (3 days) → WhatsApp reminder
  3. If review posted → Send thank you + discount code
```

## Customer Support System

### Ticket Flow
```
Customer submits ticket
  → Auto-generate ticket ID (WKK-XXXXX)
  → Send confirmation email with ticket ID
  → Route to appropriate team:
    - Order issues → Operations
    - Product inquiry → Sales
    - Service complaint → Account Manager
    - Technical → Support Team
  → SLA timer starts (24hr response)
  → Resolution → Customer satisfaction survey
```

### Escalation Rules
- No response in 24hrs → Escalate to manager
- Priority issues (order stuck) → Immediate WhatsApp to ops
- Repeat complaints → Flag for account review

## Admin Dashboard Requirements

### Views Needed
1. **Lead Dashboard**: New leads, status, source, industry breakdown
2. **Sales Pipeline**: Demo scheduled → Proposal sent → Negotiation → Closed
3. **Order Management**: Pending, processing, shipped, delivered
4. **Support Tickets**: Open, in-progress, resolved, SLA compliance
5. **Analytics**: Traffic, conversions, revenue, top pages

### Recommended Tools
- **CRM**: HubSpot Free / Zoho CRM
- **Support**: Freshdesk / Zendesk
- **Analytics**: Google Analytics 4 + Looker Studio
- **Email**: SendGrid / Mailchimp
- **WhatsApp**: WATI / Twilio

## Implementation Priority

| Phase | Timeline | Deliverables |
|-------|----------|--------------|
| Phase 1 | Week 1-2 | Google Sheets + Email notifications + Auto-response |
| Phase 2 | Week 3-4 | WhatsApp integration + CRM setup |
| Phase 3 | Week 5-6 | Cart abandonment + Lead nurture emails |
| Phase 4 | Week 7-8 | Support ticket system + Dashboard |
| Phase 5 | Ongoing | A/B testing + Optimization |
