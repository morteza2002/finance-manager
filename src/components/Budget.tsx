import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import jalaali from "jalaali-js";

interface Props {
  totalExpense: number;
}

export default function Budget({ totalExpense }: Props) {
  const currentDate = new Date();
  const currentJ = jalaali.toJalaali(currentDate);
  const currentKey = `${currentJ.jy}/${String(currentJ.jm).padStart(2, "0")}`;

  const [budget, setBudget] = useState<number>(() => {
    const saved = localStorage.getItem(`budget_${currentKey}`);
    return saved ? Number(saved) : 0;
  });
  const [input, setInput] = useState(budget.toString());

  useEffect(() => {
    localStorage.setItem(`budget_${currentKey}`, budget.toString());
  }, [budget]);

  // محاسبه درصد مصرف بودجه
  const usagePercent = budget > 0 ? Math.min((totalExpense / budget) * 100, 999) : 0;
  const overBudget = totalExpense > budget && budget > 0;

  useEffect(() => {
    if (overBudget) {
      toast.warn("⚠️ هزینه‌های این ماه از بودجه تعیین‌شده بیشتر شده‌اند!", {
        position: "top-center",
      });
    }
  }, [overBudget]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(input);
    if (isNaN(val) || val <= 0) {
      toast.error("لطفاً عدد معتبر برای بودجه وارد کنید");
      return;
    }
    setBudget(val);
    toast.success("💰 بودجه ماهانه با موفقیت ذخیره شد");
  };

  return (
    <div className="card p-3 mt-4 shadow-sm">
      <h5>🎯 تنظیم بودجه ماه {currentKey}</h5>
      <form onSubmit={handleSubmit} className="d-flex align-items-center gap-2 mt-2">
        <input
          type="number"
          className="form-control"
          placeholder="بودجه ماهانه (تومان)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn btn-primary">ثبت</button>
      </form>

      {budget > 0 && (
        <div className="mt-3">
          <div className="d-flex justify-content-between">
            <span>بودجه: {budget.toLocaleString()} تومان</span>
            <span
              style={{
                color: overBudget ? "#dc3545" : "#28a745",
                fontWeight: "bold",
              }}
            >
              مصرف: {totalExpense.toLocaleString()} تومان
            </span>
          </div>

          {/* Progress bar */}
          <div className="progress mt-2" style={{ height: "10px" }}>
            <div
              className={`progress-bar ${overBudget ? "bg-danger" : "bg-success"}`}
              style={{ width: `${usagePercent}%` }}
            ></div>
          </div>

          <div className="text-end mt-1 small text-muted">
            مصرف {usagePercent.toFixed(1)}% از بودجه
          </div>
        </div>
      )}
    </div>
  );
}
