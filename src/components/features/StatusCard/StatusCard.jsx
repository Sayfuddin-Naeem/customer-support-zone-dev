import React from 'react';
import { toast } from 'react-toastify';

function StatusCard({task, onClick}) {
  function handleComplete(){
    toast.success(`${task.title} is completed successfully`);
    onClick(task.id);
  }
  return (
    <div className="card w-full bg-base-100 shadow-card">
      <div className="card-body">
          <h3 className="card-title text-dark-04 font-medium text-[1.8rem]">{task.title}</h3>
          <div className="card-actions">
              <button
                onClick={handleComplete}
                className={"btn btn-xl bg-bg-btn w-full text-white font-semibold h-15"}>Complete</button>
          </div>
      </div>
    </div>
  );
}

export default StatusCard;