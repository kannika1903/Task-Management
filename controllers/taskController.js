import prisma from "../prisma/client.js";

export const createTask = async (req, res) => {
  const { title, description, assignedTo } = req.body;
  try {
    const task = await prisma.task.create({
      data: { title, description, assignedTo },
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTasks = async (req, res) => {
  const { role, id } = req.user;
  try {
    let tasks;
    if (role === "ADMIN" || role === "MANAGER") {
      tasks = await prisma.task.findMany({ include: { assignedUser: true } });
    } else {
      tasks = await prisma.task.findMany({ where: { assignedTo: id } });
    }
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTask = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;
  const { id, role } = req.user;

  try {
    const task = await prisma.task.findUnique({ where: { id: Number(taskId) } });

    if (!task) return res.status(404).json({ error: "Task not found" });

    // Only assigned user can update task
    if (role !== "ADMIN" && task.assignedTo !== id) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const updatedTask = await prisma.task.update({
      where: { id: Number(taskId) },
      data: { status },
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const deleteTask = async (req, res) => {
    const { taskId } = req.params;
    const { role } = req.user;
  
    try {
      const task = await prisma.task.findUnique({ where: { id: Number(taskId) } });
  
      if (!task) return res.status(404).json({ error: "Task not found" });
  
      // Only ADMIN or MANAGER can delete tasks
      if (role !== "ADMIN" && role !== "MANAGER") {
        return res.status(403).json({ error: "Forbidden" });
      }
  
      await prisma.task.delete({ where: { id: Number(taskId) } });
  
      res.json({ message: "Task deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  