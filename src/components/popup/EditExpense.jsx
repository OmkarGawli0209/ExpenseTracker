
import { X } from 'reicon-react';
import { useExpense } from '../context/expenseContext';
import { useState } from 'react';
export const EditExpense = ({onClose}) => {
const{updateExpense}=useExpense();

  return (
   <div className='inset-0 fixed z-20 flex items-center justify-center bg-black/40 p-10'>
   <div className='w-full max-w-sm rounded-xl bg-white p-6 flex flex-col gap-6'>
  <div className='flex justify-end'>
    <button className="" onClick={onClose}><X size={18} /></button>
  </div>
   <form className='flex flex-col gap-4' onSubmit={(e)=>{
   updateExpense();
    e.preventDefault();
    onClose();
   }}>
            <label >Expense Title</label>
            <input required type="text" className="w-full rounded-lg border border-gray-400 py-2 px-3 outline-none focus:border-green-500" />
            <label >Amount (₹)</label>
            <input required type="number" className="w-full rounded-lg border border-gray-400 py-2 px-3 outline-none focus:border-green-500" min={1}  />
            <label>Category</label>
            <select required name="category" id="category" className="w-full rounded-lg border border-gray-400 py-2 px-3 outline-none " >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Health">Health</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>

            </select>

            <label >Date</label>
            <input required type="date" className="w-full rounded-lg border border-gray-400 py-2 px-3 outline-none focus:border-green-500" />
            <div className="mt-5 flex justify-end gap-3">
              <button className="px-4 py-2 rounded-lg border border-green-400 text-[#059669] transition hover:bg-[#059669] hover:text-white ">Save Changes</button>
              <button className="px-4 py-2 rounded-lg border border-red-200 text-red-500 transition hover:bg-red-500 hover:text-white" type="button" onClick={onClose}>Cancel</button>
            </div>

          </form>
   </div>
   </div>
  );
}
