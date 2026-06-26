import React from 'react'

const TransactionTable = ({txns}) => {
  return (
    
       <table className='w-full text-left text-sm'>
                <thead className=''>
                    <tr>
                        <th className='bg-gray-500 p-3 text-xs border-b uppercase rounded-tl-2xl'>Date</th>
                        <th className='bg-gray-500 p-3 text-xs border-b uppercase '>Vendor</th>
                        <th className='bg-gray-500 p-3 text-xs border-b uppercase '>Category</th>
                        <th className='bg-gray-500 p-3 text-xs border-b uppercase '>Method</th>
                        <th className='bg-gray-500 p-3 text-xs border-b uppercase rounded-tr-2xl'>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {txns.map((t) => (
                        <tr key={t.id} className="odd:bg-gray-50">
                            <td className="p-3 border-b border-gray-100">{t.date}</td>
                            <td className="p-3 border-b border-gray-100">{t.vendor}</td>
                            <td className="p-3 border-b border-gray-100">{t.category}</td>
                            <td className="p-3 border-b border-gray-100">{t.method}</td>
                            <td className={`p-3 border-b border-gray-100 ${t.type === "income" ? "text-green-500" : "text-red-500"}`}>
                                {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
    
  )
}

export default TransactionTable
