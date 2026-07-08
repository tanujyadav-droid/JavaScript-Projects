# To-Do List

A simple to-do list app built with vanilla HTML, CSS, and JavaScript. Tasks are saved in the browser's localStorage so they stay there even after you refresh the page.

## Features

- Add new tasks
- Delete tasks
- Tasks persist across page reloads (localStorage)
- Clean dark-themed UI

## How it works

- `index.html` — page structure (input field, add button, task list)
- `style.css` — styling for the layout and dark theme
- `script.js` — handles adding tasks, rendering them to the list, deleting them, and saving/loading from localStorage

Each task is stored as an object like:

```js
{
  id: Date.now(),
  text: "Buy groceries",
  completed: false
}
```

The `id` (timestamp) is used to identify which task to delete when its delete button is clicked.

## Running it

Just open `index.html` in your browser. No build steps or dependencies needed.

## Possible improvements

- Mark tasks as completed (the `completed` field exists but isn't used yet)
- Edit existing tasks
- Add a "clear all" button
- Add task counters (e.g. "3 tasks left")

## Tech used

- HTML5
- CSS3
- JavaScript (DOM manipulation, localStorage)
