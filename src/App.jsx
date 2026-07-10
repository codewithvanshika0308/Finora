import Transactions from './components/Transactions'
import './App.css'
import Sidebar from './components/Sidebar'
import { useState, useEffect } from 'react'
import transactions from './data/transactions'
import Dashboard from './components/Dashboard'
import { Routes, Route } from 'react-router-dom'
import Budgets from './components/Budgets'
import Analytics from './components/Analytics'


function App() {
  const [txns, setTxns] = useState(() => {
    const saved = localStorage.getItem('txns')
    return saved ? JSON.parse(saved) : transactions
  })

  // Controls the mobile slide-in sidebar (ignored on desktop, where the sidebar is always visible).
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('txns', JSON.stringify(txns))
  }, [txns])

  const addTransaction = (newTxn) => setTxns([...txns, { ...newTxn, id: crypto.randomUUID() }])
  const deleteTransaction = (id) => setTxns(txns.filter(t => t.id !== id))

  const editTransaction = (updated) => {
  setTxns(prev => prev.map(t => t.id === updated.id ? updated : t))
}

  return (
    <div className='flex min-h-screen bg-[#F9FAFB]'>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className='flex-1 flex flex-col min-w-0'>
        {/* Mobile top bar — only shows below the lg breakpoint */}
        <header className='lg:hidden sticky top-0 z-20 flex items-center gap-3 bg-[#12432E] text-white px-4 py-3'>
          <button onClick={() => setSidebarOpen(true)} aria-label='Open menu' className='p-1'>
            <svg className='w-6 h-6' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
              <line x1='3' y1='6' x2='21' y2='6' /><line x1='3' y1='12' x2='21' y2='12' /><line x1='3' y1='18' x2='21' y2='18' />
            </svg>
          </button>
          <span className='font-bold text-lg'>Finora</span>
        </header>

        <main className='flex-1 p-4 md:p-8'>
          <Routes>
            <Route path="/" element={<Dashboard txns={txns} />} />
            <Route path="/transactions" element={<Transactions txns={txns} addTransaction={addTransaction} deleteTransaction={deleteTransaction} editTransaction={editTransaction} />} />
            <Route path="/budgets" element={<Budgets txns={txns} />} />
            <Route path="/analytics" element={<Analytics txns={txns} />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
