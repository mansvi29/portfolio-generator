// import React, { useMemo } from 'react'
// import Button from '../components/Button'

// const profile = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop'
// const projectImage = 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?q=80&w=1200&auto=format&fit=crop'

// export default function Portfolio() {
//   const projects = useMemo(() => [
//     { id: 1, title: 'AI Writer', description: 'Assistive writing with prompt engineering.', tags: ['AI', 'NLP'], image: projectImage, link: '#' },
//     { id: 2, title: 'Design System', description: 'Tokens, theming and components.', tags: ['UI', 'Design'], image: projectImage, link: '#' },
//     { id: 3, title: 'Data Viz', description: 'Beautiful charts and dashboards.', tags: ['Data', 'Charts'], image: projectImage, link: '#' },
//   ], [])

//   return (
//     <div className="space-y-12">
//       {/* Hero */}
//       <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-8 text-white shadow-lg">
//         <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
//           <img src={profile} alt="Profile" className="h-24 w-24 rounded-full border-2 border-white object-cover" />
//           <div>
//             <h1 className="text-3xl font-bold">Jane Doe</h1>
//             <p className="mt-2 text-white/90">Full‑stack developer crafting delightful, accessible interfaces.</p>
//           </div>
//         </div>
//       </section>

//       {/* About */}
//       <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
//         <h2 className="text-xl font-semibold text-neutral-900">About</h2>
//         <p className="mt-2 text-neutral-700">
//           I build engaging web experiences with React, TypeScript, and Tailwind CSS. Passionate about design systems, performance, and
//           crafting products people love to use.
//         </p>
//       </section>

//       {/* Projects */}
//       <section>
//         <h2 className="mb-4 text-xl font-semibold text-neutral-900">Projects</h2>
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {projects.map((p) => (
//             <article key={p.id} className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md">
//               <div className="aspect-video w-full overflow-hidden bg-neutral-100">
//                 <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
//               </div>
//               <div className="p-4">
//                 <h3 className="text-lg font-semibold text-neutral-900">{p.title}</h3>
//                 <p className="mt-1 text-sm text-neutral-600">{p.description}</p>
//                 <div className="mt-3 flex flex-wrap gap-2">
//                   {p.tags.map((t, i) => (
//                     <span key={`${p.id}-${t}-${i}`} className="rounded-full border border-primary-200 bg-primary-50 px-2.5 py-0.5 text-xs text-primary-800">{t}</span>
//                   ))}
//                 </div>
//                 <div className="mt-4">
//                   <a href={p.link}>
//                     <Button variant="primary">View Project</Button>
//                   </a>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* Contact */}
//       <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
//         <h2 className="text-xl font-semibold text-neutral-900">Contact</h2>
//         <div className="mt-2 space-y-1 text-neutral-700">
//           <p>Email: jane.doe@example.com</p>
//           <p>
//             Socials:
//             <a className="ml-2 text-primary-700 hover:underline" href="#">Twitter</a>
//             <span className="mx-1">·</span>
//             <a className="text-primary-700 hover:underline" href="#">GitHub</a>
//             <span className="mx-1">·</span>
//             <a className="text-primary-700 hover:underline" href="#">LinkedIn</a>
//           </p>
//         </div>
//       </section>
//     </div>
//   )
// }


















import React, { useEffect, useState } from "react";
import Button from "../components/Button";
import { supabase } from "../lib/supabase";

export default function Portfolio() {
  const [personal, setPersonal] = useState(null);
  const [projects, setProjects] = useState([]);

 useEffect(() => {
  const fetchPersonal = async () => {
    const { data, error } = await supabase
      .from("personal_details")
      .select("*")
      .order("updated_at", { ascending: false }) // 👈 use updated_at instead of created_at
      .limit(1);

    console.log("Fetched personal:", data, error);

    if (!error && data.length > 0) {
      setPersonal(data[0]);
    }
  };

  fetchPersonal();
}, []);



  if (!personal) {
    return <p className="text-center text-gray-500">No personal details found. Please add them in Dashboard.</p>;
  }

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-8 text-white shadow-lg">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <img
            src={personal.photo || "https://via.placeholder.com/150"}
            alt={personal.name || "Profile"}
            className="h-24 w-24 rounded-full border-2 border-white object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold">{personal.name || "Unnamed User"}</h1>
            <p className="mt-2 text-white/90">{personal.bio || "No bio added yet."}</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900">About</h2>
        <p className="mt-2 text-neutral-700">{personal.bio || "Add some details about yourself in the dashboard."}</p>
        {personal.skills && (
          <p className="mt-2 text-sm text-gray-600">Skills: {personal.skills}</p>
        )}
      </section>

      {/* Projects */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-neutral-900">Projects</h2>
        {projects.length === 0 ? (
          <p className="text-gray-500">No projects added yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.id}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="aspect-video w-full overflow-hidden bg-neutral-100">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-neutral-900">{p.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags &&
                      p.tags.split(",").map((t, i) => (
                        <span
                          key={`${p.id}-${t}-${i}`}
                          className="rounded-full border border-primary-200 bg-primary-50 px-2.5 py-0.5 text-xs text-primary-800"
                        >
                          {t.trim()}
                        </span>
                      ))}
                  </div>
                  {p.link && (
                    <div className="mt-4">
                      <a href={p.link} target="_blank" rel="noopener noreferrer">
                        <Button variant="primary">View Project</Button>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Contact */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900">Contact</h2>
        <div className="mt-2 space-y-1 text-neutral-700">
          {personal.email && <p>Email: {personal.email}</p>}
          {personal.socials && (
            <p>
              Socials:{" "}
              <a
                className="ml-2 text-primary-700 hover:underline"
                href={personal.socials}
                target="_blank"
                rel="noopener noreferrer"
              >
                {personal.socials}
              </a>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}





