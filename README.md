# Event Planner

A React and JavaScript event-registration demo with dynamic ticket pricing, form validation, QR ticket generation, PDF export, and venue maps.

**Live demo:** https://event-planner-navy.vercel.app

## Features

- Multi-step ticket selection, attendee intake, and confirmation workflow
- Real-time pricing and order summaries
- Client-side validation for required attendee details
- QR code generation for tickets
- Client-side PDF ticket rendering with jsPDF
- Interactive venue/location map display
- Responsive Bootstrap interface

## Try it

1. Select **Register Now** and choose a ticket quantity.
2. Enter fictional attendee details and complete the registration flow.
3. On the confirmation page, use **Print My Ticket(s) Now** to generate a PDF containing a QR code.

This is a client-side demo: it does not submit a registration to an organizer or email tickets.

## Tech Stack

- React 18
- JavaScript
- React Router
- Bootstrap and React Bootstrap
- React Hook Form
- jsPDF and jsPDF AutoTable
- QRCode
- Google Maps API
- Vercel

## Run Locally

Node.js 20 or later is required.
The development server overrides its transitive `websocket-driver` dependency
to a patched version.

```bash
npm install
npm start
```

The development server opens at `http://localhost:3000/`.
