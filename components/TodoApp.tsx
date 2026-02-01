"use client";

import React, { useEffect, useState } from "react";

type Todo = { id: string; text: string; completed: boolean };

const STORAGE_KEY = "todos_v1";

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {}
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [showingId, setShowingId] = useState<string | null>(null);

  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(e?: React.FormEvent) {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    const newTodo: Todo = { id: String(Date.now()), text: t, completed: false };
    setTodos((s) => [newTodo, ...s]);
    setText("");
  }

  function toggle(id: string) {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function remove(id: string) {
    setTodos((s) => s.filter((t) => t.id !== id));
  }

  function edit(id: string) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      setEditingId(id);
      setEditText(todo.text);
    }
  }

  function saveEdit(id: string) {
    const e = editText.trim();
    if (!e) return;
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, text: e } : t)));
    setEditingId(null);
    setEditText("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  function show(id: string) {
    setShowingId(showingId === id ? null : id);
  }

  return (
    <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:bg-[#0b0b0b] dark:border-neutral-800">
      <h2 className="mb-4 text-2xl font-semibold">Todo</h2>

      <form onSubmit={addTodo} className="mb-4 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task"
          className="flex-1 rounded border px-3 py-2 focus:outline-none focus:ring"
        />
        <button className="rounded bg-slate-900 px-4 py-2 text-white" type="submit">
          Add
        </button>
      </form>

      <div className="mb-4 text-sm text-slate-600">{todos.length} task(s)</div>

      <ul className="space-y-2">
        {todos.map((t) => (
          <li key={t.id}>
            {editingId === t.id ? (
              // Edit mode
              <div className="flex gap-2 rounded border border-blue-200 bg-blue-50 p-3 dark:border-blue-900 dark:bg-blue-950">
                <input
                  autoFocus
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 rounded border px-2 py-1 focus:outline-none focus:ring"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(t.id);
                    if (e.key === "Escape") cancelEdit();
                  }}
                />
                <button
                  onClick={() => saveEdit(t.id)}
                  className="rounded bg-green-600 px-3 py-1 text-sm text-white hover:bg-green-700"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="rounded bg-gray-400 px-3 py-1 text-sm text-white hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            ) : (
              // View mode
              <>
                <div className="flex items-center justify-between rounded border border-transparent px-3 py-2 hover:border-gray-100 dark:hover:border-neutral-800">
                  <label className="inline-flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={t.completed}
                      onChange={() => toggle(t.id)}
                      className="h-4 w-4"
                    />
                    <span className={`select-none ${t.completed ? "line-through text-slate-400" : ""}`}>{t.text}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => show(t.id)}
                      className="rounded px-2 py-1 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
                    >
                      Show
                    </button>
                    <button
                      onClick={() => edit(t.id)}
                      className="rounded px-2 py-1 text-sm text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => remove(t.id)}
                      className="rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                {showingId === t.id && (
                  <div className="mt-2 rounded border border-gray-300 bg-gray-50 p-3 dark:border-neutral-700 dark:bg-neutral-900">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Task Details:</p>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      <strong>Text:</strong> {t.text}
                    </p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      <strong>Status:</strong> {t.completed ? "✓ Completed" : "○ Pending"}
                    </p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      <strong>ID:</strong> {t.id}
                    </p>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
