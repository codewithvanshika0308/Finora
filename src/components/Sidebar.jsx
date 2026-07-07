import { NavLink } from "react-router-dom"

// Each nav item: where it links, its label, and a small inline icon.
const navItems = [
    {
        to: "/",
        label: "Dashboard",
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
            </svg>
        ),
    },
    {
        to: "/transactions",
        label: "Transactions",
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" />
            </svg>
        ),
    },
    {
        to: "/budgets",
        label: "Budgets",
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
            </svg>
        ),
    },
    {
        to: "/analytics",
        label: "Analytics",
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" />
            </svg>
        ),
    },
]

const linkBase = "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"

function Sidebar({ isOpen, onClose }) {
    return (
        <>
            {/* Mobile backdrop — dims the page behind the open drawer. Click to close. */}
            {isOpen && (
                <div onClick={onClose} className="fixed inset-0 bg-black/50 z-30 lg:hidden" />
            )}

            <aside
                className={`fixed lg:static inset-y-0 left-0 z-40 w-64 min-h-screen overflow-y-auto bg-[#12432E] text-white flex flex-col p-4 shrink-0
                    transform transition-transform duration-200
                    ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
            >
                {/* Brand */}
                <div className="mb-6 flex justify-center">
                    <img src="/logo.png" alt="Finora — Expense Tracker" className="w-40 h-auto rounded-3xl bg-white" />
                </div>

                {/* Primary navigation */}
                <nav className="flex flex-col gap-1 flex-1">
                    <p className="px-3 mb-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">Menu</p>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to === "/"}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `${linkBase} ${isActive
                                    ? "bg-white/15 text-white shadow-sm"
                                    : "text-white/60 hover:bg-white/10 hover:text-white"}`
                            }
                        >
                            {item.icon}
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Footer actions */}
                <div className="flex flex-col gap-1 border-t border-white/10 pt-3 mt-3">
                    <button className={`${linkBase} w-full text-white/60 hover:bg-white/10 hover:text-white`}>
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                        Support
                    </button>
                    <button className={`${linkBase} w-full text-white/60 hover:bg-white/10 hover:text-white`}>
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        Sign Out
                    </button>
                </div>
            </aside>
        </>
    )
}

export default Sidebar
