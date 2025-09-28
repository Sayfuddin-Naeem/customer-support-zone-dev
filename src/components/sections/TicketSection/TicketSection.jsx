import React, { Suspense, useState } from 'react'
import CustomerTickets from './CustomerTickets';
import TaskStatus from './TaskStatus';
import TaskResolved from './TaskResolved';
import TaskForMobile from './TaskForMobile';

function TicketSection({eventHandler, fetchPromise}) {
    const [tickets, setTickets] = useState([]);
    const {handleTicket, handleTask} = eventHandler;

    function handleTaskEvent(id){
        handleTask(id);
        // console.log(setTickets);
        setTickets(prev => prev.filter(elm => elm.id !== id))
        // console.log("ticketSection removeId");
    }

  return (
    <div className='grid grid-cols-1 lg:grid-cols-[5fr_1fr] gap-12.5 px-12 lg:px-32 pb-15 lg:pb-32 mt-10 lg:mt-0'>
        
        <TaskForMobile eventHandler={handleTaskEvent} />

        <Suspense
          fallback={<span className="mx-auto w-15 loading loading-bars"></span>}>
            <TicketSectionChild
                heading={"Customer Tickets"}
                children={
                    <CustomerTickets
                        eventHandler={handleTicket}
                        fetchPromise={fetchPromise}
                        tickets={tickets}
                        setTickets={setTickets}

                    />
                }
                childClassName={"grid lg:grid-cols-[repeat(auto-fill,minmax(51.3rem,1fr))] gap-6"}
            />
             
        </Suspense>

        <div className="hidden lg:flex lg:flex-col lg:gap-12">
            <TicketSectionChild
                heading={"Task Status"}
                children={<TaskStatus
                    eventHandler={handleTaskEvent} />
                }
                childClassName={"flex flex-col gap-6.5"}
            />
            <TicketSectionChild
                heading={"Resolved Task"}
                children={<TaskResolved />}
                childClassName={"flex flex-col gap-6.5"}
            />
        </div>
    </div>
  );
}

function TicketSectionChild({className = "", heading,children, childClassName}){
    return (
        <div className={className}>
            <h2 className='font-semibold text-[1.8rem] lg:text-[2.4rem] text-dark-03 mb-[1.6rem]'>{heading}</h2>
            <div className={childClassName}>
                {children}
            </div>
        </div>
    );
}

export default TicketSection;