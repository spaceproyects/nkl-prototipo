import LegalLayout, { LegalH2 } from "../../components/LegalLayout"
import { BUSINESS } from "../../data/legalConfig"

function PrivacyPolicy() {
  return (
    <LegalLayout title="Política de privacidad">
      <p>
        Esta política explica qué información recolecta {BUSINESS.brandName}{" "}
        a través de este sitio, para qué se usa y cómo puedes ejercer tus
        derechos sobre ella, de acuerdo con la Ley 1581 de 2012 y el
        Decreto 1377 de 2013 de Colombia (protección de datos personales).
      </p>

      <LegalH2>1. Quién es el responsable</LegalH2>
      <p>
        {BUSINESS.legalName}, operando bajo el nombre comercial{" "}
        {BUSINESS.brandName}, con domicilio en {BUSINESS.address}, es el
        responsable del tratamiento de los datos que se describen aquí.
        Puedes contactarnos por WhatsApp al{" "}
        {BUSINESS.whatsapp.replace(/^57/, "")}.
      </p>

      <LegalH2>2. Qué datos recolectamos</LegalH2>
      <p>
        Este sitio <strong>no tiene un sistema de registro de usuarios</strong> ni
        una base de datos propia de clientes. Los únicos datos personales que
        pedimos son los que escribes voluntariamente en el formulario de
        pedido al finalizar una compra:
      </p>
      <ul className="list-disc pl-6">
        <li>Nombre completo</li>
        <li>Número de teléfono / WhatsApp</li>
        <li>Correo electrónico</li>
        <li>Ciudad y dirección de entrega</li>
        <li>Observaciones que agregues (opcional)</li>
        <li>El método de pago que elijas</li>
      </ul>
      <p>
        No pedimos documento de identidad, fecha de nacimiento ni datos de
        tarjetas: el pago se hace por transferencia directa (Nequi, Bre-B o
        Davivienda) y el comprobante se envía por WhatsApp, nunca se ingresa
        en este sitio.
      </p>

      <LegalH2>3. Cómo se envían tus datos</LegalH2>
      <p>
        Al presionar "Enviar pedido por WhatsApp", tus datos se abren como un
        mensaje de texto dentro de la aplicación de WhatsApp, dirigido a
        nuestro número de contacto. Ese mensaje viaja y se almacena a través
        de los servidores de WhatsApp / Meta, bajo su propia política de
        privacidad. Este sitio web no guarda una copia de ese mensaje en
        ningún servidor propio.
      </p>

      <LegalH2>4. Qué se guarda en tu navegador</LegalH2>
      <p>
        El carrito de compras (los productos, tallas, colores y cantidades
        que agregas) se guarda únicamente en la memoria de tu propio
        navegador (almacenamiento local), para que no se pierda si recargas
        la página.         Esta información permanece en tu dispositivo hasta que decides enviar
        el pedido. Al hacerlo, se comparte por WhatsApp con NKL. Puedes
        borrarla en cualquier momento desde la configuración de tu navegador.
      </p>

      <LegalH2>5. Para qué usamos tus datos</LegalH2>
      <p>
        Usamos la información que nos envías únicamente para: confirmar tu
        pedido, coordinar el valor y el pago del envío, y comunicarnos
        contigo sobre el estado de tu compra. No usamos tus datos para
        enviarte publicidad no solicitada ni los vendemos a terceros.
      </p>

      <LegalH2>6. Con quién se comparte</LegalH2>
      <p>
        Tu nombre, teléfono, ciudad y dirección se comparten con la empresa
        transportadora (Coordinadora o Servientrega) únicamente para poder
        entregarte el pedido. El correo se usa para comunicarnos contigo sobre
        la compra y no se comparte con la transportadora.
      </p>

      <LegalH2>7. Tus derechos</LegalH2>
      <p>
        Como titular de tus datos, tienes derecho a conocer, actualizar,
        rectificar y solicitar la eliminación de la información que nos
        hayas dado, así como a revocar la autorización en cualquier momento.
        Puedes ejercer estos derechos escribiéndonos por WhatsApp al{" "}
        {BUSINESS.whatsapp.replace(/^57/, "")}.
      </p>

      <LegalH2>8. Cambios a esta política</LegalH2>
      <p>
        Si esta política cambia, se actualizará esta misma página con la
        nueva fecha de actualización en la parte de arriba.
      </p>
    </LegalLayout>
  )
}

export default PrivacyPolicy