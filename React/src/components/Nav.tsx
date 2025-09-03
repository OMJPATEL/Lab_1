export default function Nav() {
  return (
    <nav className="nav container" aria-label="Primary">
      <img 
      className="logo" 
      src="/logo.png" 
      alt="Pixell River Financial logo" />
      
      <div style={{flex:1}} aria-hidden="true" />
      <div className="nav-links">
        <a href="#" aria-current="page">Employees</a>
        <a href="#">Organization</a>
      </div>
    </nav>
  )
}