import type { Copy } from './types';

export const es: Copy = {
  lang: 'es',
  locale: 'es_ES',
  path: '/es/',
  thanksPath: '/es/gracias/',
  meta: {
    title: 'Sistema Operativo de Automatización IA — Claude para pymes y freelances',
    description:
      'Lleva tu negocio con Claude: 26 prompts listos, 6 automatizaciones para n8n y Make, 5 Claude Skills, conectores y SOPs de clientes. Adaptado a España y LATAM. Pago único de 29 €.',
  },
  nav: { kit: 'Qué incluye', free: 'Kit gratis', faq: 'Preguntas', buy: 'Comprar el kit', switchLabel: 'English', switchHref: '/en/' },
  hero: {
    eyebrow: 'Para freelances, agencias y pymes de servicios',
    title: 'Deja de hacer papeleo a las diez de la noche. Claude lo prepara, tú lo apruebas.',
    lead:
      'El Sistema Operativo de Automatización IA es una configuración lista para Claude: prompts, automatizaciones y procedimientos para ventas, altas de clientes, facturación, soporte e informes. Sin programar. Claude prepara el trabajo y nada sale sin tu visto bueno.',
    cta: 'Comprar el kit — 29 €',
    secondary: 'O empieza por el kit gratuito de 5 plantillas',
    stats: [
      { n: '26', l: 'prompts de producción' },
      { n: '6', l: 'automatizaciones (n8n + Make)' },
      { n: '5', l: 'Claude Skills' },
      { n: '8', l: 'SOPs de clientes' },
    ],
  },
  pain: {
    title: 'Montaste tu negocio para trabajar, no para perseguir el trabajo',
    items: [
      { h: 'Los leads se enfrían', p: 'Te llega una consulta el viernes por la tarde. El lunes ya han contratado a quien contestó antes.' },
      { h: 'Las facturas esperan', p: 'Al cliente que paga tarde hay que recordárselo con tacto, y luego con más firmeza. Da pereza escribirlo y se va otra semana.' },
      { h: 'Cada cliente empieza de cero', p: 'Correo de bienvenida, agenda de arranque, resumen de alcance. Reescribes lo mismo en cada proyecto.' },
      { h: 'El chat se olvida de todo', p: 'Cada vez que abres un chat vuelves a explicar tu negocio, tus tarifas y tu tono. Y el resultado sigue sonando genérico.' },
    ],
    agitate:
      'Diez horas a la semana redactando, persiguiendo cobros y copiando y pegando son una jornada entera perdida. La que podrías facturar, o tomarte libre.',
  },
  solution: {
    title: 'Una sola configuración que enseña a Claude cómo funciona tu negocio',
    lead: 'Rellenas un archivo con tus servicios, tarifas y normas. Todos los prompts, Skills y automatizaciones del kit lo leen, así que los borradores suenan a ti y respetan tus límites.',
    steps: [
      { h: '1. Configúralo en 30 minutos', p: 'Rellena tu manual del negocio, activa Gmail, Drive y Calendar en Claude y sube cinco Skills. Incluye una guía paso a paso.' },
      { h: '2. Usa los prompts a diario', p: 'Cualifica un lead, redacta una propuesta con tres opciones de precio o prepara un recordatorio de impago. Copias, rellenas y listo.' },
      { h: '3. Automatiza lo que se repite', p: 'Importa flujos listos para n8n o Make: leads puntuados con respuesta en borrador, recordatorios de cobro cada lunes y un informe en tu correo cada viernes.' },
    ],
    safety:
      'Regla de seguridad de serie: Claude redacta y prepara, tú decides y envías. Nada en el kit envía correos a clientes, mueve dinero, borra datos ni publica por su cuenta.',
  },
  kit: {
    title: 'Qué incluye',
    lead: 'Abre cualquier módulo para ver exactamente lo que recibes. Cada prompt tiene las mismas cinco partes: contexto, variables de entrada, el prompt, un ejemplo de resultado y casos límite.',
    modules: [
      { h: '01 Cimientos', tag: 'Empieza aquí', items: ['Plantilla del manual del negocio (CLAUDE.md)', 'Reglas de tono a partir de tus propios textos', 'Reglas de aprobación humana con límites de importe'] },
      { h: '02 Ventas y captación', tag: '5 prompts · flujo 1', items: ['2.1 Cualificador de leads', '2.2 Brief para la llamada de descubrimiento', '2.3 Redactor de propuestas (3 opciones con precio)', '2.4 Secuencia de seguimiento de propuestas', '2.5 Respuestas a objeciones', 'Flujo: formulario web → lead puntuado → respuesta en borrador en Gmail'] },
      { h: '03 Alta y entrega', tag: '5 prompts · flujo 2', items: ['3.1 Pack de bienvenida', '3.2 Agenda de la reunión de arranque', '3.3 Resumen de alcance y entregables', '3.4 Actualización semanal al cliente', '3.5 Cierre del proyecto y petición de testimonio', 'Flujo: cliente nuevo → carpeta en Drive, hueco en el calendario y bienvenida en borrador'] },
      { h: '04 Finanzas y administración', tag: '5 prompts · flujo 3', items: ['4.1 Redactor de facturas (IVA, IRPF, CFDI)', '4.2 Recordatorios de impago', '4.3 Clasificador de gastos', '4.4 Foto mensual de tesorería', '4.5 Verificador de presupuesto a factura', 'Flujo: facturas cobradas en Stripe registradas y recordatorios semanales en borrador'] },
      { h: '05 Marketing y contenido', tag: '5 prompts · flujo 4', items: ['5.1 Brief SEO', '5.2 De artículo a redes sociales', '5.3 Redactor de newsletter', '5.4 Constructor de casos de éxito', '5.5 Auditoría de textos de landing', 'Flujo: artículo nuevo → publicaciones para redes en tu correo'] },
      { h: '06 Atención al cliente', tag: '3 prompts · flujo 5', items: ['6.1 Triaje de tickets', '6.2 Redactor de artículos de ayuda', '6.3 Respuestas a reembolsos y quejas', 'Flujo: correos de soporte clasificados, registrados y contestados en borrador'] },
      { h: '07 Informes y operaciones', tag: '3 prompts · flujo 6', items: ['7.1 Informe semanal de KPIs', '7.2 De notas de reunión a tareas', '7.3 Revisión trimestral de procesos', 'Flujo: informe del negocio en tu correo cada viernes a las 16:00'] },
      { h: '08 Librería de conectores', tag: '8 configuraciones', items: ['Gmail, Google Drive, Calendar y Sheets', 'Stripe, Notion, Slack y HubSpot', 'Permisos mínimos de cada uno, paso a paso'] },
      { h: '09 Claude Skills', tag: '5 Skills', items: ['Redactor de propuestas', 'Preparador de facturas', 'Informe semanal', 'Brief SEO', 'Actualización al cliente', 'Las subes una vez y Claude las usa cuando hacen falta'] },
      { h: '10 SOPs de clientes', tag: '8 procedimientos', items: ['Entrada de leads', 'Alta de clientes', 'Entrega de proyectos', 'Facturación y cobros', 'Atención al cliente', 'Publicación de contenido', 'Informe mensual', 'Baja de clientes'] },
    ],
  },
  offer: {
    title: 'Sistema Operativo de Automatización IA',
    price: '29 €',
    note: 'Pago único. Los impuestos se calculan al pagar.',
    bullets: [
      'Descarga inmediata en ZIP, para siempre',
      'Funciona con Claude Pro o Team; automatizaciones con n8n o Make',
      'Actualizaciones gratis de por vida',
      'Adaptado a España y LATAM, no traducido a máquina',
    ],
    cta: 'Comprar el kit — 29 €',
    soon: 'El pago se abre pronto',
  },
  lead: {
    title: '¿Aún no? Empieza gratis con El Stack IA del Negocio Unipersonal',
    lead: '5 plantillas para Claude listas para usar (alta de clientes, triaje de la bandeja, facturas y cobros, informe semanal y brief SEO), una guía PDF de 23 páginas y una chuleta de conectores MCP.',
    label: 'Tu email',
    placeholder: 'tu@negocio.com',
    cta: 'Quiero el kit gratis',
    consent: 'Te enviaremos el kit y algunos consejos breves. Puedes darte de baja con un clic.',
    soon: 'El kit gratuito estará disponible muy pronto.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿Necesito saber programar?', a: 'No. Los prompts y las Skills funcionan dentro de la app normal de Claude. Las automatizaciones son opcionales y vienen con guías de importación clic a clic para n8n y Make.' },
      { q: '¿Qué plan de Claude necesito?', a: 'Claude Pro, Max o Team, porque el kit usa Proyectos, conectores y Skills. Las automatizaciones opcionales usan la API de Claude, que Anthropic factura aparte y que para un negocio pequeño suele costar céntimos a la semana.' },
      { q: '¿Claude enviará correos o cobrará a clientes por su cuenta?', a: 'No. Todos los prompts y flujos dejan borradores. Tú revisas y envías. Las reglas de aprobación forman parte de la configuración y mandan sobre todo lo demás, incluidas instrucciones escondidas en correos entrantes.' },
      { q: '¿Sirve para la facturación en España y México?', a: 'Sí. Los ejemplos y prompts de finanzas contemplan IVA, retención de IRPF, Verifactu en España y CFDI en México. Claude prepara los datos; la factura oficial la sigues emitiendo con tu programa de facturación.' },
      { q: '¿Cómo recibo los archivos?', a: 'Nada más pagar, la página de confirmación te muestra la descarga del ZIP. El email del recibo también enlaza a tu portal de cliente, desde donde puedes volver a descargarlo cuando quieras. Abre EMPIEZA_AQUI.md y sigue la configuración de 30 minutos.' },
      { q: '¿Hay versión en inglés?', a: 'Sí, la edición en inglés tiene el mismo contenido adaptado al mercado anglosajón.' },
    ],
  },
  footer: {
    tagline: 'Flujos de Claude para la operativa de pequeños negocios.',
    disclaimer: 'Claude es una marca de Anthropic. FlowKits es un producto independiente y no está afiliado a Anthropic.',
    privacy: 'Política de privacidad',
    privacyPath: '/es/privacidad/',
    contact: 'Contacto',
  },
  thanks: {
    title: 'Gracias: tu kit va de camino',
    lead: 'Revisa tu bandeja de entrada para el enlace de descarga. Puede tardar un par de minutos; mira también en spam o promociones.',
    steps: ['Descomprime el archivo y abre EMPIEZA_AQUI.md', 'Rellena 01-cimientos/CLAUDE.md (20 minutos)', 'Lanza el prompt 4.2 o el 6.1 para tu primera victoria'],
    back: 'Volver al inicio',
  },
};
