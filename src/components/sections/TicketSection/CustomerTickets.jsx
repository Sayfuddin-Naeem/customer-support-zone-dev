import React, { use } from 'react'
import TicketCard from '../../features/TicketCard/TicketCard';

function CustomerTickets({ tickets, setTickets, fetchPromise, eventHandler }) {
  const initialData = use(fetchPromise);

  if(tickets.length === 0 && initialData.length > 0){
    setTickets(initialData);
  }

  const handleCustomerTicket = (data)=> {
    eventHandler({id: data.id, title: data.title});
    // console.log("From ticket container");
  };
  
  return (
    <>
      {
        tickets.map(ticket => {
          return <TicketCard key={ticket.id} clickHandle={handleCustomerTicket}  ticket={ticket}></TicketCard>;
        })
      }
    </>
  );
}

export default CustomerTickets;