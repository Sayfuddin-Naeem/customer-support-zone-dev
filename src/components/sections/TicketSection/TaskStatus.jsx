import React from 'react'
import StatusCard from '../../features/StatusCard/StatusCard';
import { getDataFromLS } from '../../../utils/LocalStorage';

function TaskStatus({eventHandler}) {
  const tasks = getDataFromLS("status");
  // console.log(tasks);

  return (
    <>
      {
        (tasks.length ?
          tasks.map((elm) => {
            return <StatusCard key={elm.id} onClick={eventHandler} task={elm} />
          }) :
          <p className="text-dark-05">There are no tasks in progress right now.</p>)
      }
    </>
  );
}

export default TaskStatus;