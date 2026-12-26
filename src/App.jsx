
import React, { useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  function addTask() {
    if (input.trim() === "") return;

    setData([
      ...data,
      {
        id: Date.now(),
        name: input,
        checked: false,
      },
    ]);

    setInput("");
  }

  function deleteTask(id) {
    setData(data.filter((item) => item.id !== id));
  }

  function checkTask(id) {
    setData(
      data.map((item) =>
        item.id === id
          ? { ...item, checked: !item.checked }
          : item
      )
    );
  }

  function editTask(id) {
    setEditId(id);
  }

  function saveTask(id, newName) {
    if (newName.trim() === "") return;

    setData(
      data.map((item) =>
        item.id === id ? { ...item, name: newName } : item
      )
    );

    setEditId(null);
  }

  let filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-[700px] mx-auto px-4 py-5">

      <h1 className="text-3xl font-bold text-[#222] mb-6">
        Vazifalarim
      </h1>


      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Yangi vazifa yozing..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="w-full min-w-0 h-[43px] border border-gray-300 rounded-lg px-3 outline-none focus:border-teal-600"
        />

        <button
          onClick={addTask}
          className="bg-teal-700 text-white px-5 rounded-lg font-medium"
        >
          Add+
        </button>
      </div>


      <div className="mb-4">
        <input
          type="text"
          placeholder="⌕  Vazifani qidirish"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-[43px] border border-gray-300 rounded-lg px-3 outline-none focus:border-teal-600"
        />
      </div>


      <div className="flex flex-col gap-2.5">

        {filteredData.map((item) => (
          <div
            key={item.id}
            className="min-h-[56px] flex items-center gap-3 p-3 border border-gray-200 rounded-lg"
          >
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => checkTask(item.id)}
              className="w-[22px] h-[22px] accent-teal-600 cursor-pointer shrink-0"
            />

            {editId === item.id ? (
              <EditInput
                item={item}
                saveTask={saveTask}
                cancel={() => setEditId(null)}
              />
            ) : (
              <>
                <span
                  className={`flex-1 min-w-0 text-sm break-words ${
                    item.checked
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {item.name}
                </span>

                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => editTask(item.id)}
                    className="w-[34px] h-[34px] bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 cursor-pointer"
                  >
                    ✎
                  </button>

                  <button
                    onClick={() => deleteTask(item.id)}
                    className="w-[34px] h-[34px] bg-red-50 text-red-500 rounded-md hover:bg-red-100 cursor-pointer"
                  >
                    🗑
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EditInput({ item, saveTask, cancel }) {
  const [newName, setNewName] = useState(item.name);

  return (
    <div className="flex-1 min-w-0 flex items-center gap-2 max-[375px]:flex-wrap">

      <input
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        className="flex-1 min-w-0 h-9 border border-teal-600 rounded-md px-2 outline-none"
      />

      <button
        onClick={() => saveTask(item.id, newName)}
        className="h-9 px-3 bg-teal-700 text-white rounded-md text-sm cursor-pointer"
      >
        Saqlash
      </button>

      <button
        onClick={cancel}
        className="h-9 px-3 bg-gray-200 text-gray-700 rounded-md text-sm cursor-pointer"
      >
        Bekor qilish
      </button>

    </div>
  );
}

export default App;
