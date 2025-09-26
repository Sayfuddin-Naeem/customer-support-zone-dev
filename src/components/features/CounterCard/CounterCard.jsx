import React from 'react';
// import bg1 from '../../../assets/images/vector1.png';
// import bg2 from '../../../assets/images/vector2.png';

function CounterCard({className = '', cardName, count}) {
  return (
    <div className={`w-full flex flex-col justify-center items-center gap-6 p-16 rounded-[0.8rem] ${className}`}>
        <p className="text-white text-[1.8rem] lg:text-[2.4rem]">{cardName}</p>
        <p className="text-white text-[4rem] lg:text-[6rem]">{count}</p>
    </div>
  )
}

export default CounterCard;