export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="container">
        Copyright &copy; Pixell River Financial {year}.
      </div>
    </footer>
  )
}
