import React from 'react'
import FA from '../../../utils/fa.jsx';

function PlayersCard() {
  return (
    <>
        <div className="card bg-base-100 w-120 shadow p-6">
        <figure>
            <img
              src="https://i.ibb.co.com/xWQbH0D/mohammad-naim.png"
              alt="Shoes" />
        </figure>
        <div className="mt-[2.55rem]">
            <div className="flex gap-6 mb-[1.75rem] items-center">
                <FA icon="user"></FA>
                <h2 className="card-title font-semibold text-[2rem]">Tamim Iqbal</h2>
            </div>
            <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                    <FA icon="flag" className="text-dark-03"></FA>
                    <p className="text-dark-03">Bangladesh</p>
                </div>
                <div className="badge badge-xl badge-dash border-[#B3E240] h-12 rounded-2xl">Batting</div>
            </div>
            <div className="card-actions justify-end">
                <button className="btn btn-primary">Choose Player</button>
            </div>
        </div>
        </div>
        
    </>
  )
}

export default PlayersCard;