import React from 'react'
import CustomerTickets from './CustomerTickets';
import TaskStatus from './TaskStatus';
import TaskResolved from './TaskResolved';

function TicketSection() {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-[5fr_1fr] px-12 lg:px-32 pb-15 lg:pb-32 mt-10 lg:mt-0'>
        <TicketSectionChild
            heading={"Customer Tickets"}
            children={<CustomerTickets />}
            className={""} 
        />
        <div className="hidden lg:flex lg:flex-col lg:gap-12">
            <TicketSectionChild
                heading={"Task Status"}
                children={<TaskStatus />}
                className={""}
            />
            <TicketSectionChild
                heading={"Resolved Task"}
                children={<TaskResolved />}
                className={""}
            />
        </div>
    </div>
  );
}

function TicketSectionChild({className, heading,children}){
    return (
        <div className={className}>
            <h2 className='font-semibold text-[1.8rem] lg:text-[2.4rem] text-dark-03 mb-[1.6rem]'>{heading}</h2>
            {children}
        </div>
    );
}

export default TicketSection;