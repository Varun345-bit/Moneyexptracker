'use client';
import { Money } from '../lib/currency';

import { useState } from 'react';

type Props = {
  defaultIncome?: number;
  defaultExpenses: number;
};

export default function BudgetCalculator({ defaultIncome = 0, defaultExpenses }: Props) {
  const [income, setIncome] = useState<number>(defaultIncome);

  const balance = income - defaultExpenses;

  return (
    <div className="p-4 border rounded-xl bg-gray-50 dark:bg-gray-800">
      {/* Income input */}
      <div className="mb-4">
        <label className="block text-sm mb-1 text-gray-600 dark:text-gray-400">
          Enter Your Income
        </label>
        <input
          type="float"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          placeholder="Enter income"
          className="w-full p-2 border rounded-lg bg-white dark:bg-gray-900 dark:text-gray-100"
        />
      </div>

      {/* Expenses display */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">Total Expenses</p>
        <p className="text-lg font-bold text-red-600 dark:text-red-400">
          <Money value={defaultExpenses} />
        </p>
      </div>

      {/* Balance */}
      <div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Remaining Balance</p>
        <p
          className={`text-lg font-bold ${
            balance >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
          }`}
        >
          <Money value={balance} />
        </p>
      </div>
    </div>
  );
}
