# FinDash - Modern Financial Dashboard 📊

FinDash is a premium, responsive, and interactive financial dashboard web application built with modern React patterns. It allows users to track their expenses, visualize spending habits across categories, observe income trends, and gracefully manage simulated transactions.


## 🚀 Overview of Approach

The project focuses on generating a completely **client-forward** immersive experience utilizing the newest specifications of React 19 and Next.js App Router.

- **Architecture:** The application relies on a global, self-contained Context API provider (`DashboardContext.tsx`) that behaves as a mock backend. It bootstraps realistic randomized transaction data securely pinned to `localStorage` to ensure persistence across page reloads.
- **Role-Based Access Control (RBAC):** UI features conditionally map to the authenticated role. The context state holds an interceptable mechanism so changing the role to "Admin" requires dummy authentication. 
- **Design System:** We avoided standard, rigid default components in favor of a heavily customized Tailwind CSS v4 design layer focusing heavily on dynamic fluid layouts, *glassmorphism*, deep layered shadows, and responsive grid layouts. The framework guarantees that the layout operates beautifully on 320px screens up to 4K monitors.

## 🛠️ Technology Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router format)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix & Base-UI implementations)
- **Data Visualization:** [Recharts](https://recharts.org/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Utility:** Date-fns (time formatting), Lucide-React (icons), Sonner (Toasts)
- **Typography:** Custom global injections of standard *Poppins* 

## ✨ Key Features

- **Dashboard Overview:** Displays aggregated logic representing overall Total Balance, Total Income, Total Expenses, and Net Savings Rate dynamically computed off transaction history.
- **Time-Based Visualization:** A 6-month tracking Bar Chart displaying the ratio of Income to Expenses over historically aggregated months.
- **Categorical Insights:** A responsive Donut Pie-Chart mapping data strictly across the Top 5 unique spending categories (e.g., Housing, Entertainment).
- **Transactions Engine:**
   - Detailed tabular data with visual positive/negative currency indicators.
   - Built-in live search capability across titles and categories.
   - Full Type filtering (Income vs. Expense parameters).
   - Fluid frontend Pagination mechanism.
- **Smart Data Insights:** An automated AI-simulation card that parses data to render human-readable insights (e.g. *“Your spending this month is 24% higher than last month.”*).
- **Simulated RBAC:** Secure intercept authentication modal when attempting an `Admin` login, blocking/granting permissions directly mapping to UI components (Admins can delete, Viewers cannot).
- **Smooth Aesthetics:** Staggered scroll animations applied using Framer-motion, fully integrated global Dark Mode compatibility, and subtle micro-interactions across panels.

---

## ⚙️ Setup Instructions

### 1. Requirements
Ensure you are running **Node.js (v18.17 or higher)**.

### 2. Installation
Clone the repository, navigate into the project root, and install the required dependencies using NPM.

```bash
git clone https://github.com/TanmayKalra09/zorvyn-assignment-Tanmay-Kalra.git
cd zorvyn-assignment-Tanmay-Kalra
npm install
```

### 3. Start the Development Server
Bring the service up on your localhost. Next.js will compile the components.

```bash
npm run dev
```

Open [http://localhost:3000]
