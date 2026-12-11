
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Get all daily expenses
export const getExpenses = async () => {
  const res = await fetch(`${API_URL}/expenses`);

  if (!res.ok) {
    throw new Error("Failed to fetch expenses");
  }

  return res.json();
};

// Add daily expense
export const addExpense = async (data: object) => {
  const res = await fetch(`${API_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to add expense");
  }

  return res.json();
};

// Get monthly report
export const getMonthlyReport = async (
  month: number,
  year: number
) => {
  const res = await fetch(
    `${API_URL}/expenses/monthly?month=${month}&year=${year}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch monthly report");
  }

  return res.json();
};
