import React from 'react'

function ResolvedCard({task}) {
  return (
    <div className="bg-bg-resolve px-[1.6rem] py-8 shadow-card rounded-xl">
      {task.title}
    </div>
  );
}

export default ResolvedCard;