# Bug Report

## Bug 1: Partial status matching

### Expected behavior
When filtering tasks by status, the API should return only tasks whose status exactly matches the requested status.

For example, requesting `status=do` should not return tasks with status `todo` or `done`.

### Actual behavior
The service returned tasks even when the requested status was only a partial match.

### How it was discovered
A unit test was added for `getByStatus()`:

```js
const tasks = taskService.getByStatus('do');

expect(tasks).toHaveLength(0);