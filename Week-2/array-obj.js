'use strict';

const tasks = [
  { id: 1, title: 'Learn Flexbox', status: 'done', priority: 'high', estimate: 40, owner: { name: 'Alex' } },
  { id: 2, title: 'Practice CSS Grid', status: 'open', priority: 'high', estimate: 50, owner: { name: 'Sam' } },
  { id: 3, title: 'Read Git basics', status: 'open', priority: 'medium', estimate: 25, owner: { name: 'Alex' } },
  { id: 4, title: 'Build a DOM demo', status: 'done', priority: 'low', estimate: 35, owner: { name: 'Mia' } }
];

console.log('1) for loop - classic counter loop');
for (let i = 0; i < tasks.length; i += 1) {
  console.log(i + 1, tasks[i].title);
}

console.log('2) for...of - read each item');
for (const task of tasks) {
  console.log(`${task.title}: ${task.status}`);
}

console.log('3) while - repeat while a condition is true');
let index = 0;
while (index < tasks.length) {
  console.log('Task id:', tasks[index].id);
  index += 1;
}

// map transforms every item and returns a new array with the same length.
const taskTitles = tasks.map((task) => task.title.toUpperCase());

// filter keeps only items that pass the condition.
const openTasks = tasks.filter((task) => task.status === 'open');
const urgentTasks = tasks.filter((task) => task.priority === 'high' && task.status === 'open');

// reduce combines many items into one value. Always provide an initial value.
const totalMinutes = tasks.reduce((sum, task) => sum + task.estimate, 0);
const countByStatus = tasks.reduce((counts, task) => {
  counts[task.status] = (counts[task.status] ?? 0) + 1;
  return counts;
}, {});

// Useful production methods: find, some, every, includes.
const nextUrgentTask = tasks.find((task) => task.priority === 'high' && task.status === 'open');
const hasOpenWork = tasks.some((task) => task.status === 'open');
const allHaveOwners = tasks.every((task) => Boolean(task.owner?.name));
const hasGridTask = taskTitles.includes('PRACTICE CSS GRID');

// sort changes the original array, so copy first when original order matters.
const sortedByEstimate = [...tasks].sort((a, b) => a.estimate - b.estimate);

// Nested object access and destructuring.
const project = {
  name: 'Frontend learning sprint',
  settings: { theme: 'dark', notifications: true },
  members: [{ name: 'Alex', role: 'learner' }, { name: 'Sam', role: 'reviewer' }]
};
const { name: projectName, settings: { theme } } = project;
const firstMember = project.members[0]?.name ?? 'No member';

console.log('\nTask titles:', taskTitles);
console.log('Open tasks:', openTasks.map((task) => task.title));
console.log('Urgent tasks:', urgentTasks.map((task) => task.title));
console.log('Total estimated minutes:', totalMinutes);
console.log('Count by status:', countByStatus);
console.log('Next urgent task:', nextUrgentTask?.title ?? 'None');
console.log('Has open work?', hasOpenWork, '| All owners assigned?', allHaveOwners, '| Grid task exists?', hasGridTask);
console.log('Sorted copy:', sortedByEstimate.map((task) => `${task.title} (${task.estimate})`));
console.log('Project:', projectName, '| Theme:', theme, '| First member:', firstMember);