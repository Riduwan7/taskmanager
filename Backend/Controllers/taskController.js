import TaskSchema from "../Models/TaskSchema.js";
import { validateTask } from "../utils/validation.js";

export const getTasks = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query = { user: req.user.id };

    if (search) query.title = { $regex: search, $options: 'i' };
    if (status) query.status = status;

    const tasks = await TaskSchema.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await TaskSchema.countDocuments(query);

    res.json({
      tasks,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page)
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const createTask = async (req, res) => {
  const { error } = validateTask(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const newTask = new TaskSchema({ ...req.body, user: req.user.id });
    const task = await newTask.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await TaskSchema.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await TaskSchema.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};
