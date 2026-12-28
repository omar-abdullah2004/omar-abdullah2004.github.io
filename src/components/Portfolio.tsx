"use client";
import { useLanguage, localize, LanguageSwitch } from "@/i18n/Language";
import { useCallback, useEffect, useState, type MouseEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown, Download, FileText, Github, Linkedin, Mail, Plus, Cpu, Workflow, Sparkles, Palette, Film, Clapperboard, Layers } from "lucide-react";
import { portfolioData as sourceData } from "@/data/portfolio";
import "./portfolio.css";
import { CreativeGallery } from "./CreativeGallery";
import { VideoProjects } from "./VideoProjects";
import { WelcomeTour } from "./WelcomeTour";
import "./responsive.css";
import "./bilingual.css";
import { StudioEffects, SelectedStories, ContactCharacter, CategoryCover } from "./StudioExperience";
import "./studio.css";
import { PortraitHero } from "./PortraitHero";
import { PortfolioWelcome } from "./PortfolioWelcome";

const sourceNotes = [
  {
    type: "MACHINE LEARNING",
    name: sourceData.projects[0].title,
    text: sourceData.projects[0].description,
    steps: ["MESSAGE", "CLASSIFY", "RESULT"],
    detail: "Built a bilingual web interface and a Windows app around a saved Logistic Regression model. The live demo analyzes English messages on your device and returns Spam, Likely legitimate, or Inconclusive. Arabic and unsupported inputs return Inconclusive. Browser and Python outputs matched across 220 synthetic test messages. Measuring prediction quality requires an independently labelled test set.",
    art: "signal",
    source: "https://github.com/omar-abdullah2004/sms-spam-shield",
    resources: [
      {
        title: "SMS Spam Shield — Project Presentation",
        description: "A visual walkthrough of text preprocessing, TF-IDF, Logistic Regression, the interactive interface, and verification across 220 synthetic messages.",
        format: "PPTX · 9 slides",
        file: "/portfolio/sms-spam-shield/project-presentation.pptx",
        action: "Download the SMS Spam Shield presentation",
      },
      {
        title: "SMS Spam Shield — Project Report",
        description: "A concise bilingual report covering the project's purpose, implementation, verification results, limitations, and next steps.",
        format: "DOCX · 2 pages",
        file: "/portfolio/sms-spam-shield/project-report.docx",
        action: "Download the SMS Spam Shield report",
      },
    ],
  },
  { type: "APPLIED AI", name: "Intelligence with purpose.", text: "Exploring accessible lung cancer risk screening through a connected system.", steps: ["SENSOR", "MODEL", "MOBILE"], detail: "A project connecting a portable detection system with a mobile app over Bluetooth, using Random Forest and SVM models to explore risk screening.", art: "health" },
  {"type": "GENERATIVE AI", "name": "Caption Engine", "text": "A local AI caption studio for posts, carousels and videos, with multilingual output and reviewed email delivery.", "steps": ["CONTENT", "GENERATE", "EMAIL"], "detail": "Built a React interface connected to Express, SQLite and n8n. Gemini analyzes a post, an ordered carousel or a video and returns four caption options in English, Arabic or both. A separate review step lets the user choose a recipient and send one caption with the original content through Gmail. Verified with 16 automated tests and live carousel and video generation. The application runs locally with a 10 MB combined upload limit; this page presents the case study and documentation.", "art": "caption", "source": "https://github.com/omar-abdullah2004/caption-engine", "resources": [{"title": "Caption Engine — Project Presentation", "description": "A nine-slide walkthrough of content formats, caption generation, reviewed email delivery, architecture and verification.", "format": "PPTX · 9 slides", "file": "/portfolio/caption-engine/project-presentation.pptx", "action": "Download the Caption Engine presentation"}, {"title": "Caption Engine — Project Report", "description": "A concise bilingual report covering the workflow, implementation, verification results, limitations and next steps.", "format": "DOCX · 2 pages", "file": "/portfolio/caption-engine/project-report.docx", "action": "Download the Caption Engine report"}]},
  { type: "AI AUTOMATION", name: "Better together.", text: "Multiple models. Conditional routing. A more considered creative output.", steps: ["INPUT", "ROUTE", "REFINE"], detail: "Designed a multi-model pipeline in n8n to compare and refine model outputs. Conditional routing connects the input to the appropriate generation path.", art: "flow" },
];
function SystemArt({ kind }: { kind: string }) {
  const { t } = useLanguage();
  if (kind === "caption") {
    return <div className="system-art project-preview"><Image src="/portfolio/caption-engine/preview.jpg" alt={t("Caption Engine showing video input and four Arabic caption options")} fill sizes="(max-width: 700px) 94vw, (max-width: 970px) 48vw, 42vw" /></div>;
  }
  if (kind === "signal") {
    return <div className="system-art project-preview">
      <Image src="/portfolio/sms-spam-shield.jpg" alt={t("SMS Spam Shield showing the spam result popup")} fill sizes="(max-width: 700px) 94vw, (max-width: 970px) 48vw, 42vw" />
    </div>;
  }
  return <div className={`system-art ${kind}`} aria-hidden="true"><div className="art-grid" />
    {kind === "health" ? <div className="radar"><i /><i /><i /><span>+</span><b /></div>
      : kind === "creative" ? <div className="type-art"><span>{t("Ideas,")}</span><em>{t("amplified.")}</em><small>{t("HUMAN DIRECTION × ARTIFICIAL INTELLIGENCE")}</small></div>
      : <div className="flow-art"><span>01</span><i /><div><b>{t("MODEL A")}</b><b>{t("MODEL B")}</b></div><i /><span>↗</span></div>}
    <span className="art-label">{t("SYSTEM CONCEPT /")}{kind.toUpperCase()}</span></div>;
}
const tabs = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "My Work" },
  { id: "portfolio", label: "Portfolio" },
  { id: "talk", label: "Let’s Talk" },
] as const;
type TabId = typeof tabs[number]["id"];
const destinations: Record<string, TabId> = { top: "home", home: "home", about: "about", experience: "about", projects: "work", work: "work", portfolio: "portfolio", contact: "talk", talk: "talk" };

export function Portfolio() {
  const { t, locale } = useLanguage();
  const data = localize(sourceData, locale);
  const notes = localize(sourceNotes, locale);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  useEffect(() => {
    const sync = () => setActiveTab(destinations[window.location.hash.slice(1)] || "home");
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
  }, []);
  useEffect(() => {
    document.querySelectorAll<HTMLVideoElement>(".portfolio video").forEach(video => video.pause());
  }, [activeTab]);
  const selectTab = useCallback((id: TabId) => {
    setActiveTab(id);
    window.history.pushState(null, "", "#" + id);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  function openFeaturedProject(id: string, category: string) {
    selectTab("portfolio");
    requestAnimationFrame(() => {
      const project = document.querySelector<HTMLElement>(`[data-project="${id}"]${category === "creation" ? '[data-category="creation"]' : ''}`);
      if (!project) return;
      const parent = project.closest<HTMLDetailsElement>(".creative-category");
      if (parent) parent.open = true;
      const details = project.querySelector<HTMLDetailsElement>(".cafe-project-details");
      if (details) details.open = true;
      requestAnimationFrame(() => project.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
    });
  }
  function followInternalLink(event: MouseEvent<HTMLElement>) {
    const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (event.defaultPrevented || !anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = destinations[anchor.hash.slice(1)];
    if (destination) { event.preventDefault(); selectTab(destination); }
  }
  function navigateTabs(event: KeyboardEvent<HTMLElement>) {
    const current = tabs.findIndex(tab => tab.id === activeTab);
    const forward = locale === "ar" ? "ArrowLeft" : "ArrowRight";
    const backward = locale === "ar" ? "ArrowRight" : "ArrowLeft";
    const next = event.key === forward ? (current + 1) % tabs.length : event.key === backward ? (current + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault();
    selectTab(tabs[next].id);
    document.getElementById("tab-" + tabs[next].id)?.focus();
  }
  const categories = Array.from(new Set(data.skills.map(s => s.category)));
  return <main className="portfolio" id="top" onClick={followInternalLink}>
    <PortfolioWelcome />
    <StudioEffects activeTab={activeTab} />
    <header className="site-header wrap">
      <a className="wordmark" href="#home" aria-label={t("Omar home")}>{t("omar")}<span>✳</span></a>
      <nav className="tab-navigation" role="tablist" aria-label={t("Portfolio sections")} onKeyDown={navigateTabs}>
        {tabs.map(tab => <button type="button" key={tab.id} id={"tab-" + tab.id} role="tab" aria-selected={activeTab === tab.id} aria-controls={"panel-" + tab.id} tabIndex={activeTab === tab.id ? 0 : -1} onClick={() => selectTab(tab.id)}>{t(tab.label)}</button>)}
      </nav>
      <div className="header-tools"><LanguageSwitch /><span className="header-note">{t("DESIGN · FILM · AI")}</span><WelcomeTour navigate={selectTab} activeTab={activeTab} /></div>
    </header>
    <div id="panel-home" role="tabpanel" aria-labelledby="tab-home" tabIndex={0} hidden={activeTab !== "home"}>
    <PortraitHero />
    <div className="discipline-strip"><div className="wrap"><span>{t("AI design")}</span><b>✳</b><span>{t("AI video creation")}</span><b>✳</b><span>{t("Video editing")}</span><b>✳</b><span>{t("Creative production")}</span></div></div>
    <SelectedStories onOpen={openFeaturedProject} />
    </div>
    <div id="panel-work" role="tabpanel" aria-labelledby="tab-work" tabIndex={0} hidden={activeTab !== "work"}>
    <section id="projects" className="work-section wrap section-space"><div className="section-label"><span>{t("01 / SELECTED WORK")}</span><span>{t("IDEAS BUILT INTO SYSTEMS")}</span></div><div className="section-heading"><h2>{t("Curiosity,")}<br /><em>{t("put to work.")}</em></h2><p>{t("A selection of projects at the intersection of intelligent systems, practical tools, and creative possibility.")}</p></div>
      <div className="project-grid">{data.projects.map((project, i) => {
        const note = notes[i];
        return <article className="project" key={project.title}>
          <SystemArt kind={note.art} />
          <div className="project-content">
            <div className="project-meta"><span>{note.type}</span><span>0{i + 1}</span></div>
            <h3>{note.name}</h3>
            {note.name !== project.title && <p className="project-subtitle">{project.title}</p>}
            <p>{note.text}</p>
            <div className="tech-tags">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
            {note.source && <div className="project-links">
              {project.link !== "#" && <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">{t("Try the demo")}<ArrowUpRight size={15} aria-hidden="true" /></a>}
              <a className="text-link" href={note.source} target="_blank" rel="noopener noreferrer">{t(note.art === "caption" ? "View source code on GitHub" : "View source code")}<Github size={15} aria-hidden="true" /></a>
            </div>}
            {note.art === "caption" && <p className="project-subtitle">{t("Explore the code, n8n workflows, setup guide and project documents on GitHub. Runs locally; no public demo yet.")}</p>}
            <details>
              <summary>{t("Inside the project")}<Plus size={17} /></summary>
              <div className="project-detail">
                <p>{note.detail}</p>
                <div className="project-steps">{note.steps.map((step, j) => <span key={step}>{j > 0 && <ArrowUpRight size={12} />}{step}</span>)}</div>
                {note.resources && <div className="project-resources">
                  {note.resources.map(resource => <a className="project-resource" key={resource.file} href={resource.file} download aria-label={resource.action}>
                    <FileText size={22} aria-hidden="true" />
                    <div><h4>{resource.title}</h4><p>{resource.description}</p><span>{resource.format}</span></div>
                    <Download size={18} aria-hidden="true" />
                  </a>)}
                </div>}
              </div>
            </details>
          </div>
        </article>;
      })}</div></section>
    </div>
    <div id="panel-about" role="tabpanel" aria-labelledby="tab-about" tabIndex={0} hidden={activeTab !== "about"}>
    <section className="about-section" id="about"><div className="wrap section-space"><div className="section-label"><span>{t("02 / THE PERSON BEHIND THE WORK")}</span><span>{t("LOGIC + INSTINCT")}</span></div><div className="about-layout"><div><h2>{t("Technical mind.")}<br /><em>{t("Creative instinct.")}</em></h2><div className="monogram" aria-hidden="true">{t("o")}<span>{t("m.")}</span><small>{t("ALWAYS CURIOUS. ALWAYS BUILDING.")}</small></div></div><div className="about-copy"><p className="large-copy">{t("I like the space where engineering and imagination meet.")}</p><p>{t("I’m an AI designer, AI video maker, and video editor, currently working at Mundo Media as AI Production Manager & AI Designer. I create AI visuals and videos, edit moving images, and bring creative ideas into production.")}</p><p>{t("My background in machine learning, data science, and automation supports the creative work I do today. I combine technical understanding with design, storytelling, and a curiosity for what AI can make possible.")}</p><div className="practice-list"><div><Cpu size={21} /><span><b>{t("Intelligent systems")}</b><small>{t("Models, data, and practical applications.")}</small></span></div><div><Workflow size={21} /><span><b>{t("Connected workflows")}</b><small>{t("Less repetition. More room for good work.")}</small></span></div><div><Sparkles size={21} /><span><b>{t("AI design, video & editing")}</b><small>{t("Visual ideas, moving stories, and the final cut.")}</small></span></div></div><a className="text-link" href={data.socials.linkedin} target="_blank" rel="noopener noreferrer">{t("More about my background")}<ArrowUpRight size={18} /></a></div></div><div className="skills-grid">{categories.map(category => <div key={category}><h3>{category}</h3><p>{data.skills.filter(s => s.category === category).map(s => s.name).join(" / ")}</p></div>)}</div></div></section>
    <section className="experience-section wrap section-space" id="experience"><div className="section-label"><span>{t("03 / EXPERIENCE")}</span><span>{t("LEARNING THROUGH MAKING")}</span></div><div className="section-heading"><h2>{t("A path shaped")}<br /><em>{t("by doing.")}</em></h2><p>{t("Working across technology and creative teams, from data exploration to campaign production.")}</p></div><div className="experience-list">{data.experience.map((exp, i) => <article key={`${exp.company}-${exp.period}`}><span className="experience-index">0{i + 1}</span><div><span className="experience-date">{exp.period}</span><h3>{exp.company}</h3><span className="experience-role">{exp.role}</span></div><p>{exp.description}</p></article>)}</div></section>
    </div>
    <div id="panel-portfolio" role="tabpanel" aria-labelledby="tab-portfolio" tabIndex={0} hidden={activeTab !== "portfolio"}>
      <section className="creative-portfolio wrap section-space" aria-labelledby="portfolio-title">
        <div className="section-label"><span>{t("PORTFOLIO / CREATIVE PRODUCTION")}</span><span>{t("VISUALS · MOTION · STORIES")}</span></div>
        <div className="section-heading"><h2 id="portfolio-title">{t("Ideas into visuals.")}<br /><em>{t("Stories into motion.")}</em></h2><p>{t("I bring ideas to life through AI design, AI video creation, video editing, and motion graphics.")}</p></div>
        <div className="creative-disciplines">
          <details className="creative-category">
            <summary className="creative-category-summary"><CategoryCover image="/portfolio/y-cafe-july/2.webp" /><Palette size={30} strokeWidth={1.4} /><span>{t("01 / DESIGN")}</span><h3>{t("AI Design")}</h3><p>{t("Visual concepts and AI-generated imagery shaped by creative direction.")}</p><div className="category-toggle"><span className="when-collapsed">{t("View projects")}</span><span className="when-expanded">{t("Close category")}</span><Plus size={19} /></div></summary>
            <div className="creative-category-projects"><CreativeGallery /><CreativeGallery project="great" /><CreativeGallery project="nafeesah" /><CreativeGallery project="ramadan" /><CreativeGallery project="izhiman" /><CreativeGallery project="shanta" /><CreativeGallery project="zya" /><CreativeGallery project="malaysia" /></div>
          </details>
          <details className="creative-category">
            <summary className="creative-category-summary"><CategoryCover image="/portfolio/great-videos/film-01.jpg" /><Film size={30} strokeWidth={1.4} /><span>{t("02 / MOTION")}</span><h3>{t("AI Video Creation")}</h3><p>{t("Ideas developed into moving images through generative AI.")}</p><div className="category-toggle"><span className="when-collapsed">{t("View films")}</span><span className="when-expanded">{t("Close category")}</span><Plus size={19} /></div></summary>
            <div className="creative-category-projects"><VideoProjects category="creation" /></div>
          </details>
          <details className="creative-category">
            <summary className="creative-category-summary"><CategoryCover image="/portfolio/maddox-video/poster.jpg" /><Clapperboard size={30} strokeWidth={1.4} /><span>{t("03 / EDIT")}</span><h3>{t("Video Editing")}</h3><p>{t("Shaping footage through pacing, sequence, and visual storytelling.")}</p><div className="category-toggle"><span className="when-collapsed">{t("View films")}</span><span className="when-expanded">{t("Close category")}</span><Plus size={19} /></div></summary>
            <div className="creative-category-projects"><VideoProjects category="editing" /></div>
          </details>
          <details className="creative-category">
            <summary className="creative-category-summary">
              <CategoryCover image="/portfolio/y-cafe-video/poster.jpg" />
              <Layers size={30} strokeWidth={1.4} />
              <span>{t("04 / GRAPHICS")}</span>
              <h3>{t("Motion Graphics Videos")}</h3>
              <p>{t("Animated graphics that bring brand stories to life.")}</p>
              <div className="category-toggle"><span className="when-collapsed">{t("View films")}</span><span className="when-expanded">{t("Close category")}</span><Plus size={19} /></div>
            </summary>
            <div className="creative-category-projects"><VideoProjects category="motion-graphics" /></div>
          </details>
        </div>
        <a className="text-link" href="#work">{t("Explore my technical projects")}<ArrowUpRight size={18} /></a>
      </section>
    </div>
    <div id="panel-talk" role="tabpanel" aria-labelledby="tab-talk" tabIndex={0} hidden={activeTab !== "talk"}>
    <section className="contact-section" id="contact"><div className="wrap"><div className="section-label"><span>{t("04 / WHAT’S NEXT?")}</span><span><i className="status-dot" /> {t("OPEN TO A CONVERSATION")}</span></div><div className="contact-composition"><ContactCharacter /><a className="contact-headline" href={`mailto:${data.email}`}><span className="contact-title">{t("Have an idea?")}<br /><em>{t("Let’s make it real.")}</em></span><ArrowUpRight /></a></div><div className="contact-bottom"><a className="email-link" href={`mailto:${data.email}`}><Mail size={18} />{data.email}</a><div className="social-links"><a href={data.socials.github} target="_blank" rel="noopener noreferrer"><Github size={17} />{t("GitHub")}<ArrowUpRight size={13} /></a><a href={data.socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />{t("LinkedIn")}<ArrowUpRight size={13} /></a><a href={data.socials.instagram} target="_blank" rel="noopener noreferrer">{t("Instagram")}<ArrowUpRight size={13} /></a></div></div><footer><span>© {new Date().getFullYear()} {t("Omar. Made with intention.")}</span><a href="#top">{t("BACK TO TOP ↑")}</a></footer></div></section>
    </div>
  </main>;
}
