import { Link } from "react-router-dom"
import LegalLayout, { LegalH2 } from "../../components/LegalLayout"
import { BUSINESS } from "../../data/legalConfig"

function Terms() {
  return (
    <LegalLayout title="Términos y condiciones">
      <p>
        Estos términos se aplican a cualquier compra hecha a través de este
        sitio web, operado por {BUSINESS.legalName} bajo el nombre comercial{" "}
        {BUSINESS.brandName}, con domicilio en {BUSINESS.address}. Al hacer
        un pedido, aceptas estos términos.
      </p>

      <LegalH2>1. Cómo funciona una compra aquí</LegalH2>
      <p>
        Este sitio muestra un catálogo y permite armar un pedido, pero{" "}
        <strong>la compra no se procesa automáticamente</strong>: al
        finalizar, el pedido se envía por WhatsApp a {BUSINESS.brandName}.
        Allí se confirma la disponibilidad, el valor del envío y el pago
        antes de despachar el producto.
      </p>

      <LegalH2>2. Productos, fotos y precios</LegalH2>
      <p>
        Hacemos todo lo posible para que las fotos representen fielmente cada
        producto, pero pueden existir variaciones leves de color según la
        pantalla de cada dispositivo. Los precios están en pesos
        colombianos (COP) y no incluyen el envío, cuyo valor se confirma por
        WhatsApp según la ciudad de destino.
      </p>

      <LegalH2>3. Pago</LegalH2>
      <p>
        El pago se realiza por transferencia manual a Nequi, Bre-B o
        Davivienda. El pedido se confirma y se despacha solo después de
        recibir y validar el comprobante de pago enviado por WhatsApp.
      </p>

      <LegalH2>4. Envíos</LegalH2>
      <p>
        Hacemos envíos a nivel local y a todo el país a través de
        Coordinadora o Servientrega. Los tiempos de entrega dependen de la
        transportadora y de la ciudad de destino; {BUSINESS.brandName} no los
        garantiza.
      </p>

      <LegalH2>5. Derecho de retracto</LegalH2>
      <p>
        De acuerdo con el artículo 47 de la Ley 1480 de 2011 (Estatuto del
        Consumidor), tienes derecho a retractarte de tu compra dentro de los
        5 días hábiles siguientes a recibir el producto, siempre que no
        haya sido usado, conserve sus etiquetas y su empaque original. Para
        ejercer este derecho, contáctanos por WhatsApp. Los costos de
        devolución por retracto corren por cuenta del comprador, salvo que
        el producto haya llegado defectuoso o distinto al pedido. Más
        detalles en nuestra{" "}
        <Link to="/politica-de-reembolso" className="text-amber-400 underline">
          Política de reembolso
        </Link>
        .
      </p>

      <LegalH2>6. Garantía legal</LegalH2>
      <p>
        Todos los productos cuentan con la garantía legal establecida por el
        Estatuto del Consumidor colombiano frente a defectos de calidad,
        idoneidad o seguridad. Si tu producto llega defectuoso, contáctanos
        por WhatsApp con fotos del problema.
      </p>

      <LegalH2>7. Propiedad intelectual</LegalH2>
      <p>
        El logo, el nombre {BUSINESS.brandName} y el contenido de este sitio
        son propiedad de {BUSINESS.legalName}. No está permitido reproducirlos
        sin autorización.
      </p>

      <LegalH2>8. Ley aplicable</LegalH2>
      <p>
        Estos términos se rigen por las leyes de la República de Colombia.
        Cualquier reclamo del consumidor puede presentarse también ante la
        Superintendencia de Industria y Comercio (SIC).
      </p>

      <LegalH2>9. Cambios a estos términos</LegalH2>
      <p>
        Podemos actualizar estos términos en cualquier momento; los cambios
        se reflejan en la fecha de actualización de esta página.
      </p>
    </LegalLayout>
  )
}

export default Terms