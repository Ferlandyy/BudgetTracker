import React, { useState } from "react";
import {
  IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonList
} from "@ionic/react";
import { Expense } from "../services/expenses";

const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];

type Props = {
  initial?: Partial<Expense>;
  onSubmit: (data: Omit<Expense,"id"|"createdAt"|"updatedAt">) => void;
  submitting?: boolean;
};

const ExpenseForm: React.FC<Props> = ({ initial = {}, onSubmit, submitting }) => {
  const [amount, setAmount] = useState<string>(initial.amount?.toString() ?? "");
  const [category, setCategory] = useState<string>(initial.category ?? "Food");
  const [note, setNote] = useState<string>(initial.note ?? "");
  const [date, setDate] = useState<string>(initial.date ?? new Date().toISOString().slice(0,10));

  const submit = () => {
    const amt = parseFloat(amount || "0");
    if (!amt || isNaN(amt) || amt <= 0) return;
    onSubmit({ amount: amt, category, note, date });
  };

  return (
    <IonList>
      <IonItem>
        <IonLabel position="stacked">Amount</IonLabel>
        <IonInput type="number" value={amount} onIonChange={e => setAmount(String(e.detail.value))} placeholder="e.g. 12.50" />
      </IonItem>

      <IonItem>
        <IonLabel position="stacked">Category</IonLabel>
        <IonSelect value={category} onIonChange={e => setCategory(String(e.detail.value))}>
          {CATEGORIES.map(c => <IonSelectOption key={c} value={c}>{c}</IonSelectOption>)}
        </IonSelect>
      </IonItem>

      <IonItem>
        <IonLabel position="stacked">Note (optional)</IonLabel>
        <IonInput value={note} onIonChange={e => setNote(String(e.detail.value))} placeholder="e.g. Lunch" />
      </IonItem>

      <IonItem>
        <IonLabel position="stacked">Date</IonLabel>
        <IonInput type="date" value={date} onIonChange={e => setDate(String(e.detail.value))} />
      </IonItem>

      <IonButton expand="block" className="ion-margin-top" onClick={submit} disabled={submitting}>
        {submitting ? "Saving..." : "Save Expense"}
      </IonButton>
    </IonList>
  );
};

export default ExpenseForm;
