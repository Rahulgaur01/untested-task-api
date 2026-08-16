const {
  validateCreateTask,
  validateUpdateTask,
} = require('../src/utils/validators');

describe('validateCreateTask', () => {
  test('should accept a valid task', () => {
    const result = validateCreateTask({
      title: 'Learn Node.js',
      status: 'todo',
      priority: 'high',
      dueDate: '2026-08-20T10:00:00.000Z',
    });

    expect(result).toBeNull();
  });

  test('should reject a missing title', () => {
    const result = validateCreateTask({});

    expect(result).toBe('title is required and must be a non-empty string');
  });

  test('should reject an empty title', () => {
    const result = validateCreateTask({
      title: '   ',
    });

    expect(result).toBe('title is required and must be a non-empty string');
  });

  test('should reject an invalid status', () => {
    const result = validateCreateTask({
      title: 'Test task',
      status: 'invalid',
    });

    expect(result).toContain('status must be one of');
  });

  test('should reject an invalid priority', () => {
    const result = validateCreateTask({
      title: 'Test task',
      priority: 'urgent',
    });

    expect(result).toContain('priority must be one of');
  });

  test('should reject an invalid due date', () => {
    const result = validateCreateTask({
      title: 'Test task',
      dueDate: 'not-a-date',
    });

    expect(result).toBe('dueDate must be a valid ISO date string');
  });
});

describe('validateUpdateTask', () => {
  test('should accept a valid update', () => {
    const result = validateUpdateTask({
      title: 'Updated task',
      status: 'done',
      priority: 'low',
      dueDate: '2026-08-20T10:00:00.000Z',
    });

    expect(result).toBeNull();
  });

  test('should allow an update without a title', () => {
    const result = validateUpdateTask({
      priority: 'high',
    });

    expect(result).toBeNull();
  });

  test('should reject an empty title', () => {
    const result = validateUpdateTask({
      title: '   ',
    });

    expect(result).toBe('title must be a non-empty string');
  });

  test('should reject an invalid status', () => {
    const result = validateUpdateTask({
      status: 'invalid',
    });

    expect(result).toContain('status must be one of');
  });

  test('should reject an invalid priority', () => {
    const result = validateUpdateTask({
      priority: 'urgent',
    });

    expect(result).toContain('priority must be one of');
  });

  test('should reject an invalid due date', () => {
    const result = validateUpdateTask({
      dueDate: 'not-a-date',
    });

    expect(result).toBe('dueDate must be a valid ISO date string');
  });
});