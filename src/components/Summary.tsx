import { calculateSummary } from "../utils/helpers";
import type { Transaction } from "../types/transaction";

interface Props {
  transactions: Transaction[];
}

export default function Summary({ transactions }: Props) {
  const { income, expense, balance } = calculateSummary(transactions);

  return (
    <div className="summary-box mt-3">
      <div>
        <h5>درآمد</h5>
        <p className="income">+{income.toLocaleString()}</p>
      </div>
      <div>
        <h5>هزینه</h5>
        <p className="expense">-{expense.toLocaleString()}</p>
      </div>
      <div>
        <h5>مانده</h5>
        <p>{balance.toLocaleString()}</p>
      </div>
    </div>
  );
}
