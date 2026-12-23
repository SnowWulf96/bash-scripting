import assert from 'node:assert/strict';
import {lessons} from '../curriculum.js';
import {evaluateScenario} from '../scenario.js';
let count=0;for(const lesson of lessons)for(let i=0;i<lesson.exercise.options.length;i++){assert.equal(evaluateScenario(lesson,i).passed,i===lesson.exercise.correct,lesson.id);count++;}
console.log(count+' execution checks passed (fictional case responses; external commands and services not executed).');
