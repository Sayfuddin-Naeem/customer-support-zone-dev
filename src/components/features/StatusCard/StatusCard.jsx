import React from 'react'
import Button from '../../shared/Button';

function StatusCard({task}) {
  return (
    <div className="card w-full bg-base-100 shadow-card">
      <div className="card-body">
          <h3 className="card-title text-dark-04 font-medium text-[1.8rem]">{task.title}</h3>
          <div className="card-actions">
              <Button btnName={"Complete"} className={"btn btn-xl bg-bg-btn w-full text-white font-semibold h-15"}></Button>
          </div>
      </div>
    </div>
  );
}

export default StatusCard;