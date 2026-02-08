# Phase I – Console Todo Application
## Behavior & Flow Specification

### Startup Behavior
- Application starts and displays a menu.
- Menu is shown repeatedly until the user exits.

### Menu Options
1. Add Task
2. View Tasks
3. Update Task
4. Complete Task
5. Delete Task
6. Exit

### Add Task Flow
- User selects "Add Task".
- User enters task title.
- System adds task as incomplete.
- Confirmation message is shown.

### View Tasks Flow
- System displays all tasks with:
  - Index number
  - Title
  - Completion status

### Update Task Flow
- User selects task by index.
- User enters new title.
- Task title is updated.

### Complete Task Flow
- User selects task by index.
- Task is marked as completed.

### Delete Task Flow
- User selects task by index.
- Task is removed from list.

### Exit Behavior
- Program terminates gracefully.
