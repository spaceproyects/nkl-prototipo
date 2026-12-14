import LegalLayout, { LegalH2 } from "../../components/LegalLayout"
import { BUSINESS } from "../../data/legalConfig"

function RefundPolicy() {
  return (
    <LegalLayout title="Política de reembolso">
      <p>
        Esta política explica cómo funcionan los cambios, devoluciones y
        reembolsos en {BUSINESS.brandName}, en línea con el derecho de
        retracto y la garantía legal del Estatuto del Consumidor
        colombiano (Ley 1480 de 2011).
      </p>

      <LegalH2>1. Si simplemente cambiaste de opinión (retracto)</LegalH2>
      <p>
        Tienes 5 días hábiles desde que recibes el producto para solicitar
        la devolución, siempre que:
      </p>
      <ul className="list-disc pl-6">
        <li>El producto no haya sido usado ni lavado.</li>
        <li>Conserve todas sus etiquetas originales.</li>
        <li>Se devuelva en su empaque original, si lo tenía.</li>
      </ul>
      <p>
        En este caso, el costo del envío de vuelta lo asume el comprador. El
        reembolso se hace una vez recibimos y revisamos el producto.
      </p>

      <LegalH2>2. Si el producto llegó defectuoso o distinto al pedido</LegalH2>
      <p>
        Escríbenos por WhatsApp dentro de los 5 días siguientes a recibirlo,
        con fotos del producto y del empaque. Si confirmamos el error o el
        defecto, cubrimos el costo del envío de cambio y te enviamos el
        producto correcto o reembolsamos el valor pagado, según prefieras.
      </p>

      <LegalH2>3. Productos que no admiten cambio por higiene</LegalH2>
      <p>
        Por razones de higiene, no se aceptan devoluciones de ropa interior
        ni de accesorios de uso personal (por ejemplo, aretes), salvo que
        lleguen defectuosos.
      </p>

      <LegalH2>4. Cómo se hace el reembolso</LegalH2>
      <p>
        El reembolso se realiza por el mismo medio de pago que usaste
        (Nequi, Bre-B o Davivienda) o, si lo prefieres, como saldo a favor
        para una compra futura, dentro de los{" "}
        <strong>5 días hábiles</strong> siguientes a la aprobación de la
        devolución.
      </p>

      <LegalH2>5. Cómo iniciar un cambio o devolución</LegalH2>
      <p>
        Escríbenos por WhatsApp al {BUSINESS.whatsapp.replace(/^57/, "")}{" "}
        contándonos tu caso. Te indicaremos los pasos a seguir según se
        trate de un retracto o de un producto con novedad.
      </p>
    </LegalLayout>
  )
}

export default RefundPolicy