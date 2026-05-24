import { Calculator, Category } from "@/types";

export const categories: Category[] = [
  { id: "finance", title: "Finance Calculators", slug: "finance", description: "Loan, mortgage, investment and savings calculators", icon: "💰", count: 6 },
  { id: "health", title: "Health Calculators", slug: "health", description: "BMI, calorie, fitness and health metrics", icon: "❤️", count: 4 },
  { id: "math", title: "Math Calculators", slug: "math", description: "Scientific, percentage and unit conversion tools", icon: "📐", count: 3 },
  { id: "date-time", title: "Date & Time Calculators", slug: "date-time", description: "Age, date difference and time calculators", icon: "📅", count: 2 },
  { id: "crypto", title: "Crypto Calculators", slug: "crypto", description: "Crypto profit, conversion and investment tools", icon: "₿", count: 1 },
  { id: "education", title: "Education Calculators", slug: "education", description: "GPA, grade and academic calculators", icon: "🎓", count: 1 },
  { id: "ai", title: "AI Calculators", slug: "ai", description: "AI token cost and AI-related tools", icon: "🤖", count: 1 },
  { id: "conversion", title: "Unit Converters", slug: "conversion", description: "Length, weight, temperature and more", icon: "🔄", count: 1 },
];

export const calculators: Calculator[] = [
  { id: "bmi", title: "BMI Calculator", description: "Calculate your Body Mass Index and ideal weight range", category: "health", icon: "⚖️", path: "/calculators/bmi", popularity: 100, trending: true, featured: true },
  { id: "age", title: "Age Calculator", description: "Calculate your exact age in years, months, days and more", category: "date-time", icon: "🎂", path: "/calculators/age", popularity: 95, trending: true, featured: true },
  { id: "loan", title: "Loan Calculator", description: "Calculate monthly payments, interest and total loan cost", category: "finance", icon: "🏦", path: "/calculators/loan", popularity: 90, trending: true, featured: true },
  { id: "mortgage", title: "Mortgage Calculator", description: "Estimate your monthly mortgage payments with amortization", category: "finance", icon: "🏠", path: "/calculators/mortgage", popularity: 88, trending: true, featured: true },
  { id: "scientific", title: "Scientific Calculator", description: "Full-featured scientific calculator with advanced functions", category: "math", icon: "🔬", path: "/calculators/scientific", popularity: 85, trending: false, featured: true },
  { id: "percentage", title: "Percentage Calculator", description: "Calculate percentages, increases, decreases and more", category: "math", icon: "📊", path: "/calculators/percentage", popularity: 82, trending: true, featured: true },
  { id: "currency", title: "Currency Converter", description: "Convert between 180+ world currencies with live rates", category: "finance", icon: "💱", path: "/calculators/currency", popularity: 80, trending: true, featured: true },
  { id: "gpa", title: "GPA Calculator", description: "Calculate your Grade Point Average with ease", category: "education", icon: "🎓", path: "/calculators/gpa", popularity: 75, trending: false, featured: false },
  { id: "salary", title: "Salary Calculator", description: "Convert between hourly, daily, weekly, monthly and yearly salary", category: "finance", icon: "💰", path: "/calculators/salary", popularity: 72, trending: false, featured: false },
  { id: "calorie", title: "Calorie Calculator", description: "Calculate your daily calorie needs based on activity level", category: "health", icon: "🔥", path: "/calculators/calorie", popularity: 70, trending: false, featured: false },
  { id: "pregnancy", title: "Pregnancy Calculator", description: "Calculate due date, conception date and pregnancy week", category: "health", icon: "👶", path: "/calculators/pregnancy", popularity: 68, trending: false, featured: false },
  { id: "tax", title: "Tax Calculator", description: "Estimate your tax refund or amount owed", category: "finance", icon: "📋", path: "/calculators/tax", popularity: 65, trending: false, featured: false },
  { id: "date-difference", title: "Date Difference Calculator", description: "Calculate the exact difference between two dates", category: "date-time", icon: "📅", path: "/calculators/date-difference", popularity: 62, trending: false, featured: false },
  { id: "unit-converter", title: "Unit Converter", description: "Convert between units of length, weight, temperature and more", category: "conversion", icon: "🔄", path: "/calculators/unit-converter", popularity: 60, trending: false, featured: false },
  { id: "crypto-profit", title: "Crypto Profit Calculator", description: "Calculate your cryptocurrency investment profit or loss", category: "crypto", icon: "₿", path: "/calculators/crypto-profit", popularity: 78, trending: true, featured: true },
  { id: "emi", title: "EMI Calculator", description: "Calculate Equated Monthly Installments for loans", category: "finance", icon: "📈", path: "/calculators/emi", popularity: 74, trending: false, featured: false },
  { id: "compound-interest", title: "Compound Interest Calculator", description: "See how your money grows with compound interest", category: "finance", icon: "📊", path: "/calculators/compound-interest", popularity: 71, trending: false, featured: false },
  { id: "discount", title: "Discount Calculator", description: "Calculate final price after discount and savings", category: "finance", icon: "🏷️", path: "/calculators/discount", popularity: 67, trending: false, featured: false },
  { id: "tip", title: "Tip Calculator", description: "Calculate tip amount and split bills between people", category: "finance", icon: "💵", path: "/calculators/tip", popularity: 64, trending: false, featured: false },
  { id: "ai-token-cost", title: "AI Token Cost Calculator", description: "Calculate API costs for GPT, Claude, and other AI models", category: "ai", icon: "🤖", path: "/calculators/ai-token-cost", popularity: 76, trending: true, featured: true },
];
