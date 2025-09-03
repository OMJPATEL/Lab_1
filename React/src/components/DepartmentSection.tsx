import type { Department } from '../types'

interface Props { dept: Department }

export default function DepartmentSection({ dept }: Props) {
  const names = (dept.employees || []).slice().sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' })
  )
  return (
    <section className="department" aria-labelledby={`dept-${dept.name}`}>
      <h3 id={`dept-${dept.name}`}>{dept.name}</h3>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  )
}
