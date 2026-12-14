import LegalLayout, { LegalH2 } from "../../components/LegalLayout"
import { BUSINESS } from "../../data/legalConfig"

function CookiePolicy() {
  return (
    <LegalLayout title="Política de cookies">
      <p>
        Esta página explica qué información guarda este sitio en tu
        navegador y para qué se usa.
      </p>

      <LegalH2>1. Lo que usamos hoy</LegalH2>
      <p>
        Actualmente {BUSINESS.brandName} usa{" "}
        <strong>almacenamiento local necesario</strong> para el
        funcionamiento del sitio, no cookies de rastreo:
      </p>
      <ul className="list-disc pl-6">
        <li>
          <strong>Carrito de compras:</strong> guarda los productos que
          agregas, para que no se pierdan si recargas la página. Es
          información técnica (qué productos, en qué talla y color), no
          datos personales, y nunca sale de tu dispositivo hasta que
          decides enviar tu pedido.
        </li>
        <li>
          <strong>Preferencia del aviso:</strong> guarda que ya lo viste, para
          no mostrártelo en cada visita.
        </li>
        <li>
          <strong>Favoritos:</strong> guarda los identificadores de los
          productos que marcaste para conservar tu lista en este dispositivo.
        </li>
        <li>
          <strong>Productos vistos recientemente:</strong> guarda los
          identificadores de los últimos productos que consultaste para poder
          mostrarlos al volver al sitio. Esta información permanece en tu
          dispositivo.
        </li>
      </ul>
      <p>
        El almacenamiento del carrito permite conservar tu pedido entre
        páginas. Si lo desactivas, el carrito no guardará los productos y el
        sitio tampoco podrá recordar tus favoritos ni los productos vistos.
      </p>

      <LegalH2>2. Lo que NO usamos (todavía)</LegalH2>
      <p>
        Este sitio, por ahora,{" "}
        <strong>no usa cookies de análisis ni de publicidad</strong> (por
        ejemplo, Google Analytics o píxeles de Meta/Facebook). Si en el
        futuro se agregan para entender mejor cómo se usa la página, se
        pedirá tu consentimiento explícito antes de activarlas y se
        actualizará esta política para explicar cuáles son y para qué
        sirven.
      </p>

      <LegalH2>3. Cómo controlar o borrar esta información</LegalH2>
      <p>
        Puedes borrar el carrito, los favoritos, el historial de productos y
          la preferencia del aviso en cualquier momento desde la configuración
          de tu navegador (buscando "borrar
        datos de navegación" o "borrar almacenamiento del sitio"). Esto no
        afecta tu cuenta en ningún otro sitio, ya que esta información vive
        solo en tu propio dispositivo.
      </p>
    </LegalLayout>
  )
}

export default CookiePolicy