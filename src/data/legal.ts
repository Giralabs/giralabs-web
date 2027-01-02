/* Legal pages. The notice, privacy and cookie texts follow the ones on bipsy.es
   (same owner), cut down to what this site really does: if it starts using
   analytics, a newsletter or another provider, they have to change too. */

export interface LegalDoc {
  title: string;
  description: string;
  lead: string;
  updated?: string;
  /** Each entry of body is a paragraph, or a list when it is an array. May hold links. */
  sections: { title: string; body: (string | string[])[] }[];
}

export const LEGAL: Record<'legal' | 'privacidad' | 'cookies' | 'accesibilidad', LegalDoc> = {
  legal: {
    title: 'Aviso legal',
    description: 'Quién está detrás de giralabs.es y en qué condiciones se accede a la web.',
    lead: 'Quién está detrás de esta web y en qué condiciones se accede a ella.',
    updated: '2 de enero de 2027',
    sections: [
      {
        title: 'Datos identificativos',
        body: [
          'En cumplimiento del deber de información del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se hacen constar los siguientes datos:',
          [
            'Titular: José Ramón López Guisado, persona física.',
            'NIF: 49386987F.',
            'Domicilio: Calle Blas Infante 6, 41620 Marchena (Sevilla), España.',
            'Correo electrónico de contacto: <a href="mailto:soporte@giralabs.es">soporte@giralabs.es</a>.',
            'Sitio web: giralabs.es.',
            'Actividad: diseño y desarrollo de aplicaciones móviles, páginas web y software.',
          ],
          '«Giralabs» y «Bipsy» son nombres comerciales de José Ramón López Guisado. Cuando estos documentos dicen «Giralabs» se están refiriendo a esa persona.',
        ],
      },
      {
        title: 'Objeto',
        body: [
          'Este aviso legal regula el acceso, la navegación y el uso de este sitio web, con independencia de que llegues a contratar algo.',
          'Las condiciones de cada proyecto se acuerdan por escrito en su presupuesto. El tratamiento de tus datos está en la <a href="/privacidad">Política de privacidad</a>, y lo que se guarda en tu navegador, en la <a href="/cookies">Política de cookies</a>. Bipsy tiene sus propios textos legales en <a href="https://bipsy.es/legal/aviso-legal" target="_blank" rel="noopener">bipsy.es</a>.',
        ],
      },
      {
        title: 'Condiciones de acceso y uso',
        body: [
          'El acceso al sitio es libre y gratuito, y no exige registrarse.',
          'Por el mero hecho de acceder aceptas este aviso legal en la versión publicada en ese momento. Si no estás de acuerdo con alguna de sus cláusulas, no uses el sitio.',
          'Te comprometes a hacer un uso diligente del sitio y, en particular, a no:',
          [
            'Introducir datos falsos o suplantar a otra persona o a una empresa en el formulario de contacto.',
            'Enviar mensajes de forma masiva o automatizada.',
            'Intentar eludir las medidas de seguridad o interferir en el funcionamiento normal del sitio.',
            'Introducir virus, código malicioso o cualquier elemento que pueda dañar los sistemas.',
          ],
        ],
      },
      {
        title: 'Propiedad intelectual e industrial',
        body: [
          'Todos los derechos sobre el sitio (código fuente, diseño, estructura de navegación, textos e imágenes propias) pertenecen a José Ramón López Guisado o a los terceros que hayan autorizado su uso.',
          'Las marcas, nombres comerciales y logotipos de Giralabs y de Bipsy están protegidos. Su reproducción, distribución o modificación sin autorización expresa está prohibida, incluida la presentación del contenido como propio mediante enlaces profundos o marcos.',
          'Los proyectos de terceros que mostramos son de sus respectivos titulares. Los derechos sobre el software que hacemos para un cliente se rigen por lo acordado en su presupuesto.',
        ],
      },
      {
        title: 'Enlaces a sitios de terceros',
        body: [
          'El sitio contiene enlaces a páginas de terceros: proyectos, tiendas de aplicaciones o redes sociales.',
          'Esos enlaces se ofrecen solo como referencia. Giralabs no controla los sitios ajenos ni responde de sus contenidos, de su disponibilidad ni de sus prácticas de privacidad. Al seguir un enlace pasas a regirte por las condiciones del destino.',
          'Si detectas un enlace a un contenido ilícito, comunícanoslo y lo retiraremos.',
        ],
      },
      {
        title: 'Disponibilidad y exclusión de responsabilidad',
        body: [
          'Giralabs no garantiza la disponibilidad continuada del sitio ni la ausencia de errores. Puede haber interrupciones por mantenimiento, por fallos de los proveedores de alojamiento o por causas ajenas.',
          'En la medida en que lo permita la ley, Giralabs no responde de los daños derivados de la falta de disponibilidad del sitio ni del uso que hagas de él contra lo previsto en este aviso.',
          'Nada de lo anterior excluye ni limita la responsabilidad por dolo o culpa grave, ni los derechos que la normativa de consumidores reconoce con carácter imperativo.',
        ],
      },
      {
        title: 'Protección de datos',
        body: [
          'El tratamiento de los datos personales que recogemos se describe en la <a href="/privacidad">Política de privacidad</a>, y el almacenamiento en tu navegador, en la <a href="/cookies">Política de cookies</a>.',
          'Puedes ejercer tus derechos escribiendo a <a href="mailto:soporte@giralabs.es">soporte@giralabs.es</a>.',
        ],
      },
      {
        title: 'Legislación aplicable y jurisdicción',
        body: [
          'Este aviso legal se rige por la legislación española.',
          'Para las controversias con usuarios que actúen como consumidores serán competentes los juzgados que determine la normativa de consumidores, que con carácter general son los del domicilio del consumidor. Para el resto, los juzgados y tribunales del domicilio del titular.',
        ],
      },
    ],
  },
  privacidad: {
    title: 'Política de privacidad',
    description: 'Qué datos tratamos en giralabs.es, para qué los usamos y cómo puedes ejercer tus derechos.',
    lead: 'Qué datos tratamos, para qué y qué puedes hacer al respecto.',
    updated: '2 de enero de 2027',
    sections: [
      {
        title: 'Responsable del tratamiento',
        body: [
          'José Ramón López Guisado, NIF 49386987F, con domicilio en Calle Blas Infante 6, 41620 Marchena (Sevilla), España.',
          'Para cualquier cuestión sobre tus datos escribe a <a href="mailto:soporte@giralabs.es">soporte@giralabs.es</a>.',
        ],
      },
      {
        title: 'Qué datos tratamos',
        body: [
          'Solo los que tú nos das al escribirnos, y los técnicos que hacen falta para servirte la web:',
          [
            'Identificación y contacto: nombre, correo electrónico y, si la indicas, tu empresa.',
            'Tu consulta: qué necesitas y lo que nos cuentes en el mensaje.',
            'Datos técnicos: la dirección IP y el tipo de navegador, que el alojamiento recibe en cada visita.',
          ],
          'No medimos tu visita con herramientas de análisis.',
        ],
      },
      {
        title: 'Para qué los usamos y con qué base legal',
        body: [
          'Medidas previas a un contrato: responder a tu consulta y preparar un presupuesto si lo pides.',
          'Ejecución del contrato: llevar a cabo el proyecto, si llegamos a trabajar juntos.',
          'Obligación legal: conservar la facturación y atender requerimientos de las autoridades.',
          'Interés legítimo: responder a las consultas generales y proteger la web frente a abusos.',
        ],
      },
      {
        title: 'Con quién los compartimos',
        body: [
          'Nos apoyamos en proveedores que tratan datos por cuenta nuestra:',
          [
            'Vercel: alojamiento de esta web.',
            'Formspree: recibe lo que escribes en el formulario y nos lo envía por correo.',
          ],
          'No cedemos tus datos a nadie más, salvo obligación legal, ni los vendemos, ni los usamos para publicidad de terceros.',
        ],
      },
      {
        title: 'Transferencias internacionales',
        body: [
          'Vercel y Formspree son estadounidenses y pueden tratar datos fuera del Espacio Económico Europeo. La transferencia se ampara en el Marco de Privacidad de Datos UE-EE. UU. o, en su defecto, en las cláusulas contractuales tipo aprobadas por la Comisión Europea.',
          'Si cambiamos de proveedor, actualizaremos esta lista antes de que el cambio surta efecto.',
        ],
      },
      {
        title: 'Cuánto tiempo los guardamos',
        body: [
          'El tiempo necesario para atender tu consulta. Si acabamos trabajando juntos, mientras dure la relación y, después, durante los plazos que exige la ley.',
        ],
      },
      {
        title: 'Menores de edad',
        body: [
          'Esta web no está dirigida a menores de edad. Si crees que un menor a tu cargo nos ha enviado sus datos, escríbenos a <a href="mailto:soporte@giralabs.es">soporte@giralabs.es</a> y los borraremos.',
        ],
      },
      {
        title: 'Cookies y almacenamiento local',
        body: [
          'Esta web no usa cookies de publicidad ni de análisis. Solo guarda en tu navegador lo imprescindible para funcionar. El detalle está en la <a href="/cookies">Política de cookies</a>.',
        ],
      },
      {
        title: 'Decisiones automatizadas',
        body: [
          'No tomamos decisiones que te afecten significativamente basadas únicamente en un tratamiento automatizado, ni elaboramos perfiles con tus datos.',
        ],
      },
      {
        title: 'Tus derechos',
        body: [
          'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a <a href="mailto:soporte@giralabs.es">soporte@giralabs.es</a>.',
          'Responderemos en el plazo de un mes. Para comprobar que la solicitud es tuya podemos pedirte que la envíes desde el correo con el que nos escribiste o que acredites tu identidad.',
          'Si consideras que no hemos atendido correctamente tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).',
        ],
      },
      {
        title: 'Seguridad',
        body: [
          'Aplicamos medidas técnicas y organizativas para proteger tus datos: las comunicaciones con esta web viajan cifradas y el acceso está restringido a quien lo necesita.',
        ],
      },
      {
        title: 'Cambios en esta política',
        body: [
          'Si modificamos esta política publicaremos aquí la nueva versión y actualizaremos la fecha. Cuando el cambio afecte a algo que requiera tu consentimiento, te lo pediremos.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Política de cookies',
    description: 'Qué guarda giralabs.es en tu navegador, para qué sirve y cómo borrarlo.',
    lead: 'Qué se guarda en tu navegador, para qué y cómo quitarlo.',
    updated: '2 de enero de 2027',
    sections: [
      {
        title: 'Qué es esto',
        body: [
          'Una cookie es un archivo pequeño que un sitio web guarda en tu navegador para recordar algo entre una página y la siguiente. Existen otras técnicas equivalentes, como el almacenamiento del navegador, que esta política también cubre, porque la ley las trata igual.',
          'El responsable de lo que se guarda desde este sitio es José Ramón López Guisado, cuyos datos completos están en el <a href="/legal">Aviso legal</a>.',
        ],
      },
      {
        title: 'Resumen',
        body: [
          'Giralabs no usa cookies de publicidad, de análisis ni de seguimiento. Por eso no verás un aviso pidiéndote permiso: lo único que guardamos es necesario para que la web funcione, y la normativa exime a ese uso del consentimiento previo.',
        ],
      },
      {
        title: 'Almacenamiento propio (imprescindible)',
        body: [
          'Se guarda en el almacenamiento de sesión de tu navegador. No identifica a nadie, no se envía a ningún sitio y se borra solo al cerrar la pestaña:',
          [
            '<code>gl-nav</code>: indica que vienes de otra página de la web, para enlazar la animación entre las dos.',
            '<code>gl-sound</code>: recuerda si has activado el sonido.',
          ],
        ],
      },
      {
        title: 'Servicios de terceros',
        body: [
          'Al enviar el formulario de contacto, tu mensaje va a Formspree, que nos lo hace llegar. No carga nada en tu navegador hasta que pulsas «Enviar».',
          'Los enlaces a otras webs, como las tiendas de aplicaciones o las redes sociales, llevan a sitios con sus propias políticas de cookies.',
        ],
      },
      {
        title: 'Lo que no usamos',
        body: [
          'Para que quede escrito y sea exigible:',
          [
            'No usamos cookies publicitarias ni de personalización de anuncios.',
            'No usamos herramientas de análisis, como Google Analytics.',
            'No usamos píxeles de redes sociales ni botones que rastreen tu navegación.',
            'No vendemos ni cedemos datos de navegación a terceros con fines comerciales.',
          ],
          'Si algún día incorporamos alguna de estas herramientas, aparecerá un aviso pidiéndote consentimiento antes de instalarla, y actualizaremos esta política.',
        ],
      },
      {
        title: 'Cómo verlo y cómo borrarlo',
        body: [
          'Basta con cerrar la pestaña. También puedes hacerlo desde la configuración de privacidad de tu navegador:',
          [
            'Chrome: Configuración › Privacidad y seguridad.',
            'Firefox: Ajustes › Privacidad y seguridad › Cookies y datos del sitio.',
            'Safari: Ajustes › Privacidad › Gestionar datos de sitios web.',
            'Edge: Configuración › Cookies y permisos del sitio.',
          ],
        ],
      },
      {
        title: 'Cambios en esta política',
        body: [
          'Publicaremos aquí cualquier cambio, con su fecha. Para cualquier duda, escríbenos a <a href="mailto:soporte@giralabs.es">soporte@giralabs.es</a>.',
        ],
      },
    ],
  },
  accesibilidad: {
    title: 'Declaración de accesibilidad',
    description: 'Compromiso de Giralabs con la accesibilidad web y la usabilidad para todos según las pautas WCAG 2.1 AA.',
    lead: 'Compromiso de Giralabs con la accesibilidad web y la usabilidad para todos.',
    sections: [
      {
        title: 'Nuestro compromiso',
        body: ['Nos esforzamos para que el contenido de esta web sea accesible y utilizable para personas con diversidad funcional, apuntando a cumplir con las pautas de accesibilidad para el contenido web (WCAG 2.1) en su nivel de conformidad AA.'],
      },
      {
        title: 'Características de accesibilidad',
        body: ['Este sitio incluye marcado HTML semántico riguroso para lectores de pantalla, soporte para zoom de texto nativo sin deformaciones del layout, combinaciones cromáticas de alto contraste, y atajos de teclado completos para una navegación libre de ratón.'],
      },
      {
        title: 'Contacto y sugerencias',
        body: ['Si encuentras barreras de accesibilidad técnica, tienes dificultades para realizar alguna operación o quieres realizarnos alguna sugerencia de mejora, por favor ponte en contacto con nosotros escribiendo a soporte@giralabs.es.'],
      },
    ],
  },
};
