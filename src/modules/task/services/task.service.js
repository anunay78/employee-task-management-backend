import Task from "../model/task.model.js";

export const createTaskService = async (body) => {
  return await Task.create(body);
};

export const getTasksService = async (search) => {
  const tasks = await Task.find().sort({ createdAt: -1 });

  if (!search) return tasks;

  const keyword = search.toLowerCase();

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(keyword)
  );

  return filteredTasks;
};
export const updateTaskService = async (id, body) => {
  return await Task.findByIdAndUpdate(id, body, {
    new: true,
    runValidators: true,
  });
};

export const deleteTaskService = async (id) => {
  return await Task.findByIdAndDelete(id);
};