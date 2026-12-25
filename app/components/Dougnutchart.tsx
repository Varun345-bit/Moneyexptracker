import { Money } from '../lib/currency';
import getRecords from '@/app/actions/getRecords';
import DoughnutChart from '@/app/components/DonetChart';
import BudgetCalculator from '@/app/components/BudgetCalculator';
import { Record as ExpenseRecord } from '@/types/Records'; // 👈 alias to avoid conflict

const RecordChart = async () => {
  const { records, error } = await getRecords();

  if (error) {
    return (
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-100/50 dark:border-gray-700/50 hover:shadow-2xl">
        <h3 className="text-lg font-bold mb-2 text-red-600">Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!records || records.length === 0) {
    return (
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-100/50 dark:border-gray-700/50 hover:shadow-2xl">
        <h3 className="text-lg font-bold mb-2">No Data</h3>
        <p>Add some expense records to see the chart.</p>
      </div>
    );
  }

  // ✅ Treat all records as expenses
  const totalExpenses = records.reduce(
    (sum: number, r: ExpenseRecord) => sum + (Number(r.amount) || 0),
    0
  );

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100/50 dark:border-gray-700/50 hover:shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 via-sky-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-white text-lg sm:text-xl">📊</span>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
            Expense Overview
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Compare income, expenses & balance
          </p>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left side: Chart */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow flex flex-col items-center justify-center">
          <div className="mb-4 w-full">
            <DoughnutChart records={records} />
          </div>
        </div>

        {/* Right side: Totals + Calculator */}
        <div>
          <div className="p-4 bg-red-50 dark:bg-red-900/30 rounded-xl shadow text-center w-full">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Expenses</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">
              <Money value={totalExpenses} />
            </p>
          </div>
          <br />
          <BudgetCalculator defaultIncome={0} defaultExpenses={totalExpenses} />
        </div>
      </div>
    </div>
  );
};

export default RecordChart;
