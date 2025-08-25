// import React, { useMemo } from 'react'
// import ProjectCard from '../components/ProjectCard'

// const placeholder = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop'

// export default function MyProjects() {
//   const projects = useMemo(() => [
//     {
//       id: 1,
//       title: 'Neural Style Transfer',
//       description: 'Apply artistic styles to photos using deep learning techniques with real-time previews and configurable parameters.',
//       image: placeholder,
//       link: 'https://example.com',
//       tags: ['AI', 'Computer Vision', 'React'],
//     },
//     {
//       id: 2,
//       title: 'TaskFlow SaaS',
//       description: 'A collaborative task management platform with role-based access, dashboards, and third‑party integrations.',
//       image: placeholder,
//       link: 'https://example.com',
//       tags: ['SaaS', 'Web', 'Design'],
//     },
//     {
//       id: 3,
//       title: 'Design System Starter',
//       description: 'A robust starter kit for building accessible, scalable component libraries with tokens and documentation.',
//       image: placeholder,
//       link: 'https://example.com',
//       tags: ['UI', 'Accessibility'],
//     },
//     {
//       id: 4,
//       title: 'Realtime Chat',
//       description: 'A high-performance WebSocket chat with optimistic UI updates and offline support.',
//       image: placeholder,
//       link: 'https://example.com',
//       tags: ['Realtime', 'Web'],
//     },
//     {
//       id: 5,
//       title: 'Analytics Dashboard',
//       description: 'Interactive visualizations powered by a tiny OLAP engine and streaming updates.',
//       image: placeholder,
//       link: 'https://example.com',
//       tags: ['Data', 'Charts'],
//     },
//   ], [])

//   function handleEdit(p) {
//     console.log('Edit', p)
//   }
//   function handleDelete(p) {
//     console.log('Delete', p)
//   }

//   return (
//     <div>
//       <h1 className="mb-4 text-2xl font-semibold text-neutral-900">My Projects</h1>
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {projects.map((p) => (
//           <ProjectCard key={p.id} project={p} onEdit={handleEdit} onDelete={handleDelete} />)
//         )}
//       </div>
//     </div>
//   )
// }










import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function MyProjects() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProjects() {
      const { data, error } = await supabase.from("projects").select("*");
      if (error) {
        console.error("Error fetching projects:", error);
        setProjects([]);
      } else {
        setProjects(data || []);
      }
    }
    fetchProjects();
  }, []);

  async function handleDelete(id) {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      alert("Error deleting project!");
      console.error(error);
    } else {
      setProjects(projects.filter((proj) => proj.id !== id));
    }
  }

  function handleEdit(id) {
    navigate("/dashboard");
  }

  function handleView(link) {
    window.open(link, "_blank");
  }

  if (projects.length === 0) {
    return <p className="text-center mt-10">No projects found. Add one first!</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {projects.map((proj, index) => (
        <div
          key={proj.id || index}
          className="bg-white shadow-md rounded-lg overflow-hidden"
        >
          <img
            src={proj.image}
            alt={proj.title}
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <h3 className="font-bold text-lg">{proj.title}</h3>
            <div className="flex gap-2 mt-2">
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => handleView(proj.link)}
              >
                View Project
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => handleEdit(proj.id)}
              >
                Edit
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={() => handleDelete(proj.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
