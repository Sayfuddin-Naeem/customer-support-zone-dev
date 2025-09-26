import React from 'react'

function TicketCard({open = true}) {
  const badgeClass = `flex gap-4 items-center order-[-1] lg:order-1 max-w-60 px-[1.2rem] py-2 rounded-full h-14 ${open ? `bg-badge-01` : `bg-badge-02`}`;
  const circleClass = `w-6 h-6 rounded-full ${open ? `bg-bg-btn` : `bg-priority-02`}`;
  const textClass = `font-medium ${open ? `text-badge-tx-01` : `text-badge-tx-02`}`;

  return (
    <div className="card lg:w-200 2xl:w-206 bg-base-100 card-xl shadow-card">
        <div className="card-body">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-3.5 mb-[2rem]">
                <h3 className="card-title font-medium text-[1.6rem] lg:text-[1.8rem] text-dark-04">
                    Two-Factor Authentication Issue
                </h3>
                <div className={badgeClass}>
                    <div className={circleClass}></div>
                    <p className={textClass}>{open ? "Open" : "In-Progress"}</p>
                </div>
            </div>
            <p className='text-dark-05 text-center lg:text-left mb-[2rem] lg:mb-[1.6rem]'>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="flex lg:justify-between gap-10 lg:gap-4">
                <div className="flex flex-col lg:flex-row items-center gap-[1.6rem]">
                    <p className="font-medium text-dark-05 text-[1.4rem]">#1001</p>
                    <h4 className="font-medium text-priority-02 text-[1.4rem]">MEDIUM PRIORITY</h4>
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-[1.6rem]">
                    <p className="text-dark-05 text-[1.4rem]">Sayfuddin Naeem</p>
                    <h4 className="text-dark-05 text-[1.4rem]">01/17/2024</h4>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TicketCard;