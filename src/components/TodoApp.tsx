"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // localStorageから読み込み
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  // localStorageに保存
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = () => {
    const text = inputValue.trim();
    if (text) {
      setTodos([...todos, { id: Date.now(), text, completed: false }]);
      setInputValue("");
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* ヘッダー */}
      <header className="bg-indigo-600 text-white py-8 px-6 text-center">
        <h1 className="text-3xl font-bold">TODO アプリ</h1>
      </header>

      {/* 入力エリア */}
      <div className="p-5 border-b border-gray-200">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            追加
          </button>
        </div>
      </div>

      {/* TODOリスト */}
      <ul className="py-2">
        {todos.length === 0 ? (
          <li className="py-16 text-center text-gray-400 text-lg">
            タスクがありません
          </li>
        ) : (
          todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center px-5 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors group"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all ${
                  todo.completed
                    ? "bg-green-500 border-green-500"
                    : "border-gray-300 hover:border-indigo-500"
                }`}
              >
                {todo.completed && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
              <span
                className={`flex-1 text-base ${
                  todo.completed ? "line-through text-gray-400" : "text-gray-700"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 text-xl opacity-0 group-hover:opacity-100 transition-opacity px-2 hover:text-red-700"
              >
                ×
              </button>
            </li>
          ))
        )}
      </ul>

      {/* フッター */}
      <footer className="px-5 py-4 bg-gray-50 flex justify-between items-center text-sm text-gray-500">
        <span>{remainingCount} 件の未完了タスク</span>
        <button
          onClick={clearCompleted}
          className="text-red-500 hover:underline"
        >
          完了済みを削除
        </button>
      </footer>
    </div>
  );
}
