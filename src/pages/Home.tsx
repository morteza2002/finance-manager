import { useState } from "react";
import { toast } from "react-toastify";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Transaction } from "../types/transaction";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import Summary from "../components/Summary";
import Filters from "../components/Filters";
import ModalConfirm from "../components/ModalConfirm";
import Statistics from "../components/Statistics";
import Budget from "../components/Budget";

export default function Home() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "transactions",
    []
  );

  const [filters, setFilters] = useState({
    text: "",
    type: "",
    category: "",
    account: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // 📝 آیتمی که در حال ویرایش است
  const [editItem, setEditItem] = useState<Transaction | null>(null);

  // ➕ افزودن یا ویرایش تراکنش
  const handleAddOrEdit = (t: Transaction) => {
    if (editItem) {
      // 👇 ویرایش
      setTransactions((prev) =>
        prev.map((item) => (item.id === t.id ? t : item))
      );
      setEditItem(null);
      toast.info("تراکنش ویرایش شد ✏️");
    } else {
      // 👇 افزودن
      setTransactions([t, ...transactions]);
      toast.success("تراکنش با موفقیت اضافه شد ✅");
    }
  };

  // ❌ حذف
  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      setTransactions(transactions.filter((t) => t.id !== deleteId));
      toast.error("تراکنش حذف شد 🗑️");
    }
    setShowModal(false);
  };

  // ✏️ شروع ویرایش
  const handleEditClick = (item: Transaction) => {
    setEditItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" }); // اسکرول بالا
  };

  // 🔍 فیلتر
  const filtered = transactions.filter((t) => {
    const matchText =
      filters.text === "" ||
      t.title.includes(filters.text) ||
      (t.description && t.description.includes(filters.text));

    const matchType = filters.type === "" || t.type === filters.type;
    const matchCategory =
      filters.category === "" || t.category.includes(filters.category);
    const matchAccount =
      filters.account === "" || t.account === filters.account;

    return matchText && matchType && matchCategory && matchAccount;
  });

  const totalExpense = filtered
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">📒 تراکنش‌های من</h2>

      <TransactionForm onAdd={handleAddOrEdit} editItem={editItem} />
      <Filters onFilter={setFilters} />

      <Summary transactions={filtered} />
      <Budget totalExpense={totalExpense} />

      {/* 👇 دکمه ویرایش اضافه شد */}
      <TransactionList
        transactions={filtered}
        onDelete={handleDeleteClick}
        onEdit={handleEditClick}
      />

      <Statistics transactions={transactions} />

      <ModalConfirm
        show={showModal}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
}
