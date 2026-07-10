import { useState } from 'react'
import TransactionTable from './TransactionTable'
import AddTransactionModal from './AddTransactionModal'

const selectClass = "border border-gray-200 bg-white rounded-lg px-3 py-2.5 text-sm text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B45]/30 focus:border-[#1B6B45]"

const Transactions = ({ txns, addTransaction, deleteTransaction,editTransaction }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [categoryFilter, setCategoryFilter] = useState('All')
    const [methodFilter, setMethodFilter] = useState('All')
    const [editTxns, setEditTxns] = useState(null)

    // Build the dropdown options straight from the data. `new Set(...)` removes
    // duplicates, and we prepend 'All'. This auto-updates as new categories/methods appear.
    const categories = ['All', ...new Set(txns.map(t => t.category))]
    const methods = ['All', ...new Set(txns.map(t => t.method))]

    const filtered = txns.filter(t =>
        (categoryFilter === 'All' || t.category === categoryFilter) &&
        (methodFilter === 'All' || t.method === methodFilter)
    )
    const editTransaction = (id) => {
        const txnToEdit = txns.find(t => t.id === id)
        if (txnToEdit) {
            setEditTxns(txnToEdit)
            setIsOpen(true)
        }
    }

    return (
        <div className="max-w-6xl">
            {/* Page header */}
            <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">Transactions</h1>
                    <p className="text-gray-500">Manage and review all your transactions.</p>
                </div>
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-[#1B6B45] hover:bg-[#155638] text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition-colors"
                >
                    + Add Transaction
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-3 flex-wrap mb-4">
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className={selectClass}>
                    {categories.map(c => (
                        <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
                    ))}
                </select>
                <select value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)} className={selectClass}>
                    {methods.map(m => (
                        <option key={m} value={m}>{m === 'All' ? 'All Methods' : m}</option>
                    ))}
                </select>
            </div>

            {/* Table card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2">
                <TransactionTable txns={filtered} onDelete={deleteTransaction} onEdit={editTransaction} />
            </div>

            <AddTransactionModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                onAdd={addTransaction}
                editTxns={editTxns}
                onSave={editTransaction}
            />
        </div>
    )
}

export default Transactions
