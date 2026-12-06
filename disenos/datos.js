/* Contenido compartido por los tres diseños. Edita aquí y se actualizan los tres. */
const D = {
  nombre: "Antonia Moya",
  tagline: "Detecto una necesidad y construyo algo útil.",
  intro: "Soy Antonia, estudiante de Ingeniería en Informática en la Universidad Bernardo O'Higgins. Me gustan las bases de datos, el software, la IA y la robótica.",
  estado: "Disponible para práctica profesional",
  gustos: ["Bases de datos", "Software", "IA", "Robótica"],
  correo: "antoniamoya39@gmail.com",
  github: "https://github.com/Anto-boop",
  linkedin: "https://www.linkedin.com/in/antonia-paz-moya-rodr%C3%ADguez-755b0a239",
  cv: "../curriculum-antonia-moya.pdf",
  necesidades: [
    { n: "Las aspiradoras robot solo aspiran polvo. ¿Y si pudieran recoger cualquier residuo?", p: "SmartBin", id: "smartbin" },
    { n: "Como estudiante, organizarse cuesta: recordatorios, el clima, alguien con quien hablar.", p: "Keko", id: "keko" },
    { n: "En una obra, una persona sin casco es un riesgo que conviene detectar a tiempo.", p: "Detector de casco", id: "detector" },
    { n: "En urgencias hay que decidir rápido a quién atender primero.", p: "MediTriage", id: "meditriage" }
  ],
  proyectos: [
    {
      id: "smartbin", nombre: "SmartBin", cat: "IoT y robótica",
      titular: "Un basurero que recoge su propia basura.",
      lead: "Las aspiradoras robot de hoy solo aspiran polvo. La idea fue ir más allá: un basurero para el hogar que detecta residuos livianos, como papeles y envoltorios, y los recoge con un brazo robótico de pinza triple. Un ESP32 coordina los sensores y los servomotores.",
      tech: ["ESP32", "Arduino", "C++", "Servomotores", "Sensores", "SketchUp", "Tinkercad"],
      stats: [
        { l: "Equipo", n: "3", u: "personas", d: "que diseñamos, simulamos y programamos el prototipo" },
        { l: "Costo estimado", n: "$40.000", u: "", d: "por unidad en un lote de 20, según nuestro análisis de costos" },
        { l: "Mi parte", n: "Prototipo", u: "", d: "diseñé el prototipo 3D y ayudé con el código y los costos" }
      ],
      imgs: [
        { src: "img/smartbin-1.jpg", alt: "Render conceptual hecho con IA: SmartBin en una sala" },
        { src: "img/smartbin-2.jpg", alt: "Prototipo 3D en SketchUp: contenedor con brazo y pinza" },
        { src: "img/smartbin-3.jpg", alt: "Vista frontal del prototipo 3D con pantalla y botón de encendido" },
        { src: "img/smartbin-4.jpg", alt: "Pinza triple diseñada en 3D" }
      ],
      nota: "Las imágenes del hogar son renders conceptuales hechos con IA. Las vistas en gris son el prototipo 3D.",
      links: [{ t: "Ver código", u: "https://github.com/Anto-boop/smartbin" }]
    },
    {
      id: "detector", nombre: "Detector de casco", cat: "IA y visión",
      titular: "Si no hay casco, el modelo lo ve.",
      lead: "Detector de casco de seguridad para obras, hecho con YOLO. Lo entrenamos nosotras y se puede probar desde el navegador, con una demo en Gradio publicada en Hugging Face.",
      tech: ["Python", "YOLO", "Gradio", "Hugging Face"],
      stats: [
        { l: "Modelo", n: "YOLO", u: "", d: "entrenado por nosotras con imágenes de cascos y protección" },
        { l: "Evaluación", n: "0", u: "duplicados", d: "entre entrenamiento y prueba, para no inflar el resultado" },
        { l: "Demo", n: "Web", u: "", d: "interfaz en Gradio, publicada como Space de Hugging Face" }
      ],
      imgs: [{ src: "img/demo-detector.jpg", alt: "Interfaz de la demo en Hugging Face: cámara en vivo, umbral de confianza y eventos confirmados" }],
      nota: "Captura real de la demo: cámara en vivo, video grabado y umbral de confianza ajustable.",
      links: [
        { t: "Probar la demo", u: "https://huggingface.co/spaces/AntoM07a/detector-casco" },
        { t: "Ver código", u: "https://github.com/Anto-boop/detector-de-cascos-de-seguridad" }
      ]
    },
    {
      id: "keko", nombre: "Keko", cat: "Asistente con IA",
      titular: "Un Jarvis propio que corre en mi PC.",
      lead: "Como estudiante sé lo importante que es organizarse: tener recordatorios, saber el clima o simplemente conversar con alguien. Y como soy fan de Marvel, siempre quise tener mi propio Jarvis. Lo construyo por etapas, con motores de IA intercambiables y voz que se procesa en mi computador.",
      tech: ["Python", "Ollama", "Whisper", "Kokoro"],
      stats: [
        { l: "Voz", n: "100%", u: "", d: "local: Whisper y Kokoro corren en mi computador" },
        { l: "Cerebro", n: "Motores", u: "", d: "intercambiables, para no depender de un solo proveedor" },
        { l: "Acceso", n: "PC y celular", u: "", d: "usa herramientas del sistema y se controla desde el teléfono" }
      ],
      imgs: [], nota: "",
      links: [{ t: "Ver código", u: "https://github.com/Anto-boop/keko" }]
    },
    {
      id: "meditriage", nombre: "MediTriage", cat: "IA responsable",
      titular: "Triage clínico con IA, sin exponer datos personales.",
      lead: "Plataforma que ayuda al personal de urgencias a clasificar pacientes en niveles ESI del 1 al 5. Fue el proyecto del taller de Ingeniería de Software, en un equipo de 6. Yo trabajé en IA y datos.",
      tech: ["Python", "FastAPI", "OpenAPI", "PostgreSQL"],
      stats: [
        { l: "Clasificación", n: "5", u: "niveles", d: "de urgencia, escala ESI" },
        { l: "Base de datos", n: "9", u: "tablas", d: "con consentimiento y registro de auditoría" },
        { l: "Equipo", n: "6", u: "personas", d: "con roles de tech lead, QA, producto, IA, DevSecOps" }
      ],
      imgs: [], nota: "",
      links: [{ t: "Ver código", u: "https://github.com/triageops-ts/Equipo---MediTriage" }]
    },
    {
      id: "wordpress", nombre: "Sitio en WordPress", cat: "Web",
      titular: "Una página web completa, hecha en WordPress.",
      lead: "Diseño y creación de un sitio web de principio a fin.",
      tech: ["WordPress"], stats: [], imgs: [], nota: "", links: []
    }
  ],
  skills: [
    { t: "Código", sm: "Lenguajes que uso.", items: ["Python", "JavaScript", "Java", "HTML", "CSS"] },
    { t: "Datos", sm: "Una de las cosas que más me gustan.", items: ["PostgreSQL", "MySQL", "SQL", "Excel (intermedio)"] },
    { t: "Web", sm: "Frontend y backend.", items: ["React", "Next.js", "FastAPI", "WordPress"] },
    { t: "Diseño", sm: "Prototipos de interfaces.", items: ["Figma", "Prototipo de página web"] },
    { t: "IA", sm: "Modelos, voz y demos.", items: ["YOLO", "Gradio", "Ollama", "Whisper"] },
    { t: "IoT", sm: "Hardware y diseño 3D.", items: ["ESP32", "Arduino", "C++", "Servomotores", "Sensores", "SketchUp", "Tinkercad"] },
    { t: "Método", sm: "Herramientas y nube.", items: ["Git y GitHub", "Docker", "AWS", "Hugging Face", "OpenAPI", "Trello"] },
    { t: "Seguridad", sm: "Cómo construyo con cuidado.", items: ["DevSecOps", "Modelado de amenazas"] }
  ],
  formacion: [{ f: "2024 a la fecha", t: "Ingeniería en Informática", o: "Universidad Bernardo O'Higgins" }],
  experiencia: [{ f: "2022 a la fecha", t: "Negocio familiar", o: "Atención al cliente, control de stock y manejo de caja." }],
  certs: [
    { t: "AWS Academy Graduate: Cloud Foundations", o: "AWS Academy", f: "nov 2026", u: "https://www.credly.com/go/YeYls7rm" },
    { t: "Conceptos básicos de redes", o: "Cisco Networking Academy", f: "abr 2025" },
    { t: "Introduction to Cybersecurity", o: "Cisco Networking Academy", f: "jul 2024" }
  ],
  competencias: ["Responsabilidad", "Proactividad", "Creatividad", "Trabajo en equipo", "Documentación técnica", "Aprendizaje autónomo"]
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
