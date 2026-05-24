# TransCalc - Free Online Calculator Platform

A modern, professional calculator website inspired by Calculator.net with 20+ free online calculators.

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Deployment:** Vercel (frontend), Render (backend)

## Features

- 20+ free online calculators
- Dark/light mode
- Search functionality
- Favorites system
- Mobile responsive
- SEO optimized
- PWA support
- Blog system
- Admin dashboard

## Calculators

1. BMI Calculator
2. Age Calculator
3. Loan Calculator
4. Mortgage Calculator
5. Scientific Calculator
6. Percentage Calculator
7. Currency Converter
8. GPA Calculator
9. Salary Calculator
10. Calorie Calculator
11. Pregnancy Calculator
12. Tax Calculator
13. Date Difference Calculator
14. Unit Converter
15. Crypto Profit Calculator
16. EMI Calculator
17. Compound Interest Calculator
18. Discount Calculator
19. Tip Calculator
20. AI Token Cost Calculator

## Getting Started

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

## Environment Variables

Create `.env` in the server directory:
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/transcalc
JWT_SECRET=your-secret-key
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

## Deployment

### Frontend (Vercel)
```bash
cd client
vercel --prod
```

### Backend (Render)
1. Push server code to GitHub
2. Create new Web Service on Render
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables

## SEO

- Dynamic metadata for all pages
- Auto-generated sitemap.xml
- robots.txt
- Open Graph tags
- Schema markup ready
- Fast Core Web Vitals

## License

MIT
