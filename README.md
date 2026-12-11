# Weather & Study Planner

## Project Description

This project is a simple weather dashboard combined
with a study task management application.

Users can check simulated weather information for
different cities and organize their study activities.

## Technologies Used

- HTML
- CSS
- JavaScript
- JSON
- Vite
- Browser Local Storage

## Features

### Weather Dashboard

- City selection
- Two local weather JSON fixtures
- Loading indicator
- Error handling
- Retry functionality

### Study Planner

- Add tasks
- Reject blank tasks
- Display all tasks
- Filter open and completed tasks
- Mark tasks as completed
- Delete tasks using unique IDs
- Save tasks using localStorage

## Weather Data

Weather information is simulated using local JSON
fixtures.

The application does not use a live weather API.

Two valid fixtures are provided:

- Guntur
- Hyderabad

A malformed fixture is included for error testing.

## Task Management

Each task contains:

- ID
- Name
- Completion status

Task IDs are unique and generated using
crypto.randomUUID().

Two tasks can have the same name because they
represent separate activities.

## Data Persistence

Tasks are stored in browser localStorage.

Invalid stored JSON is handled using try-catch.
If parsing fails, the application starts with
an empty task list.

## Pure Function

The filterTasks() function filters tasks based
on their completion status.

It returns a new array without modifying
the original array.

## How to Run

1. Install Node.js.
2. Open the project in VS Code.
3. Open the terminal.
4. Run:

   npm install

5. Start the local server:

   npm run dev

6. Open the URL shown in the terminal.

## Testing

The application is tested for:

- Valid weather fixtures
- Malformed JSON
- Missing weather file
- Blank task input
- Repeated task names
- Invalid localStorage data
- Task filtering
- Task completion
- Task deletion
- Data persistence after refresh

## Build

Run:

npm run build

## Project Limitation

Weather information is simulated.
A public weather API can be integrated
in a future version.
