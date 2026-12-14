import { Link, useLocation, useNavigate } from "react-router-dom"

function FAQLink({ className, children }) {
  const location = useLocation()
  const navigate = useNavigate()

  const openFAQ = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    navigate("/preguntas-frecuentes", {
      state: {
        returnTo: `${location.pathname}${location.search}${location.hash}`,
        returnScrollY: window.scrollY,
      },
    })
  }

  return (
    <Link to="/preguntas-frecuentes" onClick={openFAQ} className={className}>
      {children}
    </Link>
  )
}

export default FAQLink