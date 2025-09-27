import React from 'react'
import StatesCounter from '../StatesCounter/StatesCounter';
import TicketSection from '../TicketSection/TicketSection';
import { setDataToLS } from '../../../utils/LocalStorage';

function MainContent() {
  const handleTicket = (data) =>{
    setDataToLS(data, "status");
    console.log("From main container");
  };
  return (
    <div className='bg-bg-body'>
        <StatesCounter></StatesCounter>
        <TicketSection eventHandler={handleTicket}></TicketSection>
    </div>
  )
}

export default MainContent;