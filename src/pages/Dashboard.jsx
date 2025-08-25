// import React, { useState } from 'react'
// import Input from '../components/Input'
// import Button from '../components/Button'

// const placeholderProfile =
//   'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=600&auto=format&fit=crop'

// const placeholderProject =
//   'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'

// export default function Dashboard() {
//   const [personal, setPersonal] = useState({
//     name: 'Jane Doe',
//     bio: 'Full‑stack developer with a passion for delightful UX and accessible design.',
//     photo: placeholderProfile,
//     skills: 'React, Tailwind, Node.js, TypeScript',
//   })

//   const [project, setProject] = useState({
//     title: 'AI Portfolio Generator',
//     description: 'Generate a beautiful portfolio automatically using AI prompts and templates.',
//     link: 'https://example.com',
//     tags: 'AI, React, Design',
//     image: placeholderProject,
//   })

//   function handlePersonalChange(e) {
//     const { name, value } = e.target
//     setPersonal((p) => ({ ...p, [name]: value }))
//   }

//   function handleProjectChange(e) {
//     const { name, value } = e.target
//     setProject((p) => ({ ...p, [name]: value }))
//   }

//   function handlePhotoUpload(e) {
//     const file = e.target.files?.[0]
//     if (!file) return
//     const reader = new FileReader()
//     reader.onload = () => setPersonal((p) => ({ ...p, photo: reader.result }))
//     reader.readAsDataURL(file)
//   }

//   function handleProjectImageUpload(e) {
//     const file = e.target.files?.[0]
//     if (!file) return
//     const reader = new FileReader()
//     reader.onload = () => setProject((p) => ({ ...p, image: reader.result }))
//     reader.readAsDataURL(file)
//   }

//   function savePersonal(e) {
//     e.preventDefault()
//     console.log('Save personal', personal)
//   }

//   function saveProject(e) {
//     e.preventDefault()
//     console.log('Save project', project)
//   }

//   return (
//     <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//       <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
//         <h2 className="text-xl font-semibold text-neutral-900">Personal Details</h2>
//         <form className="mt-4 space-y-4" onSubmit={savePersonal}>
//           <Input label="Name" name="name" value={personal.name} onChange={handlePersonalChange} />
//           <label className="block">
//             <span className="mb-1.5 block text-sm font-medium text-neutral-700">Bio</span>
//             <textarea
//               name="bio"
//               rows={4}
//               className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-neutral-900 placeholder-neutral-400 outline-none ring-primary-500 transition focus:ring-2"
//               value={personal.bio}
//               onChange={handlePersonalChange}
//             />
//           </label>
//           <div className="flex items-center gap-4">
//             <div className="h-20 w-20 overflow-hidden rounded-full border border-neutral-200 bg-neutral-100">
//               <img src={personal.photo} alt="Profile" className="h-full w-full object-cover" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-neutral-700">Profile Photo</label>
//               <input type="file" accept="image/*" onChange={handlePhotoUpload} className="mt-1 block text-sm" />
//             </div>
//           </div>
//           <Input label="Skills (comma separated)" name="skills" value={personal.skills} onChange={handlePersonalChange} />
//           <Button type="submit">Save Personal Details</Button>
//         </form>
//       </section>

//       <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
//         <h2 className="text-xl font-semibold text-neutral-900">Project Details</h2>
//         <form className="mt-4 space-y-4" onSubmit={saveProject}>
//           <Input label="Title" name="title" value={project.title} onChange={handleProjectChange} />
//           <label className="block">
//             <span className="mb-1.5 block text-sm font-medium text-neutral-700">Description</span>
//             <textarea
//               name="description"
//               rows={4}
//               className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-neutral-900 placeholder-neutral-400 outline-none ring-primary-500 transition focus:ring-2"
//               value={project.description}
//               onChange={handleProjectChange}
//             />
//           </label>
//           <Input label="Project Link" name="link" placeholder="https://" value={project.link} onChange={handleProjectChange} />
//           <Input label="Tags (comma separated)" name="tags" value={project.tags} onChange={handleProjectChange} />
//           <div className="flex items-center gap-4">
//             <div className="h-24 w-40 overflow-hidden rounded-md border border-neutral-200 bg-neutral-100">
//               <img src={project.image} alt="Project" className="h-full w-full object-cover" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-neutral-700">Project Image</label>
//               <input type="file" accept="image/*" onChange={handleProjectImageUpload} className="mt-1 block text-sm" />
//             </div>
//           </div>
//           <Button type="submit">Save Project</Button>
//         </form>
//       </section>
//     </div>
//   )
// }



// import { useState, useEffect } from 'react'
// import { supabase } from '../lib/supabase'
// import Input from '../components/Input'
// import Button from '../components/Button'

// const placeholderProfile = 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=600&auto=format&fit=crop'
// const placeholderProject = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'

// export default function Dashboard() {
//   const [userId, setUserId] = useState(null)

//   const [personal, setPersonal] = useState({
//     name: '',
//     bio: '',
//     email:'',
//     photo: placeholderProfile,
//     skills: '',
//   })

//   const [project, setProject] = useState({
//     title: '',
//     description: '',
//     link: '',
//     tags: '',
//     image: placeholderProject,
//   })

//   // Get the logged-in user's ID
//   useEffect(() => {
//     async function getUser() {
//       const { data, error } = await supabase.auth.getUser()
//       if (error) {
//         console.error('Error getting user:', error)
//       } else {
//         setUserId(data.user?.id || null)
//       }
//     }
//     getUser()
//   }, [])

//   function handlePersonalChange(e) {
//     const { name, value } = e.target
//     setPersonal((p) => ({ ...p, [name]: value }))
//   }

//   function handleProjectChange(e) {
//     const { name, value } = e.target
//     setProject((p) => ({ ...p, [name]: value }))
//   }

//   function handlePhotoUpload(e) {
//     const file = e.target.files?.[0]
//     if (!file) return
//     const reader = new FileReader()
//     reader.onload = () => setPersonal((p) => ({ ...p, photo: reader.result }))
//     reader.readAsDataURL(file)
//   }

//   function handleProjectImageUpload(e) {
//     const file = e.target.files?.[0]
//     if (!file) return
//     const reader = new FileReader()
//     reader.onload = () => setProject((p) => ({ ...p, image: reader.result }))
//     reader.readAsDataURL(file)
//   }

//   // Save personal details to Supabase
//   async function savePersonal(e) {
//     e.preventDefault()
//     if (!userId) {
//       alert('User not logged in')
//       return
//     }

//     const { data, error } = await supabase
//       .from('personal_details')
//       .upsert([{
//         user_id: userId,
//         ...personal
//       }])

//     if (error) {
//       console.error('Error saving personal details:', error)
//     } else {
//       console.log('Personal details saved:', data)
//     }
//   }

//   // Save project details to Supabase (merged working version)
//   async function saveProject(e) {
//     e.preventDefault()
//     const { data: { user } } = await supabase.auth.getUser()

//     if (!user) {
//       alert('Not logged in!')
//       return
//     }

//     const { data, error } = await supabase
//       .from('projects')
//       .insert([{
//         user_id: user.id,
//         ...project
//       }])

//     if (error) {
//       console.error('Error saving project:', error)
//     } else {
//       console.log('Project saved:', data)
//     }
//   }

//   return (
//     <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//       {/* Personal Details */}
//       <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
//         <h2 className="text-xl font-semibold text-neutral-900">Personal Details</h2>
//         <form className="mt-4 space-y-4" onSubmit={savePersonal}>
//           <Input label="Name" name="name" value={personal.name} onChange={handlePersonalChange} />
//           <Input label="Email" name="email" type="email" value={personal.email || ""} onChange={handlePersonalChange} />
//           <label className="block">
//             <span className="mb-1.5 block text-sm font-medium text-neutral-700">Bio</span>
//             <textarea
//               name="bio"
//               rows={4}
//               className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2"
//               value={personal.bio}
//               onChange={handlePersonalChange}
//             />
//           </label>
//           <div className="flex items-center gap-4">
//             <div className="h-20 w-20 overflow-hidden rounded-full border border-neutral-200 bg-neutral-100">
//               <img src={personal.photo} alt="Profile" className="h-full w-full object-cover" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-neutral-700">Profile Photo</label>
//               <input type="file" accept="image/*" onChange={handlePhotoUpload} className="mt-1 block text-sm" />
//             </div>
//           </div>
//           <Input label="Skills (comma separated)" name="skills" value={personal.skills} onChange={handlePersonalChange} />
//           <Button type="submit">Save Personal Details</Button>
//         </form>
//       </section>

//       {/* Project Details */}
//       <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
//         <h2 className="text-xl font-semibold text-neutral-900">Project Details</h2>
//         <form className="mt-4 space-y-4" onSubmit={saveProject}>
//           <Input label="Title" name="title" value={project.title} onChange={handleProjectChange} />
//           <label className="block">
//             <span className="mb-1.5 block text-sm font-medium text-neutral-700">Description</span>
//             <textarea
//               name="description"
//               rows={4}
//               className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2"
//               value={project.description}
//               onChange={handleProjectChange}
//             />
//           </label>
//           <Input label="Project Link" name="link" placeholder="https://" value={project.link} onChange={handleProjectChange} />
//           <Input label="Tags (comma separated)" name="tags" value={project.tags} onChange={handleProjectChange} />
//           <div className="flex items-center gap-4">
//             <div className="h-24 w-40 overflow-hidden rounded-md border border-neutral-200 bg-neutral-100">
//               <img src={project.image} alt="Project" className="h-full w-full object-cover" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-neutral-700">Project Image</label>
//               <input type="file" accept="image/*" onChange={handleProjectImageUpload} className="mt-1 block text-sm" />
//             </div>
//           </div>
//           <Button type="submit">Save Project</Button>
//         </form>
//       </section>
//     </div>
//   )
// }















import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import Input from '../components/Input'
import Button from '../components/Button'

const placeholderProfile = 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=600&auto=format&fit=crop'
const placeholderProject = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'

export default function Dashboard() {
  const [userId, setUserId] = useState(null)

  const [personal, setPersonal] = useState({
    name: '',
    bio: '',
    email: '',
    photo: placeholderProfile,
    skills: '',
  })

  const [project, setProject] = useState({
    title: '',
    description: '',
    link: '',
    tags: '',
    image: placeholderProject,
  })

  const [personalMessage, setPersonalMessage] = useState("")
  const [projectMessage, setProjectMessage] = useState("")

  // Get the logged-in user's ID and email
  useEffect(() => {
    async function getUser() {
      const { data, error } = await supabase.auth.getUser()
      if (error) {
        console.error('Error getting user:', error)
      } else {
        const user = data.user
        setUserId(user?.id || null)
        // if (user?.email) {
        //   setPersonal((p) => ({ ...p, email: user.email }))
        // }
      }
    }
    getUser()
  }, [])

  function handlePersonalChange(e) {
    const { name, value } = e.target
    setPersonal((p) => ({ ...p, [name]: value }))
  }

  function handleProjectChange(e) {
    const { name, value } = e.target
    setProject((p) => ({ ...p, [name]: value }))
  }

  function handlePhotoUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setPersonal((p) => ({ ...p, photo: reader.result }))
    reader.readAsDataURL(file)
  }

  function handleProjectImageUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setProject((p) => ({ ...p, image: reader.result }))
    reader.readAsDataURL(file)
  }

  // Save personal details to Supabase
  async function savePersonal(e) {
    e.preventDefault()
    if (!userId) {
      alert('User not logged in')
      return
    }

    const { error } = await supabase
      .from('personal_details')
      .upsert([{
        user_id: userId,
        ...personal
      }])

    if (error) {
      console.error('Error saving personal details:', error)
      setPersonalMessage("❌ Failed to save personal details.")
    } else {
      setPersonalMessage("✅ Your personal details are stored perfectly!")
    }
  }

  // Save project details to Supabase
  async function saveProject(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      alert('Not logged in!')
      return
    }

    const { error } = await supabase
      .from('projects')
      .insert([{
        user_id: user.id,
        ...project
      }])

    if (error) {
      console.error('Error saving project:', error)
      setProjectMessage("❌ Failed to save project.")
    } else {
      setProjectMessage("🚀 Your project has been stored successfully!")
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Personal Details */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900">Personal Details</h2>
        <form className="mt-4 space-y-4" onSubmit={savePersonal}>
          <Input label="Name" name="name" value={personal.name} onChange={handlePersonalChange} />
          <Input label="Email" name="email" type="email" value={personal.email} onChange={handlePersonalChange} />
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-neutral-700">Bio</span>
            <textarea
              name="bio"
              rows={4}
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2"
              value={personal.bio}
              onChange={handlePersonalChange}
            />
          </label>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 overflow-hidden rounded-full border border-neutral-200 bg-neutral-100">
              <img src={personal.photo} alt="Profile" className="h-full w-full object-cover" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700">Profile Photo</label>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="mt-1 block text-sm" />
            </div>
          </div>
          <Input label="Skills (comma separated)" name="skills" value={personal.skills} onChange={handlePersonalChange} />
          <Button type="submit">Save Personal Details</Button>
        </form>
        {personalMessage && (
          <p className="mt-3 text-green-600 font-medium">{personalMessage}</p>
        )}
      </section>

      {/* Project Details */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-neutral-900">Project Details</h2>
        <form className="mt-4 space-y-4" onSubmit={saveProject}>
          <Input label="Title" name="title" value={project.title} onChange={handleProjectChange} />
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-neutral-700">Description</span>
            <textarea
              name="description"
              rows={4}
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2"
              value={project.description}
              onChange={handleProjectChange}
            />
          </label>
          <Input label="Project Link" name="link" placeholder="https://" value={project.link} onChange={handleProjectChange} />
          <Input label="Tags (comma separated)" name="tags" value={project.tags} onChange={handleProjectChange} />
          <div className="flex items-center gap-4">
            <div className="h-24 w-40 overflow-hidden rounded-md border border-neutral-200 bg-neutral-100">
              <img src={project.image} alt="Project" className="h-full w-full object-cover" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700">Project Image</label>
              <input type="file" accept="image/*" onChange={handleProjectImageUpload} className="mt-1 block text-sm" />
            </div>
          </div>
          <Button type="submit">Save Project</Button>
        </form>
        {projectMessage && (
          <p className="mt-3 text-blue-600 font-medium">{projectMessage}</p>
        )}
      </section>
    </div>
  )
}







