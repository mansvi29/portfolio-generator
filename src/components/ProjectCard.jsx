import React from 'react'
import Button from './Button'

export default function ProjectCard({ project, onEdit, onDelete }) {
  const { title, description, image, link, tags = [] } = project
  return (
    <div className="group rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-video w-full overflow-hidden rounded-t-xl bg-neutral-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
        <p className="mt-1 truncate text-sm text-neutral-600">
          {description}
        </p>
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t, i) => (
              <span key={`${t}-${i}`} className="rounded-full border border-primary-200 bg-primary-50 px-2.5 py-0.5 text-xs text-primary-800">
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="mt-4 flex items-center gap-2">
          {link && (
            <a href={link} target="_blank" rel="noreferrer">
              <Button variant="primary">Visit</Button>
            </a>
          )}
          <Button variant="secondary" onClick={() => onEdit?.(project)}>Edit</Button>
          <Button variant="ghost" onClick={() => onDelete?.(project)}>Delete</Button>
        </div>
      </div>
    </div>
  )
}


