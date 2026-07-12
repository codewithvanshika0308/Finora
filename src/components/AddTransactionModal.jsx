import { useState } from 'react'

const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1B6B45]/30 focus:border-[#1B6B45]"
const labelClass = "block text-xs font-semibold text-gray-500 mb-1"

const AddTransactionModal = ({ isOpen, onClose, onAdd, editTxns, onSave }) => {
    const isEditing = Boolean(editTxns)

    const [vendor, setVendor] = useState('')
    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('Dining')
    const [date, setDate] = useState('')
    const [method, setMethod] = useState('Cash')
    const [type, setType] = useState('expense')


    // If the modal is closed, render nothing at all.
    if (!isOpen) return null

    const submit = () => {
        if (isEditing && editTxns) {
            onSave({ ...editTxns, date, vendor, category, method, amount: Number(amount), type })
        } else {
            onAdd({ date, vendor, category, method, amount: Number(amount), type })
        }
        setVendor('')
        setAmount('')
        setDate('')
        setCategory('Dining')
        setMethod('Cash')
        setType('expense')
        onClose()
    }

    return (
        // Clicking the dark backdrop closes the modal...
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
            {/* ...but clicks inside the card must NOT bubble up to the backdrop. */}
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-gray-900">Add Transaction</h2>
                    <button onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-md text-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">×</button>
                </div>

                {/* Expense / Income toggle */}
                <div className="grid grid-cols-2 gap-1 mb-5 bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => setType('expense')}
                        className={`py-2 rounded-md text-sm font-medium transition-colors ${type === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500'}`}
                    >
                        Expense
                    </button>
                    <button
                        onClick={() => setType('income')}
                        className={`py-2 rounded-md text-sm font-medium transition-colors ${type === 'income' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500'}`}
                    >
                        Income
                    </button>
                </div>

                {/* Amount */}
                <div className="mb-4">
                    <label className={labelClass}>Amount</label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            autoFocus
                            className={`${inputClass} pl-7 text-lg font-semibold`}
                        />
                    </div>
                </div>

                {/* Vendor */}
                <div className="mb-4">
                    <label className={labelClass}>Vendor</label>
                    <input
                        value={vendor}
                        onChange={(e) => setVendor(e.target.value)}
                        placeholder="e.g. Whole Foods"
                        className={inputClass}
                    />
                </div>

                {/* Category + Method side by side */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                        <label className={labelClass}>Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
                            <option value="Dining">Dining</option>
                            <option value="Travel">Travel</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Income">Income</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Method</label>
                        <select value={method} onChange={(e) => setMethod(e.target.value)} className={inputClass}>
                            <option value="Cash">Cash</option>
                            <option value="Visa">Visa</option>
                            <option value="Credit Card">Credit Card</option>
                            <option value="Debit Card">Debit Card</option>
                            <option value="UPI">UPI</option>
                        </select>
                    </div>
                </div>

                {/* Date */}
                <div className="mb-5">
                    <label className={labelClass}>Date</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
                </div>

                {/* Submit */}
                <button
                    onClick={submit}
                    className="w-full bg-[#1B6B45] hover:bg-[#155638] text-white font-medium py-2.5 rounded-lg transition-colors"
                >
                    Add Transaction
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">🔒 Secured by Finora Bank-Level Encryption</p>
            </div>
        </div>
    )
}

export default AddTransactionModal
