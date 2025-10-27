import { db } from "../lib/firebase";
import {
  collection, addDoc, query, orderBy, getDocs, doc, deleteDoc, updateDoc
} from "firebase/firestore";

export type Expense = {
  id?: string;
  amount: number;
  category: string;
  note?: string;
  date: string;        // YYYY-MM-DD
  createdAt: number;
  updatedAt: number;
};

const expensesCol = (uid: string) => collection(db, "users", uid, "expenses");

export async function createExpense(uid: string, exp: Omit<Expense,"id"|"createdAt"|"updatedAt">) {
  const now = Date.now();
  const ref = await addDoc(expensesCol(uid), { ...exp, createdAt: now, updatedAt: now });
  return ref.id;
}

export async function listExpenses(uid: string) {
  const q = query(expensesCol(uid), orderBy("date", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...(d.data() as Omit<Expense,"id">) }));
}

export async function deleteExpense(uid: string, id: string) {
  await deleteDoc(doc(db, "users", uid, "expenses", id));
}

export async function updateExpense(uid: string, id: string, data: Partial<Expense>) {
  await updateDoc(doc(db, "users", uid, "expenses", id), { ...data, updatedAt: Date.now() });
}
