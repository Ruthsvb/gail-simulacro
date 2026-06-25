export const DOMAINS = [
  "Fundamentos de IA generativa",
  "Ofertas de Google Cloud para IA gen",
  "Técnicas para mejorar modelos",
  "Estrategia y IA responsable",
];

export const questions = [
  // ── DOMINIO 1: Fundamentos ──
  {
    id: 1,
    domain: 0,
    scenario: "Una empresa desea adoptar IA generativa pero no sabe distinguirla del aprendizaje automático tradicional. El equipo ejecutivo pide una definición clara.",
    question: "¿Cuál es la definición más precisa de IA generativa?",
    options: [
      "Un sistema que clasifica datos existentes en categorías predefinidas.",
      "Un algoritmo entrenado con grandes cantidades de datos para aprender patrones y generar contenido nuevo como texto, imágenes o código.",
      "Una interfaz de usuario que permite a los empleados interactuar con modelos de IA.",
      "Un conjunto de reglas que gobiernan el desarrollo responsable de sistemas de IA.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque un modelo de IA generativa funciona como un algoritmo sofisticado que aprende patrones de grandes conjuntos de datos y usa esa comprensión para generar contenido nuevo y original — texto, imágenes, código, video, etc.

**A** describe la clasificación, que es IA tradicional de aprendizaje supervisado, no generativa.

**C** describe una interfaz de usuario, no el modelo en sí.

**D** describe un marco ético o de gobernanza, no un modelo de IA.`,
  },
  {
    id: 2,
    domain: 0,
    scenario: "Un robot de reparto aprende rutas óptimas en una ciudad. Recibe puntuaciones positivas por entregas rápidas y exitosas, y negativas por retrasos o fallos. Mejora su navegación con el tiempo a partir de esa retroalimentación.",
    question: "¿Qué tipo de aprendizaje automático describe este escenario?",
    options: [
      "Aprendizaje supervisado",
      "Aprendizaje profundo",
      "Aprendizaje no supervisado",
      "Aprendizaje por refuerzo",
    ],
    correct: 3,
    explanation: `**D es correcta** porque el aprendizaje por refuerzo es exactamente el proceso donde un agente aprende interactuando con su entorno y recibiendo recompensas o penalizaciones por sus acciones — maximizando recompensas y minimizando penalizaciones.

**A** (supervisado) requiere datos etiquetados con respuestas correctas predefinidas; aquí el robot aprende por ensayo y error.

**B** (aprendizaje profundo) es una arquitectura de redes neuronales, no el paradigma de aprendizaje descrito.

**C** (no supervisado) busca patrones en datos sin etiquetar sin objetivos específicos ni retroalimentación.`,
  },
  {
    id: 3,
    domain: 0,
    scenario: "Una empresa está evaluando el uso de modelos de lenguaje grandes (LLM) para mejorar sus operaciones. El equipo directivo quiere entender qué distingue a los LLM de otros tipos de modelos de IA.",
    question: "¿Cuál es la característica principal de los LLM?",
    options: [
      "Destacan en tareas técnicas muy específicas que requieren conocimiento profundo de un dominio singular.",
      "Aprenden y generalizan eficazmente a partir de pequeños conjuntos de datos para aplicaciones específicas.",
      "Poseen razonamiento lógico innato y capacidad de resolución de problemas sin guía adicional.",
      "Se entrenan con vastos conjuntos de datos, lo que permite una comprensión amplia del lenguaje y adaptabilidad a numerosas tareas.",
    ],
    correct: 3,
    explanation: `**D es correcta** porque los LLM (y los modelos de base en general) se entrenan con grandes cantidades de datos diversos — texto, imágenes, código — lo que les permite desarrollar comprensión amplia del lenguaje y adaptarse a muchas tareas diferentes. Su flexibilidad proviene directamente de este entrenamiento con datos diversos.

**A** es incorrecto: la fortaleza principal de los LLM es la comprensión general, no la especialización singular.

**B** es incorrecto: los LLM requieren grandes cantidades de datos; no son efectivos con conjuntos de datos pequeños.

**C** es incorrecto: el razonamiento requiere ingeniería de instrucciones (como Chain-of-Thought); no es innato. Además presentan "alucinaciones".`,
  },
  {
    id: 4,
    domain: 0,
    scenario: "Una empresa está desarrollando un sistema para categorizar automáticamente correos electrónicos de atención al cliente. Tienen miles de correos revisados manualmente y etiquetados como 'Consulta de facturación', 'Soporte técnico' o 'Solicitud de función'.",
    question: "¿Qué tipo de datos son estos correos etiquetados?",
    options: [
      "Datos sin etiquetar",
      "Datos etiquetados",
      "Datos estructurados",
      "Datos sin procesar",
    ],
    correct: 1,
    explanation: `**B es correcta** porque las categorías asignadas manualmente ("Consulta de facturación", etc.) funcionan como etiquetas que asignan significado a cada correo. Este emparejamiento entrada (correo) + salida (etiqueta) define los datos etiquetados, crucial para el aprendizaje supervisado.

**A** es incorrecto: los datos sin etiquetar no tienen categorías asignadas.

**C** es incorrecto: datos estructurados son los que se organizan en tablas (como bases de datos relacionales). El contenido de los correos es texto no estructurado.

**D** es incorrecto: los datos sin procesar son los que no han sido transformados ni etiquetados aún.`,
  },
  {
    id: 5,
    domain: 0,
    scenario: "Una empresa de manufactura desea entender las diferencias entre los enfoques de aprendizaje automático antes de elegir el más adecuado para predecir fallas en equipos industriales usando datos históricos de sensores correctamente etiquetados.",
    question: "¿Cuál de las siguientes describe correctamente el aprendizaje supervisado?",
    options: [
      "Aprendizaje a través de la interacción y la retroalimentación con recompensas y penalizaciones.",
      "Identificación de patrones naturales en datos sin etiquetar.",
      "Entrenamiento con datos etiquetados donde cada entrada se asocia con una salida correcta para predecir resultados.",
      "Generación de contenido nuevo a partir del aprendizaje de patrones en grandes conjuntos de datos.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque el aprendizaje supervisado se define exactamente como entrenar un modelo con datos etiquetados (pares entrada-salida) para que aprenda a predecir la salida correcta para nuevas entradas no vistas.

**A** describe el aprendizaje por refuerzo (recompensas y penalizaciones).

**B** describe el aprendizaje no supervisado (patrones en datos sin etiquetar).

**D** describe la IA generativa, no un enfoque de aprendizaje específico.`,
  },
  {
    id: 6,
    domain: 0,
    scenario: "Una empresa quiere entender las capas del ecosistema de IA generativa antes de planificar su estrategia de adopción. El equipo de arquitectura pregunta sobre el orden correcto de las capas.",
    question: "¿Cuál es el orden correcto de las capas del panorama de IA generativa, de la más fundamental a la más próxima al usuario?",
    options: [
      "Aplicaciones → Agentes → Plataforma → Modelo → Infraestructura",
      "Infraestructura → Modelo → Plataforma → Agentes → Aplicaciones",
      "Modelo → Infraestructura → Agentes → Plataforma → Aplicaciones",
      "Plataforma → Infraestructura → Modelo → Agentes → Aplicaciones",
    ],
    correct: 1,
    explanation: `**B es correcta** porque el panorama de IA generativa se construye desde las bases hacia arriba:
- **Infraestructura**: hardware (GPU, TPU, servidores) y software base
- **Modelo**: modelos de base entrenados (Gemini, Gemma, Imagen, Veo)
- **Plataforma**: Vertex AI — herramientas para construir y escalar soluciones
- **Agentes**: sistemas que observan y actúan usando modelos y herramientas
- **Aplicaciones**: soluciones finales que usan los usuarios

Las otras opciones invierten o desordenan esta jerarquía fundamental.`,
  },
  {
    id: 7,
    domain: 0,
    scenario: "Un analista de negocios consulta a un modelo de IA sobre los ingresos trimestrales de una startup recién lanzada. El modelo proporciona con seguridad una cifra específica y cita un supuesto comunicado de prensa. Tras investigar, el analista descubre que la startup no ha publicado ningún informe financiero y ese comunicado no existe.",
    question: "¿Qué limitación de los LLM ejemplifica este comportamiento?",
    options: [
      "Sesgo en los datos de entrenamiento",
      "Fecha límite de conocimiento (knowledge cutoff)",
      "Dependencia de datos",
      "Alucinaciones",
    ],
    correct: 3,
    explanation: `**D es correcta** porque las alucinaciones ocurren cuando los modelos generan respuestas que suenan plausibles pero son factualmente incorrectas o completamente inventadas. El modelo no puede verificar información en fuentes externas y genera respuestas convincentes pero falsas.

**A** (sesgo) se refiere a desequilibrios o prejuicios en los datos de entrenamiento, no a inventar información.

**B** (knowledge cutoff) es no saber sobre eventos posteriores al entrenamiento, pero aquí el modelo inventa información, no dice que no sabe.

**C** (dependencia de datos) se refiere a que el rendimiento depende de la calidad del entrenamiento, no a la generación de información falsa.`,
  },
  {
    id: 8,
    domain: 0,
    scenario: "Una empresa de videojuegos creó personajes de realidad virtual que interactúan con los usuarios de forma natural mediante gestos y expresiones faciales, manteniendo diálogos coherentes y contextualmente apropiados.",
    question: "¿Qué tipo de agente de IA generativa describe este escenario?",
    options: [
      "Agente de flujo de trabajo",
      "Agente creativo",
      "Agente conversacional",
      "Agente de análisis de datos",
    ],
    correct: 2,
    explanation: `**C es correcta** porque un agente conversacional está diseñado para comprender y responder de manera lógica y natural en el contexto de un diálogo, lo cual es exactamente lo que hacen los personajes descritos al interactuar mediante gestos, expresiones y conversación coherente.

**A** (flujo de trabajo) automatiza tareas secuenciales, no interacciones naturales.

**B** (creativo) genera contenido artístico o de entretenimiento, no gestiona diálogos naturales.

**D** (análisis de datos) procesa y analiza datos, no mantiene conversaciones.`,
  },
  {
    id: 9,
    domain: 0,
    scenario: "Una empresa de software tiene desarrolladores que necesitan escribir, revisar, depurar y generar código a partir de descripciones en lenguaje natural usando IA generativa.",
    question: "¿Qué tipo de agente de IA generativa necesita esta empresa?",
    options: [
      "Agente de análisis de datos",
      "Agente de flujo de trabajo",
      "Agente de datos",
      "Agente de código",
    ],
    correct: 3,
    explanation: `**D es correcta** porque un agente de código está diseñado específicamente para asistir a desarrolladores en escribir, revisar y depurar código, e incluso generar código completo a partir de descripciones en lenguaje natural.

**A** (análisis de datos) soporta tareas relacionadas con datos, no específicamente tareas de programación.

**B** (flujo de trabajo) automatiza secuencias de tareas, no asistencia interactiva de codificación.

**C** (agente de datos) analiza datos para identificar tendencias, no código.`,
  },
  {
    id: 10,
    domain: 0,
    scenario: "Una empresa desea implementar un agente de IA generativa para automatizar flujos de trabajo complejos. El equipo de arquitectura quiere entender cuál es la función principal de un agente en un sistema de IA gen.",
    question: "¿Cuál es la función principal de un agente de IA generativa?",
    options: [
      "Proporcionar la capacidad de procesamiento para entrenar modelos avanzados de IA.",
      "Servir como interfaz de usuario para interactuar con modelos de IA.",
      "Ser un sistema inteligente capaz de analizar, utilizar herramientas y tomar decisiones para alcanzar objetivos.",
      "Servir como almacenamiento central para los datos que utilizan los modelos de IA.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque un agente de IA generativa es una aplicación que intenta lograr un objetivo observando el mundo y actuando sobre él, utilizando las herramientas que tiene a su disposición. Su función principal es el razonamiento autónomo y la toma de decisiones para cumplir objetivos.

**A** describe la infraestructura (GPU, TPU), no los agentes.

**B** describe una interfaz de usuario; los agentes usan modelos pero van mucho más allá de ser una simple interfaz.

**D** describe el almacenamiento de datos, que los agentes usan como herramienta pero no es su función principal.`,
  },

  // ── DOMINIO 2: Ofertas Google Cloud ──
  {
    id: 11,
    domain: 1,
    scenario: "Una agencia de publicidad necesita generar rápidamente imágenes fotorrealistas a partir de descripciones de texto para campañas de clientes. Las sesiones fotográficas tradicionales son demasiado lentas y costosas.",
    question: "¿Qué modelo de base de Google deben usar para generar imágenes de alta calidad a partir de texto?",
    options: [
      "Gemini",
      "Gemma",
      "Veo",
      "Imagen",
    ],
    correct: 3,
    explanation: `**D es correcta** porque Imagen es el modelo de difusión de texto a imagen de Google, especializado en generar imágenes fotorrealistas de alta calidad a partir de descripciones textuales. Es exactamente el modelo diseñado para este caso de uso.

**A** (Gemini) es multimodal y puede comprender imágenes, pero su especialización no es la generación de imágenes fotorrealistas como Imagen.

**B** (Gemma) es una familia de modelos ligeros de código abierto basados en Gemini; se centra en texto, no en generación de imágenes.

**C** (Veo) genera contenido de **video** a partir de texto o imágenes estáticas, no imágenes fijas.`,
  },
  {
    id: 12,
    domain: 1,
    scenario: "Un equipo de ventas necesita crear presentaciones de video dinámicas y personalizadas para clientes potenciales. Reciben información de los clientes en diversos formatos y necesitan transformarla en contenido de video atractivo.",
    question: "¿Qué modelo de base de Google deben usar?",
    options: [
      "Gemma",
      "Gemini",
      "Imagen",
      "Veo",
    ],
    correct: 3,
    explanation: `**D es correcta** porque Veo es el modelo de Google especializado en generar contenido de video a partir de texto o imágenes estáticas, lo que aborda directamente la necesidad del equipo de transformar información en presentaciones de video.

**A** (Gemma) es ligero y abierto, orientado al procesamiento de texto; no genera video.

**B** (Gemini) es multimodal pero su especialización no es la generación de video.

**C** (Imagen) genera imágenes fijas fotorrealistas, no video.`,
  },
  {
    id: 13,
    domain: 1,
    scenario: "Un científico investigador quiere usar Veo para visualizar flujos de datos fluctuantes en tiempo real en un panel de control de monitoreo industrial.",
    question: "¿Por qué Veo sería una mala elección para esta tarea?",
    options: [
      "Veo genera videos a partir de entradas estáticas y no puede procesar ni visualizar datos en tiempo real de forma dinámica.",
      "Es posible que Veo carezca de los estilos de visualización científica necesarios para representación precisa de datos.",
      "El uso de Veo en este escenario requeriría demasiados recursos computacionales.",
      "Veo está diseñado solo para videos de corta duración, no para visualización continua.",
    ],
    correct: 0,
    explanation: `**A es correcta** porque Veo genera videos a partir de entradas estáticas (texto o imágenes fijas) y no está diseñado para procesar ni visualizar dinámicamente flujos de datos que cambian en tiempo real. La tarea requiere un sistema de visualización en tiempo real, lo cual es fundamentalmente incompatible con el diseño de Veo.

**B** es incorrecta: el problema no son los estilos gráficos sino la incapacidad funcional de manejar datos en tiempo real.

**C** es incorrecta: el problema es de diseño funcional, no de recursos computacionales.

**D** es incorrecta: no hay evidencia de limitaciones de duración; el problema central es la incapacidad de procesar datos dinámicos.`,
  },
  {
    id: 14,
    domain: 1,
    scenario: "Un equipo de investigación de consultoría necesita analizar varios informes y documentos extensos para identificar tendencias clave y formular recomendaciones. Requieren vincular información de diferentes fuentes y organizar eficientemente los hallazgos.",
    question: "¿Qué solución de Google Cloud deben usar?",
    options: [
      "NotebookLM",
      "App de Gemini",
      "Agent Search en Gemini Enterprise Agent Platform",
      "Google Workspace con Gemini",
    ],
    correct: 0,
    explanation: `**A es correcta** porque NotebookLM está diseñado específicamente para analizar documentos cargados por el usuario: permite hacer preguntas sobre el contenido, solicitar resúmenes, identificar conexiones entre fuentes y guardar ideas como notas. Todas las respuestas están fundamentadas en los documentos fuente, garantizando precisión y trazabilidad.

**B** (app de Gemini) es para generación y asistencia general, no para análisis profundo de un conjunto específico de documentos cargados.

**C** (Agent Search) ayuda a buscar información, pero no ofrece las capacidades de preguntas y respuestas, resumen y organización de notas de NotebookLM.

**D** (Google Workspace con Gemini) integra IA en herramientas de productividad para tareas individuales, no para análisis profundo de múltiples documentos complejos.`,
  },
  {
    id: 15,
    domain: 1,
    scenario: "Una cadena de supermercados maneja datos en varios sistemas internos: ventas, inventario y marketing. Los empleados pierden tiempo buscando información en estos sistemas dispersos y necesitan una forma centralizada de acceder y comprender los datos para tomar mejores decisiones.",
    question: "¿Qué solución de Google Cloud deben usar?",
    options: [
      "Google Workspace con Gemini",
      "Gemini Enterprise",
      "Agent Search en Gemini Enterprise Agent Platform",
      "Agentes conversacionales",
    ],
    correct: 1,
    explanation: `**B es correcta** porque Gemini Enterprise está diseñado para ayudar a los equipos a usar la información de su empresa de manera más efectiva mediante agentes personalizados que pueden acceder y comprender datos de diversas fuentes internas — independientemente de dónde estén almacenados. Esto aborda directamente la necesidad de centralizar el acceso a información dispersa.

**A** (Google Workspace con Gemini) integra IA en herramientas de productividad (Gmail, Docs, Sheets), no en sistemas ERP o de inventario dispares.

**C** (Agent Search) ayuda a buscar información específica pero no ofrece la capacidad de Gemini Enterprise de crear asistentes que proactivamente sinteticen datos de múltiples sistemas.

**D** (Agentes conversacionales) se usan para chatbots de atención al cliente externo, no para acceso interno a sistemas empresariales.`,
  },
  {
    id: 16,
    domain: 1,
    scenario: "Una empresa tecnológica cuenta con equipos independientes que usan distintas herramientas para sus proyectos de aprendizaje automático, lo que genera duplicación de trabajo y problemas de escalabilidad. Necesitan una plataforma centralizada para gestionar desarrollo, implementación y monitoreo de IA.",
    question: "¿Qué solución de Google Cloud deben usar?",
    options: [
      "Cloud Functions",
      "Gemini Enterprise Agent Platform",
      "Gemini Enterprise",
      "BigQuery",
    ],
    correct: 1,
    explanation: `**B es correcta** porque Gemini Enterprise Agent Platform (Vertex AI) es la plataforma unificada de ML de Google Cloud diseñada para centralizar todo el flujo de trabajo: preparación de datos, entrenamiento, evaluación, implementación y supervisión de modelos. Facilita la colaboración y el uso eficiente de recursos entre equipos.

**A** (Cloud Functions) es un entorno de ejecución sin servidor para código basado en eventos — un componente posible, pero no una plataforma completa de gestión de ML.

**C** (Gemini Enterprise) está diseñado para acceso a información interna mediante agentes, no para gestión centralizada del ciclo de vida de modelos ML.

**D** (BigQuery) es un almacén de datos para análisis a escala, útil como fuente de datos pero no como plataforma de gestión de ML de extremo a extremo.`,
  },
  {
    id: 17,
    domain: 1,
    scenario: "Una empresa minorista en crecimiento tiene soporte fragmentado a través de teléfono, correo electrónico y chat básico. Necesita una solución unificada en la nube con canales de comunicación integrados, experiencias de cliente consistentes y soporte escalable con seguridad garantizada.",
    question: "¿Qué oferta de Google Cloud debe usar?",
    options: [
      "Gemini Enterprise Agent Platform",
      "Google Cloud Contact Center as a Service (CCaaS)",
      "IA Conversacional",
      "Agent Search en Gemini Enterprise Agent Platform",
    ],
    correct: 1,
    explanation: `**B es correcta** porque Google Cloud Contact Center as a Service (CCaaS) ofrece una solución completa de centro de contacto en la nube: integra múltiples canales (teléfono, SMS, correo, chat), garantiza experiencias omnicanal consistentes, proporciona soporte escalable y seguro, y gestiona enrutamiento de agentes e integración con CRM.

**A** (Agent Platform) es la plataforma de ML de Google Cloud para construir y gestionar modelos, no una solución completa de centro de contacto.

**C** (IA Conversacional) es un término genérico para tecnología de chatbots, no una solución empresarial completa de centro de contacto.

**D** (Agent Search) permite búsqueda avanzada en datos, pero no proporciona los canales de comunicación integrados y gestión de agentes de un CCaaS.`,
  },
  {
    id: 18,
    domain: 1,
    scenario: "Una organización busca mejorar el acceso de sus empleados a información interna dispersa en diversos sistemas. Quieren proporcionar herramientas que permitan a los trabajadores del conocimiento comprender y usar esos datos para mejorar productividad y toma de decisiones.",
    question: "¿Cuál es la ventaja clave de usar Gemini Enterprise en este escenario?",
    options: [
      "Gemini Enterprise mejora principalmente la interacción con clientes externos mediante chatbots.",
      "Gemini Enterprise gestiona directamente la infraestructura y el hardware para entrenamiento de modelos.",
      "Gemini Enterprise permite a los empleados encontrar y usar información interna más fácilmente mediante agentes de IA personalizados que acceden a datos de diversas fuentes empresariales.",
      "Gemini Enterprise está diseñado principalmente para crear modelos de ML personalizados para análisis predictivo.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque Gemini Enterprise usa IA para crear agentes personalizados que pueden acceder y comprender datos de diversas fuentes dentro de la organización, independientemente de dónde estén almacenados. Esto permite a los empleados encontrar información relevante más fácilmente, investigar temas complejos y automatizar tareas de recuperación de información.

**A** es incorrecto: Gemini Enterprise está diseñado para equipos internos, no para interacción con clientes externos (eso corresponde al Customer Engagement Suite).

**B** es incorrecto: la gestión de infraestructura la hace Google Cloud; Gemini Enterprise se construye sobre esa infraestructura.

**D** es incorrecto: la creación de modelos personalizados de ML la hace Vertex AI / Agent Platform, no Gemini Enterprise.`,
  },
  {
    id: 19,
    domain: 1,
    scenario: "Una empresa carece de amplia experiencia interna en aprendizaje automático. Su equipo directivo pregunta cómo Google Cloud permite que organizaciones sin especialistas técnicos puedan aprovechar la IA generativa.",
    question: "¿Cómo democratiza Google Cloud la IA para organizaciones con experiencia técnica limitada?",
    options: [
      "Ofreciendo acceso exclusivo a sus modelos más potentes solo para clientes enterprise de alto costo.",
      "Proporcionando soluciones totalmente automatizadas que no requieren ninguna intervención del usuario.",
      "Proporcionando una plataforma con herramientas de bajo código/sin código, modelos preentrenados y APIs fáciles de usar.",
      "Ofreciendo desarrollo e implementación gratuitos de soluciones de IA personalizadas para todas las empresas.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque Google Cloud democratiza la IA mediante: herramientas de bajo código/sin código como Vertex AI AutoML, acceso a modelos preentrenados en Model Garden, y APIs fáciles de usar. Esto permite a personas con diferentes niveles técnicos aprovechar la IA sin necesidad de experiencia profunda en ML.

**A** es incorrecto: la democratización implica acceso amplio, no exclusivo.

**B** es incorrecto: si bien hay herramientas que simplifican flujos de trabajo, Google Cloud ofrece distintos niveles desde sin código hasta código completo, reconociendo que la intervención técnica varía.

**D** es incorrecto: el desarrollo gratuito universal sería un modelo de negocio insostenible.`,
  },
  {
    id: 20,
    domain: 1,
    scenario: "Una empresa planea integrar IA generativa pero le preocupa depender de un único proveedor. Prioriza la capacidad de elegir e integrar diferentes herramientas y plataformas según evolucionen sus necesidades.",
    question: "¿Qué característica de Google Cloud aborda esta preocupación de vendor lock-in?",
    options: [
      "El enfoque abierto de Google Cloud dentro de sus ofertas de IA.",
      "El compromiso de Google Cloud con soluciones propietarias estrechamente integradas.",
      "La estrategia de Google Cloud que prioriza servicios totalmente gestionados que simplifican la experiencia.",
      "El enfoque principal de Google Cloud en la automatización de flujos de trabajo de IA.",
    ],
    correct: 0,
    explanation: `**A es correcta** porque el enfoque abierto de Google Cloud (soporte a Kubernetes, modelos open-source como Gemma, frameworks portables, estándares abiertos) permite a los clientes elegir entre diferentes herramientas e integrar soluciones de múltiples proveedores, mitigando directamente el riesgo de dependencia.

**B** es incorrecto: soluciones propietarias estrechamente integradas **exacerbarían** el vendor lock-in, lo contrario de lo que busca la empresa.

**C** es incorrecto: los servicios totalmente gestionados ofrecen conveniencia pero pueden limitar el control y la portabilidad.

**D** es incorrecto: la automatización de flujos de trabajo no aborda inherentemente la preocupación por la dependencia de proveedor.`,
  },
  {
    id: 21,
    domain: 1,
    scenario: "Un equipo de marketing necesita generar rápidamente varios eslóganes y borradores iniciales de publicaciones para explorar diferentes enfoques creativos para una campaña en redes sociales. Necesitan una herramienta preconfigurada de Google que no requiera configuración adicional.",
    question: "¿Qué herramienta de Google deben usar?",
    options: [
      "NotebookLM para cargar campañas anteriores y analizar sus elementos clave.",
      "Google Workspace con Gemini para refinar y presentar el contenido.",
      "La app de Gemini para crear eslóganes y borradores de publicaciones.",
      "Crear un Gem personalizado en Gemini Advanced con directrices de marca específicas.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque la app de Gemini está diseñada para interacción directa y generación de contenido mediante instrucciones. El equipo puede ingresar los objetivos de campaña y audiencia, y pedir a Gemini que genere múltiples opciones de eslóganes y borradores — rápido, sin configuración adicional, ideal para exploración creativa inicial.

**A** es incorrecto: NotebookLM es para analizar documentos cargados, no para generación creativa abierta.

**B** es incorrecto: Google Workspace con Gemini es útil para refinar contenido existente en Docs o Slides, no para la lluvia de ideas inicial.

**D** es incorrecto: crear un Gem personalizado requiere más configuración y es menos adecuado para la fase exploratoria inicial.`,
  },
  {
    id: 22,
    domain: 1,
    scenario: "Una empresa vende fundas para teléfonos diseñadas a medida en su sitio web. Quieren usar un modelo de IA de Google para acelerar la visualización de los diseños en sus páginas de producto.",
    question: "¿Cómo deben usar Imagen de forma efectiva?",
    options: [
      "Generar imágenes realistas de fundas para teléfonos a partir de descripciones de diseño en texto.",
      "Analizar opiniones de clientes para identificar tendencias populares en diseño.",
      "Predecir la demanda de diferentes diseños basándose en datos de ventas.",
      "Transcribir comentarios de audio de clientes sobre prototipos de diseño.",
    ],
    correct: 0,
    explanation: `**A es correcta** porque Imagen está entrenado para generar imágenes de alta calidad a partir de descripciones de texto. Proporcionar descripciones textuales de los diseños personalizados y obtener visualizaciones fotorrealistas es exactamente el caso de uso para el que Imagen está optimizado.

**B** describe análisis de texto/sentimientos, tarea para modelos de lenguaje como Gemini, no para Imagen.

**C** describe predicción y análisis de datos, tarea para modelos de ML tradicionales o herramientas analíticas.

**D** describe transcripción de audio (speech-to-text), tarea para modelos como Chirp, no para Imagen.`,
  },

  // ── DOMINIO 3: Técnicas para mejorar modelos ──
  {
    id: 23,
    domain: 2,
    scenario: "El chatbot de IA de una empresa de software tiene dificultades para responder preguntas sobre funciones recién lanzadas, ya que esta información no está en sus datos de entrenamiento originales. La empresa quiere que el chatbot use la documentación más reciente sin tener que re-entrenar todo el modelo.",
    question: "¿Qué técnica deben usar?",
    options: [
      "Fine-tuning del modelo con los nuevos datos de la documentación.",
      "Ingeniería de instrucciones con mejores prompts del sistema.",
      "Generación Mejorada por Recuperación (RAG).",
      "Intervención humana en el bucle (HITL).",
    ],
    correct: 2,
    explanation: `**C es correcta** porque RAG permite que el modelo recupere información de fuentes externas (la documentación más reciente) en tiempo real y la use para generar respuestas precisas y actualizadas, sin necesidad de re-entrenar el modelo completo.

**A** (fine-tuning) requiere re-entrenar el modelo con nuevos datos, proceso más lento y costoso que RAG para actualizaciones frecuentes de información.

**B** (ingeniería de instrucciones) no puede proporcionar información que el modelo no tiene en su entrenamiento; los detalles de nuevas funciones están fuera de esa base de conocimiento.

**D** (HITL) implica intervención humana en cada respuesta, lo que no permite que el chatbot responda automáticamente a preguntas sobre nueva información.`,
  },
  {
    id: 24,
    domain: 2,
    scenario: "Una herramienta de IA que responde preguntas sobre políticas de empleados proporciona información obsoleta e inexacta, generando confusión. La empresa quiere que la herramienta ofrezca respuestas fiables basadas en los documentos oficiales más recientes.",
    question: "¿Qué debe hacer la organización?",
    options: [
      "Hacer fine-tuning del modelo con un conjunto de datos más amplio de conocimiento general.",
      "Aumentar la temperatura del modelo de lenguaje.",
      "Implementar técnicas de fundamentación (grounding).",
      "Reducir el parámetro de recuento de tokens.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque la fundamentación (grounding) vincula los outputs del modelo con fuentes de información verificables — como los documentos de políticas actualizados. RAG es un método específico de fundamentación que recupera información relevante antes de generar una respuesta, garantizando precisión y trazabilidad.

**A** es incorrecto: fine-tuning con conocimiento general no garantiza adherencia a las políticas internas específicas y actualizadas de la empresa.

**B** es incorrecto: aumentar la temperatura genera respuestas más creativas y variables, lo contrario de lo que se necesita para información precisa y confiable.

**D** es incorrecto: reducir tokens solo afecta la longitud de las respuestas, no su precisión o actualidad.`,
  },
  {
    id: 25,
    domain: 2,
    scenario: "Un equipo de producto quiere usar instrucciones para que un modelo de IA genere contenido con un tono y estilo específicos. Tienen solo 3 ejemplos de alta calidad que ilustran perfectamente el estilo deseado.",
    question: "¿Qué técnica de ingeniería de instrucciones es más adecuada en este caso?",
    options: [
      "Sin ejemplos (zero-shot): pedir al modelo que complete la tarea sin ejemplos previos.",
      "Con varios ejemplos (few-shot): proporcionar al modelo los 3 ejemplos para que aprenda el patrón.",
      "Encadenamiento de instrucciones: continuar la conversación en el mismo chat para refinar el estilo.",
      "Instrucción de rol: asignar una personificación al modelo para influir en su tono.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque few-shot prompting (con varios ejemplos) es exactamente la técnica para cuando tienes una pequeña cantidad de ejemplos de alta calidad que ilustran el patrón o estilo deseado. El modelo aprende del patrón de los ejemplos y lo aplica a nuevas generaciones.

**A** (zero-shot) funciona cuando no tienes ejemplos; si los tienes, usarlos siempre mejora los resultados.

**C** (encadenamiento) es útil para refinar iterativamente, pero no aprovecha los ejemplos de calidad disponibles como punto de partida.

**D** (rol) puede complementar pero no reemplaza el valor de mostrar ejemplos concretos del estilo deseado.`,
  },
  {
    id: 26,
    domain: 2,
    scenario: "Un equipo técnico está desarrollando un agente de IA que debe resolver problemas complejos de razonamiento multi-paso. Quieren que el agente muestre su proceso de pensamiento intermedio antes de llegar a una conclusión.",
    question: "¿Qué técnica avanzada de ingeniería de instrucciones deben usar?",
    options: [
      "Instrucciones meta: guiar al modelo para generar otras instrucciones.",
      "ReAct (Razonar y Actuar): permitir que el LLM razone y tome medidas sobre la pregunta.",
      "Cadena de pensamientos (Chain-of-Thought): proporcionar ejemplos con pasos de razonamiento intermedios.",
      "Few-shot prompting: incluir varios ejemplos del resultado esperado.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque la Cadena de Pensamientos (CoT) proporciona ejemplos con pasos de razonamiento intermedios, guiando al LLM a través de un proceso de resolución de problemas visible, mostrando el "cómo" llegó a la conclusión — exactamente lo que el equipo necesita.

**A** (instrucciones meta) usa instrucciones para generar o modificar otras instrucciones, no para mostrar razonamiento paso a paso.

**B** (ReAct) combina razonamiento y acción para interactuar con herramientas externas, útil para agentes que necesitan actuar, no solo razonar.

**D** (few-shot) muestra ejemplos de resultados, pero no necesariamente con el razonamiento intermedio explícito que caracteriza CoT.`,
  },
  {
    id: 27,
    domain: 2,
    scenario: "Un equipo de IA implementó un modelo para clasificar reclamaciones de seguro. Después de 4 meses en producción, notan que la precisión bajó del 91% al 76% sin que nadie haya cambiado el modelo. Al investigar, encuentran que nuevas categorías de daños climáticos ahora representan el 30% de las reclamaciones pero eran raras en el conjunto de entrenamiento.",
    question: "¿Qué fenómeno explica esta degradación del rendimiento?",
    options: [
      "Alucinaciones: el modelo genera clasificaciones incorrectas aunque suenen plausibles.",
      "Deriva de datos (data drift): la distribución de datos de entrada cambió respecto al entrenamiento.",
      "Sesgo del modelo: los datos de entrenamiento tenían desequilibrios que el modelo amplificó.",
      "Fecha límite de conocimiento: el modelo no fue actualizado con información reciente.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque la deriva de datos (data drift) ocurre cuando la distribución de los datos de producción se aleja de la distribución de los datos de entrenamiento. Aquí, las nuevas categorías de daños climáticos representan el 30% de casos pero eran raras en el entrenamiento — clásico data drift.

**A** (alucinaciones) es un fenómeno de modelos generativos que inventan información; no aplica a modelos de clasificación.

**C** (sesgo) se refiere a desequilibrios en los datos de entrenamiento que generan discriminación sistemática, no a cambios en la distribución posterior al despliegue.

**D** (knowledge cutoff) aplica a modelos de lenguaje sobre eventos temporales, no a modelos de clasificación que fallan por cambios en la distribución de datos.`,
  },
  {
    id: 28,
    domain: 2,
    scenario: "Un equipo desarrolla un modelo de IA para moderar comentarios en redes sociales. El modelo tiene 89% de precisión global, pero el análisis por subgrupos muestra que es significativamente más propenso a clasificar como 'discurso de odio' los comentarios escritos en variedades del español de ciertas comunidades, comparado con el español estándar.",
    question: "¿Cuál es el problema principal y la acción correcta?",
    options: [
      "El 89% de precisión global es suficiente; los ajustes por subgrupo se pueden hacer en versiones futuras.",
      "El modelo tiene sesgo sistemático que afecta desproporcionadamente a comunidades específicas; debe corregirse antes de desplegarse en producción.",
      "El problema es la temperatura del modelo; bajarla a 0 eliminará las clasificaciones inconsistentes.",
      "Se debe hacer fine-tuning del modelo con más datos generales para mejorar la precisión global al 95%.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque un sesgo sistemático que afecta desproporcionadamente a comunidades específicas no es aceptable en producción, independientemente de la precisión global. Los principios de IA responsable de Google establecen que la equidad por subgrupo es un requisito no negociable.

**A** es incorrecto: la precisión global no puede enmascarar discriminación sistemática contra grupos específicos; eso no es "a refinar en versiones futuras" sino un problema crítico que requiere acción inmediata.

**C** es incorrecto: la temperatura controla la variabilidad de outputs generativos, no el sesgo de un clasificador.

**D** es incorrecto: más datos generales no corrige un sesgo de subgrupo; se necesitan datos específicos de las variedades del español subrepresentadas y métricas de equidad por grupo.`,
  },
  {
    id: 29,
    domain: 2,
    scenario: "Un equipo quiere experimentar con diferentes modelos de IA de Google y comparar respuestas sin necesidad de escribir código. El equipo de producto quiere explorar casos de uso y ajustar prompts de forma visual e interactiva.",
    question: "¿Qué herramienta de Google deben usar para este propósito?",
    options: [
      "Vertex AI Studio con Model Garden para acceso a todos los modelos de producción.",
      "Google AI Studio para exploración de modelos, ajuste de prompts y comparación de respuestas sin código.",
      "NotebookLM para cargar documentos de referencia y obtener respuestas basadas en ellos.",
      "Gemini para Google Workspace para integrar los modelos directamente en Docs y Sheets.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque Google AI Studio es exactamente la herramienta diseñada para prototipado rápido y experimentación: permite explorar modelos, ajustar prompts, comparar respuestas y probar diferentes parámetros — todo sin escribir código, ideal para equipos de producto no técnicos.

**A** (Vertex AI Studio) es el entorno enterprise con controles de seguridad, IAM y monitoreo para equipos de ingeniería que construyen aplicaciones de producción.

**C** (NotebookLM) es para análisis de documentos específicos, no para experimentación con modelos y prompts.

**D** (Gemini para Workspace) integra IA en herramientas de productividad, no es una herramienta de experimentación con modelos.`,
  },
  {
    id: 30,
    domain: 2,
    scenario: "Un equipo de IA quiere controlar qué tan creativas y variadas son las respuestas de su modelo. Para preguntas con una única respuesta correcta (como comandos de código exactos) quieren máxima precisión; para preguntas creativas quieren mayor variedad.",
    question: "¿Qué parámetro del modelo deben ajustar para este propósito?",
    options: [
      "La ventana de contexto (context window): determina cuánta información puede procesar el modelo.",
      "El recuento de tokens (token count): controla la longitud máxima del output generado.",
      "La temperatura: controla la aleatoriedad y creatividad de los outputs del modelo.",
      "Top-P (muestreo de núcleo): determina qué tan diverso es el vocabulario considerado.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque la temperatura es exactamente el parámetro que controla la aleatoriedad y creatividad de los outputs:
- **Temperatura baja (≈0)**: respuestas determinísticas y predecibles — ideal para comandos exactos.
- **Temperatura alta (≈0.7-1)**: respuestas más creativas y variadas — ideal para generación creativa.

**A** (ventana de contexto) determina cuánto texto puede "ver" el modelo como entrada, no la creatividad del output.

**B** (recuento de tokens) controla la longitud máxima de la respuesta, no su variabilidad o creatividad.

**D** (Top-P) también afecta la diversidad del vocabulario, pero la temperatura es el parámetro principal y más directo para controlar creatividad vs. precisión.`,
  },

  // ── DOMINIO 4: Estrategia y IA responsable ──
  {
    id: 31,
    domain: 3,
    scenario: "El departamento de RRHH implementa un modelo de IA generativa para filtrar solicitudes de empleo. Los reclutadores observan que candidatos aparentemente cualificados son sistemáticamente descartados, pero la IA no ofrece ninguna explicación sobre sus clasificaciones o exclusiones.",
    question: "¿Qué medidas debe tomar la empresa para solucionar esta falta de transparencia?",
    options: [
      "Recopilar un conjunto de datos más amplio y diverso para el modelo.",
      "Hacer fine-tuning del modelo con datos de contrataciones exitosas previas.",
      "Implementar políticas de IA explicable (Explainable AI).",
      "Desarrollar evaluaciones de equidad para el modelo.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque implementar técnicas de IA explicable (XAI) aborda directamente el problema de la toma de decisiones opaca. Permitiría a los reclutadores comprender los factores que el modelo usa para clasificar y excluir candidatos, alineándose con el principio de que la transparencia es primordial para aplicaciones éticas de IA.

**A** es incorrecto: un conjunto de datos más amplio puede mejorar la precisión pero no hace inherentemente transparente el proceso de decisión.

**B** es incorrecto: el fine-tuning mejora el rendimiento pero no revela cómo el modelo toma sus decisiones ni hace comprensible su razonamiento.

**D** es incorrecto: las evaluaciones de equidad identifican posibles sesgos pero no explican el razonamiento detrás de clasificaciones o exclusiones individuales.`,
  },
  {
    id: 32,
    domain: 3,
    scenario: "Una empresa está diseñando una estrategia de IA generativa. El equipo directivo quiere saber cuál es el enfoque recomendado por Google para combinar la visión ejecutiva con la participación de los empleados.",
    question: "¿Cuál es el enfoque estratégico recomendado para una estrategia exitosa de IA generativa?",
    options: [
      "Un enfoque exclusivamente de arriba abajo donde los cargos directivos dictan todas las decisiones de adopción de IA.",
      "Un enfoque exclusivamente de abajo arriba donde los empleados deciden qué herramientas de IA adoptar.",
      "Combinar un enfoque de arriba abajo (cargos directivos establecen visión y estrategia) con uno de abajo arriba (empleados identifican aplicaciones prácticas y dan retroalimentación).",
      "Contratar consultores externos de IA que diseñen e implementen la estrategia completa sin involucrar a los equipos internos.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque Google recomienda combinar ambos enfoques: el liderazgo ejecutivo establece la visión estratégica y los límites éticos, mientras que los empleados identifican casos de uso prácticos y proporcionan retroalimentación sobre lo que funciona en el día a día. Esta combinación garantiza alineación estratégica con aplicabilidad real.

**A** es incorrecto: un enfoque exclusivamente top-down pierde las ideas prácticas de quienes usan las herramientas.

**B** es incorrecto: un enfoque exclusivamente bottom-up puede generar fragmentación, falta de gobierno y riesgos sin gestionar.

**D** es incorrecto: los consultores externos no reemplazan el conocimiento interno del negocio ni generan adopción cultural.`,
  },
  {
    id: 33,
    domain: 3,
    scenario: "Una empresa de salud mental quiere lanzar un chatbot de IA que brinde apoyo emocional a personas con ansiedad. El equipo de marketing quiere lanzarlo en 30 días. El equipo médico advierte que el modelo puede no detectar correctamente señales de riesgo suicida. El CTO argumenta que el disclaimer 'no es sustituto de terapia profesional' es suficiente protección legal.",
    question: "¿Cuál es la postura correcta del líder de IA responsable?",
    options: [
      "Aprobar el lanzamiento con el disclaimer porque traslada la responsabilidad al usuario.",
      "Posponer el lanzamiento hasta completar evaluación clínica del modelo, revisión regulatoria y protocolos de escalamiento a profesionales de salud.",
      "Lanzar como 'herramienta de bienestar general' para evitar regulaciones de dispositivos médicos.",
      "Lanzar en países sin regulación de salud mental digital para obtener datos reales antes de entrar a mercados regulados.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque cuando existe riesgo de daño físico documentado (falla en detectar riesgo suicida), ningún disclaimer legal es suficiente. La IA responsable en aplicaciones de alto riesgo requiere validación clínica previa. La presión de time-to-market no puede superar la seguridad del usuario.

**A** es incorrecto: un disclaimer no elimina el riesgo real de daño; si el modelo falla en detectar riesgo suicida, el daño ocurre independientemente del texto legal.

**C** es incorrecto: cambiar el nombre a "herramienta de bienestar" cuando la aplicación real es de salud mental es evasión regulatoria que no reduce el riesgo para el usuario.

**D** es incorrecto: usar personas vulnerables psicológicamente como "laboratorio de pruebas" en mercados sin regulación es éticamente inaceptable.`,
  },
  {
    id: 34,
    domain: 3,
    scenario: "Una empresa descubre que su modelo de IA para recomendaciones de contratación recomienda significativamente menos a mujeres que a hombres con calificaciones equivalentes para puestos de ingeniería. La investigación muestra que el modelo fue entrenado con datos históricos de los últimos 10 años, período en que la empresa contrató principalmente hombres. El CEO quiere seguir usando el sistema porque 'aprende de nuestras mejores contrataciones históricas'.",
    question: "¿Cuál es la respuesta correcta del líder de IA responsable?",
    options: [
      "Documentar el sesgo visualmente en el output del modelo sin eliminar su influencia, ya que refleja decisiones históricas reales.",
      "Suspender el uso del modelo inmediatamente, explicar que está amplificando discriminación, y rediseñar con datos reequilibrados y métricas de equidad por género.",
      "Agregar un factor numérico de corrección que sume puntos adicionales a perfiles de mujeres hasta que las tasas se equiparen.",
      "Presentar el análisis al CEO y esperar su decisión antes de tomar cualquier acción, ya que tiene autoridad final.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque cuando un sistema de IA está generando discriminación activa y documentada, la suspensión inmediata es la única respuesta ética y legalmente correcta. Los datos históricos sesgados producen modelos que amplifican esa discriminación — no "aprenden de las mejores contrataciones", aprenden de decisiones históricamente sesgadas.

**A** es incorrecto: documentar el sesgo sin eliminarlo no protege a las candidatas que siguen siendo discriminadas.

**C** es incorrecto: un factor de corrección numérico es un parche que no resuelve la causa raíz y puede ser cuestionado legalmente.

**D** es incorrecto: "esperar la decisión del CEO" cuando hay discriminación activa en curso transfiere la responsabilidad ética y retrasa una corrección urgente. El líder de IA responsable debe actuar.`,
  },
  {
    id: 35,
    domain: 3,
    scenario: "Una empresa de servicios financieros quiere implementar un modelo de IA para generar recomendaciones de inversión personalizadas para clientes minoristas. El equipo legal advierte que las regulaciones exigen que los asesores puedan explicar y justificar cada recomendación. El modelo es un 'black box' que no puede articular su razonamiento de forma verificable.",
    question: "¿Cuál es el enfoque correcto para este caso de uso?",
    options: [
      "Desplegar el modelo con un disclaimer que indique que las recomendaciones son generadas por IA.",
      "Usar el modelo únicamente como herramienta de apoyo para asesores financieros humanos, quienes revisan, validan y firman cada recomendación bajo su responsabilidad profesional.",
      "Reemplazar el modelo black box por un modelo de IA interpretable, aunque implique reducir la precisión predictiva.",
      "Presentar las recomendaciones como 'análisis cuantitativo automatizado' para evitar los requisitos regulatorios de asesoría financiera.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque el modelo como copiloto del asesor humano resuelve el problema de explicabilidad (el asesor puede justificar la recomendación), cumple con la regulación (el asesor firma bajo su responsabilidad profesional regulada), y captura el valor del modelo sin violar los requisitos legales. Es el HITL aplicado a un sector altamente regulado.

**A** es incorrecto: un disclaimer no resuelve el requisito regulatorio de explicabilidad; las regulaciones financieras no permiten que una IA opaca haga recomendaciones sin justificación verificable.

**C** puede ser válido técnicamente pero no necesariamente es el trade-off correcto; además, el problema regulatorio persiste mientras el asesor no revise.

**D** es evasión regulatoria; es exactamente lo que los reguladores financieros buscan y sancionan.`,
  },
  {
    id: 36,
    domain: 3,
    scenario: "Una empresa de tecnología implementó IA en múltiples departamentos. El equipo de liderazgo quiere establecer un proceso para planificar su estrategia de IA generativa de forma efectiva.",
    question: "¿Cuáles son los pasos clave para planificar una estrategia de IA generativa exitosa según Google?",
    options: [
      "Comprar herramientas de IA, implementarlas inmediatamente y ajustar después según los problemas encontrados.",
      "Establecer una visión clara, priorizar casos de uso, invertir en capacidades, administrar el cambio, medir el valor y promover la IA responsable.",
      "Contratar un equipo grande de ingenieros de IA antes de identificar casos de uso específicos.",
      "Implementar primero en todos los departamentos simultáneamente para maximizar el impacto inicial.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque Google define los pasos clave de una estrategia de IA generativa como: establecer visión clara → priorizar casos de uso con valor comercial claro → invertir en capacidades (datos, talento, infraestructura) → administrar el cambio organizacional → medir el impacto en objetivos de negocio → promover IA responsable en todo el proceso.

**A** es incorrecto: implementar sin planificación y ajustar después genera costos altos y daños difíciles de revertir.

**C** es incorrecto: contratar ingenieros antes de identificar casos de uso es un error común — primero la estrategia de negocio, luego las capacidades técnicas.

**D** es incorrecto: implementar en todos los departamentos simultáneamente sin priorización dificulta el aprendizaje y el control de riesgos.`,
  },
  {
    id: 37,
    domain: 3,
    scenario: "Una organización quiere implementar un sistema de IA generativa seguro. El CISO pregunta qué marco de Google ayuda a administrar los riesgos de seguridad específicos de los modelos de IA y ML.",
    question: "¿Qué ofrece el Secure AI Framework (SAIF) de Google?",
    options: [
      "Un conjunto de herramientas de IA para automatizar las respuestas a incidentes de seguridad.",
      "Un marco para ayudar a las organizaciones a administrar los riesgos de los modelos de IA/ML y garantizar la seguridad a lo largo de todo el ciclo de vida.",
      "Una plataforma de monitoreo de cargas de trabajo que detecta anomalías en tiempo real.",
      "Un servicio de Identity and Access Management (IAM) especializado para sistemas de IA.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque el Secure AI Framework (SAIF) de Google es exactamente un marco diseñado para ayudar a las organizaciones a gestionar los riesgos específicos de los sistemas de IA/ML — desde el entrenamiento hasta el despliegue y la operación — y garantizar que la seguridad esté integrada en todo el ciclo de vida.

**A** es incorrecto: SAIF es un marco conceptual y de prácticas, no una herramienta de automatización de respuesta a incidentes.

**C** es incorrecto: el monitoreo de cargas de trabajo en tiempo real es una capacidad de herramientas como Security Command Center, no el propósito principal de SAIF.

**D** es incorrecto: IAM es un componente importante de seguridad en Google Cloud, pero es una herramienta específica, no el marco integral que representa SAIF.`,
  },
  {
    id: 38,
    domain: 3,
    scenario: "Una empresa quiere medir si su implementación de IA generativa está generando el impacto esperado en el negocio. El equipo directivo pregunta qué métricas y enfoques usar para demostrar el valor real de las iniciativas de IA.",
    question: "¿Cuál es el enfoque correcto para medir el impacto de las iniciativas de IA generativa?",
    options: [
      "Medir únicamente la precisión técnica del modelo (accuracy, F1-score) como indicador del éxito.",
      "Contar el número de prompts procesados por el sistema como métrica de adopción.",
      "Medir el impacto en los objetivos comerciales (productividad, reducción de costos, satisfacción del cliente) y demostrar beneficios tangibles alineados con la estrategia.",
      "Comparar el número de modelos desplegados con el de los competidores del sector.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque Google enfatiza medir el impacto en los objetivos comerciales reales — productividad, reducción de costos, mejora en experiencia del cliente, aceleración de ciclos — y demostrar beneficios tangibles. Las métricas técnicas son indicadores intermedios, pero el valor final debe medirse en términos de negocio.

**A** es incorrecto: la precisión técnica es necesaria pero no suficiente; un modelo técnicamente preciso que no impacta en KPIs de negocio no genera valor empresarial.

**B** es incorrecto: el número de prompts procesados es una métrica de volumen, no de impacto; puede haber alto volumen de uso sin impacto real en el negocio.

**D** es incorrecto: el benchmarking competitivo puede ser útil como contexto pero no mide el valor generado por las propias iniciativas.`,
  },
  {
    id: 39,
    domain: 3,
    scenario: "Un gobierno municipal quiere implementar un sistema de IA generativa para ayudar a ciudadanos a navegar trámites municipales. El alcalde propone que el sistema responda sin que los ciudadanos sepan que están interactuando con IA, argumentando que 'la experiencia es mejor cuando creen que hablan con un funcionario real'.",
    question: "¿Cuál es la postura correcta del asesor de IA responsable?",
    options: [
      "Apoyar al alcalde porque la experiencia del ciudadano es la prioridad y si mejora al creer que habla con un humano, ese beneficio supera el riesgo.",
      "Implementar el sistema sin identificación proactiva, pero que responda honestamente si el ciudadano pregunta directamente.",
      "Recomendar que el sistema se identifique claramente como IA en todas las interacciones, explicando que la transparencia es un principio fundamental y un requisito legal en muchas jurisdicciones.",
      "Posponer la implementación hasta que haya legislación nacional sobre uso de IA en servicios públicos.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque la transparencia sobre el uso de IA en interacciones con ciudadanos es un principio no negociable de IA responsable y un requisito legal en múltiples jurisdicciones. La confianza pública en instituciones se construye con honestidad, no con engaño que eventualmente se descubre.

**A** es incorrecto: "mejor experiencia" no justifica el engaño; cuando los ciudadanos descubren que fueron engañados, el daño a la confianza institucional es mucho mayor que la incomodidad inicial de saber que es IA.

**B** es incorrecto: no identificarse proactivamente es engaño por omisión; la mayoría de ciudadanos no pensará en preguntar y eso también viola principios de transparencia.

**D** es incorrecto: esperar regulación para aplicar principios éticos evidentes paraliza innecesariamente el proyecto; la IA responsable no necesita mandato legal para aplicar transparencia básica.`,
  },
  {
    id: 40,
    domain: 3,
    scenario: "Una empresa de retail con 300 empleados está evaluando su política de uso de IA generativa. Algunos empleados usan herramientas personales gratuitas (como versiones gratuitas de chatbots) cargando documentos confidenciales de clientes. El área legal advierte que esto viola acuerdos de confidencialidad. Algunos directivos quieren prohibir toda IA; otros quieren permitirla libremente.",
    question: "¿Cuál es la estrategia correcta de gobernanza de IA?",
    options: [
      "Prohibir todo uso de IA hasta desarrollar una política completa, aunque tome 6-12 meses.",
      "Permitir el uso libre de cualquier herramienta con una comunicación recordando no cargar información confidencial.",
      "Implementar urgentemente una solución enterprise con controles de privacidad, publicar una política de uso aceptable y prohibir explícitamente el uso de herramientas personales para trabajo con datos de clientes.",
      "Encuestar a los empleados sobre qué herramientas usan y esperar los resultados antes de tomar cualquier decisión.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque el riesgo no es "usar IA" sino "usar IA sin los controles corporativos adecuados". La solución es proporcionar herramientas enterprise con las garantías de privacidad correctas, una política clara, y prohibir explícitamente el uso de herramientas personales para trabajo con datos confidenciales de clientes.

**A** es incorrecto: prohibir por 6-12 meses es inviable en un mercado competitivo donde los empleados seguirán usando herramientas personales aunque estén "prohibidas" informalmente.

**B** es incorrecto: confiar solo en el criterio individual no resuelve el problema estructural; las personas que hoy violan la confidencialidad seguirán haciéndolo.

**D** es incorrecto: encuestar cuando hay un riesgo activo retrasa la respuesta a una amenaza que ya está ocurriendo.`,
  },
  {
    id: 41,
    domain: 3,
    scenario: "Una empresa de manufactura quiere implementar IA generativa pero primero necesita entender cómo Google Cloud garantiza que la plataforma sea adecuada para uso empresarial en términos de confiabilidad, seguridad y escalabilidad.",
    question: "¿Cuál de las siguientes características describe mejor la plataforma de IA de Google Cloud preparada para la empresa?",
    options: [
      "Disponibilidad exclusiva de modelos propietarios de Google sin acceso a opciones de código abierto.",
      "Una plataforma con responsabilidad, seguridad, privacidad, confiabilidad y escalabilidad como pilares fundamentales, más un enfoque abierto que permite flexibilidad.",
      "Una plataforma optimizada únicamente para startups tecnológicas con experiencia avanzada en ML.",
      "Un sistema cerrado que maximiza el control de Google sobre los datos de los clientes para mejorar sus modelos.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque la plataforma de IA de Google Cloud para empresas se define por sus pilares: responsabilidad (IA ética y gobernanza), seguridad (SAIF, IAM, Security Command Center), privacidad (control de datos del cliente), confiabilidad (SLAs, infraestructura global) y escalabilidad (Hypercomputer, TPUs, GPUs). Además, el enfoque abierto (Gemma, Kubernetes, estándares abiertos) garantiza flexibilidad.

**A** es incorrecto: Google Cloud ofrece tanto modelos propios (Gemini) como modelos de terceros y de código abierto (Model Garden incluye Gemma y otros).

**C** es incorrecto: Google Cloud está diseñado para organizaciones de todos los tamaños e industrias, no solo startups tecnológicas.

**D** es incorrecto: Google Cloud permite a los clientes ejercer control sobre sus propios datos y garantiza que no los usa para entrenar sus modelos sin consentimiento.`,
  },
  {
    id: 42,
    domain: 3,
    scenario: "Una empresa de consultoría identifica tres posibles iniciativas de IA generativa: (1) asistente de redacción para documentos internos, (2) chatbot de atención al cliente, y (3) sistema de análisis predictivo de churn. Tiene presupuesto para implementar solo una iniciativa este año. El equipo quiere saber cómo priorizar.",
    question: "¿Cuál es el criterio correcto para priorizar qué iniciativa de IA implementar primero?",
    options: [
      "Implementar la más técnicamente sofisticada para demostrar las capacidades avanzadas de la empresa.",
      "Implementar la más barata independientemente del impacto en el negocio.",
      "Priorizar la iniciativa con mayor valor comercial claro, viabilidad técnica con los recursos disponibles y menor riesgo de implementación.",
      "Implementar la que tenga mayor visibilidad externa para mejorar la imagen de marca.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque Google recomienda priorizar implementaciones de IA generativa con valor comercial claro y enfocado — no las más llamativas técnicamente ni las más visibles externamente. El criterio debe ser: ¿cuánto valor de negocio genera?, ¿es factible con nuestros recursos y capacidades actuales?, ¿cuál es el riesgo técnico y operativo?

**A** es incorrecto: la sofisticación técnica no es sinónimo de valor de negocio; una iniciativa técnicamente simple con alto impacto supera a una compleja con bajo impacto.

**B** es incorrecto: el costo es un factor pero no el criterio rector; la inversión debe justificarse por el retorno esperado.

**D** es incorrecto: la visibilidad externa es un beneficio secundario; el criterio rector debe ser el valor comercial tangible.`,
  },
  {
    id: 43,
    domain: 3,
    scenario: "Una empresa de seguros implementa un modelo de IA para generar cartas de rechazo de crédito. El modelo genera explicaciones que 'suenan convincentes' pero el score de crédito fue calculado por un sistema separado y la IA no tiene acceso al razonamiento real del cálculo.",
    question: "¿Cuál es el riesgo principal de este enfoque?",
    options: [
      "El riesgo es que las cartas sean demasiado largas para que los clientes las lean.",
      "El modelo podría generar explicaciones plausibles pero inexactas de las razones del rechazo (alucinaciones de justificación), lo que constituye información falsa en un contexto donde el cliente tiene derecho a conocer las razones reales.",
      "El riesgo es de imagen de marca si los clientes descubren que una IA redactó la carta.",
      "No hay riesgo significativo porque la decisión la tomó el sistema de scoring, no la IA.",
    ],
    correct: 1,
    explanation: `**B es correcta** porque el modelo genera explicaciones que suenan razonables pero no corresponden al razonamiento real del sistema de scoring — esto es una forma de alucinación en un contexto legal donde el cliente tiene el derecho de conocer las razones reales del rechazo. En muchos países, las leyes de crédito exigen que las razones sean reales y precisas.

**A** es incorrecto: el problema no es la extensión del texto sino la veracidad del contenido.

**C** es incorrecto: ocultar el uso de IA es un problema de transparencia, pero no es el riesgo principal descrito.

**D** es incorrecto: "la IA solo redacta" no la exime de responsabilidad si genera información falsa sobre las razones del rechazo; en contexto legal, la precisión de la explicación es tan crítica como la decisión misma.`,
  },
  {
    id: 44,
    domain: 3,
    scenario: "Una empresa quiere promover la mejora continua de sus soluciones de IA generativa ya desplegadas. El equipo de producto quiere entender qué prácticas recomienda Google para mantener y mejorar los modelos en producción.",
    question: "¿Qué prácticas recomienda Google para el monitoreo y mejora continua de modelos de IA generativa?",
    options: [
      "Reemplazar el modelo completamente cada 6 meses independientemente de su rendimiento.",
      "Confiar en el rendimiento inicial del modelo y no modificarlo para mantener la consistencia.",
      "Usar actualizaciones automáticas de modelos, KPIs de rendimiento, monitoreo de desviaciones, control de versiones y seguimiento del rendimiento para asegurar que el modelo siga siendo efectivo.",
      "Delegar el monitoreo completamente a los usuarios finales para obtener retroalimentación directa.",
    ],
    correct: 2,
    explanation: `**C es correcta** porque Google recomienda un conjunto de prácticas de monitoreo continuo: actualizaciones automáticas de modelos cuando están disponibles, seguimiento de KPIs de rendimiento, monitoreo de desviaciones (data drift y model drift), control de versiones para poder revertir, y seguimiento del rendimiento en producción. Estas prácticas juntas garantizan que el modelo siga siendo efectivo con el tiempo.

**A** es incorrecto: reemplazar cada 6 meses independientemente del rendimiento es arbitrario y costoso; el re-entrenamiento debe estar basado en evidencia de degradación.

**B** es incorrecto: los modelos degradan con el tiempo por data drift y cambios en el contexto; no monitorearlos es una práctica de riesgo alto.

**D** es incorrecto: los usuarios finales pueden dar retroalimentación valiosa, pero el monitoreo técnico no puede delegarse completamente a ellos.`,
  },
  {
    id: 45,
    domain: 3,
    scenario: "Una empresa de consultoría estratégica quiere adoptar IA generativa de forma responsable. El equipo de liderazgo pregunta cuáles son los principios centrales de la IA responsable que deben guiar su implementación.",
    question: "¿Cuáles son los principios centrales de la IA responsable que Google enfatiza para implementaciones empresariales?",
    options: [
      "Maximizar la velocidad de implementación y el ROI a corto plazo, ajustando los principios éticos según las necesidades del mercado.",
      "Priorizar únicamente la privacidad de datos como único principio de IA responsable.",
      "Implementar IA responsable significa solo cumplir con las regulaciones legales mínimas en cada país.",
      "Garantizar que las aplicaciones de IA sean seguras (protejan de daños), éticas (no causen daños y se usen correctamente), transparentes, equitativas y con rendición de cuentas explicable.",
    ],
    correct: 3,
    explanation: `**D es correcta** porque los principios de IA responsable que Google enfatiza incluyen: IA segura (SAIF, proteger de ataques y uso indebido), IA ética (no causar daños, equidad y justicia en los outputs), transparencia (los usuarios saben cuando interactúan con IA y entienden cómo funciona), equidad (resultados justos entre grupos y subgrupos), y rendición de cuentas / explicabilidad (poder justificar las decisiones del sistema).

**A** es incorrecto: sacrificar principios éticos por velocidad o ROI a corto plazo contradice directamente la definición de IA responsable y crea riesgos legales y reputacionales a largo plazo.

**B** es incorrecto: la privacidad es un principio importante pero no el único; los principios de IA responsable son más amplios.

**C** es incorrecto: cumplir con regulaciones mínimas es el piso, no el techo; la IA responsable va más allá del cumplimiento legal mínimo.`,
  },
];
