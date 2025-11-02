import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useMemo } from "react";
import type { Transaction } from "../types/transaction";
import jalaali from "jalaali-js";
import { ArrowUpCircle, ArrowDownCircle, MinusCircle } from "lucide-react";

interface Props {
  transactions: Transaction[];
}

export default function Statistics({ transactions }: Props) {
  // 📆 گروه‌بندی تراکنش‌ها بر اساس ماه جلالی
  const monthlyData = useMemo(() => {
    const grouped: Record<string, { income: number; expense: number }> = {};

    transactions.forEach((t) => {
      const d = new Date(t.date);
      const j = jalaali.toJalaali(d);
      const key = `${j.jy}/${String(j.jm).padStart(2, "0")}`;

      if (!grouped[key]) grouped[key] = { income: 0, expense: 0 };

      if (t.type === "income") grouped[key].income += t.amount;
      else grouped[key].expense += t.amount;
    });

    return Object.entries(grouped).map(([month, data]) => ({
      month,
      ...data,
    }));
  }, [transactions]);

  // 📊 گروه‌بندی بر اساس حساب‌ها برای نمودار دایره‌ای
  const accountData = useMemo(() => {
    const grouped: Record<string, number> = {};
    transactions.forEach((t) => {
      if (!grouped[t.account]) grouped[t.account] = 0;
      grouped[t.account] += t.amount;
    });

    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  // 📈 محاسبه آمار ماه فعلی و قبلی
  const currentDate = new Date();
  const currentJ = jalaali.toJalaali(currentDate);
  const currentKey = `${currentJ.jy}/${String(currentJ.jm).padStart(2, "0")}`;

  // ماه قبل (با درنظرگرفتن فروردین)
  let prevYear = currentJ.jy;
  let prevMonth = currentJ.jm - 1;
  if (prevMonth === 0) {
    prevMonth = 12;
    prevYear -= 1;
  }
  const prevKey = `${prevYear}/${String(prevMonth).padStart(2, "0")}`;

  const currentMonthData = monthlyData.find((m) => m.month === currentKey);
  const prevMonthData = monthlyData.find((m) => m.month === prevKey);

  const currentExpense = currentMonthData?.expense || 0;
  const prevExpense = prevMonthData?.expense || 0;

  const changePercent =
    prevExpense === 0
      ? 0
      : ((currentExpense - prevExpense) / prevExpense) * 100;

  const avgExpensePerDay =
    transactions.length > 0 ? Math.round(currentExpense / 30) : 0;

  // 🎨 تعیین رنگ و آیکون تغییر هزینه
  const changeColor =
    changePercent > 0
      ? "text-danger"
      : changePercent < 0
      ? "text-success"
      : "text-muted";

  const ChangeIcon =
    changePercent > 0
      ? ArrowUpCircle
      : changePercent < 0
      ? ArrowDownCircle
      : MinusCircle;

  // 🎨 رنگ‌های نمودار دایره‌ای
  const COLORS = ["#007bff", "#28a745", "#ffc107", "#dc3545", "#17a2b8"];

  return (
    <div className="card p-5 mt-4 shadow-sm ">
      <h4 className="mb-3 text-center">📊 آمار و تحلیل مالی</h4>

      {/* 📅 نمودار میله‌ای ماهانه */}
      {monthlyData.length === 0 ? (
        <p className="text-center text-muted">
          هنوز داده‌ای برای نمایش وجود ندارد.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={monthlyData}
            margin={{ top: 20, right: 20, left: 50, bottom: 20 }} // فضای کافی برای محور Y
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis
              tickFormatter={(value) => `${(value / 1_000_000).toFixed(1)}M`} // تبدیل اعداد به میلیون
              tick={{ fontSize: 12 }} // فونت کوچیک‌تر و مرتب‌تر
            />
            <Tooltip
              formatter={(value: number) =>
                new Intl.NumberFormat("fa-IR").format(value) + " تومان"
              } // نمایش دقیق در Tooltip
            />
            <Bar
              dataKey="income"
              fill="#28a745"
              name="درآمد"
              radius={[5, 5, 0, 0]}
            />
            <Bar
              dataKey="expense"
              fill="#dc3545"
              name="هزینه"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}

      {/* 🔢 شاخص‌های آماری */}
      <div className="row text-center mt-4">
        <div className="col-md-4 mb-3">
          <p className="mb-1 text-secondary">میانگین هزینه روزانه</p>
          <h5 className="fw-bold">{avgExpensePerDay.toLocaleString()} تومان</h5>
        </div>

        <div className="col-md-4 mb-3">
          <p className="mb-1 text-secondary">هزینه ماه فعلی</p>
          <h5 className="fw-bold text-danger">
            {currentExpense.toLocaleString()} تومان
          </h5>
        </div>

        <div className="col-md-4 mb-3 d-flex justify-content-center align-items-center gap-2">
          <ChangeIcon size={22} className={changeColor} />
          <div>
            <p className="mb-1 text-secondary">تغییر نسبت به ماه قبل</p>
            <h5 className={`fw-bold ${changeColor}`}>
              {changePercent.toFixed(1)}%
            </h5>
          </div>
        </div>
      </div>

      {/* 🥧 نمودار سهم هر حساب در کل تراکنش‌ها */}
      {accountData.length > 0 && (
        <div className="mt-5">
          <h5 className="text-center mb-3">🔸 سهم هر حساب در تراکنش‌ها</h5>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={accountData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {accountData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
