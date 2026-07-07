import { useState, useEffect } from 'react'

// Starting monthly limit per category. The user can adjust these and the values persist.
const defaultLimits = {
    Dining: 500,
    Travel: 400,
    Shopping: 600,
    Entertainment: 200,
}

const Budgets = ({ txns }) => {
    const [limits, setLimits] = useState(() => {
        const saved = localStorage.getItem('budgets')
        return saved ? JSON.parse(saved) : defaultLimits
    })

    useEffect(() => {
        localStorage.setItem('budgets', JSON.stringify(limits))
    }, [limits])

    // Total spent per category (expenses only) — same grouping reduce as the donut chart.
    const spentByCategory = txns
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount
            return acc
        }, {})

    const updateLimit = (category, value) => {
        setLimits({ ...limits, [category]: Number(value) })
    }

    return (
        <div className="max-w-6xl">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Budgets</h1>
            <p className="text-gray-500 mb-6">Set a monthly limit per category and track your spending.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {Object.entries(limits).map(([category, limit]) => {
                    const spent = spentByCategory[category] || 0
                    const pct = limit > 0 ? (spent / limit) * 100 : 0
                    const fill = Math.min(pct, 100) // bar never overflows past 100%
                    const remaining = limit - spent

                    // Health status drives the colours.
                    let status, barColor, textColor
                    if (spent > limit) {
                        status = "Over Budget"; barColor = "bg-red-500"; textColor = "text-red-600"
                    } else if (pct >= 75) {
                        status = "At Risk"; barColor = "bg-amber-500"; textColor = "text-amber-600"
                    } else {
                        status = "Healthy"; barColor = "bg-[#1B6B45]"; textColor = "text-[#1B6B45]"
                    }

                    return (
                        <div key={category} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-gray-900">{category}</h3>
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-50 ${textColor}`}>{status}</span>
                            </div>

                            {/* Progress bar: a grey track with a coloured fill */}
                            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-3">
                                <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${fill}%` }} />
                            </div>

                            <div className="flex items-center justify-between text-sm mb-4">
                                <span className="text-gray-500">
                                    <span className="font-semibold text-gray-900">${spent.toFixed(2)}</span> of ${Number(limit).toFixed(2)}
                                </span>
                                <span className={remaining < 0 ? "text-red-600 font-medium" : "text-gray-500"}>
                                    {remaining < 0 ? `$${Math.abs(remaining).toFixed(2)} over` : `$${remaining.toFixed(2)} left`}
                                </span>
                            </div>

                            {/* Adjust limit */}
                            <div className="flex items-center gap-2 border-t border-gray-100 pt-4">
                                <label className="text-xs font-medium text-gray-500">Monthly limit  $</label>
                                <input
                                    type="number"
                                    value={limit}
                                    onChange={(e) => updateLimit(category, e.target.value)}
                                    className="w-28 border border-gray-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B45]/30 focus:border-[#1B6B45]"
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Budgets
