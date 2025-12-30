# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# ✅ Todo App (React)

A modern, minimal **Todo Web Application** built with **React**.  
The app supports task creation, completion, filtering, theme switching, and data persistence using localStorage.

---

## 🌟 Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- 🗑 Delete tasks
- 🔍 Filter tasks (All / Active / Completed)
- 🌗 Light & Dark mode
- 💾 Persistent data using localStorage
- 🎞 Smooth animations with Framer Motion
- 📱 Responsive & minimal UI

---

## 🛠 Tech Stack

- **React (Vite)**
- **Context API** – global state management
- **Framer Motion** – animations
- **LocalStorage** – data persistence
- **React Icons**
- **CSS Variables** – theming

---

## 📂 Project Structure

src/
├── components/
│ ├── Header.jsx
│ ├── TodoInput.jsx
│ ├── TodoItem.jsx
│ ├── TodoList.jsx
│ ├── Filters.jsx
│ └── Footer.jsx
│
├── context/
│ └── TodoContext.jsx
│
├── hooks/
│ └── useTheme.js
│
├── styles/
│ ├── globals.css
│ └── theme.css
│
├── App.jsx
├── main.jsx