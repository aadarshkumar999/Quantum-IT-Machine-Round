import { useEffect, useState } from "react";

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));

    if (stored?.user) {
      // Create dynamic table data
      setUsers([
        {
          id: 1,
          name: stored.user.name,
          dob: stored.user.dob,
          status: "Active",
        },
        {
          id: 2,
          name: "test User",
          dob: "2025-12-29",
          status: "Inactive",
        },
        {
          id: 3,
          name: "test user",
          dob: "2025-12-27",
          status: "Inactive",
        },
        {
          id: 4,
          name: "test user",
          dob: "2025-12-267",
          status: "Inactive",
        },
      ]);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center px-4">
      <div className="bg-[#1f2937] w-full max-w-4xl rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-white">User Dashboard</h2>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-700 text-gray-200">
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Date Of Birth</th>
                <th className="px-6 py-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody className="text-gray-300">
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-gray-600 hover:bg-gray-700 transition"
                >
                  <td className="px-6 py-3">{u.id}</td>
                  <td className="px-6 py-3">{u.name}</td>
                  <td className="px-6 py-3">{u.dob}</td>
                  <td
                    className={`px-6 py-3 font-semibold ${
                      u.status === "Active" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {u.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
