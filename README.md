# 🎓 VIP Coaching Classes – Official Website

**"The Season of Failure is the Best Time to Sow Seeds of Success"**

A premium, fully responsive website for **VIP Coaching Classes, Butibori, Nagpur** built with React.js + Tailwind CSS. All content, faculty, results, and images are real and pre-filled.

---

## 🚀 Quick Start (5 Minutes)

### Step 1 – Install Node.js (if not already)
Download from: https://nodejs.org (choose LTS version)

### Step 2 – Open Terminal in the project folder
```bash
cd vip-coaching
```

### Step 3 – Install dependencies
```bash
npm install
```

### Step 4 – Start development server
```bash
npm run dev
```

### Step 5 – Open in browser
```
http://localhost:5173
```

---

## 🏗️ Build for Production (Deploy Online)

```bash
npm run build
```
Output goes to `/dist` folder. Upload this folder to any hosting.

---

## 📁 Project Structure

```
vip-coaching/
├── index.html                    # SEO-optimized HTML entry
├── package.json                  # Project dependencies
├── vite.config.js                # Build config
├── tailwind.config.js            # Custom colors (red/navy/gold theme)
├── postcss.config.js
├── public/
│   └── images/                   # All 10 real classroom/result photos
│       ├── img.jpeg              # VIP brochure / poster
│       ├── img1.jpeg             # Smart board class – Biology
│       ├── img2.jpeg             # Chemistry / Physics class
│       ├── img3.jpeg             # Sanjay Sir – Chemistry board
│       ├── img4.jpeg             # Dhiraj Sir – Biology class
│       ├── img5.jpeg             # Science class students
│       ├── img6.jpeg             # VIP Coaching office
│       ├── img7.jpeg             # Students studying (test)
│       ├── img8.jpeg             # Smart board anatomy class
│       ├── img9.jpeg             # Result banner 2025
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root – assembles all sections
    ├── index.css                 # Global styles, animations
    ├── hooks/
    │   └── useScrollReveal.js    # Scroll animation hook
    └── components/
        ├── Navbar.jsx            # Sticky nav with mobile menu + VIP logo
        ├── Hero.jsx              # Hero with classroom image, badges, CTAs
        ├── About.jsx             # Salient features (8 cards) + smart board photo
        ├── Faculty.jsx           # 6 real faculty cards with real photos
        ├── Courses.jsx           # 3 real course cards (Foundation/JEE-NEET/GenSci)
        ├── Results.jsx           # Real 2024 & 2025 toppers with year tab toggle
        ├── Gallery.jsx           # 8-photo gallery with lightbox + filter tabs
        ├── Testimonials.jsx      # Auto-play carousel with real student names
        ├── AdmissionForm.jsx     # Enrollment form with real contact numbers
        ├── WhatsAppCTA.jsx       # WhatsApp + Call CTA section
        ├── Contact.jsx           # Address, 3 phones, email, map + office photo
        ├── Footer.jsx            # Links, social icons, copyright
        └── FloatingButtons.jsx   # WhatsApp FAB + scroll top + mobile sticky bar
```

---

## ✅ What's Pre-Filled (Real VIP Data)

| Data | Value |
|---|---|
| Institute Name | VIP Coaching Classes |
| Tagline | "The Season of Failure is the Best Time to Sow Seeds of Success" |
| Address | IRA Square, Vaibhav Complex-2, Block 31, Butibori, Nagpur |
| Phone 1 | 95956 40005 |
| Phone 2 | 97304 78980 |
| Phone 3 | 98232 31161 |
| WhatsApp | 98232 31161 |
| Email 1 | subodhganvir9595@gmail.com |
| Email 2 | dhirajkuttarmare3@gmail.com |

### Faculty (All Real)
| Faculty | Subject | Experience |
|---|---|---|
| Dhiraj Kuttarmare Sir | Biology (Director) | 11+ Years |
| Sanjay Mhaiske Sir | Mathematics | 30+ Years |
| Sneha Bansod Mam | Physics (11–12) | 9+ Years |
| Bhudevi Parse Mam | Chemistry | 8+ Years |
| Madhu Mam | Physics & Chemistry (8–10) | 7+ Years |
| Sudha Mam | Mathematics (8–10) | 7+ Years |

### Results (All Real from Banners)
- **2025 HSC:** Nukul Bodekar 87.17%, Trisha Mhaiskey 94%, Sujal Tidke 87.33%...
- **2025 SSC:** Rohini Deshmukh 85.60%, Dipali Gahane 85.40%, Rutuja Dekate 87%...
- **2024 HSC:** Nukul Bodekar 87.17%, Ruchita Sawarkar 73.60%, Riya Kumbhare 72.83%...

---

## 🌐 Free Deployment Options

### Option 1 – Netlify (Easiest)
1. Run `npm run build`
2. Go to https://netlify.com/drop
3. Drag the `/dist` folder → Live in 60 seconds!

### Option 2 – Vercel
```bash
npm install -g vercel
vercel --prod
```

### Option 3 – GitHub Pages / cPanel
Upload contents of `/dist` to your hosting's `public_html` folder.

---

## 📲 Update WhatsApp Number
Search and replace `919823231161` with your number across all component files.

---

Built with ❤️ for VIP Coaching Classes, Butibori, Nagpur.
React + Vite + Tailwind CSS
