
import React, { useEffect, useState } from 'react';

const fallbackProjects = [
  { mo_id: 'F001', equipment: 'Dummy Rotor', scope: 'Inspection', status: 'Planning', progress: 0 },
  { mo_id: 'F002', equipment: 'Dummy Compressor', scope: 'Repair', status: 'Machine Shop', progress: 0 },
];

export default function App() {
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch(() => setProjects(fallbackProjects));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">PrimeServ Dashboard</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Project ID</th>
            <th className="p-2 border">Equipment</th>
            <th className="p-2 border">Scope</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Progress</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p, idx) => (
            <tr key={idx} className="border">
              <td className="p-2 border">{p.mo_id}</td>
              <td className="p-2 border">{p.equipment}</td>
              <td className="p-2 border">{p.scope}</td>
              <td className="p-2 border">{p.status}</td>
              <td className="p-2 border">{p.progress}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
