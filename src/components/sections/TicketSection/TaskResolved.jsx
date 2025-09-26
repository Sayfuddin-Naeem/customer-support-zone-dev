import React from 'react'
import ResolvedCard from '../../features/ResolvedCard/ResolvedCard';

function TaskResolved() {
  return (
    <>
      <ResolvedCard></ResolvedCard>
      <p className="text-dark-05">No resolved tasks yet.</p>
    </>
  );
}

export default TaskResolved;