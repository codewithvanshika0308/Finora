import Transactions from './components/Transactions'
import './App.css'
import Sidebar from './components/Sidebar'
import { useState } from 'react'
import transactions from './data/transactions'

function App() {
const [txns, setTxns] = useState(transactions)


  return (
    <>
      <div className='flex min-h-screen'>
        <Sidebar />
        <main className='p-8 flex-1'>
          <Transactions />
        </main>
      </div>
    </>
  )
}

export default App
