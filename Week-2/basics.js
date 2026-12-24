'use strict';

// const is used when the variable will not be reassigned.
const courseName = 'Frontend Foundations';
const learner = { name: 'Alex', city: 'Jaipur' };

// let is used when the variable needs a new value later.
let completedLessons = 2;
completedLessons += 1;

// JavaScript primitive values and a reference (object) value.
const price = 499.5;                 // number
const isEnrolled = true;             // boolean
const missingValue = undefined;      // undefined
const emptyValue = null;             // intentional absence
const topics = ['CSS', 'Git', 'JS']; // array (object-like)

// Function declaration: input parameters go in; return sends a result out.
function getProgress(completed, total) {
  if (total <= 0) return 0;
  return Math.round((completed / total) * 100);
}

// Arrow function: useful for short callbacks and small helpers.
const formatCurrency = (amount) => `₹${amount.toFixed(2)}`;

// Comparison operators return true/false. Prefer === over ==.
const hasFinishedBasics = completedLessons === 3;
const canAccessNextLesson = isEnrolled && hasFinishedBasics;

// Conditional expression: choose one value based on a condition.
const learnerLevel = completedLessons >= 3 ? 'ready for practice' : 'keep learning';

// switch is useful when one value can match several named cases.
let nextAction;
switch (learnerLevel) {
  case 'ready for practice':
    nextAction = 'Build the mini project';
    break;
  default:
    nextAction = 'Revise the examples';
}

const progress = getProgress(completedLessons, topics.length);

console.log('Course:', courseName);
console.log('Learner:', learner.name, 'from', learner.city);
console.log('Price:', formatCurrency(price));
console.log('Types:', typeof courseName, typeof price, typeof isEnrolled, typeof topics);
console.log('null check:', emptyValue === null, '| undefined:', missingValue === undefined);
console.log('Progress:', `${progress}%`);
console.log('Can access next lesson:', canAccessNextLesson);
console.log('Next action:', nextAction);
console.log('Topics:', topics.join(' | '));