import { useState } from "react";

interface FilterValues {
  text: string;
  type: string;
  category: string;
  account: string;
}

interface Props {
  onFilter: (filters: FilterValues) => void;
}

export default function Filters({ onFilter }: Props) {
  const [filters, setFilters] = useState<FilterValues>({
    text: "",
    type: "",
    category: "",
    account: "",
  });

  const handleChange = (key: keyof FilterValues, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    const resetFilters = { text: "", type: "", category: "", account: "" };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-3 shadow-sm">
      <h5 className="mb-3">🔍 فیلتر و جستجو</h5>
      <div className="row g-2">
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="جستجو در عنوان یا توضیح..."
            value={filters.text}
            onChange={(e) => handleChange("text", e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={filters.type}
            onChange={(e) => handleChange("type", e.target.value)}
          >
            <option value="">همه نوع‌ها</option>
            <option value="income">درآمد</option>
            <option value="expense">هزینه</option>
          </select>
        </div>

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="دسته (مثلاً غذا)"
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={filters.account}
            onChange={(e) => handleChange("account", e.target.value)}
          >
            <option value="">همه حساب‌ها</option>
            <option value="عمومی">عمومی</option>
            <option value="بانک ملت">بانک ملت</option>
            <option value="کارت ملی">کارت ملی</option>
            <option value="نقدی">نقدی</option>
            <option value="دلاری">دلاری 💵</option>
          </select>
        </div>
      </div>

      <div className="d-flex justify-content-end gap-2 mt-3">
        <button type="submit" className="btn btn-primary">
          اعمال فیلتر 🔎
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={handleReset}
        >
          پاک‌سازی ❌
        </button>
      </div>
    </form>
  );
}
