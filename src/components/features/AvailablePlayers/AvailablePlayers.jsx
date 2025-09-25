import React, { use } from 'react';
import PlayersCard from './PlayersCard';

const AvailablePlayers = ({playersData}) => {
  
  const players = use(playersData);
  console.log(players);
  return (
    <div className='mt-[3.2rem] grid grid-col-[repeat(auto-fill,minmax(40rem,1fr))]'>
      <PlayersCard></PlayersCard>
    </div>
  )
};

export default AvailablePlayers;