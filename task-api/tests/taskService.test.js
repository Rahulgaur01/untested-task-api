const taskService = require('../src/services/taskService');

describe('taskService.create', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should create a task with default values', () => {
    const task = taskService.create({
      title: 'Learn Node.js',
    });

    expect(task).toHaveProperty('id');
    expect(task.title).toBe('Learn Node.js');
    expect(task.status).toBe('todo');
    expect(task.priority).toBe('medium');
    expect(task.completedAt).toBeNull();
    expect(task).toHaveProperty('createdAt');
  });
});

test('should create a task with a custom priority and status', () => {
  const task = taskService.create({
    title: 'Build API',
    status: 'in_progress',
    priority: 'high',
  });

  expect(task.title).toBe('Build API');
  expect(task.status).toBe('in_progress');
  expect(task.priority).toBe('high');
});

describe('taskService.getByStatus', () => {
  beforeEach(() => {
    taskService._reset();
  });

  describe('taskService.getAll', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should return all tasks', () => {
    taskService.create({
      title: 'Task 1',
    });

    taskService.create({
      title: 'Task 2',
    });

    const tasks = taskService.getAll();

    expect(tasks).toHaveLength(2);
    expect(tasks[0].title).toBe('Task 1');
    expect(tasks[1].title).toBe('Task 2');
  });
});

  test('should return only tasks with the requested status', () => {
    taskService.create({
      title: 'Task 1',
      status: 'todo',
    });

    taskService.create({
      title: 'Task 2',
      status: 'done',
    });

    const tasks = taskService.getByStatus('todo');

    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('Task 1');
  });

  test('should not return tasks when the status is only a partial match', () => {
    taskService.create({
      title: 'Task 1',
      status: 'todo',
    });

    taskService.create({
      title: 'Task 2',
      status: 'done',
    });

    const tasks = taskService.getByStatus('do');

    expect(tasks).toHaveLength(0);
  });
});

describe('taskService.findById', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should return a task when given a valid id', () => {
    const task = taskService.create({
      title: 'Find this task',
    });

    const foundTask = taskService.findById(task.id);

    expect(foundTask).toBeDefined();
    expect(foundTask.id).toBe(task.id);
    expect(foundTask.title).toBe('Find this task');
  });

  test('should return undefined when given an invalid id', () => {
    const foundTask = taskService.findById('invalid-id');

    expect(foundTask).toBeUndefined();
  });
});

describe('taskService.update', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should update an existing task', () => {
    const task = taskService.create({
      title: 'Original title',
      priority: 'medium',
    });

    const updatedTask = taskService.update(task.id, {
      title: 'Updated title',
      priority: 'high',
    });

    expect(updatedTask).toBeDefined();
    expect(updatedTask.id).toBe(task.id);
    expect(updatedTask.title).toBe('Updated title');
    expect(updatedTask.priority).toBe('high');
  });

  test('should return null when updating a non-existent task', () => {
    const updatedTask = taskService.update('invalid-id', {
      title: 'Updated title',
    });

    expect(updatedTask).toBeNull();
  });
});

describe('taskService.remove', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should remove an existing task', () => {
    const task = taskService.create({
      title: 'Delete this task',
    });

    const result = taskService.remove(task.id);

    expect(result).toBe(true);
    expect(taskService.findById(task.id)).toBeUndefined();
  });

  test('should return false when removing a non-existent task', () => {
    const result = taskService.remove('invalid-id');

    expect(result).toBe(false);
  });
});

describe('taskService.completeTask', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should mark an existing task as completed', () => {
    const task = taskService.create({
      title: 'Complete this task',
    });

    const completedTask = taskService.completeTask(task.id);

    expect(completedTask).toBeDefined();
    expect(completedTask.id).toBe(task.id);
    expect(completedTask.status).toBe('done');
    expect(completedTask.completedAt).not.toBeNull();
  });

  test('should return null when completing a non-existent task', () => {
    const completedTask = taskService.completeTask('invalid-id');

    expect(completedTask).toBeNull();
  });
});

describe('taskService.getPaginated', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should return the correct tasks for the first page', () => {
    taskService.create({ title: 'Task 1' });
    taskService.create({ title: 'Task 2' });
    taskService.create({ title: 'Task 3' });
    taskService.create({ title: 'Task 4' });
    taskService.create({ title: 'Task 5' });

    const result = taskService.getPaginated(1, 2);

    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Task 1');
    expect(result[1].title).toBe('Task 2');
  });
});

describe('taskService.getStats', () => {
  beforeEach(() => {
    taskService._reset();
  });

  test('should return correct task statistics', () => {
    taskService.create({
      title: 'Task 1',
      status: 'todo',
    });

    taskService.create({
      title: 'Task 2',
      status: 'in_progress',
    });

    taskService.create({
      title: 'Task 3',
      status: 'done',
    });

    taskService.create({
      title: 'Task 4',
      status: 'done',
    });

    const stats = taskService.getStats();

    expect(stats.todo).toBe(1);
    expect(stats.in_progress).toBe(1);
    expect(stats.done).toBe(2);
    expect(stats.overdue).toBe(0);
  });

  test('should count overdue tasks', () => {
    taskService.create({
      title: 'Overdue task',
      status: 'todo',
      dueDate: '2020-01-01T00:00:00.000Z',
    });

    taskService.create({
      title: 'Completed old task',
      status: 'done',
      dueDate: '2020-01-01T00:00:00.000Z',
    });

    const stats = taskService.getStats();

    expect(stats.overdue).toBe(1);
  });
});