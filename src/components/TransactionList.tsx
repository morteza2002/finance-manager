import type { Transaction } from "../types/transaction";
import { toJalali } from "../hooks/useJalaliDate";

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (t: Transaction) => void; // 👈 اضافه شد
}

export default function TransactionList({ transactions, onDelete, onEdit }: Props) {
  if (transactions.length === 0)
    return <p className="text-center mt-3">هیچ تراکنشی وجود ندارد 😴</p>;

  return (
    <div>
      {transactions.map((t) => (
        <div
          key={t.id}
          className={`transaction ${t.type === "income" ? "income" : "expense"}`}
        >
          {/* ✅ اطلاعات تراکنش */}
          <div>
            <strong>{t.title}</strong>
            <div className="text-muted small">
              {t.category ? `دسته: ${t.category} | ` : ""}
              حساب: {t.account} | {toJalali(t.date)}
            </div>
            {t.description && (
              <div className="small text-secondary">{t.description}</div>
            )}
          </div>

          {/* ✅ مبلغ و دکمه‌ها */}
          <div className="d-flex align-items-center gap-2">
            <span
              className={`fw-bold ${
                t.type === "income" ? "text-success" : "text-danger"
              }`}
            >
              {t.type === "income" ? "+" : "-"}
              {t.amount.toLocaleString()} تومان
            </span>

            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => onEdit(t)}
            >
              ✏️ ویرایش
            </button>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(t.id)}
            >
              🗑️ حذف
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
