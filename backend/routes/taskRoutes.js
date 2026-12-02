const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  triggerErrorTest
} = require('../controllers/taskController');

// Global error handler test endpoint (GET /api/trigger-error)
router.get('/trigger-error', triggerErrorTest);

// Task CRUD Routes (Base path: /api/tasks)
router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;
