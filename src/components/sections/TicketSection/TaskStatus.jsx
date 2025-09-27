import React from 'react'
import StatusCard from '../../features/StatusCard/StatusCard';
import { getDataFromLS } from '../../../utils/LocalStorage';

function TaskStatus() {
  const tasks = getDataFromLS("status");

  return (
    <>
      {
        tasks.map((elm) => <StatusCard key={elm.id} task={elm} />)
      }
    </>
  );
}

export default TaskStatus;