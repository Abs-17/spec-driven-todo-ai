# Phase I – Console Todo Application
## Data Model Specification

### Task Entity
A task represents a single todo item.

#### Attributes
- id: unique integer identifier
- title: short text describing the task
- completed: boolean flag

### Constraints
- id must be unique within the session
- title must not be empty
- completed defaults to false

### Storage
- Tasks exist only in memory
- Tasks are lost when program exits

### Relationships
- None (single-entity system)
