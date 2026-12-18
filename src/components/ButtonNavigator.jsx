import React from 'react'

function ButtonNavigator({ questions, buttonClickHandler, states }) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {questions.map((question, index) => {
        const isAnswered = states.answers[question.id]?.length > 0 ;
        
        const isCurrentQuestion = states.currentQuestion === index;
       
        const buttonClass = isCurrentQuestion
          ? "bg-emerald-500 text-white"
          : isAnswered
          ? "bg-indigo-600 text-white"
          : "bg-slate-100 text-slate-600";

        return (
          <button
            key={question.id}
            onClick={() => buttonClickHandler(index)}
            className={`aspect-square rounded-lg ${buttonClass} font-semibold`}
          >
            {index + 1}
          </button>
        );
      })}
      
    </div>
  );
}

export default ButtonNavigator
