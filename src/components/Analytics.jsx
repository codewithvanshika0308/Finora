import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import SpendingByCategory from './SpendingByCategory'

const Analytics = ({ txns }) => {
    // Group every transaction by month -> { month, income, expense }.
    const byMonth = txns.reduce((acc, t) => {
        const month = t.date.slice(0, 7) // "2026-06-20" -> "2026-06"
        if (!acc[month]) acc[month] = { month, income: 0, expense: 0 }
        if (t.type === 'income') acc[month].income += t.amount
        else acc[month].expense += t.amount
        return acc
    }, {})
    const monthlyData = Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month))

    // Top merchants by total spend (expenses only) -> { vendor, total, count }.
    const byVendor = txns.filter(t => t.type === 'expense').reduce((acc, t) => {
        if (!acc[t.vendor]) acc[t.vendor] = { vendor: t.vendor, total: 0, count: 0 }
        acc[t.vendor].total += t.amount
        acc[t.vendor].count += 1
        return acc
    }, {})
    const topMerchants = Object.values(byVendor).sort((a, b) => b.total - a.total).slice(0, 3)

    return (
        <div className="max-w-6xl">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Analytics</h1>
            <p className="text-gray-500 mb-6">Insights into your income and spending patterns.</p>

            {/* Monthly income vs expense */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
                <h2 className="font-bold text-lg text-gray-900 mb-4">Monthly Comparison</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="income" name="Income" fill="#1B6B45" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="expense" name="Expense" fill="#DC2626" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <SpendingByCategory txns={txns} />

                {/* Top merchants */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-bold text-lg text-gray-900 mb-4">Top Merchants</h2>
                    {topMerchants.length === 0 && <p className="text-gray-400">No spending yet.</p>}
                    <div className="flex flex-col gap-4">
                        {topMerchants.map((m, i) => (
                            <div key={m.vendor} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-[#E8F5EE] text-[#1B6B45] flex items-center justify-center font-semibold text-sm">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{m.vendor}</p>
                                        <p className="text-xs text-gray-400">{m.count} transaction{m.count > 1 ? 's' : ''}</p>
                                    </div>
                                </div>
                                <span className="font-semibold text-gray-900">${m.total.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Analytics
