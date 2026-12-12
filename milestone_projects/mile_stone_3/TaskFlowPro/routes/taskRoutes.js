
const express = require("express");
const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats,
    getOverdueTasks,
    getUpcomingTasks
} = require("../controllers/taskController");

// Specific routes first
router.get("/stats", getTaskStats);
router.get("/overdue", getOverdueTasks);
router.get("/upcoming", getUpcomingTasks);

// CRUD routes
router.route("/")
    .post(createTask)
    .get(getTasks);

router.route("/:id")
    .get(getTaskById)
    .patch(updateTask)
    .delete(deleteTask);

module.exports = router;
