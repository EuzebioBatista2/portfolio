import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";
import ActionIcon from "./components/ActionIcon";
import RegisterComments from "./components/RegisterComments";

type Comment = {
  id: string;
  name: string;
  comment: string;
  avatar?: string;
  createdAt?: string;
};

type Project = {
  number: string;
  type: string;
  title: string;
  color: string;
  description: string;
  stack: string;
  href?: string;
  isOwn?: boolean;
};

const projects: Project[] = [
  {
    number: "01",
    type: "IA aplicada · produto próprio",
    title: "FSWEB AI Automated Contact",
    color: "sage",
    description:
      "Assistente de IA para lojas WooCommerce: busca produtos no catálogo em tempo real, confirma o item, monta o carrinho e responde dúvidas da loja a partir de contexto próprio. Multi-provedor, com rate limiting e controle de tokens e custo por conversa.",
    stack: "PHP 8 · JavaScript · OpenAI · Claude · DeepSeek · Groq",
    isOwn: true,
  },
  {
    number: "02",
    type: "Agente de IA · produto próprio",
    title: "Guia_IA",
    color: "blue",
    description:
      "Agente local em Python que interpreta intenção, mantém memória e executa ações no computador e no navegador, combinando LLM de texto com modelo de visão e entrada e saída por voz.",
    stack: "Python · LLM · Visão computacional · Voz",
    isOwn: true,
  },
  {
    number: "03",
    type: "Mobile",
    title: "SaveLink",
    color: "lavender",
    description:
      "Aplicativo mobile para salvar e organizar links em containers, com autenticação, armazenamento local e sincronização via Firebase.",
    stack: "React Native · JavaScript · Firebase",
    href: "https://github.com/euzebiobatista2/SaveLink",
  },
  {
    number: "04",
    type: "Aplicação web",
    title: "Car Control",
    color: "sand",
    description:
      "Gestão de clientes, veículos e revisões com painel para acompanhar os dados.",
    stack: "Laravel · Vue.js · PostgreSQL",
    href: "https://carcontrol.great-site.net",
  },
  {
    number: "05",
    type: "Produtividade",
    title: "DevNotes",
    color: "peach",
    description:
      "Aplicação de anotações acessível em diferentes dispositivos, criada para organizar ideias e referências.",
    stack: "React · Node.js · MongoDB · JWT",
    href: "https://my-dev-notes.vercel.app",
  },
  {
    number: "06",
    type: "Gestão comercial",
    title: "My Commerce",
    color: "mint",
    description:
      "Ferramenta para apoiar pequenos comerciantes no controle de vendas.",
    stack: "Next.js · TypeScript · Tailwind · Firebase",
    href: "https://my-commerce-gules.vercel.app",
  },
  {
    number: "07",
    type: "Produtividade",
    title: "Crono Todo List",
    color: "sage",
    description:
      "Lista de tarefas responsiva com cartões, histórico, recorrência e prazos para organizar projetos e atividades.",
    stack: "React · Node.js · Express · MongoDB",
    href: "https://crono-todo-list.vercel.app",
  },
  {
    number: "08",
    type: "Produto WordPress",
    title: "FSWEB Comments Core",
    color: "blue",
    description:
      "Sistema de avaliações e feedback para WordPress, com custom post type, shortcodes, envio via AJAX protegido por nonce e moderação no admin. Edição gratuita publicada com add-on PRO.",
    stack: "PHP 8 · JavaScript · WordPress",
    isOwn: true,
  },
  {
    number: "09",
    type: "Jogo web",
    title: "Vue FlappyBird",
    color: "peach",
    description:
      "Jogo inspirado em Flappy Bird com login, cadastro e ranking global de pontuações.",
    stack: "PHP · Laravel · Vue.js",
    href: "https://vueflappybird.great-site.net",
  },
  {
    number: "10",
    type: "Jogo web",
    title: "Azura Tactics",
    color: "lavender",
    description:
      "RPG tático web em estilo 8-bit com batalhas por turnos, classes de personagens e partidas online.",
    stack: "JavaScript · CSS · Multiplayer",
    href: "https://azura-tactics.vercel.app",
  },
];

const experiences = [
  {
    date: "09/2024 — atual",
    title: "Desenvolvedor PHP / WordPress",
    company: "LINKNACIONAL",
    detail:
      "Desenvolvimento e manutenção de plugins WooCommerce com 5.000+ instalações ativas, refatoração de código legado com foco em arquitetura e segurança, integração de gateways de pagamento, antifraude e APIs em Laravel. Rotina com Git/GitHub, code review, Docker, CI/CD e Scrum.",
  },
  {
    date: "08/2023 — 11/2023",
    title: "Técnico de Informática",
    company: "CITYMIX",
    detail:
      "Suporte técnico a usuários, manutenção preventiva e corretiva de computadores e periféricos e apoio à infraestrutura de TI.",
  },
  {
    date: "02/2023 — 04/2023",
    title: "Operador de Monitoramento",
    company: "ITLINE",
    detail:
      "Monitoramento de ambientes e serviços de TI, identificação de incidentes e acionamento dos times responsáveis.",
  },
  {
    date: "01/2018 — 03/2022",
    title: "Técnico de Informática",
    company: "UNESC",
    detail:
      "Suporte a professores e alunos, manutenção preventiva e corretiva de computadores e notebooks.",
  },
];

const certifications = [
  { date: "01/2025", title: "CC50 — Ciência da Computação", provider: "Harvard" },
  { date: "12/2022", title: "PCAP: Programming Essentials in Python", provider: "OpenEDG Python Institute / Cisco" },
  { date: "11/2022", title: "NDG Linux Essentials", provider: "Cisco Networking Academy / LPI" },
];

const courses = [
  { date: "11/2026", title: "AWS na Prática", provider: "Udemy" },
  { date: "02/2025", title: "PHP do Zero a Maestria (+4 projetos)", provider: "Udemy" },
  { date: "12/2024", title: "Angular 17+ com TypeScript do Básico ao Avançado", provider: "Udemy" },
  { date: "08/2024", title: "C# Essencial (LINQ, .NET 7 e .NET 8)", provider: "Udemy" },
  { date: "07/2024", title: "Docker para Desenvolvedores (Docker Swarm e Kubernetes)", provider: "Udemy" },
  { date: "11/2023", title: "SQL para Análise de Dados do Básico ao Avançado", provider: "Udemy" },
  { date: "11/2023", title: "Testes Unitários e TDD com PHP e PHPUnit", provider: "Udemy" },
  { date: "08/2023", title: "Desenvolvimento Web Avançado com PHP, Laravel e Vue.js", provider: "Udemy" },
  { date: "06/2023", title: "Curso Completo do Desenvolvedor Node.js e MongoDB", provider: "Udemy" },
  { date: "05/2023", title: "Next.js e React — Curso Completo", provider: "Udemy" },
  { date: "05/2023", title: "Entendendo TypeScript", provider: "Udemy" },
  { date: "04/2023", title: "Git e GitHub Essencial para o Desenvolvedor", provider: "Udemy" },
];

const skills = [
  "PHP",
  "Laravel",
  "CodeIgniter",
  "WordPress",
  "WooCommerce",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "React Native",
  "Python",
  "C#",
  "LLM & RAG",
  "Docker",
  "Kubernetes",
  "CI/CD",
  "PHPUnit & TDD",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Vue.js",
  "Angular",
  "Firebase",
  "Git & GitHub",
  "Linux",
  "AWS",
  "APIs REST",
  "Scrum",
  "Figma",
];

const siteUrl = "https://portfolio-euzebiobatista.vercel.app";
const siteTitle = "Euzebio Batista | Desenvolvedor Full-Stack PHP/Laravel, React e IA";
const siteDescription =
  "Desenvolvedor full-stack com foco em PHP/Laravel e no ecossistema React/TypeScript. Desenvolvo plugins WooCommerce com mais de 5.000 instalações ativas e produtos que aplicam LLMs, RAG e agentes de IA.";

const profileStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#euzebio-batista`,
    name: "Euzebio Batista",
    jobTitle: "Desenvolvedor Full-Stack",
    description: siteDescription,
    url: siteUrl,
    image: `${siteUrl}/profile.jpeg`,
    sameAs: [
      "https://www.linkedin.com/in/euzebio-batista/",
      "https://github.com/EuzebioBatista2",
      "https://github.com/euzebiodeveloper",
    ],
    knowsAbout: skills,
  },
};

const marqueeSkills = [skills.slice(0, 13), skills.slice(13)];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentsError, setCommentsError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [commentPage, setCommentPage] = useState(1);
  const commentsPerPage = 5;
  const totalCommentPages = Math.max(1, Math.ceil(comments.length / commentsPerPage));
  const currentCommentPage = Math.min(commentPage, totalCommentPages);
  const visibleComments = comments.slice(
    (currentCommentPage - 1) * commentsPerPage,
    currentCommentPage * commentsPerPage,
  );

  useEffect(() => {
    setDark(window.localStorage.getItem("themeMyPortfolio") === "dark");
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    document.documentElement.classList.add("motion-ready");

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/comments", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Não foi possível carregar os comentários.");
        return (await response.json()) as Comment[];
      })
      .then((items) => {
        setCommentsError("");
        setComments(items);
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") setCommentsError(error.message);
      });

    return () => controller.abort();
  }, [refreshKey]);

  function toggleTheme() {
    setDark((current) => {
      const next = !current;
      window.localStorage.setItem("themeMyPortfolio", next ? "dark" : "light");
      return next;
    });
  }

  return (
    <div className={`site${dark ? " site-dark" : ""}`} id="inicio">
      <Head>
        <title>{siteTitle}</title>
        <meta name="description" content={siteDescription} />
        <meta name="author" content="Euzebio Batista" />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta property="og:type" content="profile" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Euzebio Batista" />
        <meta property="og:title" content={siteTitle} />
        <meta property="og:description" content={siteDescription} />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:image" content={`${siteUrl}/profile.jpeg`} />
        <meta property="og:image:alt" content="Euzebio Batista, desenvolvedor full-stack" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={siteTitle} />
        <meta name="twitter:description" content={siteDescription} />
        <meta name="twitter:image" content={`${siteUrl}/profile.jpeg`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileStructuredData).replace(/</g, "\\u003c") }}
        />
        <meta name="theme-color" content={dark ? "#152323" : "#f5f5ef"} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <header className="site-header">
        <div className="container nav-bar">
          <a className="brand" href="#inicio" aria-label="Euzebio Batista, início">
            euzebio<span>.</span>dev
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#projetos">Projetos</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#comentarios">Comentários</a>
          </nav>
          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
              aria-pressed={dark}
              onClick={toggleTheme}
            >
              {dark ? (
                <svg className="theme-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" /></svg>
              ) : (
                <svg className="theme-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
              )}
            </button>
            <a className="button button-outline nav-contact" href="#contato">
              <span className="button-label">Vamos conversar</span><ActionIcon name="contact" />
            </a>
            <details className="mobile-nav">
              <summary aria-label="Abrir navegação">Menu</summary>
              <div className="mobile-nav-links">
                <a href="#sobre">Sobre</a>
                <a href="#projetos">Projetos</a>
                <a href="#trajetoria">Trajetória</a>
                <a href="#comentarios">Comentários</a>
                <a href="#contato">Contato</a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span className="availability-dot" /> Desenvolvedor Full-Stack</p>
            <h1>Olá, sou<br /><em>Euzebio Batista.</em></h1>
            <p className="hero-intro">
              Construo produto de ponta a ponta: PHP e Laravel no back-end, React e
              Next.js na interface, e IA aplicada onde ela resolve — de plugins
              WooCommerce com mais de 5.000 instalações ativas a assistentes com LLM.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos"><span className="button-label">Conheça meu trabalho</span><ActionIcon name="projects" /></a>
              <a className="button button-outline" href="#contato"><span className="button-label">Entre em contato</span></a>
            </div>
            <div className="social-links" aria-label="Perfis profissionais">
              <a href="https://www.linkedin.com/in/euzebio-batista/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/EuzebioBatista2" target="_blank" rel="noreferrer">GitHub · euzebiobatista2 ↗</a>
              <a href="https://github.com/euzebiodeveloper" target="_blank" rel="noreferrer">GitHub · euzebiodeveloper ↗</a>
              <a href="/curriculo-php-laravel.pdf" target="_blank" rel="noreferrer">Currículo PHP/Laravel ↗</a>
              <a href="/curriculo-fullstack-ia.pdf" target="_blank" rel="noreferrer">Currículo Full-Stack + IA ↗</a>
            </div>
          </div>
          <div className="portrait-wrap" data-reveal>
            <div className="portrait-frame" />
            <Image
              className="portrait"
              src="/profile.jpeg"
              width={400}
              height={400}
              alt="Retrato de Euzebio Batista"
              priority
              sizes="(max-width: 680px) 380px, (max-width: 900px) 40vw, 430px"
            />
            <span className="photo-caption">DESENVOLVIMENTO COM PROPÓSITO</span>
          </div>
        </section>

        <div className="tech-tapes" aria-hidden="true">
          {marqueeSkills.map((track, index) => (
            <div className={`tech-tape ${index === 0 ? "tech-tape-green" : "tech-tape-orange"}`} key={index}>
              <div className={`tech-tape__track${index === 1 ? " tech-tape__track--reverse" : ""}`}>
                {[0, 1, 2, 3, 4].map((copy) => (
                  <div className="tech-tape__group" key={copy}>
                    {track.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section className="section container about-section" id="sobre" data-reveal>
          <div className="section-heading">
            <p className="eyebrow">01 / Sobre mim</p>
            <h2>Tecnologia que<br />resolve problemas.</h2>
          </div>
          <div className="about-copy">
            <p>
              Sou desenvolvedor full-stack. No back-end trabalho com <strong>PHP e Laravel</strong>:
              APIs REST, integração de gateways de pagamento, antifraude e refatoração de
              código legado. No front-end, React, Next.js, TypeScript e Vue.js; no mobile,
              React Native.
            </p>
            <p>
              Também aplico IA em produto: integro LLMs de diferentes provedores (OpenAI,
              Claude, DeepSeek, xAI e Groq), uso <strong>tool calling</strong> e
              <strong> RAG</strong> e desenvolvo agentes — inclusive um agente próprio em
              Python com visão computacional e voz.
            </p>
            <p>
              A rotina passa por Git/GitHub, code review, Docker, CI/CD, Scrum e testes
              automatizados com PHPUnit. Formação em Análise e Desenvolvimento de Sistemas
              pela Estácio (2025) e certificação PCAP, do Python Institute em parceria com a Cisco.
            </p>
            <div className="skill-list" aria-label="Tecnologias e competências">
              {skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
            </div>
          </div>
        </section>

        <section className="projects-section" id="projetos">
          <div className="container section projects-inner">
            <div className="section-title-row">
              <div><p className="eyebrow">02 / Projetos selecionados</p><h2>Feito na prática.</h2></div>
              <a className="button button-outline" href="https://github.com/EuzebioBatista2" target="_blank" rel="noreferrer"><span className="button-label">Ver GitHub</span><ActionIcon name="code" /></a>
            </div>
            <div className="project-grid">
              {projects.map((project) => {
                const className = `project-card project-card-${project.color}${project.isOwn ? " is-static" : ""}`;
                const cardContent = (
                  <>
                    <div>
                      <div className="project-meta"><span>{project.number} / {project.type}</span></div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                    <div className="project-footer"><span>{project.stack}</span></div>
                  </>
                );

                return project.href ? (
                  <a
                    className={className}
                    key={project.number}
                    data-reveal
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${project.title} em nova aba`}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <article
                    className={className}
                    key={project.number}
                    data-reveal
                    aria-label={`${project.title} — produto próprio, código privado`}
                  >
                    {cardContent}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section container career-section" id="trajetoria" data-reveal>
          <div className="career-intro">
            <p className="eyebrow">03 / Trajetória</p>
            <h2>Experiência<br />profissional.</h2>
            <p>Minha atuação profissional em suporte técnico e desenvolvimento web. O currículo está disponível em duas versões: focada em back-end PHP/Laravel e full-stack com IA.</p>
            <div className="resume-buttons">
              <a className="button button-outline" href="/curriculo-php-laravel.pdf" target="_blank" rel="noreferrer"><span className="button-label">Currículo PHP/Laravel</span><ActionIcon name="resume" /></a>
              <a className="button button-outline" href="/curriculo-fullstack-ia.pdf" target="_blank" rel="noreferrer"><span className="button-label">Currículo Full-Stack + IA</span><ActionIcon name="resume" /></a>
            </div>
          </div>
          <div className="timeline">
            {experiences.map((experience) => (
              <article className="timeline-entry" key={`${experience.company}-${experience.date}`}>
                <time>{experience.date}</time>
                <div><h3>{experience.title} <span>· {experience.company}</span></h3><p>{experience.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="education-section" id="formacao">
          <div className="container section" data-reveal>
            <div className="section-title-row">
              <div><p className="eyebrow">04 / Formação e cursos</p><h2>Estudos em tecnologia.</h2></div>
            </div>
            <div className="education-grid">
              <article className="education-card">
                <p className="eyebrow">Formação superior</p>
                <h3>Análise e Desenvolvimento de Sistemas</h3>
                <p>Estácio · Tecnólogo (EAD)</p>
                <time>01/2023 — 07/2025 · concluído</time>
              </article>
              <div className="course-list" aria-label="Certificações e cursos complementares">
                <p className="eyebrow course-group-label">Certificações</p>
                {certifications.map((item, index) => (
                  <article className={`course-entry${index === certifications.length - 1 ? " course-entry-last" : ""}`} key={item.title}>
                    <time>{item.date}</time>
                    <div><h3>{item.title}</h3><p>{item.provider}</p></div>
                  </article>
                ))}
                <p className="eyebrow course-group-label">Cursos</p>
                {courses.map((course) => (
                  <article className="course-entry" key={course.title}>
                    <time>{course.date}</time>
                    <div><h3>{course.title}</h3><p>{course.provider}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="comments-section" id="comentarios">
          <div className="container section" data-reveal>
            <div className="section-title-row comments-title">
              <div><p className="eyebrow">05 / Comentários</p><h2>Vamos trocar uma ideia.</h2></div>
              <p>Seu feedback ajuda a melhorar este portfólio. Deixe uma mensagem sobre os projetos ou compartilhe uma sugestão.</p>
            </div>
            <div className="comments-layout">
              <RegisterComments onSubmitted={() => { setCommentPage(1); setRefreshKey((key) => key + 1); }} />
              <div className="comment-feed" aria-live="polite">
                <h3 className="comment-feed-title">Comentários</h3>
                {commentsError && <p className="form-error" role="alert">{commentsError}</p>}
                {!commentsError && comments.length === 0 && <p className="comment-empty">Ainda não há comentários. Seja o primeiro a deixar um feedback.</p>}
                {visibleComments.map((comment) => (
                  <article className="comment-card" key={comment.id}>
                    <Image src={comment.avatar || "/userUnknown.webp"} width={48} height={48} alt="" className="comment-avatar" unoptimized={Boolean(comment.avatar?.startsWith("data:"))} />
                    <div><h3>{comment.name}</h3><p>{comment.comment}</p></div>
                  </article>
                ))}
                {comments.length > commentsPerPage && (
                  <nav className="comment-pagination" aria-label="Paginação dos comentários">
                    <button
                      className="pagination-button"
                      type="button"
                      onClick={() => setCommentPage((page) => Math.max(1, Math.min(page, totalCommentPages) - 1))}
                      disabled={currentCommentPage === 1}
                    >
                      <ActionIcon name="previous" /><span>Anterior</span>
                    </button>
                    <span className="pagination-status" aria-live="polite">Página {currentCommentPage} de {totalCommentPages}</span>
                    <button
                      className="pagination-button"
                      type="button"
                      onClick={() => setCommentPage((page) => Math.min(totalCommentPages, Math.min(page, totalCommentPages) + 1))}
                      disabled={currentCommentPage === totalCommentPages}
                    >
                      <span>Próxima</span><ActionIcon name="next" />
                    </button>
                  </nav>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="container contact-inner" data-reveal>
            <div><p className="eyebrow">06 / Contato</p><h2>Tem um projeto em mente?</h2><p>Estou aberto a conversar sobre desafios e oportunidades.</p></div>
            <a className="button button-primary" href="mailto:euzebio.batista2@gmail.com"><span className="button-label">Fale comigo</span><ActionIcon name="contact" /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Euzebio Batista</span>
          <div><a href="https://www.linkedin.com/in/euzebio-batista/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/EuzebioBatista2" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:euzebio.batista2@gmail.com">Email</a></div>
        </div>
      </footer>
    </div>
  );
}
