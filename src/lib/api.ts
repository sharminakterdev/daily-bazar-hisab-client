const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const getExpenses = async () => {
  const res = await fetch(`${API_URL}/expenses`);

  if (!res.ok) {
    throw new Error("Failed to fetch expenses");
  }

  return res.json();
};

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