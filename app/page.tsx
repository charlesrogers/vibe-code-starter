"use client";

import { useState, useEffect } from "react";

// ============================================
// VIBE CODE STARTER TEMPLATE
// ============================================
// This is a simple tracker app pattern.
// Replace the example with YOUR idea!
//
// To customize, change:
// 1. The type (what you're tracking)
// 2. The form fields (what info you collect)
// 3. The display (how you show the data)
// ============================================

// Step 1: Define what you're tracking
type Entry = {
  id: string;
  text: string;
  value: number;
  createdAt: string;
};

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const [value, setValue] = useState("");

  // Load saved data when the app starts
  useEffect(() => {
    const saved = localStorage.getItem("my-app-data");
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem("my-app-data", JSON.stringify(entries));
  }, [entries]);

  // Step 2: Handle adding a new entry
  function handleAdd() {
    if (!text.trim()) return;

    const newEntry: Entry = {
      id: Date.now().toString(),
      text: text.trim(),
      value: Number(value) || 0,
      createdAt: new Date().toLocaleDateString(),
    };

    setEntries([newEntry, ...entries]);
    setText("");
    setValue("");
  }

  function handleDelete(id: string) {
    setEntries(entries.filter((e) => e.id !== id));
  }

  // Calculate a simple stat
  const total = entries.reduce((sum, e) => sum + e.value, 0);
  const average = entries.length > 0 ? (total / entries.length).toFixed(1) : "0";

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4">
        <h1 className="text-2xl font-bold">My Tracker</h1>
        <p className="text-sm text-zinc-400">Change this to track anything you want</p>
      </header>

      <main className="mx-auto max-w-lg px-4 py-6">
        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-zinc-900 p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">{entries.length}</div>
            <div className="text-xs text-zinc-500">Entries</div>
          </div>
          <div className="rounded-xl bg-zinc-900 p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{total}</div>
            <div className="text-xs text-zinc-500">Total</div>
          </div>
          <div className="rounded-xl bg-zinc-900 p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">{average}</div>
            <div className="text-xs text-zinc-500">Average</div>
          </div>
        </div>

        {/* Add Form */}
        <div className="mb-6 rounded-xl bg-zinc-900 p-4">
          <div className="mb-3">
            <input
              type="text"
              placeholder="What happened? (e.g. 'Game vs Eagles')"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              className="w-full rounded-lg bg-zinc-800 px-4 py-3 text-white placeholder-zinc-500 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Score / Value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              className="w-full rounded-lg bg-zinc-800 px-4 py-3 text-white placeholder-zinc-500 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAdd}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-500 active:bg-blue-700"
            >
              Add
            </button>
          </div>
        </div>

        {/* Entry List */}
        <div className="space-y-2">
          {entries.length === 0 && (
            <p className="py-8 text-center text-zinc-600">
              No entries yet. Add your first one above!
            </p>
          )}
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between rounded-xl bg-zinc-900 px-4 py-3"
            >
              <div>
                <div className="font-medium">{entry.text}</div>
                <div className="text-xs text-zinc-500">{entry.createdAt}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-blue-400">{entry.value}</span>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="text-zinc-600 transition-colors hover:text-red-400"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
