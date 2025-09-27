import React from 'react'
import CounterCard from '../../features/CounterCard/CounterCard';

function StatesCounter({counter}) {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-[2.4rem] p-12 lg:p-32 w-full'>
        <CounterCard count={counter.progress} cardName={"In-Progress"} className={"bg-counter-01"}></CounterCard>
        <CounterCard count={counter.resolved} cardName={"Resolved"}  className={"bg-counter-02"}></CounterCard>
    </div>
  )
}

export default StatesCounter;