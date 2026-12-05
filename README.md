# Techno Services Pvt. Ltd. & Techno Cables Pvt. Ltd.

Corporate MERN Stack web application for **Techno Services Private Limited** (Est. 1999) and **Techno Cables Private Limited** (Est. 1986), modeled with an enterprise Tech Mahindra-inspired design system.

## Tech Stack
- **MongoDB + Mongoose**: Stores Security Solutions (`7` modules), Strategic Clients (`18` organizations), Techno Cables Catalog (`5` product lines), and Contact Inquiries.
- **Express.js + Node.js**: REST API (`/api/solutions`, `/api/clients`, `/api/cables`, `/api/search`, `/api/inquiries`), division-based email routing via `nodemailer`, and static serving for `/images` and the React production build.
- **React + Vite**: Responsive multi-page SPA (`/`, `/solutions`, `/cables`, `/clients`, `/about`, `/contact`) with interactive capability tabs, cable spec tables, sector filters, and photo placeholder slots.

## Quick Start

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```
2. **Configure environment variables (optional)**:
   Copy `server/.env.example` to `server/.env` and configure `MONGODB_URI` and SMTP credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) for automatic background email delivery.
   - Requests for **Techno Services** route to `info@technoindia.com` / `victor@technoindia.com`.
   - Requests for **Techno Cables** route to `nshankar@technocables.com` / `genl@technocables.com`.
3. **Build the React frontend & start the server**:
   ```bash
   npm run build
   npm start
   ```
   Open `http://127.0.0.1:5000`.

## Adding Photos & Logos
Place your image files into `images/` (and `images/clients/`) matching the filenames listed in [`images/PHOTO-GUIDE.md`](images/PHOTO-GUIDE.md). Each placeholder slot automatically renders the corresponding image once added.
