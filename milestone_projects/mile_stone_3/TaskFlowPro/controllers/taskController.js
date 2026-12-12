
const Task = require("../models/taskModel");

// CREATE TASK
exports.createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL TASKS - SEARCH, FILTER, SORT, PAGINATION
exports.getTasks = async (req, res, next) => {
    try {
        const {
            status,
            priority,
            search,
            sort = "latest",
            page = 1,
            limit = 10,
            category
        } = req.query;

        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;
        if (category) filter.category = category;

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        const sortOptions = {
            latest: { createdAt: -1 },
            oldest: { createdAt: 1 },
            dueDate: { dueDate: 1 }
        };

        if (!sortOptions[sort]) {
            return res.status(400).json({
                success: false,
                message: "Invalid sort option"
            });
        }

        const pageNumber = Math.max(1, Number(page));
        const limitNumber = Math.min(100, Math.max(1, Number(limit)));

        if (!Number.isInteger(pageNumber) || !Number.isInteger(limitNumber)) {
            return res.status(400).json({
                success: false,
                message: "Page and limit must be valid numbers"
            });
        }

        const total = await Task.countDocuments(filter);

        const tasks = await Task.find(filter)
            .sort(sortOptions[sort])
            .skip((pageNumber - 1) * limitNumber)
            .limit(limitNumber);

        res.status(200).json({
            success: true,
            total,
            currentPage: pageNumber,
            totalPages: Math.ceil(total / limitNumber),
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// GET SINGLE TASK
exports.getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
exports.updateTask = async (req, res, next) => {
    try {
        const allowedFields = [
            "title", "description", "status",
            "priority", "dueDate", "category"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.hasOwn(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one valid field to update"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// DELETE TASK
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// TASK STATISTICS
exports.getTaskStats = async (req, res, next) => {
    try {
        const stats = await Task.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const summary = {
            total: await Task.countDocuments(),
            pending: 0,
            inProgress: 0,
            completed: 0
        };

        stats.forEach(item => {
            if (item._id === "Pending") summary.pending = item.count;
            if (item._id === "In Progress") summary.inProgress = item.count;
            if (item._id === "Completed") summary.completed = item.count;
        });

        res.status(200).json({
            success: true,
            message: "Task statistics retrieved successfully",
            data: summary
        });
    } catch (error) {
        next(error);
    }
};

// OVERDUE TASKS
exports.getOverdueTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({
            dueDate: { $lt: new Date() },
            status: { $ne: "Completed" }
        }).sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// UPCOMING TASKS
exports.getUpcomingTasks = async (req, res, next) => {
    try {
        const now = new Date();
        const nextSevenDays = new Date();
        nextSevenDays.setDate(now.getDate() + 7);

        const tasks = await Task.find({
            dueDate: { $gte: now, $lte: nextSevenDays },
            status: { $ne: "Completed" }
        }).sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};
