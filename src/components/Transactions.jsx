import transactions from '../data/transactions'
import { useState } from 'react'
import TransactionTable from './TransactionTable'


const Transactions = () => {
    const [txns, setTxns] = useState(transactions)
    const [vendor, setVendor] = useState('')
    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('Dining')
    const [date, setDate] = useState('')
    const [method, setMethod] = useState('Cash')
    const [type, setType] = useState('expense')
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <button onClick={() => setIsOpen(true)} className="bg-[#1B6B45] text-white px-4 py-2 rounded mb-4">+ Add Transaction</button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                    <div className="bg-white rounded-xl p-6 w-96">
                        <h2 className="text-lg font-bold mb-4">Add Transaction</h2>
                        <div className="mb-4 flex flex-col gap-2">
                            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className='border p-2 rounded' />
                            <input
                                placeholder="Vendor"
                                value={vendor}
                                onChange={(e) => setVendor(e.target.value)}
                                className="border p-2 rounded"
                            />
                            <select value={category} onChange={(e) => setCategory(e.target.value)} className='border p-2 rounded'>
                                <option value="Dining">Dining</option>
                                <option value="Travel">Travel</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Entertainment">Entertainment</option>
                                <option value="Income">Income</option>
                            </select>
                            <select value={method} onChange={(e) => setMethod(e.target.value)} className='border p-2 rounded'>
                                <option value="Cash">Cash</option>
                                <option value="Visa">Visa</option>
                                <option value="Credit Card">Credit Card</option>
                                <option value="Debit Card">Debit Card</option>
                                <option value="UPI">UPI</option>
                            </select>
                            <select value={type} onChange={(e) => setType(e.target.value)} className='border p-2 rounded'>
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </select>
                            <input
                                placeholder="Amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="border p-2 rounded"
                            />

                            <button
                                onClick={() => {
                                    setTxns([...txns, {
                                        id: txns.length + 1,
                                        date: date,
                                        vendor: vendor,
                                        category: category,
                                        method: method,
                                        amount: Number(amount),
                                        type: type,
                                    }])
                                    setVendor("")
                                    setAmount("")
                                    setDate("")
                                    setCategory("Dining")
                                    setMethod("Cash")
                                    setType("expense")
                                    setIsOpen(false)
                                }}
                                className="bg-[#1B6B45] text-white px-4 rounded"
                            >
                                Add
                            </button>
                            <button onClick={() => setIsOpen(false)} className="mt-2 text-gray-500">Cancel</button>
                        </div>
                    </div>
                </div>
            )}
           <TransactionTable txns={txns} />
        </div>
    )
}

export default Transactions
