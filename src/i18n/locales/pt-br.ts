import type { Translations } from "../types";

const ptBr: Translations = {
	meta: {
		title: "João Nobre · CTO, produtos de IA e agentes de vendas",
		description:
			"CTO e sócio da Link Soluções. Construo produtos de IA em produção: agentes de vendas no WhatsApp, Instagram e voz, com RAG, MCP e TypeScript.",
		shortDescription:
			"CTO e sócio da Link Soluções. Construo e opero produtos de IA que dão resultado.",
		jobTitle: "CTO e sócio da Link Soluções",
		keywords: [
			"João Nobre",
			"gepetojj",
			"CTO",
			"agentes de IA",
			"IA conversacional",
			"LLMs",
			"RAG",
			"Model Context Protocol",
			"TypeScript",
			"Node.js",
			"PostgreSQL",
		],
		ogImageAlt: "João Nobre (gepetojj), CTO e sócio da Link Soluções",
	},
	nav: {
		about: "Sobre",
		stack: "Stack",
		work: "Projetos",
		openSource: "Open source",
		contact: "Contato",
		cta: "Falar comigo",
		localeSwitcher: "Idioma",
	},
	hero: {
		name: "João Nobre",
		alias: "conhecido como",
		lead: "CTO e sócio da Link Soluções. Construo e opero produtos de IA que dão resultado.",
		ctaWork: "Ver projetos",
		portraitAlt: "Retrato de João Nobre",
	},
	about: {
		title: "IA de verdade é mais arquitetura do que prompt.",
		paragraphs: [
			"Comecei a programar aos 12. Em 2024, quando os agentes ainda nasciam dos chatbots de fluxo, comecei a construir <strong>agentes de vendas para WhatsApp, Instagram e ligações</strong>, e aprendi a tirar o máximo de modelos pequenos com contexto, ferramentas e guardrails.",
			"Esse trabalho virou o Spark. Entrei na <strong>Link Soluções</strong> como desenvolvedor full stack, fiz a primeira versão e hoje sou sócio e CTO. Gosto do que vem depois do deploy: observabilidade, tracing, segurança e custo.",
		],
		figures: [
			{
				value: "1,5 mil+",
				label: "leads por dia atendidos pelo agente do Spark",
			},
			{ value: "~2 anos", label: "de agentes de IA em produção" },
			{
				value: "500+",
				label: "usuários simultâneos no lançamento do Comentta",
			},
			{
				value: "8 anos",
				label: "programando, 5 deles profissionalmente",
			},
		],
		nowTitle: "Agora",
		now: "Me aprofundando em fine-tuning de modelos de linguagem, com um artigo científico em vista. No longo prazo: pesquisa em IA e robótica, onde a eletrônica, o FERCEN e o LS Labs se encontram.",
	},
	pillars: {
		title: "Como eu trabalho.",
		subtitle: "Quatro hábitos por trás de cada produto desta página.",
		items: [
			{
				title: "Ponta a ponta",
				description:
					"Do modelo de dados e das queries ao agente, ao deploy e aos testes.",
			},
			{
				title: "Produção primeiro",
				description:
					"Guardrails, tracing e observabilidade em todo agente. Custo e latência também são produto.",
			},
			{
				title: "IA como arquitetura",
				description:
					"Contexto, ferramentas (function calling, MCP) e recuperação no lugar de prompts gigantes.",
			},
			{
				title: "Liderar construindo",
				description:
					"Defino a direção técnica na Link e lidero um time de estudantes na Starti, sem parar de escrever código.",
			},
		],
	},
	stack: {
		title: "Stack",
		subtitle: "IA primeiro, o resto a serviço dela.",
		rows: [
			{
				area: "IA",
				tools: "Agentes com LLM, RAG, function calling, MCP, guardrails, tracing de agentes, IA de voz, Ollama",
			},
			{
				area: "Linguagens",
				tools: "TypeScript, JavaScript, Python, Go, Java, SQL",
			},
			{
				area: "Backend",
				tools: "Node.js, NestJS, APIs REST, webhooks, microsserviços, Spring Boot",
			},
			{
				area: "Front e mobile",
				tools: "React, Next.js, Tailwind CSS, React Native, Expo",
			},
			{
				area: "Dados e infra",
				tools: "PostgreSQL, Docker, AWS, GCP, Cloudflare, Linux, CI/CD, OpenTelemetry",
			},
			{ area: "Também", tools: "Electron, Tauri, ESP32, C, C++" },
		],
	},
	work: {
		title: "Projetos em destaque",
		subtitle:
			"Produtos de IA que criei, construí ou lidero, do primeiro commit à produção.",
		visitLive: "Visitar site",
		projects: [
			{
				href: "https://crmspark.com.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Criei e lidero",
				name: "Spark",
				description:
					"CRM com agente de IA de vendas para WhatsApp e Instagram. Fiz a primeira versão para o primeiro cliente, a Don Diego: integrações e um agente de vendas com RAG sobre um catálogo grande. Depois vieram guardrails e tracing em todo agente, agentes de voz, um servidor MCP e o SDK oficial em TypeScript.",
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
				highlight: "1,5 mil+ leads por dia",
			},
			{
				href: "https://comentta.com.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Construí e lancei",
				name: "Comentta",
				description:
					"Um agente de IA que conduz o Instagram da marca: responde comentários, DMs, stories e lives no tom dela, sem fluxograma nem código, e pede aprovação antes de ações sensíveis.",
				tags: ["Agentes de IA", "Instagram", "Observabilidade"],
				domain: "comentta.com.br",
				accent: "#3b82f6",
				highlight: "500+ usuários simultâneos no lançamento",
			},
			{
				href: "https://disppa.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Concebi e construí",
				name: "Disppa",
				description:
					"A API oficial do WhatsApp para desenvolvedores: webhooks, templates e sandbox em minutos, logs pesquisáveis e documentação escrita para devs e para agentes de IA (MCP).",
				tags: ["WhatsApp API", "Webhooks", "MCP"],
				domain: "disppa.com",
				accent: "#6d5efc",
				highlight: "Lançado em julho de 2026",
			},
			{
				href: "https://triglit.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Concebi e construí",
				name: "Triglit",
				description:
					"Automação embarcada white-label para SaaS: SDK gerado da spec OpenAPI, editor visual, multi-tenancy e observabilidade.",
				tags: ["Automação", "SDK", "OpenAPI", "Stainless", "Mintlify"],
				domain: "triglit.com",
				accent: "#38bdf8",
				highlight: "Lançado em maio de 2026",
			},
			{
				href: "https://fercen.ifal.edu.br/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Pesquisa, desde 2022",
				name: "FERCEN",
				description:
					"Pesquisa de iniciação que virou a plataforma oficial de energia e sustentabilidade do IFAL: OCR de contas e previsões de 3 meses por campus, validadas por backtesting com MAPE. Selecionado para o 10º Prêmio Boas Práticas de Sustentabilidade do Ministério do Meio Ambiente (2024).",
				tags: ["TypeScript", "OCR", "Séries temporais"],
				domain: "fercen.ifal.edu.br",
				accent: "#d6ff3f",
				highlight: "Plataforma oficial do IFAL",
			},
			{
				href: "https://lslabs.gepetojj.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Projeto paralelo",
				name: "LS Labs",
				description:
					"Simulador nativo de macOS para circuitos, firmware e rádio, com motor próprio em Rust: análise nível SPICE validada contra o ngspice, emulação AVR com precisão de ciclo e modelagem de rádio 433 MHz.",
				tags: ["Rust", "macOS", "SPICE", "AVR"],
				domain: "lslabs.gepetojj.com",
				accent: "#fb923c",
				highlight: "Motor de simulação próprio",
			},
			{
				href: "https://umo.lnksl.com/?utm_source=gepetojj.com&utm_medium=referral",
				tag: "Projeto paralelo",
				name: "umo",
				description:
					"Grava a reunião, ou entra nela pelo Google Meet, transcreve, destaca o que foi decidido e responde perguntas sobre o que foi dito. Produto da Link.",
				tags: ["Reuniões", "Agentes de IA"],
				domain: "umo.lnksl.com",
				accent: "#38bdf8",
				highlight: "Um bot nas suas reuniões",
			},
			{
				// private repository: no public link
				tag: "Projeto paralelo",
				name: "DocMax",
				description:
					"Conversa com os documentos da empresa. Um agente RAG em LangGraph reescreve a pergunta, combina busca vetorial e BM25 e indica as fontes da resposta. Cada empresa tem a própria base de vetores.",
				tags: ["RAG", "LangGraph", "Qdrant", "Multi-tenant"],
				accent: "#f59e0b",
				highlight: "RAG para empresas, em 2024",
			},
		],
		moreTitle: "Outros produtos da Link",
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
		othersTitle: "Outros projetos",
		others: [
			{
				name: "Capi Legal",
				href: "https://capi.legal/?utm_source=gepetojj.com&utm_medium=referral",
			},
		],
	},
	openSource: {
		title: "Open source",
		subtitle: "Código que acompanha os produtos.",
		repos: [
			{
				href: "https://github.com/gepetojj/motion-kit",
				name: "motion-kit",
				site: {
					href: "https://motionkit.gepetojj.com/?utm_source=gepetojj.com&utm_medium=referral",
					label: "motionkit.gepetojj.com",
				},
				description:
					"Skill para agentes de código que cria vídeos de motion graphics em Remotion, do briefing ao arquivo final.",
				lang: "TypeScript",
				langColor: "#3178c6",
			},
			{
				href: "https://www.npmjs.com/package/sparkcrm",
				name: "sparkcrm",
				description: "SDK oficial em TypeScript da API do Spark CRM.",
				lang: "TypeScript",
				langColor: "#3178c6",
				npm: true,
			},
			{
				href: "https://www.npmjs.com/package/@cosmixclub/crypto",
				name: "@cosmixclub/crypto",
				description:
					"Criptografia de strings e objetos com AES-256-GCM, derivação de chave com Argon2 e hashing.",
				lang: "TypeScript",
				langColor: "#3178c6",
				npm: true,
			},
			{
				href: "https://github.com/gepetojj/lite-deploy-helper",
				name: "lite-deploy-helper",
				description:
					"Cada atualização de código vai ao ar em minutos, sem deploy manual.",
				lang: "Go",
				langColor: "#00add8",
			},
			{
				href: "https://github.com/gepetojj/shelf",
				name: "shelf",
				description:
					"Biblioteca digital para leitura acadêmica, com leitor de PDF próprio, anotações e comentários.",
				lang: "TypeScript",
				langColor: "#3178c6",
			},
			{
				href: "https://github.com/gepetojj/carrinho-wireless",
				name: "carrinho-wireless",
				description:
					"IoT e gamificação para pilotar à distância um carrinho com hardware próprio.",
				lang: "C++",
				langColor: "#f34b7d",
			},
		],
		githubCta: "Perfil no GitHub",
	},
	blog: {
		nav: "Blog",
		title: "Blog",
		description:
			"Textos de João Nobre sobre projetos, inteligência artificial, eletrônica e o que mais prender a atenção.",
		latest: "Do blog",
		all: "Todos os textos",
		minutes: (n) => `${n} min de leitura`,
		updated: "Atualizado em",
		inLanguage: {
			"pt-br": "em português",
			en: "em inglês",
			es: "em espanhol",
		},
		project: "O projeto deste texto",
		related: "Outros textos",
		note: "Nota",
		draft: "Rascunho",
	},
	contact: {
		title: "Vamos conversar.",
		subtitle:
			"Tem um produto de IA para construir ou um desafio técnico? Me chama.",
	},
	ui: {
		skip: "Pular para o conteúdo",
		copy: "Copiar e-mail",
		copied: "E-mail copiado",
		location: "Alagoas, Brasil",
		indexTitle: "Todos os projetos",
		colArea: "Área",
		colTools: "Ferramentas",
	},
	footer: {
		copyright: "© 2026 João Nobre (gepetojj)",
		backToTop: "Voltar ao topo",
	},
};

export default ptBr;
