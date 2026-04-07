📝 Todo App (React + Context API)

A simple and powerful Todo Application built using React, Context API, and LocalStorage.
This app allows users to manage their daily tasks efficiently.

🚀 Features
Add new todos
Edit existing todos
Mark todos as completed
Delete todos
Data saved in LocalStorage (persists after refresh)
Fast and responsive UI

🛠️ Tech Stack

React JS
Context API (Global State Management)
React Hooks
useState
useEffect
useContext
Tailwind CSS (for styling)

📂 Project Structure
src/
│
├── components/
│   ├── TodoForm.jsx
│   └── TodoItem.jsx
│
├── context/
│   └── index.js
│
├── App.js
└── main.jsx

🧠 How It Works

Context API
Stores todos globally
Provides functions:
addTodo
updateTodo
deleteTodo
toggleChecked
TodoForm
Takes user input
Adds new todo
TodoItem
Displays each todo
Handles edit, delete, and toggle actions
LocalStorage
Saves todos automatically
Loads data on app start
⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/todo-app.git
2️⃣ Navigate to project
cd todo-app
3️⃣ Install dependencies
npm install
4️⃣ Run the app
npm run dev

🎯 Learning Outcomes

Through this project, I learned:

React component structure
State management using Context API
Handling forms in React
CRUD operations
LocalStorage integration

Future Improvements
 Search todos
 Dark mode
 Add due dates
 Categories / filters
 Contributing

Contributions are welcome!
Feel free to fork this repo and submit a pull request.

Author:
Ahsan Mudassar
