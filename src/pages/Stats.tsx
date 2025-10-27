import React, { useEffect, useState } from "react";
import { IonPage, IonContent } from "@ionic/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "income" | "expense";
}

const Stats: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    if (saved) {
      const parsed = JSON.parse(saved);
      setTransactions(parsed);
      const inc = parsed
        .filter((t: Transaction) => t.type === "income")
        .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
      const exp = parsed
        .filter((t: Transaction) => t.type === "expense")
        .reduce((sum: number, t: Transaction) => sum + t.amount, 0);
      setIncome(inc);
      setExpense(exp);
    }
  }, []);

  const data = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expense },
  ];

  return (
    <IonPage>
      <IonContent
        className="ion-padding"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#eaf3fc",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            width: "90%",
            maxWidth: "450px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
              fontWeight: 600,
              marginBottom: "20px",
            }}
          >
            Your Financial Overview
          </h2>

          {transactions.length === 0 ? (
            <p style={{ color: "#6b7280" }}>No transactions yet.</p>
          ) : (
            <>
              <div style={{ height: 300, width: "100%" }}>
                <ResponsiveContainer>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#2563eb" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div
                style={{
                  marginTop: "20px",
                  fontSize: "16px",
                  color: "#111827",
                }}
              >
                <p>
                  <strong>Total Income:</strong>{" "}
                  <span style={{ color: "green" }}>${income.toFixed(2)}</span>
                </p>
                <p>
                  <strong>Total Expense:</strong>{" "}
                  <span style={{ color: "red" }}>${expense.toFixed(2)}</span>
                </p>
                <p>
                  <strong>Balance:</strong>{" "}
                  <span
                    style={{
                      color: income - expense >= 0 ? "green" : "red",
                    }}
                  >
                    ${(income - expense).toFixed(2)}
                  </span>
                </p>
              </div>
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Stats;
