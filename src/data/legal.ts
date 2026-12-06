/* Legal pages, carried over word for word from the previous site so the
   footer and the contact form keep pointing at real pages. */

export interface LegalDoc {
  title: string;
  description: string;
  lead: string;
  sections: { title: string; body: string }[];
}

export const LEGAL: Record<'legal' | 'privacidad' | 'accesibilidad', LegalDoc> = {
  legal: {
    title: 'Aviso legal',
    description: 'Términos, condiciones y aspectos legales de Giralabs Estudio de Software S.L.',
    lead: 'Términos, condiciones y aspectos legales de Giralabs.',
    sections: [
      {
        title: 'Información general',
        body: 'Este sitio web es operado por Giralabs Estudio de Software S.L., con domicilio social en Sevilla, España. Para cualquier consulta, comunicación o ejercicio de derechos, puede ponerse en contacto con nuestro equipo técnico y de soporte a través de la dirección de correo electrónico soporte@giralabs.es.',
      },
      {
        title: 'Propiedad intelectual',
        body: 'Todo el software, código fuente, interfaces, sistemas de diseño, animaciones, wireframes, textos y elementos gráficos que componen esta web o nuestros productos son propiedad exclusiva de Giralabs, estando estrictamente prohibida su copia, distribución o ingeniería inversa sin consentimiento previo por escrito.',
      },
      {
        title: 'Limitación de responsabilidad',
        body: 'Aunque nos esforzamos por garantizar la máxima disponibilidad técnica y la veracidad de los contenidos informados, Giralabs no asume responsabilidad alguna por posibles caídas del servicio técnico temporal, retrasos o errores tipográficos en el material expuesto.',
      },
      {
        title: 'Jurisdicción y ley aplicable',
        body: 'Cualquier controversia relacionada con el uso de este sitio web estará sujeta a la legislación española y a la competencia de los Juzgados y Tribunales de la ciudad de Sevilla, renunciando expresamente a cualquier otro fuero.',
      },
    ],
  },
  privacidad: {
    title: 'Política de privacidad',
    description: 'Cómo protegemos y tratamos tus datos personales en Giralabs. Cumplimiento estricto con el RGPD.',
    lead: 'Cómo protegemos y tratamos tus datos personales en Giralabs.',
    sections: [
      {
        title: 'Datos que recopilamos',
        body: 'Recopilamos información de contacto voluntaria (como nombres, correos electrónicos, especificaciones de proyectos y mensajes) a través de nuestros formularios interactivos y la suscripción a boletines de noticias. No utilizamos cookies de rastreo invasivas, solo análisis de tráfico anónimos para optimizar el rendimiento técnico de la web.',
      },
      {
        title: 'Finalidad del tratamiento',
        body: 'Los datos recopilados se procesan para gestionar presupuestos, responder preguntas de soporte y enviar información del blog/newsletter si ha dado su consentimiento explícito. Si nos envía su candidatura a una oferta de empleo, sus datos y su CV se utilizan únicamente para ese proceso de selección y se conservan un máximo de 12 meses. Los datos no se venderán, cederán ni alquilarán a terceros bajo ningún concepto, siendo almacenados de forma segura bajo cifrado SSL.',
      },
      {
        title: 'Tus derechos',
        body: 'Bajo el Reglamento General de Protección de Datos (RGPD), usted dispone de los derechos de acceso, rectificación, supresión (olvido), limitación del tratamiento, portabilidad y oposición de sus datos personales. Puede ejercer cualquiera de ellos escribiéndonos a soporte@giralabs.es.',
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
        body: 'Nos esforzamos para que el contenido de esta web sea accesible y utilizable para personas con diversidad funcional, apuntando a cumplir con las pautas de accesibilidad para el contenido web (WCAG 2.1) en su nivel de conformidad AA.',
      },
      {
        title: 'Características de accesibilidad',
        body: 'Este sitio incluye marcado HTML semántico riguroso para lectores de pantalla, soporte para zoom de texto nativo sin deformaciones del layout, combinaciones cromáticas de alto contraste, y atajos de teclado completos para una navegación libre de ratón.',
      },
      {
        title: 'Contacto y sugerencias',
        body: 'Si encuentras barreras de accesibilidad técnica, tienes dificultades para realizar alguna operación o quieres realizarnos alguna sugerencia de mejora, por favor ponte en contacto con nosotros escribiendo a soporte@giralabs.es.',
      },
    ],
  },
};
