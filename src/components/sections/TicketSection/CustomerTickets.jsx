import React, { use, useState } from 'react'
import TicketCard from '../../features/TicketCard/TicketCard';

function CustomerTickets({ticketsData, eventHandler}) {
  const [tickets, setTickets] = useState(use(ticketsData));

  const handleCustomerTicket = (id)=> {
    const data = tickets.find(elm => elm.id === id);
    eventHandler(data);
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