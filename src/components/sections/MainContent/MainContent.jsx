import React, { useState } from 'react'
import StatesCounter from '../StatesCounter/StatesCounter';
import TicketSection from '../TicketSection/TicketSection';
import { countDataLS, setDataToLS } from '../../../utils/LocalStorage';

function MainContent() {
  const [counter, setCounter] = useState({
    progress: countDataLS("status"),
    resolved: countDataLS("resolved")
  });

  const handleTicket = (data) =>{
    setDataToLS(data, "status");
    setCounter((prev) => ({
      ...prev,
      progress: countDataLS("status"),
    }));

    // console.log("From main container", counter);
  };

  return (
    <div className='bg-bg-body'>
        <StatesCounter counter={counter}></StatesCounter>
        <TicketSection eventHandler={handleTicket}></TicketSection>
    </div>
  )
}

export default MainContent;