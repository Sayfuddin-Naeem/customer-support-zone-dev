import React from 'react'
import ResolvedCard from '../../features/ResolvedCard/ResolvedCard';
import { getDataFromLS } from '../../../utils/LocalStorage';

function TaskResolved() {
  const resolvedTasks = getDataFromLS("resolved");
  return (
    <>
      {
        (resolvedTasks.length ? 
          resolvedTasks.map(curTask => {
            return <ResolvedCard key={curTask.id} task={curTask}></ResolvedCard>;
          }) :
          <p className="text-dark-05">No resolved tasks yet.</p>
        )
      }
    </>
  );
}

export default TaskResolved;