import React from 'react'
import CounterCard from '../../features/CounterCard/CounterCard';

function StatesCounter() {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-[2.4rem] p-12 lg:p-32 w-full'>
        <CounterCard count={0} cardName={"In-Progress"} className={"bg-counter-01"}></CounterCard>
        <CounterCard count={0} cardName={"Resolved"}  className={"bg-counter-02"}></CounterCard>
    </div>
  )
}

export default StatesCounter;