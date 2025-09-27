import React from 'react'
import TicketCard from '../../features/TicketCard/TicketCard';

function CustomerTickets({ticketsData, eventHandler}) {
  
  // console.log("customerTicket removeId", removeId);

  // if(removeId){
  //   setTickets(prev => prev.filter(elm => elm.id !== removeId));
  // }

  const handleCustomerTicket = (data)=> {
    eventHandler({id: data.id, title: data.title});
    // console.log("From ticket container");
  };
  
  return (
    <>
      {
        ticketsData.map(ticket => {
          return <TicketCard key={ticket.id} clickHandle={handleCustomerTicket}  ticket={ticket}></TicketCard>;
        })
      }
    </>
  );
}

export default CustomerTickets;