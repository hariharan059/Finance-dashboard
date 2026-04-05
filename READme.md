A sleek, lightweight React-based financial tracking dashboard. This application allows users to monitor their income, expenses, and overall balance with real-time filtering and role-based access control.

Features:-
Financial Overview: Instant calculation of Total Balance, Income, and Expenses.

Role-Based UI: Toggle between Viewer and Admin modes. Admins gain access to transaction entry tools.

Dynamic Filtering: Filter transactions by type (Income/Expense) on the fly.

Visual Analytics: Interactive "Balance Trend" line chart powered by Recharts.

Smart Insights: Automatically identifies top spending categories and provides high-level financial summaries.

Responsive Design: Built with Bootstrap 5 for a mobile-friendly, professional interface.

Tech Stack:-
Framework: React.js

Styling: Bootstrap 5

Charting: Recharts

State Management: React Hooks (useState, useMemo)

Project Structure:-
The code follows a modular structure to ensure maintainability:

App.jsx - The core container managing state and layout logic.

StatCard.jsx - A reusable component for the top-level metric cards (Income, Expense, Balance).

Data Handling: Uses useMemo for heavy lifting (calculating totals and top categories) to ensure smooth performance even as transaction lists grow.

Usage:-
Switching Roles: Use the dropdown in the header to switch to "Admin." This will reveal the "Add Transaction" button.

Filtering: Use the transaction table filter to isolate specific cash flows.

Charts: Hover over the "Balance Trend" chart to see specific data points for each week.
