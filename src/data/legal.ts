// Privacy notice and ordering terms. Spanish is the governing text; English is a translation.
export const UPDATED = { es: '13 de diciembre de 2026', en: 'December 13, 2026' };

type Section = { h: string; p: string[] };
type Doc = { title: string; description: string; intro: string; sections: Section[] };

const IG = '@krumbstime.gdl';

export const privacy: Record<'es' | 'en', Doc> = {
  es: {
    title: 'Aviso de privacidad',
    description: 'Cómo KrumbsTime GDL trata tus datos personales.',
    intro: `KrumbsTime GDL ("nosotros"), repostería casera con entregas en Guadalajara y Zapopan, Jalisco, México, es responsable del tratamiento de los datos personales que nos compartes al visitar este sitio o hacer un pedido. Este aviso se emite conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.`,
    sections: [
      { h: 'Qué datos recabamos', p: [
        'Cuando haces un pedido por mensaje directo en Instagram: tu nombre o usuario, el contenido de tus mensajes, el punto y horario de entrega que acordemos y, si nos lo das, un teléfono de contacto.',
        'No recabamos datos sensibles. Si nos cuentas de una alergia para preparar tu pedido, la usamos solo para eso.',
        'Este sitio no tiene formularios ni cuentas de usuario.',
      ]},
      { h: 'Para qué los usamos', p: [
        'Para atender, preparar, cobrar y entregar tu pedido y comunicarnos contigo sobre él. No vendemos tus datos ni los usamos para publicidad.',
      ]},
      { h: 'Cookies y estadísticas', p: [
        'Este sitio no usa cookies. Contamos las visitas de forma anónima con Cloudflare Web Analytics, que no usa cookies ni te rastrea entre sitios. Nuestro proveedor de hospedaje (Cloudflare) procesa direcciones IP y registros técnicos por seguridad.',
      ]},
      { h: 'Con quién los compartimos', p: [
        'Solo con los servicios que usamos para operar: Instagram (Meta), por donde recibimos los pedidos; Cloudflare, que hospeda este sitio; y, si pagas con tarjeta o PayPal, el procesador de pago correspondiente, cada uno bajo sus propios términos de privacidad. Solo entregamos datos a autoridades cuando la ley lo exige.',
      ]},
      { h: 'Cuánto tiempo los conservamos', p: [
        'Solo el tiempo necesario para tu pedido y para cumplir obligaciones fiscales o legales.',
      ]},
      { h: 'Tus derechos (ARCO)', p: [
        `Puedes pedir acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso, o revocar tu consentimiento, escribiéndonos por mensaje directo a ${IG} en Instagram. Te responderemos en un plazo máximo de 20 días hábiles.`,
      ]},
      { h: 'Cambios', p: [
        'Publicaremos cualquier cambio en esta página con una nueva fecha.',
      ]},
    ],
  },
  en: {
    title: 'Privacy notice',
    description: 'How KrumbsTime GDL handles your personal data.',
    intro: `KrumbsTime GDL ("we"), a home bakery delivering in Guadalajara and Zapopan, Jalisco, Mexico, is responsible for the personal data you share with us when you visit this site or place an order. This notice follows Mexico's Federal Law on the Protection of Personal Data Held by Private Parties. The Spanish version governs.`,
    sections: [
      { h: 'What we collect', p: [
        'When you order by Instagram direct message: your name or username, the content of your messages, the delivery point and time we agree on and, if you give it to us, a contact phone number.',
        'We do not collect sensitive data. If you tell us about an allergy so we can prepare your order, we use it only for that.',
        'This site has no forms or user accounts.',
      ]},
      { h: 'How we use it', p: [
        'To take, prepare, charge for and deliver your order and to talk to you about it. We do not sell your data or use it for advertising.',
      ]},
      { h: 'Cookies and statistics', p: [
        'This site uses no cookies. We count visits anonymously with Cloudflare Web Analytics, which sets no cookies and does not track you across sites. Our hosting provider (Cloudflare) processes IP addresses and technical logs for security.',
      ]},
      { h: 'Who we share it with', p: [
        'Only the services we use to operate: Instagram (Meta), where we receive orders; Cloudflare, which hosts this site; and, if you pay by card or PayPal, the relevant payment processor, each under its own privacy terms. We disclose data to authorities only when the law requires it.',
      ]},
      { h: 'How long we keep it', p: [
        'Only as long as needed for your order and to meet tax or legal obligations.',
      ]},
      { h: 'Your rights', p: [
        `You can ask to access, correct or delete your data, object to its use, or withdraw your consent by messaging ${IG} on Instagram. We will reply within 20 business days.`,
      ]},
      { h: 'Changes', p: [
        'We will post any changes on this page with a new date.',
      ]},
    ],
  },
};

export const terms: Record<'es' | 'en', Doc> = {
  es: {
    title: 'Términos de pedido',
    description: 'Condiciones para pedidos y entregas de KrumbsTime GDL.',
    intro: 'Al hacer un pedido a KrumbsTime GDL aceptas estas condiciones.',
    sections: [
      { h: 'Pedidos', p: [
        `Los pedidos se hacen por mensaje directo a ${IG} en Instagram. Recibimos mensajes las 24 horas; un pedido queda confirmado cuando te confirmamos por mensaje el producto, el precio, la fecha y el punto de entrega.`,
        'Todo se hornea en casa y bajo pedido, según disponibilidad. Los especiales de temporada y de días festivos están disponibles por tiempo limitado.',
      ]},
      { h: 'Precios y pago', p: [
        'Los precios se informan por mensaje al cotizar tu pedido. Aceptamos efectivo, tarjeta, transferencia y PayPal. Podemos pedir un anticipo para confirmar pedidos grandes o especiales.',
      ]},
      { h: 'Entrega', p: [
        'Solo hacemos entregas, en las zonas indicadas en la página principal de Guadalajara y Zapopan. No hay punto fijo de recogida: acordamos contigo un punto y horario de entrega. Si no estás en el punto acordado, intentaremos contactarte para reprogramar.',
      ]},
      { h: 'Cambios y cancelaciones', p: [
        'Avísanos lo antes posible si necesitas cambiar o cancelar un pedido. Si ya empezamos a prepararlo, puede que no sea posible reembolsar el anticipo.',
      ]},
      { h: 'Alérgenos', p: [
        'Nuestros productos contienen trigo (gluten), huevo y lácteos, y se preparan en una cocina donde se manejan nueces. No podemos garantizar la ausencia de trazas. Avísanos de cualquier alergia antes de pedir.',
      ]},
      { h: 'Calidad', p: [
        'Si hay algún problema con tu pedido, escríbenos el mismo día con una foto y lo resolvemos contigo. Los productos son frescos y sin conservadores: consúmelos pronto y sigue las indicaciones de conservación que te demos.',
      ]},
      { h: 'Contacto', p: [
        `Dudas: mensaje directo a ${IG} en Instagram.`,
      ]},
    ],
  },
  en: {
    title: 'Ordering terms',
    description: 'Terms for KrumbsTime GDL orders and deliveries.',
    intro: 'By placing an order with KrumbsTime GDL you accept these terms. The Spanish version governs.',
    sections: [
      { h: 'Orders', p: [
        `Orders are placed by direct message to ${IG} on Instagram. We take messages 24/7; an order is confirmed once we confirm the product, price, date and delivery point by message.`,
        'Everything is baked at home and to order, subject to availability. Seasonal and holiday specials are available for a limited time.',
      ]},
      { h: 'Prices and payment', p: [
        'Prices are given by message when we quote your order. We accept cash, card, bank transfer and PayPal. We may ask for a deposit to confirm large or special orders.',
      ]},
      { h: 'Delivery', p: [
        'Delivery only, to the Guadalajara and Zapopan zones listed on the home page. There is no fixed pickup point: we agree a delivery spot and time with you. If you are not at the agreed spot, we will try to reach you to reschedule.',
      ]},
      { h: 'Changes and cancellations', p: [
        'Let us know as soon as possible if you need to change or cancel an order. If we have already started preparing it, the deposit may not be refundable.',
      ]},
      { h: 'Allergens', p: [
        'Our products contain wheat (gluten), eggs and dairy, and are made in a kitchen that handles nuts. We cannot guarantee the absence of traces. Tell us about any allergy before ordering.',
      ]},
      { h: 'Quality', p: [
        'If anything is wrong with your order, message us the same day with a photo and we will sort it out with you. Our products are fresh and preservative-free: enjoy them soon and follow any storage tips we give you.',
      ]},
      { h: 'Contact', p: [
        `Questions: direct message to ${IG} on Instagram.`,
      ]},
    ],
  },
};
