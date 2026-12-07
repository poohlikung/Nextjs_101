import React from 'react'
import Counter from '../components/Counter'
const Counterpage = () => {
  return (
    <main><h1 className='text-3xl font-bold'>
        ตัวอย่าง counter</h1>
        <div className='mt-6'>
        <Counter/>
        </div>
        </main>
  )
}

export default Counterpage