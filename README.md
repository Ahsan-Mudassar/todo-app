# 📝 Todo App (React + Context API)

A simple and powerful Todo Application built using **React**, **Context API**, and **LocalStorage**.  
This app allows users to manage their daily tasks efficiently.

---

## 🚀 Features

-  Add new todos  
-  Edit existing todos  
-  Mark todos as completed  
-  Delete todos  
-  Data saved in LocalStorage (persists after refresh)  
-  Fast and responsive UI  

---

## 🛠️ Tech Stack

- **React JS**
- **Context API** (Global State Management)
- **React Hooks**
  - `useState`
  - `useEffect`
  - `useContext`
- **Tailwind CSS** (for styling)

---

## 📂 Project Structure

```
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
```

---

## 🧠 How It Works

1. **Context API**
   - Stores todos globally
   - Provides functions:
     - addTodo
     - updateTodo
     - deleteTodo
     - toggleChecked

2. **TodoForm**
   - Takes user input
   - Adds new todo

3. **TodoItem**
   - Displays each todo
   - Handles edit, delete, and toggle actions

3. **LocalStorage**
   - Saves todos automatically
   - Loads data on app start

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/todo-app.git
```

### 2️⃣ Navigate to project
```bash
cd todo-app
```

### 3️⃣ Install dependencies
```bash
npm install
```

### 4️⃣ Run the app
```bash
npm run dev
```

---

## 🎯 Learning Outcomes

Through this project, I learned:

- React component structure  
- State management using Context API  
- Handling forms in React  
- CRUD operations  
- LocalStorage integration  

---

## 📌 Future Improvements

-  Search todos  
-  Dark mode  
-  Add due dates  
-  Categories / filters  

---

## 🤝 Contributing

Contributions are welcome!  
Feel free to fork this repo and submit a pull request.

---

## 📧 Contact

**Ahsan Mudassar**  

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
