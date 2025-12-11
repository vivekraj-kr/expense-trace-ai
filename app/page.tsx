"use client";

import { UploadStatement } from "./components/UploadStatement";
import { useTransactions } from "./providers";

export default function Home() {
  const { state, dispatch } = useTransactions();
  return (
    <div className=" min-h-screen">
      <div className="p-8">
        <h1 className="text-3xl font-bold">Expense AI</h1>
        <p className="text-gray-600 mt-2">Your AI-powered expense tracker.</p>

        <div className="mt-8 text-gray-500 text-sm">
          <UploadStatement
            onParsed={(txns: any) =>
              dispatch({ type: "addMany", payload: txns })
            }
          />
          Dashboard will appear here once we integrate PDF parsing.
        </div>
      </div>

      <h2 className="font-semibold mb-4">Parsed Transactions</h2>

      <table className="text-sm w-full">
        <thead>
          <tr className="border-b text-gray-500">
            <th className="py-2">Description</th>
            <th className="py-2">Amount</th>
            <th className="py-2">Date</th>
          </tr>
        </thead>

        <tbody>
          {state.transactions.map((t: any) => (
            <tr key={t.id} className="border-b">
              <td className="py-2">{t.description}</td>
              <td
                className={`py-2 ${
                  t.amount < 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                {t.amount}
              </td>
              <td className="py-2">{new Date(t.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {state.transactions.length === 0 && (
        <p className="text-gray-500 text-sm">No transactions yet.</p>
      )}
    </div>
  );
}
