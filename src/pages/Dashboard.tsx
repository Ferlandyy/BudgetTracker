import React, { useEffect, useState } from "react";
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonList, IonItem, IonLabel, IonIcon, IonFab, IonFabButton, IonModal
} from "@ionic/react";
import { add, trash } from "ionicons/icons";
import { useAuth } from "../auth/AuthContext";
import { createExpense, listExpenses, deleteExpense, Expense } from "../services/expenses";
import ExpenseForm from "../components/ExpenseForm";

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const refresh = async () => {
    if (!user) return;
    setLoading(true);
    const data = await listExpenses(user.uid);
    setExpenses(data as Expense[]);
    setLoading(false);
  };

  useEffect(() => { refresh(); /* eslint-disable-next-line */ }, [user?.uid]);

  const addExpense = async (data: Omit<Expense,"id"|"createdAt"|"updatedAt">) => {
    if (!user) return;
    setSaving(true);
    await createExpense(user.uid, data);
    setSaving(false);
    setOpen(false);
    refresh();
  };

  const removeExpense = async (id?: string) => {
    if (!user || !id) return;
    await deleteExpense(user.uid, id);
    refresh();
  };

  const total = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Budget Planner</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={logout}>Logout</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>This month’s total: {total.toFixed(2)}</h2>

        {loading ? <p>Loading...</p> : (
          <IonList>
            {expenses.map(e => (
              <IonItem key={e.id}>
                <IonLabel>
                  <h2>{e.category} — {e.amount.toFixed(2)}</h2>
                  <p>{e.date}{e.note ? ` • ${e.note}` : ""}</p>
                </IonLabel>
                <IonButton fill="clear" color="danger" onClick={() => removeExpense(e.id)}>
                  <IonIcon icon={trash} />
                </IonButton>
              </IonItem>
            ))}
            {expenses.length === 0 && <p>No expenses yet. Add your first!</p>}
          </IonList>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setOpen(true)}><IonIcon icon={add} /></IonFabButton>
        </IonFab>

        <IonModal isOpen={open} onDidDismiss={() => setOpen(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Add Expense</IonTitle>
              <IonButtons slot="end"><IonButton onClick={() => setOpen(false)}>Close</IonButton></IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <ExpenseForm onSubmit={addExpense} submitting={saving} />
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;
