import React from 'react'
import StatesCounter from '../StatesCounter/StatesCounter';
import TicketSection from '../TicketSection/TicketSection';

function MainContent() {
  return (
    <div className='bg-bg-body'>
        <StatesCounter></StatesCounter>
        <TicketSection></TicketSection>
    </div>
  )
}

export default MainContent;