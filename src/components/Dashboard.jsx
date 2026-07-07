import KpiCards from "./KpiCards"


const Dashboard = ({ txns }) => {
    // Sort transactions by date descending and take the first 3
    const recent = [...txns].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3)

    return (
        <div className="max-w-6xl">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Dashboard</h1>
            <p className="text-gray-500 mb-6">Your financial overview at a glance.</p>

            <KpiCards txns={txns} />

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-6">
                <h2 className="font-bold text-lg text-gray-900 mb-4">Recent Transactions</h2>
                {recent.length === 0 && (
                    <p className="text-gray-400 py-6 text-center">No transactions yet. Add one to get started.</p>
                )}
                {recent.map((t, i) => (
                    <div
                        key={t.id}
                        className={`flex justify-between items-center py-3 ${i !== recent.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                        <div>
                            <p className="font-medium text-gray-900">{t.vendor}</p>
                            <p className="text-gray-400 text-sm">{t.date} · {t.category}</p>
                        </div>
                        <span className={`font-semibold ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                            {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Dashboard
