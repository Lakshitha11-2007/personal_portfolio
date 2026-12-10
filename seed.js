require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const sample = [
  {
    title: 'Task Manager App',
    description: 'A simple to-do app with add, edit, delete and filter features.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/yourname/task-manager',
    live: '#'
  },
  {
    title: 'Weather Dashboard',
    description: 'Shows live weather of any city using a public weather API.',
    tech: ['React', 'API'],
    github: 'https://github.com/yourname/weather-dashboard',
    live: '#'
  },
  {
    title: 'Blog REST API',
    description: 'Backend REST API for a blog with CRUD operations and MongoDB.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/yourname/blog-api',
    live: '#'
  }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio');
  await Project.deleteMany({});
  await Project.insertMany(sample);
  console.log('Sample projects added!');
  process.exit(0);
})();
