import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";

interface Props {
  onAdd: (t: Transaction) => void;
  editItem?: Transaction | null;
}

export default function TransactionForm({ onAdd, editItem }: Props) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<string>(""); // 💡 رشته نگه می‌داریم
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("");
  const [account, setAccount] = useState("عمومی");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editItem) {
      setTitle(editItem.title);
      setAmount(editItem.amount.toLocaleString("en-US")); // 💡 نمایش با کاما
      setType(editItem.type);
      setCategory(editItem.category);
      setAccount(editItem.account);
      setDescription(editItem.description || "");
    }
  }, [editItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return alert("لطفاً عنوان و مبلغ را وارد کنید");

    // حذف کاماها و تبدیل به عدد
    const numericValue = Number(amount.replace(/,/g, ""));

    const newTransaction: Transaction = {
      id: editItem ? editItem.id : crypto.randomUUID(),
      title,
      amount: numericValue,
      type,
      category,
      account,
      date: editItem ? editItem.date : new Date().toISOString(),
      description,
    };

    onAdd(newTransaction);

    setTitle("");
    setAmount("");
    setCategory("");
    setAccount("عمومی");
    setDescription("");
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value;

    // 🔹 اعداد فارسی به انگلیسی
    raw = raw.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString());

    // 🔹 حذف هرچیزی غیر از رقم
    raw = raw.replace(/[^0-9]/g, "");

    // 🔹 جدا کردن با کاما (فرمت هزارگان)
    const formatted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    setAmount(formatted);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <h5 className="mb-3">
        {editItem ? "✏️ ویرایش تراکنش" : "➕ افزودن تراکنش جدید"}
      </h5>

      <div className="mb-2">
        <label className="form-label">عنوان:</label>
        <input
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="mb-2">
        <label className="form-label">مبلغ:</label>
        <input
          type="text"
          inputMode="numeric"
          className="form-control"
          value={amount}
          onChange={handleAmountChange}
        />
      </div>

      <div className="mb-2">
        <label className="form-label">نوع:</label>
        <select
          className="form-select"
          value={type}
          onChange={(e) => setType(e.target.value as "income" | "expense")}
        >
          <option value="income">درآمد</option>
          <option value="expense">هزینه</option>
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">دسته:</label>
        <input
          type="text"
          className="form-control"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="mb-2">
        <label className="form-label">حساب:</label>
        <select
          className="form-select"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
        >
          <option value="عمومی">عمومی</option>
          <option value="بانک ملت">بانک ملت</option>
          <option value="کارت ملی">کارت ملی</option>
          <option value="نقدی">نقدی</option>
          <option value="دلاری">دلاری 💵</option>
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">توضیحات:</label>
        <textarea
          className="form-control"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button
        className={`btn ${
          editItem ? "btn-success" : "btn-primary"
        } w-100 mt-2`}
      >
        {editItem ? "💾 ذخیره تغییرات" : "➕ افزودن تراکنش"}
      </button>
    </form>
  );
}
