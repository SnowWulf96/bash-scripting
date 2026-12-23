export function evaluateScenario(lesson,choice){
 const exercise=lesson?.exercise;
 if(!exercise||!Array.isArray(exercise.options)||!Number.isInteger(choice)||choice<0||choice>=exercise.options.length)return {passed:false,feedback:'Choose a response before checking.'};
 const passed=choice===exercise.correct;
 return {passed,feedback:passed?'Correct. '+exercise.explanation:'Revisit the evidence and the concept, then choose another response.'};
}
export const canComplete=(lesson,progress)=>{const draft=progress.drafts[lesson?.id];return Boolean(lesson&&typeof draft==='string'&&draft.trim()!==''&&progress.passed.includes(lesson.id)&&evaluateScenario(lesson,Number(draft)).passed);};
