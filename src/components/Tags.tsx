export const Tags = ({ skills }: { skills: string[] }) => (
  <ul className="mt-auto flex list-none flex-wrap gap-2 p-0 pt-2">
    {skills.map(skill => (
      <li
        key={skill}
        className="rounded-md bg-muted-surface px-2.5 py-1 text-[.79rem] font-medium text-body"
      >
        {skill}
      </li>
    ))}
  </ul>
)
