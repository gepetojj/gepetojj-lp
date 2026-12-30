import type { Translations } from "../types";

const es: Translations = {
	meta: {
		title: "João Nobre · Ingeniero de software, productos de IA",
		description:
			"Ingeniero de software que construye productos de IA en producción: agentes de ventas con LLM para WhatsApp, Instagram y voz, RAG, MCP y TypeScript.",
		shortDescription:
			"Ingeniero de software que construye productos de IA que funcionan en producción.",
		jobTitle: "Ingeniero de software, productos de IA",
		keywords: [
			"João Nobre",
			"gepetojj",
			"ingeniero de software",
			"agentes de IA",
			"IA conversacional",
			"LLMs",
			"RAG",
			"Model Context Protocol",
			"TypeScript",
			"Node.js",
			"PostgreSQL",
		],
		ogImageAlt:
			"João Nobre (gepetojj), ingeniero de software, productos de IA",
	},
	nav: {
		about: "Sobre mí",
		stack: "Stack",
		work: "Proyectos",
		openSource: "Open source",
		contact: "Contacto",
		cta: "Hablemos",
		localeSwitcher: "Idioma",
	},
	hero: {
		name: "João Nobre",
		alias: "conocido como",
		lead: "Ingeniero de software, productos de IA. Construyo productos de IA que funcionan en producción.",
		ctaWork: "Ver proyectos",
		portraitAlt: "Retrato de João Nobre",
	},
	about: {
		title: "La IA real es más arquitectura que prompt.",
		paragraphs: [
			"Empecé a programar a los 12. En 2024, cuando los agentes aún nacían de los chatbots de flujo, empecé a construir <strong>agentes de ventas para WhatsApp, Instagram y llamadas</strong>, y aprendí a sacar el máximo de modelos pequeños con contexto, herramientas y guardrails.",
			"Ese trabajo se convirtió en Spark. Entré en <strong>Link Soluções</strong> como ingeniero full stack, construí su primera versión y hoy soy socio y lidero la ingeniería. Me importa lo que pasa después del deploy: observabilidad, tracing, seguridad y costo.",
		],
		figures: [
			{
				value: "1.500+",
				label: "leads al día atendidos por el agente de Spark",
			},
			{ value: "~2 años", label: "con agentes de IA en producción" },
			{
				value: "500+",
				label: "usuarios simultáneos en el lanzamiento de Comentta",
			},
			{
				value: "8 años",
				label: "programando, 5 de ellos profesionalmente",
			},
		],
		nowTitle: "Ahora",
		now: "Profundizando en fine-tuning de modelos de lenguaje, con un artículo científico en mente. A largo plazo: investigación en IA y robótica, donde se encuentran la electrónica, FERCEN y LS Labs.",
	},
	pillars: {
		title: "Cómo trabajo.",
		subtitle: "Cuatro hábitos detrás de cada producto de esta página.",
		items: [
			{
				title: "De punta a punta",
				description:
					"Del modelo de datos y las queries al agente, el deploy y las pruebas.",
			},
			{
				title: "Producción primero",
				description:
					"Guardrails, tracing y observabilidad en cada agente. Costo y latencia también son producto.",
			},
			{
				title: "IA como arquitectura",
				description:
					"Contexto, herramientas (function calling, MCP) y recuperación en lugar de prompts gigantes.",
			},
			{
				title: "Liderar construyendo",
				description:
					"Defino la dirección técnica en Link y lidero un equipo de estudiantes en Starti, sin dejar de escribir código.",
			},
		],
	},
	stack: {
		title: "Stack",
		subtitle: "IA primero, el resto a su servicio.",
		rows: [
			{
				area: "IA",
				tools: "Agentes con LLM, RAG, function calling, MCP, guardrails, tracing de agentes, IA de voz, Ollama",
			},
			{
				area: "Lenguajes",
				tools: "TypeScript, JavaScript, Python, Go, Java, SQL",
			},
			{
				area: "Backend",
				tools: "Node.js, NestJS, APIs REST, webhooks, microservicios, Spring Boot",
			},
			{
				area: "Front y mobile",
				tools: "React, Next.js, Tailwind CSS, React Native, Expo",
			},
			{
				area: "Datos e infra",
				tools: "PostgreSQL, Docker, AWS, GCP, Cloudflare, Linux, CI/CD, OpenTelemetry",
			},
			{ area: "También", tools: "Electron, Tauri, ESP32, C, C++" },
		],
	},
	work: {
		title: "Proyectos destacados",
		subtitle:
			"Productos de IA que creé, construí o lidero, del primer commit a producción.",
		visitLive: "Visitar sitio",
		projects: [
			{
				href: "https://crmspark.com.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Lo creé y lo lidero",
				name: "Spark",
				description:
					"CRM con agente de IA de ventas para WhatsApp e Instagram. Construí la primera versión para el primer cliente, Don Diego: integraciones y un agente de ventas con RAG sobre un catálogo grande. Después vinieron guardrails y tracing en cada agente, agentes de voz, un servidor MCP y el SDK oficial en TypeScript.",
				tags: [
					"TypeScript",
					"NestJS",
					"PostgreSQL",
					"LLMs",
					"RAG",
					"MCP",
				],
				domain: "crmspark.com.br",
				accent: "#8b6cf7",
				highlight: "1.500+ leads al día",
			},
			{
				href: "https://comentta.com.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Lo construí y lancé",
				name: "Comentta",
				description:
					"Un agente de IA que lleva el Instagram de la marca: responde comentarios, DMs, stories y lives con su voz, sin diagramas ni código, y pide aprobación antes de acciones sensibles.",
				tags: ["Agentes de IA", "Instagram", "Observabilidad"],
				domain: "comentta.com.br",
				accent: "#3b82f6",
				highlight: "500+ usuarios simultáneos al lanzar",
			},
			{
				href: "https://disppa.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Lo concebí y construí",
				name: "Disppa",
				description:
					"La API oficial de WhatsApp para desarrolladores: webhooks, plantillas y sandbox en minutos, logs con búsqueda y documentación escrita para devs y para agentes de IA (MCP).",
				tags: ["WhatsApp API", "Webhooks", "MCP"],
				domain: "disppa.com",
				accent: "#6d5efc",
				highlight: "Lanzado en julio de 2026",
			},
			{
				href: "https://triglit.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Lo concebí y construí",
				name: "Triglit",
				description:
					"Automatización embebida white-label para SaaS: SDK generado desde la spec OpenAPI, editor visual, multi-tenancy y observabilidad.",
				tags: [
					"Automatización",
					"SDK",
					"OpenAPI",
					"Stainless",
					"Mintlify",
				],
				domain: "triglit.com",
				accent: "#38bdf8",
				highlight: "Lanzado en mayo de 2026",
			},
			{
				href: "https://fercen.ifal.edu.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Investigación, desde 2022",
				name: "FERCEN",
				description:
					"Investigación de grado que se convirtió en la plataforma oficial de energía y sostenibilidad del IFAL: OCR de facturas y pronósticos de 3 meses por campus, validados con backtesting de MAPE. Seleccionado para el 10.º Premio Buenas Prácticas de Sostenibilidad del Ministerio de Medio Ambiente de Brasil (2024).",
				tags: ["TypeScript", "OCR", "Series temporales"],
				domain: "fercen.ifal.edu.br",
				accent: "#d6ff3f",
				highlight: "Plataforma oficial del IFAL",
			},
			{
				href: "https://lslabs.gepetojj.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Proyecto personal",
				name: "LS Labs",
				description:
					"Simulador nativo de macOS para circuitos, firmware y radio, con motor propio en Rust: análisis tipo SPICE validado contra ngspice, emulación AVR con precisión de ciclo y modelado de radio 433 MHz.",
				tags: ["Rust", "macOS", "SPICE", "AVR"],
				domain: "lslabs.gepetojj.com",
				accent: "#fb923c",
				highlight: "Motor de simulación propio",
			},
			{
				href: "https://umo.lnksl.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Proyecto personal",
				name: "umo",
				description:
					"Graba la reunión, o entra en ella por Google Meet, la transcribe, destaca lo que se decidió y responde preguntas sobre lo que se dijo. Producto de Link.",
				tags: ["Reuniones", "Agentes de IA"],
				domain: "umo.lnksl.com",
				accent: "#38bdf8",
				highlight: "Un bot en tus reuniones",
			},
			{
				// private repository: no public link
				tag: "Proyecto personal",
				name: "DocMax",
				description:
					"Conversa con los documentos de la empresa. Un agente RAG en LangGraph reescribe la pregunta, combina búsqueda vectorial y BM25 e indica las fuentes de la respuesta. Cada empresa tiene su propia base de vectores.",
				tags: ["RAG", "LangGraph", "Qdrant", "Multi-tenant"],
				accent: "#f59e0b",
				highlight: "RAG para empresas, en 2024",
			},
		],
		moreTitle: "Más productos de Link",
		more: [
			{
				name: "SC Finance",
				href: "https://scfinance.linksolucoesbr.com/?utm_source=gepetojj.com&utm_medium=referral",
			},
			{
				name: "RifaSimples",
				href: "https://rifasimples.com.br/?utm_source=gepetojj.com&utm_medium=referral",
			},
		],
		othersTitle: "Otros proyectos",
		others: [
			{
				name: "Capi Legal",
				href: "https://capi.legal/?utm_source=gepetojj.com&utm_medium=referral",
			},
		],
	},
	openSource: {
		title: "Open source",
		subtitle: "Código que acompaña a los productos.",
		repos: [
			{
				href: "https://github.com/gepetojj/motion-kit",
				name: "motion-kit",
				site: {
					href: "https://motionkit.gepetojj.com/?utm_source=gepetojj.com&utm_medium=referral",
					label: "motionkit.gepetojj.com",
				},
				description:
					"Skill para agentes de código que crea videos de motion graphics en Remotion, del brief al archivo final.",
				lang: "TypeScript",
				langColor: "#3178c6",
			},
			{
				href: "https://www.npmjs.com/package/sparkcrm",
				name: "sparkcrm",
				description:
					"SDK oficial en TypeScript de la API de Spark CRM.",
				lang: "TypeScript",
				langColor: "#3178c6",
				npm: true,
			},
			{
				href: "https://www.npmjs.com/package/@cosmixclub/crypto",
				name: "@cosmixclub/crypto",
				description:
					"Cifrado de strings y objetos con AES-256-GCM, derivación de claves con Argon2 y hashing.",
				lang: "TypeScript",
				langColor: "#3178c6",
				npm: true,
			},
			{
				href: "https://github.com/gepetojj/lite-deploy-helper",
				name: "lite-deploy-helper",
				description:
					"Cada actualización de código sale a producción en minutos, sin deploys manuales.",
				lang: "Go",
				langColor: "#00add8",
			},
			{
				href: "https://github.com/gepetojj/shelf",
				name: "shelf",
				description:
					"Biblioteca digital para lectura académica, con lector de PDF propio, anotaciones y comentarios.",
				lang: "TypeScript",
				langColor: "#3178c6",
			},
			{
				href: "https://github.com/gepetojj/carrinho-wireless",
				name: "carrinho-wireless",
				description:
					"IoT y gamificación para manejar a distancia un auto con hardware propio.",
				lang: "C++",
				langColor: "#f34b7d",
			},
		],
		githubCta: "Perfil de GitHub",
	},
	blog: {
		nav: "Blog",
		title: "Blog",
		description:
			"Textos de João Nobre sobre proyectos, inteligencia artificial, electrónica y lo que más le llame la atención.",
		latest: "Del blog",
		all: "Todos los textos",
		minutes: (n) => `${n} min de lectura`,
		updated: "Actualizado el",
		inLanguage: {
			"pt-br": "en portugués",
			en: "en inglés",
			es: "en español",
		},
		project: "El proyecto de este texto",
		related: "Otros textos",
		note: "Nota",
		draft: "Borrador",
	},
	contact: {
		title: "Hablemos.",
		subtitle:
			"¿Construyes un producto de IA o haces crecer un equipo de ingeniería? Me gustaría saberlo.",
	},
	ui: {
		skip: "Saltar al contenido",
		copy: "Copiar correo",
		copied: "Correo copiado",
		location: "Alagoas, Brasil",
		indexTitle: "Todos los proyectos",
		colArea: "Área",
		colTools: "Herramientas",
	},
	footer: {
		copyright: "© 2026 João Nobre (gepetojj)",
		backToTop: "Volver arriba",
	},
};

export default es;
