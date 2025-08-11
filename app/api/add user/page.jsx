"use client";

import { useState } from "react";

export default function AddUserPage() {
  const [response, setResponse] = useState(null);

  const handleAddUser = async () => {
    const res = await fetch("/api/add-user", {
      method: "POST",
    });

    const data = await res.json();
    setResponse(data);
  };

  return (
    <div className="p-6">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleAddUser}
      >
        Add Test User
      </button>

      {response && (
        <pre className="mt-4 bg-gray-100 p-4 rounded">
          {JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  );
}
