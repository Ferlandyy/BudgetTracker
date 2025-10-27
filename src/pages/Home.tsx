import React, { useState, useEffect } from "react";
import {
  IonPage,
  IonContent,
  IonButton,
  IonList,
  IonIcon,
} from "@ionic/react";
import { trashOutline } from "ionicons/icons";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  date: string;
}

const Home: React.FC = () => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [type, setType] = useState<"income" | "expense">("expense");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState(0);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    if (saved) {
      const parsed: Transaction[] = JSON.parse(saved);
      setTransactions(parsed);
      calculateTotals(parsed);
    }
  }, []);

  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(num);

  const calculateTotals = (list: Transaction[]) => {
    const totalIncome = list
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = list
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
    setIncome(totalIncome);
    setExpense(totalExpense);
    setBalance(totalIncome - totalExpense);
  };

  const handleAdd = () => {
    if (!description || amount <= 0) return;
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description,
      amount,
      type,
      date: new Date().toLocaleDateString(),
    };
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
    calculateTotals(updated);
    setDescription("");
    setAmount(0);
  };

  const handleDelete = (id: string) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
    calculateTotals(updated);
  };

  return (
    <IonPage>
      <IonContent
        className="ion-padding"
        style={{
          display: "flex",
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
          <h2 style={{ color: "#2563eb", fontWeight: 600 }}>
            Welcome to Your Budget Planner
          </h2>

          <div
            style={{
              backgroundColor: "#f8fafc",
              padding: "12px",
              borderRadius: "10px",
              margin: "15px 0",
            }}
          >
            <p>
              <strong>Balance:</strong>{" "}
              <span
                style={{
                  color: balance >= 0 ? "green" : "red",
                  fontWeight: 600,
                }}
              >
                {formatCurrency(balance)}
              </span>
            </p>
            <p style={{ color: "green" }}>Income: {formatCurrency(income)}</p>
            <p style={{ color: "red" }}>Expense: {formatCurrency(expense)}</p>
          </div>

          {/* Custom Inputs (NOT Ionic) */}
          <div style={{ textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: 6 }}>Description</label>
            <input
              type="text"
              placeholder="e.g., Groceries"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "6px",
                marginBottom: "12px",
                backgroundColor: "white",
              }}
            />

            <label style={{ display: "block", marginBottom: 6 }}>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "6px",
                marginBottom: "12px",
                backgroundColor: "white",
              }}
            />

            <label style={{ display: "block", marginBottom: 6 }}>Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "income" | "expense")}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "6px",
                backgroundColor: "white",
                marginBottom: "12px",
              }}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <IonButton
            expand="block"
            onClick={handleAdd}
            style={{
              marginTop: 10,
              backgroundColor: "black",
              color: "white",
              borderRadius: "6px",
            }}
          >
            Add Transaction
          </IonButton>

          <h3
            style={{
              color: "#2563eb",
              marginTop: "20px",
              fontWeight: 500,
            }}
          >
            Recent Transactions
          </h3>

          <IonList style={{ marginTop: 10 }}>
            {transactions.length === 0 ? (
              <p style={{ color: "#6b7280" }}>No transactions yet.</p>
            ) : (
              transactions.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "15px",
                    marginBottom: "8px",
                  }}
                >
                  <div
                    style={{
                      color: t.type === "income" ? "green" : "red",
                    }}
                  >
                    {t.description} — {formatCurrency(t.amount)}
                  </div>
                  <IonIcon
                    icon={trashOutline}
                    color="danger"
                    onClick={() => handleDelete(t.id)}
                    style={{
                      fontSize: "20px",
                      cursor: "pointer",
                      marginLeft: "10px",
                    }}
                  />
                </div>
              ))
            )}
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
