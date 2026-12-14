// All the site's text and project data, in Spanish (default) and English.
// Structured lead + text highlights make every section scannable in seconds
// while preserving full technical depth (and complete Markdown for llms-full.md).

export const DEFAULT_LANG = 'es'

export const person = {
  name: 'Alejandro',
  alias: 'Suito',
  surname: 'Jiménez González',
  tagline: {
    es: 'Ingeniería del Software en la UMA. Inteligencia artificial, blockchain y ciberseguridad. Montañero a tiempo parcial.',
    en: 'Software Engineering at UMA. Artificial intelligence, blockchain and cybersecurity. Part-time mountaineer.',
  },
  location: { es: 'Málaga, España', en: 'Málaga, Spain' },
  email: 'alesuitto@gmail.com',
  github: 'https://github.com/Alewuito',
  linkedin: 'https://www.linkedin.com/in/sui-to/',
}

export const fullName = `${person.name} ${person.surname}`

// Quick scannable numbers showing breadth and activity at a glance.
export const stats = [
  { value: '6', label: { es: 'Proyectos en ruta', en: 'Projects on route' } },
  { value: '4', label: { es: 'Hackathons (Top 4 · Top 25)', en: 'Hackathons (4th · Top 25)' } },
  { value: '3', label: { es: 'Certificaciones y cursos', en: 'Certs & courses' } },
  { value: '2027', label: { es: 'Prácticas · Ing. Software UMA', en: 'Internship · BSc UMA' } },
]

export const focus = [
  {
    id: 'ai',
    label: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
    short: { es: 'IA', en: 'AI' },
    text: {
      es: 'Especialidad del grado: LLMs locales y cloud, agentes y visión en local.',
      en: 'Degree concentration: local & cloud LLMs, agents and on-device vision.',
    },
    evidence: {
      es: [
        { lead: 'LLMs y agentes', text: 'Ollama y DeepSeek en local; Claude, Codex, Gemini y Cursor en flujo diario.' },
        { lead: '4.º de 17 · Cursor Build Night', text: 'agentes de IA en paralelo sobre ramas.' },
        { lead: 'Visión + Certs', text: 'MediaPipe Pose en móvil · Google AI y AWS Prompt Engineering.' },
      ],
      en: [
        { lead: 'LLMs & agents', text: 'Ollama & DeepSeek locally; Claude, Codex, Gemini & Cursor daily.' },
        { lead: '4th of 17 · Cursor Build Night', text: 'parallel AI agents across branches.' },
        { lead: 'Vision + Certs', text: 'On-device MediaPipe Pose · Google AI & AWS Prompt Engineering.' },
      ],
    },
  },
  {
    id: 'blockchain',
    label: 'Blockchain',
    short: 'Blockchain',
    text: {
      es: 'Smart contracts, bonos tokenizados y sistemas distribuidos.',
      en: 'Smart contracts, tokenized bonds and distributed systems.',
    },
    evidence: {
      es: [
        { lead: 'IoBuilders × UMA', text: 'bonos digitales DvP con Canton y Daml CIP-056.' },
        { lead: 'Top 25 / 140 · Blockchain for Good', text: 'Solidity, firmas EIP-712 y árboles de Merkle.' },
        { lead: 'Formación específica', text: 'Curso de Tecnología Blockchain (UMA).' },
      ],
      en: [
        { lead: 'IoBuilders × UMA', text: 'DvP digital bonds on Canton & Daml CIP-056.' },
        { lead: 'Top 25 / 140 · Blockchain for Good', text: 'Solidity, EIP-712 signatures & Merkle trees.' },
        { lead: 'Coursework', text: 'Blockchain Technology Course (UMA).' },
      ],
    },
  },
  {
    id: 'security',
    label: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    short: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    text: {
      es: 'Respuesta a incidentes SOC y criptografía aplicada.',
      en: 'SOC incident response and applied cryptography.',
    },
    evidence: {
      es: [
        { lead: 'GSEC Sentinel', text: 'plataforma SOC zero-day (III Malackathon, reto Google GSEC).' },
        { lead: 'Criptografía aplicada', text: 'firmas EIP-712 y pruebas de Merkle sin exponer GPS.' },
        { lead: 'Especialidad UMA', text: 'criptografía y seguridad en sistemas distribuidos.' },
      ],
      en: [
        { lead: 'GSEC Sentinel', text: 'zero-day SOC platform (III Malackathon, Google GSEC).' },
        { lead: 'Applied crypto', text: 'EIP-712 signatures & Merkle proofs without exposing GPS.' },
        { lead: 'UMA track', text: 'cryptography and distributed systems security.' },
      ],
    },
  },
]

// The route, from base camp to the summit.
export const camps = [
  {
    id: 'traffic-lights-arena',
    camp: { es: 'Campo base', en: 'Base camp' },
    altitude: 900,
    grade: 'PD',
    project: 'Traffic Lights Arena',
    areas: ['ai'],
    summary: {
      es: 'Controlador adaptativo de tráfico urbano desarrollado en 105 minutos en la Cursor Build Night Málaga: 4.º de 17 equipos (puntuación 18.108), evaluado en un 80 % sobre mapas sellados.',
      en: 'Adaptive urban traffic-signal controller engineered in 105 minutes at Cursor Build Night Málaga: 4th of 17 teams (18.108 score), evaluated 80% on sealed private maps.',
    },
    highlights: {
      es: [
        { lead: 'Flujo multiagente (exploración + explotación)', text: 'agentes de IA en ramas paralelas compitiendo sobre un único controller.py en Python 3.12.' },
        { lead: 'Algoritmo max-pressure sincronizado', text: 'control adaptativo discreto sobre simulación física para minimizar congestión y colas.' },
        { lead: 'Anti-overfitting con 41 escenarios de estrés', text: 'batería propia de colisiones y tráfico extremo diseñada para generalizar al 80 % de mapas ocultos.' },
      ],
      en: [
        { lead: 'Multi-agent workflow (explore + exploit)', text: 'parallel AI agents competing across branches on a single Python 3.12 controller.py.' },
        { lead: 'Synchronized max-pressure control', text: 'discrete adaptive scheduling over physics simulation to minimize queue buildup.' },
        { lead: '41-scenario generalization benchmark', text: 'custom collision and extreme-load suite built to prevent overfitting to the 20% public maps.' },
      ],
    },
    pitch: {
      es: 'Control adaptativo de semáforos hecho en 105 minutos en la Cursor Build Night de Málaga: 4.º de 17 equipos. Lanzamos varios agentes de IA en ramas separadas, cada uno con una estrategia, y optimizamos la ganadora (max-pressure sincronizado) contra una batería propia de unos 41 escenarios de estrés para que generalizara a los mapas privados.',
      en: 'Adaptive traffic-signal control built in 105 minutes at Cursor Build Night Málaga: 4th of 17 teams. We ran several AI agents on separate branches, each with its own strategy, and tuned the winner (synchronized max-pressure) against our own suite of about 41 stress scenarios so it would generalize to the private maps.',
    },
    role: {
      es: 'Equipo de 4 · diseñé los escenarios de estrés',
      en: 'Team of 4 · designed the stress-scenario suite',
    },
    stack: { es: ['Python', 'Agentes de IA', 'Cursor'], en: ['Python', 'AI agents', 'Cursor'] },
    links: { code: 'https://github.com/arrozet/cursor-semaphore', demo: null },
    tools: ['Git'],
    team: true,
  },
  {
    id: 'suitofocus',
    camp: { es: 'Campo I', en: 'Camp I' },
    altitude: 1400,
    grade: 'AD',
    project: 'SuitoFocus',
    summary: {
      es: 'Aplicación web v3.0.0 de productividad, control financiero y planificación nutricional diseñada desde cero sin frameworks ni dependencias externas (~14.450 líneas en 22 módulos).',
      en: 'v3.0.0 personal productivity, finance and nutrition platform engineered from scratch with zero frameworks or external runtime dependencies (~14,450 lines across 22 modules).',
    },
    highlights: {
      es: [
        { lead: 'Arquitectura modular sin deuda técnica', text: '22 archivos ES6+ nativos con separación de responsabilidades (core, UI y persistencia) y carga instantánea.' },
        { lead: 'Motor nutricional determinista (OMS)', text: 'cálculo metabólico Mifflin-St Jeor automatizado sobre tabla oficial BEDCA (29 recetas mediterráneas).' },
        { lead: 'Privacidad local-first + Web Audio API', text: 'persistencia íntegra en localStorage sin telemetría, widgets HTML5 Drag & Drop, síntesis sonora y analítica Chart.js.' },
      ],
      en: [
        { lead: 'Zero-dependency modular architecture', text: '22 vanilla ES6+ modules with strict separation of concerns (core, UI, storage) and instant startup.' },
        { lead: 'Deterministic WHO nutrition engine', text: 'automated Mifflin-St Jeor metabolic planning backed by official BEDCA food data (29 recipes).' },
        { lead: 'Local-first privacy + Web Audio API', text: '100% localStorage persistence with zero telemetry, HTML5 Drag & Drop widgets, sound synthesis & Chart.js.' },
      ],
    },
    pitch: {
      es: 'App web de productividad personal sin frameworks: widgets de tareas, hábitos y notas que se reordenan con drag & drop, temporizadores Pomodoro y de concentración, control de gastos con gráficas y presupuestos, y un planificador de menús con 29 recetas mediterráneas y datos nutricionales de la BEDCA. Unas 14.400 líneas de código y todos los datos en el navegador.',
      en: 'Framework-free personal productivity web app: drag-and-drop widgets for tasks, habits and notes, Pomodoro and focus timers, expense tracking with charts and budgets, and a meal planner with 29 Mediterranean recipes and BEDCA nutrition data. Around 14,400 lines of code, with all data kept in the browser.',
    },
    role: { es: 'Proyecto personal', en: 'Personal project' },
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Chart.js', 'localStorage'],
    links: { code: 'https://github.com/Alewuito/SuitoFocus', demo: null },
    tools: ['Git'],
  },
  {
    id: 'ai-finops-mercedes',
    camp: { es: 'Campo II', en: 'Camp II' },
    altitude: 1850,
    grade: 'AD+',
    project: 'AI FinOps Mercedes',
    areas: ['ai'],
    summary: {
      es: 'Herramienta analítica FinOps + IA creada para el Mercedes-Benz FinOps Challenge: transforma telemetría técnica de infraestructura cloud en estrategias cuantificables de ahorro.',
      en: 'FinOps + AI analytics platform built for the Mercedes-Benz FinOps Challenge: converts raw cloud infrastructure telemetry into quantifiable cost-saving strategies.',
    },
    highlights: {
      es: [
        { lead: 'Flujo FinOps en 4 etapas (Python + Pandas)', text: 'ingesta categorizada por servicio, entorno y equipo, limpieza, normalización y comparación temporal.' },
        { lead: 'Diagnóstico inteligente (IA + reglas)', text: 'detección automática de desviaciones de gasto, ineficiencias y recursos sobredimensionados.' },
        { lead: 'Visibilidad compartida ingeniería-negocio', text: 'recomendaciones de ahorro priorizadas en interfaz React + TypeScript desplegada con Docker.' },
      ],
      en: [
        { lead: '4-stage FinOps pipeline (Python + Pandas)', text: 'service/environment/team cost ingestion, normalization and time-series benchmarking.' },
        { lead: 'Intelligent anomaly detection (AI + rules)', text: 'automated flagging of spend drift, inefficiencies and over-provisioned cloud assets.' },
        { lead: 'Shared engineering-business visibility', text: 'prioritized savings recommendations in a Dockerized React + TypeScript dashboard.' },
      ],
    },
    pitch: {
      es: 'Plataforma de hackathon entre FinOps e IA: recoge costes y consumos por servicio, entorno o equipo, los normaliza, detecta desviaciones y recursos sobredimensionados con IA y reglas, y propone recomendaciones de ahorro con visualizaciones para perfiles técnicos y de negocio.',
      en: 'Hackathon platform where FinOps meets AI: it collects costs and usage by service, environment or team, normalizes them, detects deviations and over-provisioned resources with AI and rules, and suggests savings with visualizations for technical and business profiles.',
    },
    role: {
      es: 'Equipo de 4 · Mercedes-Benz FinOps Challenge',
      en: 'Team of 4 · Mercedes-Benz FinOps Challenge',
    },
    stack: ['TypeScript', 'Python', 'React', 'Docker'],
    links: { code: 'https://github.com/agomesc1503/AI-FinOps-Mercedes', demo: null },
    tools: ['JavaScript', 'Vite', 'Pandas', 'Docker Compose', 'Git'],
    team: true,
  },
  {
    id: 'gsec-sentinel',
    camp: { es: 'Campo III', en: 'Camp III' },
    altitude: 2350,
    grade: 'D',
    project: 'GSEC Sentinel',
    areas: ['security'],
    summary: {
      es: 'Plataforma táctica SOC v6.2 de respuesta a incidentes Zero-Day desarrollada para el reto Google GSEC (III Malackathon ETSII UMA), inspirada en estándares tipo Google Chronicle y Mandiant.',
      en: 'Tactical SOC v6.2 incident-response platform for Zero-Day containment built for the Google GSEC challenge (III Malackathon ETSII UMA), modeled on Google Chronicle & Mandiant standards.',
    },
    highlights: {
      es: [
        { lead: 'Ingesta OLAP sub-segundo (1,68 M eventos)', text: 'motor analítico DuckDB embebido en servicio concurrente en Go + Fiber indexando logs en RAM.' },
        { lead: 'Máquina de estados estricta en 3 pasos', text: 'diseñada para reducir la carga cognitiva del analista y contener amenazas sin firmas previas.' },
        { lead: 'Telemetría global 3D/2D + playbook forense', text: 'visualización en globo Three.js, paneles ECharts y protocolo guiado de 4 compuertas.' },
      ],
      en: [
        { lead: 'Sub-second OLAP engine (1.68M events)', text: 'embedded DuckDB inside a concurrent Go + Fiber API indexing full log telemetry in RAM.' },
        { lead: 'Strict 3-step analyst state machine', text: 'engineered to cut cognitive overload when mitigating signatureless zero-day threats.' },
        { lead: '3D/2D threat telemetry + forensic playbook', text: 'Three.js global view, ECharts analytics and a guided 4-gate containment protocol.' },
      ],
    },
    pitch: {
      es: 'Plataforma de respuesta a incidentes para un centro de operaciones de seguridad (SOC), hecha en el III Malackathon de la ETSII UMA para el reto Google GSEC. Guía al analista en tres pasos: acceso, vista global de los ataques sobre un globo 3D o un mapa 2D, y un playbook forense de cuatro compuertas para contener ataques zero-day. El backend en Go usa DuckDB como motor analítico e indexa en memoria 1.679.200 eventos.',
      en: 'Incident response platform for a security operations centre (SOC), built at the III Malackathon (ETSII UMA) for the Google GSEC challenge. It walks the analyst through three steps: sign-in, a global view of attacks on a 3D globe or a 2D map, and a four-gate forensic playbook to contain zero-day attacks. The Go backend uses DuckDB as its analytics engine and indexes 1,679,200 events in memory.',
    },
    role: { es: 'Equipo de 3 · III Malackathon UMA', en: 'Team of 3 · III Malackathon UMA' },
    stack: ['Go', 'Fiber', 'DuckDB', 'React', 'TypeScript', 'Three.js', 'ECharts', 'Docker'],
    links: { code: 'https://github.com/Alewuito/gsec-soc-platform', demo: null },
    tools: ['Vite', 'PostgreSQL', 'Docker Compose', 'Nginx', 'GitHub Actions', 'PowerShell', 'Git'],
    private: true,
  },
  {
    id: 'iobuilders-digital-bond',
    camp: { es: 'Campo IV', en: 'Camp IV' },
    altitude: 2900,
    grade: 'TD',
    project: 'IoBuilders Digital Bond Platform',
    areas: ['blockchain'],
    summary: {
      es: 'Plataforma institucional de ciclo completo para bonos digitales sobre Canton y Daml (UMA × IoBuilders): emisión, transferencia, quema y liquidación atómica Delivery vs Payment (DvP).',
      en: 'Institutional full-lifecycle digital bond platform on Canton & Daml (UMA × IoBuilders): issuance, transfer, burn and atomic Delivery vs Payment (DvP) settlement.',
    },
    highlights: {
      es: [
        { lead: 'Topología DLT multi-nodo + CIP-056', text: 'red Canton dockerizada (sequencer, mediator, synchronizer y 3 participants) con contratos Daml y factory SimpleTokenRules.' },
        { lead: 'Integración gRPC y listener en tiempo real', text: 'API REST concurrente en Go sobre Canton Ledger API gRPC con sincronización de estado sub-segundo.' },
        { lead: 'Observabilidad completa + QA E2E (99,9 %)', text: 'trazas distribuidas y métricas con OpenTelemetry, Prometheus, Tempo y Grafana + suite automatizada en Playwright.' },
      ],
      en: [
        { lead: 'Multi-node DLT topology + CIP-056', text: 'Dockerized Canton network (sequencer, mediator, synchronizer, 3 participants) with Daml contracts & SimpleTokenRules factory.' },
        { lead: 'Real-time gRPC integration & ledger listener', text: 'concurrent Go REST API over Canton Ledger API gRPC delivering sub-second settlement sync.' },
        { lead: 'Full observability + E2E QA (99.9%)', text: 'distributed tracing and metrics via OpenTelemetry, Prometheus, Tempo & Grafana plus Playwright E2E tests.' },
      ],
    },
    pitch: {
      es: 'Plataforma de bonos digitales sobre Canton y Daml, con IoBuilders y la UMA. Red Canton dockerizada (sequencer, mediator, synchronizer y tres participants), contrato de bono tokenizado con interfaces CIP-056, backend en Go con API REST sobre la Ledger API gRPC y un frontend para emitir, transferir, quemar y liquidar bonos con flujos DvP.',
      en: 'Digital bond platform on Canton and Daml, with IoBuilders and UMA. A Dockerized Canton network (sequencer, mediator, synchronizer and three participants), a tokenized bond contract built on CIP-056 interfaces, a Go REST backend over the gRPC Ledger API and a frontend to issue, transfer, burn and settle bonds with DvP flows.',
    },
    detail: {
      es: 'Observabilidad con OpenTelemetry, Prometheus, Tempo y Grafana, y pruebas end-to-end con Playwright.',
      en: 'Observability with OpenTelemetry, Prometheus, Tempo and Grafana, and end-to-end tests with Playwright.',
    },
    role: { es: 'Equipo de 3 · UMA × IoBuilders', en: 'Team of 3 · UMA × IoBuilders' },
    stack: ['Go', 'DAML', 'Canton', 'gRPC', 'Docker', 'Prometheus', 'Grafana', 'Playwright'],
    links: { code: 'https://github.com/JavierStark/Project-CantonDaml-IoBuilders-UMA', demo: null },
    tools: ['JavaScript', 'Docker Compose', 'OpenTelemetry', 'Git'],
    team: true,
  },
  {
    id: 'codazo',
    camp: { es: 'Cumbre', en: 'Summit' },
    altitude: 3479, // Mulhacén, the highest peak in mainland Spain
    grade: 'ED',
    project: 'Codazo',
    areas: ['ai'],
    summary: {
      es: 'PWA clínica instalable para rehabilitación traumatológica de codo — validada con fisioterapeutas, sin frameworks ni tracking, diseñada para resolver la adherencia diaria del paciente.',
      en: 'Installable rehab PWA for elbow trauma recovery — validated with physiotherapists, zero frameworks and zero tracking, engineered to solve daily patient adherence.',
    },
    highlights: {
      es: [
        { lead: 'Computer Vision biomecánica on-device', text: 'MediaPipe Pose ejecutado 100 % en local en el móvil: mide grados del codo y cuenta repeticiones sin subir vídeo.' },
        { lead: 'Motor de progresión adaptativa', text: '56 ejercicios en 10 escaleras de nivel con ajuste dinámico según esfuerzo y dolor, 3 voces (+780 audios) y SVGs procedurales.' },
        { lead: 'Ingeniería Edge offline-first (148 tests)', text: 'modo fisioterapeuta con PIN, privacidad 100 % local sin tracking, push vía Cloudflare Workers y suite node:test.' },
      ],
      en: [
        { lead: 'On-device biomechanical Computer Vision', text: 'MediaPipe Pose running 100% locally in the mobile browser: tracks elbow angles and reps with zero cloud upload.' },
        { lead: 'Adaptive clinical progression engine', text: '56 exercises across 10 level ladders auto-adjusting to pain/effort, 3 voice modes (780+ clips) & procedural SVGs.' },
        { lead: 'Offline-first Edge engineering (148 tests)', text: 'PIN-protected physio mode, local-only data privacy, Cloudflare Workers push alerts & full node:test suite.' },
      ],
    },
    pitch: {
      es: 'App de rehabilitación de codo, con un sargento cachondo que no te deja escaquearte, para seguir la pauta de tu médico y tu fisio. Sesiones guiadas por voz (tres voces y más de 780 audios), animaciones del brazo en SVG generadas por código, 56 ejercicios en 10 escaleras de niveles y progresión automática según tu esfuerzo y tu dolor.',
      en: 'Elbow rehabilitation app, with a cheeky drill sergeant who won’t let you skip a session, for following the plan set by your doctor and physio. Voice-guided sessions (three voices and over 780 audio clips), code-generated SVG arm animations, 56 exercises in 10 level ladders and automatic progression based on your effort and pain.',
    },
    detail: {
      es: 'La cámara mide los grados del codo y cuenta repeticiones con MediaPipe Pose sin que la imagen salga del móvil. Tiene modo fisio con PIN, funciona sin conexión y manda avisos push desde un Cloudflare Worker. 148 pruebas con node:test.',
      en: 'The camera measures elbow angles and counts reps with MediaPipe Pose without the image leaving the phone. It has a PIN-protected physio mode, works offline and sends push reminders from a Cloudflare Worker. 148 tests with node:test.',
    },
    next: {
      es: 'Validada con fisios: crecerá a cualquier lesión con roles paciente y fisioterapeuta.',
      en: 'Loved by physios: expanding to any injury with patient & physio roles.',
    },
    motto: 'Esto se pone recto, por la gloria de mi madre',
    role: {
      es: 'Proyecto personal · PWA móvil, web y worker de avisos',
      en: 'Personal project · mobile PWA, web app & push worker',
    },
    stack: ['JavaScript', 'PWA', 'MediaPipe Pose', 'Web Audio', 'Cloudflare Workers', 'Python'],
    links: { code: 'https://github.com/Alewuito/codazo', demo: null },
    tools: ['HTML5', 'CSS3', 'GitHub Actions', 'PowerShell', 'Git'],
    private: true,
    soon: true,
  },
]

// Tech stack, "the backpack" — 6 clean engineering categories mapped to the route.
export const gear = [
  {
    id: 'data',
    title: { es: 'Datos, IA y Blockchain', en: 'Data, AI & Blockchain' },
    items: ['Python', 'Pandas', 'MediaPipe Pose', 'SQL', 'PostgreSQL', 'Go', 'Solidity', 'Canton', 'DAML'],
  },
  {
    id: 'backend',
    title: { es: 'Lenguajes y sistemas', en: 'Languages & Core' },
    items: ['C', 'C++', 'Java', 'Spring Boot', 'Node.js', 'Express.js', 'Sequelize'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    items: ['JavaScript', 'TypeScript', 'React', 'Vite', 'HTML5', 'CSS3'],
  },
  {
    id: 'deploy',
    title: { es: 'Despliegue y CI/CD', en: 'Deployment & CI/CD' },
    items: ['GitHub Actions', 'Docker', 'Docker Compose', 'Nginx', 'Cloudflare Workers', 'Vercel'],
  },
  {
    id: 'observability',
    title: { es: 'Observabilidad y pruebas', en: 'Observability & Testing' },
    items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Playwright'],
  },
  {
    id: 'platform',
    title: { es: 'Entorno y CLI', en: 'Platform & CLI' },
    items: ['Git', 'Linux', 'Ubuntu', 'Windows', 'Bash', 'PowerShell', 'Cursor', 'LaTeX'],
  },
]

// Scannable beat-by-beat profile (no prose walls, no "(Suito)" parenthesis).
export const about = {
  heading: fullName,
  subline: {
    es: 'Ingeniería del Software · Universidad de Málaga',
    en: 'Software Engineering · University of Málaga',
  },
  beats: {
    es: [
      { lead: 'Qué construyo', text: 'sistemas reales bajo presión en IA, blockchain y ciberseguridad.' },
      { lead: 'Flujo con IA', text: 'uso diario de modelos locales (Ollama, DeepSeek) y agentes/LLMs (Claude, Codex, Gemini, Cursor).' },
      { lead: 'Fuera del portátil', text: 'subo montañas; aquí cada proyecto es un campo y la altitud marca el reto.' },
    ],
    en: [
      { lead: 'What I build', text: 'real systems under pressure across AI, blockchain and cybersecurity.' },
      { lead: 'AI workflow', text: 'daily work with local models (Ollama, DeepSeek) and coding agents/LLMs (Claude, Codex, Gemini, Cursor).' },
      { lead: 'Off the keyboard', text: 'I climb mountains — here every project is a camp and altitude marks the challenge.' },
    ],
  },
  paragraphs: {
    es: [
      'Alejandro Jiménez González. Estudio Ingeniería del Software en la Universidad de Málaga y construyo sistemas reales en IA, blockchain y ciberseguridad.',
      'Trabajo a diario con modelos locales (Ollama, DeepSeek) y LLMs/agentes (Claude, Codex, Gemini, Cursor). Cuando cierro el portátil, subo montañas.',
    ],
    en: [
      'Alejandro Jiménez González. Software Engineering student at the University of Málaga building real systems across AI, blockchain and cybersecurity.',
      'I work daily with local models (Ollama, DeepSeek) and cloud LLMs/agents (Claude, Codex, Gemini, Cursor). Off the keyboard, I climb mountains.',
    ],
  },
  interests: {
    es: ['IA y LLMs locales', 'Blockchain', 'Ciberseguridad', 'Trading algorítmico', 'Hackathons', 'Montañismo'],
    en: ['AI & Local LLMs', 'Blockchain', 'Cybersecurity', 'Algorithmic trading', 'Hackathons', 'Mountaineering'],
  },
}

// CV entries: every competition, project and certification kept visible and filterable,
// with a scannable 1-line summary + optional expandable details.
export const cv = {
  education: {
    title: { es: 'Grado en Ingeniería del Software', en: 'BSc in Software Engineering' },
    place: { es: 'Universidad de Málaga · Málaga', en: 'University of Málaga · Málaga' },
    when: { es: 'sept 2023 – jul 2027 (previsto)', en: 'Sep 2023 – Jul 2027 (exp.)' },
    concentration: {
      es: ['IA y LLMs', 'Machine learning', 'Criptografía', 'Heurísticas IA', 'Blockchain y sistemas distribuidos'],
      en: ['AI & LLMs', 'Machine Learning', 'Cryptography', 'AI Heuristics', 'Blockchain & Distributed Systems'],
    },
    availability: {
      es: 'Disponible para prácticas a tiempo completo (13–17 semanas) desde mayo/junio/julio 2027.',
      en: 'Available for a 13–17 week full-time internship from May/June/July 2027.',
    },
  },
  entries: [
    {
      type: 'competition',
      areas: ['blockchain', 'security'],
      badge: { es: 'Top 25 / 140', en: 'Top 25 / 140' },
      when: { es: 'sept 2026', en: 'Sep 2026' },
      title: 'Blockchain for Good Hackathon',
      subtitle: 'Proof of Aid Platform',
      tools: 'Solidity, EIP-712, Merkle Trees',
      summary: {
        es: 'Seleccionado entre los 25 mejores de 140 candidatos en un sprint de 30 horas para construir una plataforma humanitaria descentralizada. Implementé escrow automático en ETH, firmas sin gas EIP-712 y árboles de Merkle para verificar rutas sin exponer coordenadas GPS.',
        en: 'Selected among the Top 25 of 140 candidates in a 30-hour sprint to build a decentralized humanitarian platform. Implemented automated ETH escrow, gasless EIP-712 signatures and Merkle trees to verify delivery routes without exposing GPS coordinates.',
      },
      bullets: {
        es: [
          'Seleccionado entre los 25 mejores de 140 candidatos en un sprint de 30 horas para construir una plataforma humanitaria descentralizada con escrow automático en ETH y clasificación gamificada NFT.',
          'Seguimiento logístico en zonas de conflicto con firmas sin gas EIP-712 y árboles de Merkle para verificar rutas sin exponer coordenadas GPS sensibles.',
        ],
        en: [
          'Selected among the Top 25 of 140 candidates during a 30-hour sprint to engineer a decentralized humanitarian platform with automated ETH escrow pools and an NFT leaderboard.',
          'Secured logistical tracking in conflict zones using EIP-712 gasless signatures and Merkle Trees to verify routes without exposing GPS coordinates.',
        ],
      },
    },
    {
      type: 'course',
      areas: ['ai'],
      badge: { es: 'Certificado', en: 'Certified' },
      verified: true,
      when: { es: 'ago 2026', en: 'Aug 2026' },
      title: 'Prompt Engineering Certification',
      subtitle: 'AWS',
      summary: {
        es: 'Certificación oficial de AWS centrada en diseño estructurado de prompts, control de contexto, evaluación sistemática de salidas y patrones fiables para integrar LLMs en producción.',
        en: 'Official AWS certification focused on structured prompt engineering, context control, systematic output evaluation and reliable patterns for integrating LLMs into production.',
      },
    },
    {
      type: 'competition',
      areas: ['ai'],
      when: { es: 'jul 2026', en: 'Jul 2026' },
      title: 'Mercedes-Benz FinOps Challenge',
      repo: 'https://github.com/agomesc1503/AI-FinOps-Mercedes',
      subtitle: { es: 'Optimización de costes cloud', en: 'Cloud Cost Optimization' },
      tools: 'Python, Pipelines',
      summary: {
        es: 'Pipeline analítico en Python para ingerir y normalizar grandes volúmenes de consumo cloud por servicio y equipo. Combina IA y reglas de negocio para prever desviaciones de gasto, detectar recursos sobredimensionados y priorizar ahorros.',
        en: 'Analytical Python pipeline ingesting and normalizing large cloud consumption datasets by service and team. Combines AI and business rules to forecast spend drift, flag over-provisioned resources and prioritize savings.',
      },
      bullets: {
        es: [
          'Detección de ahorros cloud con un pipeline de ingesta en Python que procesa y normaliza grandes volúmenes de consumo.',
          'Conciliación financiera automatizada con previsión de gasto y alertas de sobredimensionamiento.',
        ],
        en: [
          'Identified cloud savings via a scalable Python data ingestion pipeline normalizing large consumption datasets.',
          'Automated enterprise financial reconciliation with spend forecasting and over-provisioning detection.',
        ],
      },
    },
    {
      type: 'competition',
      areas: ['ai'],
      badge: { es: '4.º / 17', en: '4th / 17' },
      when: { es: 'jul 2026', en: 'Jul 2026' },
      title: 'Cursor Build Night Málaga',
      repo: 'https://github.com/arrozet/cursor-semaphore',
      subtitle: { es: 'Simulación multiagente', en: 'Multi-Agent Simulation' },
      tools: 'Python, NumPy',
      summary: {
        es: '4.º puesto global (18.108 puntos) en 105 minutos coordinando agentes de IA en paralelo para optimizar un controlador multiagente de tráfico en Python y NumPy. Validado con una batería propia de 41 escenarios extremos frente al 80 % de mapas privados.',
        en: '4th place overall (18.108 score) in 105 minutes coordinating parallel AI agents to tune a multi-agent traffic controller in Python and NumPy. Stress-tested against a custom 41-scenario edge-case suite for the 80% sealed maps.',
      },
      bullets: {
        es: [
          '4.º puesto global con estrategias de sincronización multiagente en Python y NumPy para simulaciones discretas de tráfico.',
          'Batería propia de más de 40 escenarios de colisión y momento para validar resiliencia.',
        ],
        en: [
          'Achieved 4th place globally engineering multi-agent synchronization strategies in Python and NumPy.',
          'Built a custom 40+ collision and momentum stress-testing suite to guarantee resilience.',
        ],
      },
    },
    {
      type: 'project',
      areas: ['blockchain'],
      when: { es: 'jun – jul 2026', en: 'Jun – Jul 2026' },
      title: 'IoBuilders Digital Bond Platform',
      repo: 'https://github.com/JavierStark/Project-CantonDaml-IoBuilders-UMA',
      subtitle: { es: 'Liquidación DvP · UMA × IoBuilders', en: 'DvP Settlement · UMA × IoBuilders' },
      tools: 'Go, Canton, Daml, gRPC',
      summary: {
        es: 'Plataforma institucional de bonos tokenizados sobre una red Canton dockerizada de 3 nodos con contratos Daml CIP-056 y API concurrente en Go sobre gRPC. Liquidación DvP sub-segundo con observabilidad (Prometheus, Grafana) y pruebas E2E en Playwright (99,9 % de fiabilidad).',
        en: 'Institutional tokenized bond platform on a 3-node Dockerized Canton network with Daml CIP-056 contracts and a concurrent Go API over gRPC. Sub-second DvP settlement backed by Prometheus/Grafana observability and Playwright E2E tests (99.9% reliability).',
      },
      bullets: {
        es: [
          'Liquidación de bonos tokenizados entre 3 nodos con topología Canton en Docker y contratos Daml CIP-056.',
          'Flujos DvP automatizados con sincronización en menos de un segundo mediante backend concurrente en Go sobre gRPC.',
          '99,9 % de fiabilidad en integración con Prometheus, Grafana y pruebas E2E en Playwright.',
        ],
        en: [
          'Tokenized bond settlement across 3 independent nodes using Dockerized Canton and Daml CIP-056 smart contracts.',
          'Automated DvP workflows with sub-second ledger sync via a concurrent Go REST backend over gRPC.',
          '99.9% integration reliability backed by Prometheus, Grafana and Playwright E2E tests.',
        ],
      },
    },
    {
      type: 'course',
      areas: ['blockchain'],
      badge: { es: 'Completado', en: 'Completed' },
      verified: true,
      when: { es: 'feb – jul 2026', en: 'Feb – Jul 2026' },
      title: { es: 'Curso de Tecnología Blockchain', en: 'Blockchain Technology Course' },
      subtitle: { es: 'Universidad de Málaga', en: 'University of Málaga' },
      summary: {
        es: 'Formación intensiva de seis meses en la Universidad de Málaga sobre arquitectura de sistemas descentralizados, criptografía aplicada, mecanismos de consenso y desarrollo y despliegue seguro de smart contracts.',
        en: 'Six-month intensive course at the University of Málaga covering decentralized system architecture, applied cryptography, consensus protocols and secure smart-contract development and deployment.',
      },
    },
    {
      type: 'course',
      areas: ['ai'],
      badge: { es: 'Certificado', en: 'Certified' },
      verified: true,
      when: { es: 'mar 2026', en: 'Mar 2026' },
      title: 'Google AI Professional Certification',
      subtitle: 'Coursera',
      summary: {
        es: 'Certificación profesional orientada a la aplicación práctica de inteligencia artificial generativa, diseño de flujos de automatización y evaluación crítica de modelos en entornos de trabajo reales.',
        en: 'Professional certification focused on practical generative AI workflows, process automation and critical evaluation of LLM outputs in real-world environments.',
      },
    },
    {
      type: 'competition',
      badge: { es: 'Finalista', en: 'Top Finalist' },
      when: { es: 'mar 2026', en: 'Mar 2026' },
      title: 'Algorithmic Trading Hackathon',
      subtitle: { es: 'Predicción de mercado', en: 'Market Prediction' },
      tools: { es: 'Python, cuantitativo', en: 'Python, Quant' },
      summary: {
        es: 'Finalista destacado desarrollando y optimizando estrategias de trading algorítmico en Python bajo restricciones estrictas de latencia. Modelado cuantitativo sobre datos de mercado en tiempo real para mejorar rentabilidad simulada y reducir el drawdown.',
        en: 'Top Finalist building and tuning algorithmic trading strategies in Python under strict latency constraints. Applied quantitative modeling on live market feeds to improve simulated returns and mitigate drawdowns.',
      },
      bullets: {
        es: [
          'Finalista destacado optimizando scripts de trading algorítmico en Python bajo restricciones estrictas de latencia.',
          'Mayor rentabilidad simulada y menor drawdown procesando datos de mercado en directo.',
        ],
        en: [
          'Top Finalist engineering low-latency algorithmic trading scripts in Python.',
          'Maximized simulated returns and reduced drawdowns on high-throughput live market feeds.',
        ],
      },
    },
    {
      type: 'project',
      when: { es: 'ene 2025 – act.', en: 'Jan 2025 – Present' },
      title: 'SuitoFocus',
      repo: 'https://github.com/Alewuito/SuitoFocus',
      subtitle: { es: 'Deep work y nutrición', en: 'Deep Work & Nutrition' },
      tools: 'JS ES6+, HTML5, Web Audio',
      summary: {
        es: 'Aplicación web modular de productividad, finanzas y nutrición (~14.450 líneas en 22 archivos ES6+ sin frameworks). Integra el modelo metabólico Mifflin-St Jeor con datos BEDCA (OMS), síntesis acústica Web Audio y almacenamiento local-first sin telemetría.',
        en: 'Modular productivity, finance and nutrition web app (~14,450 lines across 22 vanilla ES6+ files with zero frameworks). Integrates the Mifflin-St Jeor metabolic model with BEDCA data, Web Audio synthesis and local-first storage with zero telemetry.',
      },
      bullets: {
        es: [
          'Plataforma modular en ES6+ nativo y HTML5 Drag & Drop con cero dependencias externas.',
          'Planificación nutricional diaria automatizada según referencias OMS con el modelo Mifflin-St Jeor.',
          'Arquitectura LocalStorage sin telemetría externa y síntesis de sonido con Web Audio API.',
        ],
        en: [
          'Zero-dependency modular client platform built in vanilla ES6+ and HTML5 Drag-and-Drop.',
          'Automated daily nutrition planning adhering to WHO benchmarks via Mifflin-St Jeor metabolic models.',
          'Privacy-first LocalStorage architecture with zero egress telemetry and Web Audio synthesis.',
        ],
      },
    },
  ],
  skills: [
    { label: { es: 'IA y LLMs', en: 'AI & LLMs' }, items: ['Ollama', 'DeepSeek', 'Claude', 'Codex', 'Gemini', 'Cursor', 'MediaPipe Pose'] },
    { label: { es: 'Lenguajes', en: 'Languages' }, items: ['Python', 'Go', 'Solidity', 'TypeScript', 'SQL', 'Java', 'C/C++'] },
    {
      label: { es: 'Frameworks y herramientas', en: 'Frameworks / Tools' },
      items: ['Canton', 'Docker', 'Kubernetes', 'Kafka', 'PostgreSQL', 'gRPC', 'Prometheus', 'Git'],
    },
  ],
}

export const awards = [
  {
    rank: { es: '4.º / 17', en: '4th / 17' },
    title: 'Cursor Build Night Málaga',
    detail: { es: 'Simulación multiagente', en: 'Multi-Agent Simulation' },
    when: { es: 'jul 2026', en: 'Jul 2026' },
  },
  {
    rank: { es: 'Top 25 / 140', en: 'Top 25 / 140' },
    title: 'Blockchain for Good',
    detail: 'Proof of Aid Platform',
    when: { es: 'sept 2026', en: 'Sep 2026' },
  },
  {
    rank: { es: 'Finalista', en: 'Top Finalist' },
    title: 'Algorithmic Trading Hackathon',
    detail: { es: 'Predicción de mercado', en: 'Market Prediction' },
    when: { es: 'mar 2026', en: 'Mar 2026' },
  },
]

export const languages = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'Profesional completo', en: 'Full professional' } },
  { name: { es: 'Francés', en: 'French' }, level: { es: 'Básico', en: 'Basic' } },
]

export const ui = {
  es: {
    skip: 'Saltar a la ruta',
    nav: {
      label: 'Navegación principal',
      home: 'Inicio',
      route: 'La ruta',
      gear: 'Mochila',
      about: 'Sobre mí',
      cv: 'Trayectoria',
      contact: 'Contacto',
      langSwitch: 'Switch to English',
      toLight: 'Cambiar a modo claro',
      toDark: 'Cambiar a modo oscuro',
    },
    hero: { cta: 'Empezar la subida', focusLabel: 'Áreas de especialización' },
    route: {
      eyebrow: 'La ruta',
      title: 'La ruta',
      lead: '6 proyectos reales de campo base a la cumbre. La altitud mide el reto y hasta dónde quiero llevarlo.',
      hint: 'Baja para subir',
      tapHint: 'Toca un campo del mapa o usa las flechas',
      code: 'Ver código',
      demo: 'Demo',
      role: 'Rol',
      grade: 'Dificultad',
      scale: 'Escala de altitud',
      goTo: 'Ir a',
      summitWord: 'CUMBRE',
      detail: 'Por dentro',
      whatsNext: 'Próximo paso',
      private: 'Repositorio privado',
      soon: 'Próximamente',
      team: 'En equipo',
      repo: 'Repositorio',
      more: 'Ver más',
      less: 'Ver menos',
      prev: 'Campo anterior',
      next: 'Campo siguiente',
      privateHint: 'El repositorio aún es privado: puede que el enlace no se abra todavía.',
    },
    grades: {
      F: 'Fácil',
      PD: 'Poco difícil',
      AD: 'Algo difícil',
      D: 'Difícil',
      TD: 'Muy difícil',
      ED: 'Extremadamente difícil',
    },
    gear: {
      eyebrow: 'Mochila',
      title: 'La mochila',
      lead: 'Lo que cargo en cada subida. Pasa el cursor o pulsa una altitud del mapa (o cualquier tecnología) para cruzar ambos.',
      hint: 'Pasa el cursor o pulsa un círculo de altitud en el mapa, o una tecnología.',
      unused: 'aún no ha salido en los campos de esta ruta.',
      usedCount: 'tecnologías de la mochila usadas en este campo.',
      clear: 'Limpiar',
      map: 'Mapa interactivo de la ruta con las altitudes de cada campo',
      onRoute: 'usada en la ruta',
      allGroups: 'Todo',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Sobre mí',
      interests: 'Intereses',
      focusTitle: 'Tres frentes principales',
    },
    cv: {
      eyebrow: 'Trayectoria',
      title: 'Trayectoria y premios',
      lead: 'Formación, hackathons, proyectos y certificaciones en un vistazo.',
      education: 'Formación y disponibilidad',
      concentration: 'Especialidad',
      availability: 'Disponibilidad',
      skills: 'Habilidades',
      timeline: 'Historial completo',
      all: 'Todo',
      types: { project: 'Proyecto', competition: 'Hackathon', course: 'Certificación' },
      filterLabel: 'Filtrar trayectoria',
      show: 'Más detalle',
      hide: 'Ocultar',
    },
    awards: { eyebrow: 'Premios', title: 'Premios en hackathons' },
    languages: { eyebrow: 'Idiomas', title: 'Idiomas' },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Subimos juntos?',
      lead: 'Si buscas a alguien para tu equipo, un hackathon o unas prácticas, escríbeme.',
      copy: 'Copiar email',
      copied: 'Copiado',
      back: 'Volver arriba',
    },
    footer: 'Cumbre: 3.479 m (Mulhacén).',
  },
  en: {
    skip: 'Skip to the route',
    nav: {
      label: 'Main navigation',
      home: 'Home',
      route: 'The route',
      gear: 'Backpack',
      about: 'About',
      cv: 'Track record',
      contact: 'Contact',
      langSwitch: 'Cambiar a español',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
    },
    hero: { cta: 'Start the climb', focusLabel: 'Focus areas' },
    route: {
      eyebrow: 'The route',
      title: 'The route',
      lead: '6 real projects from base camp to the summit. Altitude reflects the challenge and ambition.',
      hint: 'Scroll down to climb',
      tapHint: 'Tap any camp on the map or use the arrows',
      code: 'View code',
      demo: 'Demo',
      role: 'Role',
      grade: 'Difficulty',
      scale: 'Altitude scale',
      goTo: 'Go to',
      summitWord: 'SUMMIT',
      detail: 'Under the hood',
      whatsNext: 'Next step',
      private: 'Private repository',
      soon: 'Coming soon',
      team: 'Team repo',
      repo: 'Repository',
      more: 'Details',
      less: 'Less',
      prev: 'Previous camp',
      next: 'Next camp',
      privateHint: 'The repository is still private, so the link may not open yet.',
    },
    grades: {
      F: 'Easy',
      PD: 'Not very difficult',
      AD: 'Fairly difficult',
      D: 'Difficult',
      TD: 'Very difficult',
      ED: 'Extremely difficult',
    },
    gear: {
      eyebrow: 'Backpack',
      title: 'The backpack',
      lead: 'What I carry on every climb. Hover or click any altitude dot on the map (or any tech) to cross-highlight.',
      hint: 'Hover or click an altitude dot on the map, or any technology.',
      unused: 'has not appeared on this route yet.',
      usedCount: 'backpack technologies used at this camp.',
      clear: 'Clear',
      map: 'Interactive route map with camp altitudes',
      onRoute: 'used on the route',
      allGroups: 'All',
    },
    about: {
      eyebrow: 'About',
      title: 'About me',
      interests: 'Interests',
      focusTitle: 'Three main fronts',
    },
    cv: {
      eyebrow: 'Track record',
      title: 'Track record & awards',
      lead: 'Education, hackathons, projects and certifications at a glance.',
      education: 'Education & availability',
      concentration: 'Concentration',
      availability: 'Availability',
      skills: 'Skills',
      timeline: 'Full timeline',
      all: 'All',
      types: { project: 'Project', competition: 'Hackathon', course: 'Certification' },
      filterLabel: 'Filter timeline',
      show: 'More detail',
      hide: 'Hide',
    },
    awards: { eyebrow: 'Awards', title: 'Hackathon awards' },
    languages: { eyebrow: 'Languages', title: 'Languages' },
    contact: {
      eyebrow: 'Contact',
      title: 'Shall we climb together?',
      lead: 'Looking for someone for your team, a hackathon or an internship? Drop me a line.',
      copy: 'Copy email',
      copied: 'Copied',
      back: 'Back to top',
    },
    footer: 'Summit: 3,479 m (Mulhacén).',
  },
}
