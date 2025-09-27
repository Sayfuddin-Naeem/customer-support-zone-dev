import React, { Suspense, useState } from 'react'
import StatesCounter from '../StatesCounter/StatesCounter';
import TicketSection from '../TicketSection/TicketSection';
import getDataFromAPI from '../../../services/getDataFromAPI';
import { countDataLS, setDataToLS, getDataFromLS, removeDataFromLS } from '../../../utils/LocalStorage';

function MainContent() {
  const [counter, setCounter] = useState({
    progress: countDataLS("status"),
    resolved: countDataLS("resolved")
  });
  
  const fetchPromise = getDataFromAPI();
  
  const handleTicket = (data) =>{
    setDataToLS(data, "status");
    setCounter((prev) => ({
      ...prev,
      progress: countDataLS("status"),
    }));

    // console.log("From main container", counter);
  };

  const handleTask = (id)=> {
    const dataFromLs = getDataFromLS("status");
    const curTask = dataFromLs.find(elm => elm.id === id);
    // console.log(`curtask ${curTask}`);

    if(curTask){
      setDataToLS(curTask, "resolved");
    }
    // console.log("id", id);
    removeDataFromLS(id, "status");

    setCounter({
      progress: countDataLS("status"),
      resolved: countDataLS("resolved"),
    });
  }

  return (
    <div className='bg-bg-body flex flex-col items-center justify-center relative'>
        <StatesCounter counter={counter}></StatesCounter>

        <Suspense
          fallback={<span className="absolute bottom-10 w-15 loading loading-bars"></span>}>
            <TicketSection
              eventHandler={{handleTicket, handleTask}}
              fetchPromise={fetchPromise}>
              </TicketSection>
             
        </Suspense>
    </div>
  )
}

export default MainContent;