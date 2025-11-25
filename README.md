# 💰 MoneyMap Finance Tracker

A comprehensive personal finance tracking web application built with React, TypeScript, and modern web technologies.

![MoneyMap](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)
![Vite](https://img.shields.io/badge/Vite-5.0+-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

### 📊 Dashboard

- Real-time financial overview
- Total balance display
- Monthly income and expenses tracking
- Transaction count statistics
- Color-coded stat cards

### 💸 Transaction Management

- Add new income and expense transactions
- Edit existing transactions
- Delete with confirmation
- Rich categorization with icons
- Date selection
- Optional descriptions
- LocalStorage persistence

### 🏷️ Predefined Categories

**Income:** Salary 💰 | Freelance 💼 | Investment 📈

**Expenses:** Food 🍔 | Transport 🚗 | Shopping 🛍️ | Bills 📄 | Entertainment 🎬 | Healthcare 🏥 | Education 📚

### 📋 Transaction History

- Advanced search functionality
- Filter by type (income/expense)
- Filter by category
- Chronological sorting
- Visual transaction cards
- Quick edit and delete actions

### 🎯 Budget Management

- Set monthly budgets per category
- Visual progress bars
- Smart color-coded alerts:
  - 🟢 Green: Under 80% (safe)
  - 🟡 Yellow: 80-100% (caution)
  - 🔴 Red: Over budget (alert)
- Real-time spending tracking
- Budget vs actual comparison

### 📈 Analytics

- Interactive pie chart for category spending
- 6-month income vs expense trend line
- Top 5 expense categories bar chart
- Percentage breakdowns
- Hover tooltips with detailed data

### 🎨 UI/UX

- Clean, modern interface
- Dark/light mode toggle
- Fully responsive (mobile-first)
- Smooth transitions
- Professional color scheme
- Tab-based navigation
- Intuitive design

## 🛠️ Tech Stack

- **Frontend Framework:** React 18+
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** Zustand
- **Charts:** Recharts
- **Icons:** lucide-react
- **Date Handling:** date-fns
- **Storage:** Browser LocalStorage

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Install dependencies**

```bash
npm install
```

2. **Start development server**

```bash
npm run dev
```

3. **Open in browser**

```
http://localhost:5173
```

## 📝 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 💾 Data Persistence

All data is stored locally in your browser using the **LocalStorage API**:

- ✅ Transactions
- ✅ Budgets
- ✅ Categories (customizable)
- ✅ Theme preference (dark/light)

**No backend or database required!** Your data stays private and works offline.

## 🏗️ Project Structure

```
MoneyMap/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui base components
│   │   ├── Dashboard.tsx    # Main dashboard view
│   │   ├── TransactionForm.tsx  # Add/edit transactions
│   │   ├── TransactionList.tsx  # Transaction history
│   │   ├── BudgetManager.tsx    # Budget management
│   │   └── Analytics.tsx    # Charts and insights
│   ├── store/              # Zustand state management
│   ├── types/              # TypeScript definitions
│   ├── utils/              # Helper functions
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎯 Key Features

- **Type Safety:** Full TypeScript support
- **State Management:** Zustand for global state
- **Data Visualization:** Interactive Recharts
- **Responsive Design:** Mobile-first approach
- **Dark Mode:** System preference detection
- **Offline Support:** LocalStorage persistence

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📱 Responsive Design

Optimized for all screen sizes:

- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)

## 🔒 Privacy & Security

- **No data collection** - Everything stays on your device
- **No tracking** - No analytics or third-party scripts
- **No accounts** - No registration required
- **100% offline** - Works without internet after load

## 👨‍💻 Assignment Submission

**For assignment submission, please refer to `PROMPT.md`** which contains:

- The exact prompt used to generate this project
- Complete feature list
- Technical specifications
- Setup instructions

## 📄 License

MIT License - feel free to use this project for learning or personal use.

---

**Made with ❤️ using React, TypeScript, and Vite**

```

```
