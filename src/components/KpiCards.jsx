const KpiCards = ({ txns }) => {
    const income = txns.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
    const expenses = txns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
    const balance = income - expenses

    // Each card described as data, then rendered in one loop (like the sidebar's navItems).
    const cards = [
        {
            label: "Current Balance",
            value: balance,
            valueClass: "text-gray-900",
            iconBg: "bg-[#E8F5EE]",
            iconColor: "text-[#1B6B45]",
            icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                </svg>
            ),
        },
        {
            label: "Monthly Income",
            value: income,
            valueClass: "text-green-600",
            iconBg: "bg-green-50",
            iconColor: "text-green-600",
            icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
                </svg>
            ),
        },
        {
            label: "Monthly Expenses",
            value: expenses,
            valueClass: "text-red-600",
            iconBg: "bg-red-50",
            iconColor: "text-red-600",
            icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
                </svg>
            ),
        },
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {cards.map(c => (
                <div key={c.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">{c.label}</p>
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.iconBg} ${c.iconColor}`}>
                            {c.icon}
                        </div>
                    </div>
                    <p className={`text-3xl font-bold tracking-tight ${c.valueClass}`}>
                        ${c.value.toFixed(2)}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default KpiCards
