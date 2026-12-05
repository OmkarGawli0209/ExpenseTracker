import React, { useState } from 'react'
import { Pen, Trash5} from 'reicon-react'
import { useExpense } from './context/expenseContext'
import { EditExpense } from './popup/EditExpense'

export const Categorys = () => {
  const{expenses,deleteExpense}=useExpense();
  const[selectExpense,setSelectedExpense]=useState(null);
  const[query,setQuery]=useState("");
  const result = expenses.filter((expense)=>
    expense.title.toLowerCase().includes(query.toLowerCase()) || expense.date.toLowerCase().includes(query.toLowerCase())
);
const[category,setCategory]=useState("All");
const isFiltering = query.trim()!="";
  
  return (
    <main className='w-full max-w-7xl mx-auto'>
      <div className='mb-6 mx-4 flex flex-col items-start gap-4  sm:flex-row sm:items-center sm:justify-between'>
        <h2 className='text-xl font-bold text-[#19233C]'>Expense Management</h2>
        
          <button className='w-fit px-4 py-2 rounded-lg text-white bg-violet-700'>AI Insights</button>

        
      </div>
      <div className='overflow-hidden  rounded-2xl border border-slate-200 bg-white  p-6'>

        <div className='flex  justify-between gap-4 sm:flex-row flex-wrap' >
          <input
            type="search"
            placeholder='Search expenses...'
            className='w-full min-w-0 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 sm:max-w-xs '
            value={query}
            onChange={(e)=>setQuery(e.target.value)}

          />
          <select className='w-full  min-w-0  rounded-lg border border-slate-300 bg-white px-4 py-3 sm:max-w-xs '>
            <option>All Categories</option>
            <option >Food</option>
            <option >Transport</option>
            <option >Shopping</option>
            <option >Entertainment</option>
            <option >Health</option>
            <option >Education</option>
            <option >Other</option>




          </select>
        </div>
        {
          isFiltering ? 

      (  <section className='filter-data'>
        {query.trim() !== "" &&
         (result.length > 0 ? (
          <div className='mt-6 overflow-x-auto'>
          <h1 className='font-bold text-3xl text-green-700'>Results</h1>
          <table className='w-full table-fixed text-left [&_th]:py-4 [&_th]:px-4 [&_td]:px-4 [&_td]:py-4'>
           <thead>
            <tr className='border-b border-slate-200 bg-slate-50'>
              <th className='w-[20%] px-4 py-4'>EXPENSE</th>
              <th className='w-[20%] px-4 py-4'>CATEGORY</th>
              <th className='w-[20%] px-4 py-4'>DATE</th>
              <th className='w-[20%] px-4 py-4'>AMOUNT</th>
              <th className='w-[20%] px-4 py-4'>ACTIONS</th>

            </tr></thead>
           <tbody>
            {result.map((e)=>(
              <tr key={e.id} className='border-b border-slate-100'>
              <td>{e.title}</td>
              <td>{e.category}</td>
              <td>{e.date}</td>
              <td>₹{e.amount}</td>
              
              
              
              <td className='flex gap-3'>
                <button onClick={()=> setSelectedExpense(e)}><Pen size={24} /></button>
                <button onClick={()=>{deleteExpense(e.id)}}><Trash5 size={24} /></button>
              </td>
            </tr>


            ))}
            


</tbody>
          </table>
        </div> 
          
        ):
        ( <div className='flex justify-center items-center'>
          <p className='text-red-500 font-bold font-serif text-3xl'>NOT FOUND....</p>
        </div>

        ))}
        </section>
      ):
      
      ( 

         <section className='actual-data'>
        <div className='mt-6 overflow-x-auto'>
          <table className='w-full table-fixed text-left [&_th]:py-4 [&_th]:px-4 [&_td]:px-4 [&_td]:py-4'>
           <thead>
            <tr className='border-b border-slate-200 bg-slate-50'>
              <th className='w-[20%] px-4 py-4'>EXPENSE</th>
              <th className='w-[20%] px-4 py-4'>CATEGORY</th>
              <th className='w-[20%] px-4 py-4'>DATE</th>
              <th className='w-[20%] px-4 py-4'>AMOUNT</th>
              <th className='w-[20%] px-4 py-4'>ACTIONS</th>

            </tr></thead>
           <tbody>
            {expenses.map((e)=>(
              <tr key={e.id} className='border-b border-slate-100'>
              <td>{e.title}</td>
              <td>{e.category}</td>
              <td>{e.date}</td>
              <td>₹{e.amount}</td>
              
              
              
              <td className='flex gap-3'>
                <button onClick={()=> setSelectedExpense(e)}><Pen size={24} /></button>
                <button onClick={()=>{deleteExpense(e.id)}}><Trash5 size={24} /></button>
              </td>
            </tr>


            )) }
            


</tbody>
          </table>
        </div>
        </section> 
       )
}
        


      </div>

           {selectExpense && <EditExpense expense={selectExpense} onClose={()=>setSelectedExpense(null)}  />}
    </main>
  )
}
