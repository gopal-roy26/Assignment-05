# Dev Stack

Dev Stack is a small React web app where developers can browse popular technologies (frontend, backend, database, language, styling and DevOps) and pick them to build their own ideal development stack.

**Live site:** https://assignment-05-rho-five.vercel.app/

## Technologies Used

- React (Vite)
- JavaScript
- Tailwind CSS
- daisyUI
- React-Toastify
- JSON data file

## Features

- Technology cards are loaded from a JSON file, with a loading spinner while the data is being fetched.
- "Add to Stack" button adds a technology to the stack. After adding, the button is disabled and shows "✓ Added to Stack". Adding a duplicate shows a warning.
- "Your Stack" sidebar shows the selected count, lets you remove one item with ✕ or clear everything with "Remove All", and shows a toast alert for every action.

## React Questions

### 1. What is JSX?

JSX is a way to write HTML-like code inside JavaScript. For example, in my `Navbar.jsx` I write `<nav>` and `<ul>` tags directly inside a function. React turns this code into real HTML elements on the page.

### 2. What is the difference between props and state?

Props are values a parent component gives to a child component, and the child can only read them. State is data that a component keeps for itself, and when it changes the page updates. In my project `tech` is a prop in `TechCard`, while `stack` is state in `App`.

### 3. What is useState and where did you use it?

`useState` is a React hook that stores a value and gives a function to change it. When the value changes, React redraws the component. I used it in `App.jsx` for `technologies` (the data from JSON), `loading` (to show the spinner) and `stack` (the selected technologies).

### 4. What is useEffect and why was it needed to load the JSON data?

`useEffect` runs some code after the component appears on the screen. I used it with an empty `[]` so the `fetch` for `technologies.json` runs only once when the page opens. Without it, the fetch would run again on every render.

### 5. Why does .map() need a unique key?

When I show a list with `.map()`, React uses the `key` to know which item is which. A unique key like `tech.id` helps React update, add or remove only the right item instead of redrawing the whole list.

### 6. What is conditional rendering? Give an example from this project.

Conditional rendering means showing different things depending on a condition. In `YourStack.jsx`, if `stack.length === 0` it shows "Your stack is empty.", otherwise it shows the list of selected technologies. I also use it for the loading spinner and for the "✓ Added to Stack" button text.

### 7. How is data passed from parent to child, and how does a child communicate with its parent?

A parent passes data to a child using props. `App` sends `tech`, `isAdded` and `onAdd` to `TechCard`. To talk back to the parent, the child calls a function that the parent sent as a prop. When the button is clicked, `TechCard` calls `onAdd(tech)`, and `App` updates the `stack`.
