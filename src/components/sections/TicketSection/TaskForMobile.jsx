import React from 'react';
import TaskStatus from './TaskStatus';
import TaskResolved from './TaskResolved';

function TaskForMobile({eventHandler}) {
  return (
    <div className="lg:hidden flex flex-col gap-6">
          
          <div className="collapse collapse-arrow border border-base-300 bg-gray-50">
            <input type="checkbox" className="peer" />
            <div className="collapse-title text-[1.8rem] font-semibold mb-8">
              See Task Status
            </div>
            <div className="collapse-content flex flex-col gap-6 mb-2">
                <TaskStatus eventHandler={eventHandler}></TaskStatus>
            </div>
          </div>
          
          <div className="collapse collapse-arrow border border-base-300 bg-base-100">
            <input type="checkbox" className="peer" />
            <div className="collapse-title text-[1.8rem] font-semibold mb-4">
              See Resolved Task
            </div>
            <div className="collapse-content flex flex-col gap-6 mb-2">
              <TaskResolved></TaskResolved>
            </div>
          </div>

        </div>
  )
}

export default TaskForMobile;