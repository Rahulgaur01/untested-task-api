# Bug Report

## Bug: Partial status matching

### Expected behavior
When filtering tasks by status, the API should return only tasks whose
status exactly matches the requested status.

For example, requesting `do` should not return tasks with status
`todo` or `done`.

### Actual behavior
The original implementation used partial string matching, causing
`getByStatus('do')` to return tasks with statuses such as `todo` and `done`.

### How it was discovered
A unit test was added for `taskService.getByStatus()`:

- Create one `todo` task.
- Create one `done` task.
- Call `getByStatus('do')`.
- Expected an empty array.

The test initially failed because multiple tasks were returned.

### Fix
Changed the status filtering logic to use exact equality instead of
partial matching.

### Verification
After the fix, the test passes and the complete test suite passes.