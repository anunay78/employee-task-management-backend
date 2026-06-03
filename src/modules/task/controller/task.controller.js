import { successResponse, errorResponse } from "../../../utils/apiResponse.js";
import catchAsync from "../../../utils/asyncHandler.js";
import {
  createTaskService,
  getTasksService,
  updateTaskService,
  deleteTaskService,
} from "../services/task.service.js";

export const createTask = catchAsync(async (req, res) => {
  const task = await createTaskService(req.body);

  return successResponse(res, 201, "Task created successfully");
});

export const getTasks = catchAsync(async (req, res) => {
  const tasks = await getTasksService(req.query.search);

  return successResponse(res, 200, "Tasks fetched successfully", tasks);
});

export const updateTask = catchAsync(async (req, res) => {
  const { id } = req.params;

  const task = await updateTaskService(id, req.body);

  if (!task) {
    return errorResponse(res, 404, "Task not found");
  }

  return successResponse(res, 200, "Task updated successfully", task);
});

export const deleteTask = catchAsync(async (req, res) => {
  const { id } = req.params;

  const task = await deleteTaskService(id);

  if (!task) {
    return errorResponse(res, 404, "Task not found");
  }

  return successResponse(res, 200, "Task deleted successfully");
});