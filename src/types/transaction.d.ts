export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string; // جلالی
  description?: string;
  account: string; // 👈 حساب (مثلاً بانک ملت)
}
