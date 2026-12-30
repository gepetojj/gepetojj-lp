import type { Translations } from "../types";

const en: Translations = {
	meta: {
		title: "João Nobre · Software Engineer, AI Products",
		description:
			"Software engineer building AI products in production: LLM sales agents for WhatsApp, Instagram and voice, RAG, MCP and TypeScript. Based in Brazil.",
		shortDescription:
			"Software engineer building AI products that run in production.",
		jobTitle: "Software Engineer, AI Products",
		keywords: [
			"João Nobre",
			"gepetojj",
			"software engineer",
			"AI agents",
			"conversational AI",
			"LLMs",
			"RAG",
			"Model Context Protocol",
			"TypeScript",
			"Node.js",
			"PostgreSQL",
		],
		ogImageAlt: "João Nobre (gepetojj), Software Engineer, AI Products",
	},
	nav: {
		about: "About",
		stack: "Stack",
		work: "Work",
		openSource: "Open source",
		contact: "Contact",
		cta: "Let's talk",
		localeSwitcher: "Language",
	},
	hero: {
		name: "João Nobre",
		alias: "known as",
		lead: "Software engineer, AI products. I build AI products that run in production.",
		ctaWork: "See my work",
		portraitAlt: "Portrait of João Nobre",
	},
	about: {
		title: "Real-world AI is more architecture than prompting.",
		paragraphs: [
			"I started writing code at 12. In 2024, while agents were still growing out of flow-based chatbots, I started building <strong>sales agents for WhatsApp, Instagram and phone calls</strong>, and learned to get the most out of small models with context, tools and guardrails.",
			"That work became Spark. I joined <strong>Link Soluções</strong> as a full-stack engineer, built its first version, and became a partner leading engineering. I care about what happens after deploy: observability, tracing, security and cost.",
		],
		figures: [
			{
				value: "1,500+",
				label: "leads a day handled by Spark's AI agent",
			},
			{ value: "~2 years", label: "running AI agents in production" },
			{ value: "500+", label: "concurrent users at Comentta's launch" },
			{
				value: "8 years",
				label: "writing code, 5 of them professionally",
			},
		],
		nowTitle: "Now",
		now: "Going deeper into LLM fine-tuning, with a research paper in mind. Longer term: AI research and robotics, where electronics, FERCEN and LS Labs meet.",
	},
	pillars: {
		title: "How I work.",
		subtitle: "Four habits behind every product on this page.",
		items: [
			{
				title: "End to end",
				description:
					"From the data model and queries to the agent, the deploy and the tests.",
			},
			{
				title: "Production first",
				description:
					"Guardrails, tracing and observability on every agent. Cost and latency are features.",
			},
			{
				title: "AI as architecture",
				description:
					"Context, tools (function calling, MCP) and retrieval over giant prompts.",
			},
			{
				title: "Lead by building",
				description:
					"I set technical direction at Link and lead a student team at Starti, while still writing code.",
			},
		],
	},
	stack: {
		title: "Stack",
		subtitle: "AI first, the rest in service of it.",
		rows: [
			{
				area: "AI",
				tools: "LLM agents, RAG, function calling, MCP, guardrails, agent tracing, voice AI, Ollama",
			},
			{
				area: "Languages",
				tools: "TypeScript, JavaScript, Python, Go, Java, SQL",
			},
			{
				area: "Backend",
				tools: "Node.js, NestJS, REST APIs, webhooks, microservices, Spring Boot",
			},
			{
				area: "Frontend & mobile",
				tools: "React, Next.js, Tailwind CSS, React Native, Expo",
			},
			{
				area: "Data & infra",
				tools: "PostgreSQL, Docker, AWS, GCP, Cloudflare, Linux, CI/CD, OpenTelemetry",
			},
			{ area: "Also", tools: "Electron, Tauri, ESP32, C, C++" },
		],
	},
	work: {
		title: "Selected work",
		subtitle:
			"AI products I created, built or lead, from the first commit to production.",
		visitLive: "Visit site",
		projects: [
			{
				href: "https://crmspark.com.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Created it, lead it",
				name: "Spark",
				description:
					"AI sales agent CRM for WhatsApp and Instagram. I built the first version for our first customer, Don Diego: integrations, and a sales agent with RAG over a large catalog. Since then: guardrails and tracing on every agent, voice agents, an MCP server and the official TypeScript SDK.",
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
				highlight: "1,500+ leads a day",
			},
			{
				href: "https://comentta.com.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Built and launched",
				name: "Comentta",
				description:
					"An AI agent that runs a brand's Instagram: it replies to comments, DMs, stories and lives in the brand's voice, with no flowcharts or code, and asks before sensitive actions.",
				tags: ["AI agents", "Instagram", "Observability"],
				domain: "comentta.com.br",
				accent: "#3b82f6",
				highlight: "500+ concurrent users at launch",
			},
			{
				href: "https://disppa.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Conceived and built",
				name: "Disppa",
				description:
					"The official WhatsApp API for developers: webhooks, templates and a sandbox in minutes, searchable logs and docs written for developers and for AI agents (MCP).",
				tags: ["WhatsApp API", "Webhooks", "MCP"],
				domain: "disppa.com",
				accent: "#6d5efc",
				highlight: "Launched July 2026",
			},
			{
				href: "https://triglit.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Conceived and built",
				name: "Triglit",
				description:
					"White-label embedded automation for SaaS: an SDK generated from the OpenAPI spec, a visual editor, multi-tenancy and observability.",
				tags: ["Automation", "SDK", "OpenAPI", "Stainless", "Mintlify"],
				domain: "triglit.com",
				accent: "#38bdf8",
				highlight: "Launched May 2026",
			},
			{
				href: "https://fercen.ifal.edu.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Research, since 2022",
				name: "FERCEN",
				description:
					"Undergraduate research that became IFAL's official energy and sustainability platform: OCR on utility bills and 3-month forecasts per campus, validated by MAPE backtesting. Selected for the 10th Best Sustainability Practices Award, Brazil's Ministry of the Environment (2024).",
				tags: ["TypeScript", "OCR", "Time series"],
				domain: "fercen.ifal.edu.br",
				accent: "#d6ff3f",
				highlight: "An official IFAL platform",
			},
			{
				href: "https://lslabs.gepetojj.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Side project",
				name: "LS Labs",
				description:
					"A native macOS simulator for circuits, firmware and radio, on its own Rust engine: SPICE-class analysis validated against ngspice, cycle-accurate AVR emulation and 433 MHz radio modeling.",
				tags: ["Rust", "macOS", "SPICE", "AVR"],
				domain: "lslabs.gepetojj.com",
				accent: "#fb923c",
				highlight: "Its own simulation engine",
			},
			{
				href: "https://umo.lnksl.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Side project",
				name: "umo",
				description:
					"Records a meeting, or joins it on Google Meet, then transcribes it, highlights what was decided and answers questions about what was said. Built as a Link product.",
				tags: ["Meetings", "AI agents"],
				domain: "umo.lnksl.com",
				accent: "#38bdf8",
				highlight: "A bot in your meetings",
			},
			{
				// private repository: no public link
				tag: "Side project",
				name: "DocMax",
				description:
					"A chat with a company's documents. A RAG agent in LangGraph rewrites the question, combines vector search with BM25 and names the sources behind the answer. Each company has its own vector store.",
				tags: ["RAG", "LangGraph", "Qdrant", "Multi-tenant"],
				accent: "#f59e0b",
				highlight: "RAG for companies, in 2024",
			},
		],
		moreTitle: "More shipped at Link",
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
		othersTitle: "Other projects",
		others: [
			{
				name: "Capi Legal",
				href: "https://capi.legal/?utm_source=gepetojj.com&utm_medium=referral",
			},
		],
	},
	openSource: {
		title: "Open source",
		subtitle: "Code that ships with the products.",
		repos: [
			{
				href: "https://github.com/gepetojj/motion-kit",
				name: "motion-kit",
				site: {
					href: "https://motionkit.gepetojj.com/en/?utm_source=gepetojj.com&utm_medium=referral",
					label: "motionkit.gepetojj.com",
				},
				description:
					"Skill for coding agents that makes motion graphics films in Remotion, from the brief to the finished file.",
				lang: "TypeScript",
				langColor: "#3178c6",
			},
			{
				href: "https://www.npmjs.com/package/sparkcrm",
				name: "sparkcrm",
				description: "Official TypeScript SDK for the Spark CRM API.",
				lang: "TypeScript",
				langColor: "#3178c6",
				npm: true,
			},
			{
				href: "https://www.npmjs.com/package/@cosmixclub/crypto",
				name: "@cosmixclub/crypto",
				description:
					"String and object encryption with AES-256-GCM, Argon2 key derivation and hashing.",
				lang: "TypeScript",
				langColor: "#3178c6",
				npm: true,
			},
			{
				href: "https://github.com/gepetojj/lite-deploy-helper",
				name: "lite-deploy-helper",
				description:
					"Every code update goes live in minutes, with no manual deploys.",
				lang: "Go",
				langColor: "#00add8",
			},
			{
				href: "https://github.com/gepetojj/shelf",
				name: "shelf",
				description:
					"Digital library for academic reading, with its own PDF reader, annotations and comments.",
				lang: "TypeScript",
				langColor: "#3178c6",
			},
			{
				href: "https://github.com/gepetojj/carrinho-wireless",
				name: "carrinho-wireless",
				description:
					"IoT and gamification to remotely drive a car built on custom hardware.",
				lang: "C++",
				langColor: "#f34b7d",
			},
		],
		githubCta: "GitHub profile",
	},
	blog: {
		nav: "Blog",
		title: "Blog",
		description:
			"Posts by João Nobre on projects, artificial intelligence, electronics and anything else worth a closer look.",
		latest: "From the blog",
		all: "All posts",
		minutes: (n) => `${n} min read`,
		updated: "Updated",
		inLanguage: {
			"pt-br": "in Portuguese",
			en: "in English",
			es: "in Spanish",
		},
		project: "The project in this post",
		related: "Other posts",
		note: "Note",
		draft: "Draft",
	},
	contact: {
		title: "Let's talk.",
		subtitle:
			"Building an AI product or growing an engineering team? I'd like to hear about it.",
	},
	ui: {
		skip: "Skip to content",
		copy: "Copy email",
		copied: "Email copied",
		location: "Alagoas, Brazil",
		indexTitle: "Every project",
		colArea: "Area",
		colTools: "Tools",
	},
	footer: {
		copyright: "© 2026 João Nobre (gepetojj)",
		backToTop: "Back to top",
	},
};

export default en;
