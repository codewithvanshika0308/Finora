const TransactionTable = ({ txns, onDelete, onEdit }) => {
    const headClass = "px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500"

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-[15px]">
                <thead>
                    <tr className="border-b border-gray-200">
                        <th className={headClass}>Date</th>
                        <th className={headClass}>Vendor</th>
                        <th className={headClass}>Category</th>
                        <th className={headClass}>Method</th>
                        <th className={`${headClass} text-right`}>Amount</th>
                        <th className={headClass}></th>
                    </tr>
                </thead>
                <tbody>
                    {txns.length === 0 && (
                        <tr>
                            <td colSpan={6} className="px-5 py-12 text-center text-gray-400">
                                No transactions found.
                            </td>
                        </tr>
                    )}
                    {txns.map((t) => (
                        <tr key={t.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                            <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{t.date}</td>
                            <td className="px-5 py-4 font-medium text-gray-900">{t.vendor}</td>
                            <td className="px-5 py-4">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#E8F5EE] text-[#1B6B45]">
                                    {t.category}
                                </span>
                            </td>
                            <td className="px-5 py-4 text-gray-600">{t.method}</td>
                            <td className={`px-5 py-4 text-right font-semibold whitespace-nowrap ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                                {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                            </td>
                            <td className="px-5 py-4 text-right">
                                <button
                                    onClick={() => onEdit(t.id)}
                                    className="w-8 h-8 rounded-md text-lg text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
                                    aria-label="Edit transaction"
                                >
                                    ✎
                                </button>
                            </td>
                            <td className="px-5 py-4 text-right">
                                <button
                                    onClick={() => onDelete(t.id)}
                                    className="w-8 h-8 rounded-md text-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                    aria-label="Delete transaction"
                                >
                                    ×
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TransactionTable
