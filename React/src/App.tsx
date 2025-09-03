import Nav from './components/Nav'
import Header from './components/Header'
import Footer from './components/Footer'
import DepartmentSection from './components/DepartmentSection'
import { normalizeOrgData, type OrgData } from './types'
import data from './data/employees.json'

export default function App() {
  const departments = normalizeOrgData(data as OrgData)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))

  return (
    <>
      <Header />
      <Nav />
      <main className="container">
        <h2>Employee Directory</h2>
        {departments.length === 0 ? (
          <p role="alert">No departments found.</p>
        ) : (
          departments.map((d) => <DepartmentSection key={d.name} dept={d} />)
        )}
      </main>
      <Footer />
    </>
  )
}