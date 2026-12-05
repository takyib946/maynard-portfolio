import { useRef, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  MotionConfig,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Asterisk, MessageCircle, Phone } from 'lucide-react';

const portrait = 'https://i.ibb.co/1fv4JyTD/a-clean-cutout-transparent-background-portrait-ima.png';
const contactNumber = '0547932039';
const internationalNumber = '233547932039';

const marqueeImages = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

const services = [
  {
    number: '01',
    name: '3D Modeling',
    description: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    number: '02',
    name: 'Rendering',
    description: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    number: '03',
    name: 'Motion Design',
    description: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    number: '04',
    name: 'Branding',
    description: 'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.',
  },
  {
    number: '05',
    name: 'Web Design',
    description: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

const projects = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client · Digital Experience',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    ],
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal · Art Direction',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    ],
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client · Visual Identity',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    ],
  },
];

function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ContactButton({ href = '#contact' }: { href?: string }) {
  return (
    <a className="contact-button" href={href}>
      <span>Contact Me</span>
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
    </a>
  );
}

function Magnet({ children }: { children: ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.3 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.3 });

  function move(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    const reach = 150;
    if (Math.abs(relX) < bounds.width / 2 + reach && Math.abs(relY) < bounds.height / 2 + reach) {
      x.set(relX / 3);
      y.set(relY / 3);
    }
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div className="magnet" style={{ x: smoothX, y: smoothY }} onMouseMove={move} onMouseLeave={reset}>
      {children}
    </motion.div>
  );
}

function HeroSection() {
  const nav = [
    ['About', '#about'],
    ['Price', '#services'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ];

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <FadeIn className="hero-nav-wrap" y={-20}>
        <nav className="hero-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <a href={href} key={label}>{label}</a>
          ))}
        </nav>
      </FadeIn>

      <div className="hero-title-window">
        <motion.h1
          id="hero-title"
          className="hero-heading hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Hi, i’m maynard
        </motion.h1>
      </div>

      <div className="hero-portrait" aria-hidden="true">
        <Magnet>
          <motion.img
            src={portrait}
            alt=""
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </Magnet>
      </div>

      <div className="hero-bottom">
        <FadeIn delay={0.35} y={20} className="hero-intro">
          <p>a 3d creator driven by crafting striking and unforgettable projects</p>
          <span className="hero-location"><span className="status-dot" /> Independent creator · Available worldwide</span>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <div className="hero-index" aria-hidden="true"><span>Portfolio / 2026</span><span>Scroll to explore <ArrowDown size={14} /></span></div>
    </section>
  );
}

function MarqueeRow({ images, direction, sectionProgress }: {
  images: string[];
  direction: 'right' | 'left';
  sectionProgress: MotionValue<number>;
}) {
  const x = useTransform(sectionProgress, [0, 1], direction === 'right' ? [-200, 100] : [100, -200]);
  const allImages = [...images, ...images, ...images];
  return (
    <motion.div className="marquee-track" style={{ x }}>
      {allImages.map((src, i) => (
        <div className="marquee-tile" key={`${src}-${i}`}>
          <img src={src} alt="3D and digital design project preview" loading="lazy" />
          <span className="marquee-tile-index">0{(i % images.length) + 1}</span>
        </div>
      ))}
    </motion.div>
  );
}

function MarqueeSection() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const rowOne = marqueeImages.slice(0, 11);
  const rowTwo = marqueeImages.slice(11);

  return (
    <section className="marquee-section" ref={section} aria-label="Selected visual explorations">
      <div className="marquee-heading"><span>01 — Visual explorations</span><span>Selected moving images</span></div>
      <div className="marquee-rows">
        <MarqueeRow images={rowOne} direction="right" sectionProgress={scrollYProgress} />
        <MarqueeRow images={rowTwo} direction="left" sectionProgress={scrollYProgress} />
      </div>
    </section>
  );
}

function Character({ char, index, total, progress }: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = 0.08 + (index / total) * 0.78;
  const end = Math.min(start + 0.08, 1);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  return <motion.span aria-hidden="true" style={{ opacity }}>{char}</motion.span>;
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const characters = Array.from(text);

  return (
    <p className="about-copy" ref={ref} aria-label={text}>
      {characters.map((char, index) => (
        <Character char={char} index={index} total={characters.length} progress={scrollYProgress} key={`${index}-${char}`} />
      ))}
    </p>
  );
}

const decorations = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Moon', className: 'deco-moon', delay: 0.1, x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: 'Abstract 3D sculptural object', className: 'deco-left-object', delay: 0.25, x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Lego-inspired 3D icon', className: 'deco-lego', delay: 0.15, x: 80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: 'Abstract 3D composition', className: 'deco-right-object', delay: 0.3, x: 80,
  },
];

function AboutSection() {
  const copy = "Hi, I'm Maynard, an aspiring programmer and a student at the University of Education, Winneba (UEW). I'm passionate about technology, problem-solving, and building innovative digital solutions. I'm constantly learning, improving my skills, and turning creative ideas into reality through code.";
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-orbit" aria-hidden="true" />
      {decorations.map((item) => (
        <FadeIn key={item.className} className={`about-decoration ${item.className}`} delay={item.delay} x={item.x} y={0} duration={0.9}>
          <img src={item.src} alt={item.alt} loading="lazy" />
        </FadeIn>
      ))}
      <div className="about-content">
        <FadeIn y={40}>
          <p className="eyebrow light-eyebrow"><Asterisk size={15} /> A little about me</p>
          <h2 className="hero-heading section-title" id="about-title">About me</h2>
        </FadeIn>
        <AnimatedText text={copy} />
        <FadeIn delay={0.15}>
          <ContactButton />
        </FadeIn>
      </div>
      <span className="section-vertical-label" aria-hidden="true">Curiosity into craft</span>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-topline"><span>02 — What I do</span><span>From first sketch to final frame</span></div>
      <FadeIn y={40}>
        <h2 id="services-title" className="section-title service-title">Services<span className="title-period">.</span></h2>
      </FadeIn>
      <div className="services-list">
        {services.map((service, index) => (
          <FadeIn key={service.number} delay={index * 0.1} y={30} className="service-motion">
            <article className="service-item">
              <span className="service-number">{service.number}</span>
              <div className="service-copy">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
              <ArrowUpRight className="service-arrow" aria-hidden="true" strokeWidth={1.3} />
            </article>
          </FadeIn>
        ))}
      </div>
      <div className="services-bottomline"><span>Independent by design</span><span>Thoughtful details. Lasting impact.</span></div>
    </section>
  );
}

function ProjectCard({ project, index, total }: {
  project: (typeof projects)[number];
  index: number;
  total: number;
}) {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const smoothScale = useSpring(scale, { stiffness: 110, damping: 24 });

  return (
    <section className="project-slot" ref={section}>
      <motion.article className="project-card" style={{ scale: smoothScale, top: `calc(6rem + ${index * 28}px)` }}>
        <div className="project-card-header">
          <span className="project-number">{project.number}</span>
          <div className="project-title-block">
            <span className="project-category">{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          <a className="live-project-button" href="#contact" aria-label={`Ask about ${project.name}`}>
            Live Project <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
        <div className="project-image-grid">
          <div className="project-image-column">
            <img src={project.images[0]} alt={`${project.name} visual, detail one`} loading="lazy" />
            <img src={project.images[1]} alt={`${project.name} visual, detail two`} loading="lazy" />
          </div>
          <img className="project-image-tall" src={project.images[2]} alt={`${project.name} visual, full composition`} loading="lazy" />
        </div>
        <div className="project-card-foot"><span>Visual identity / 3D art direction</span><span>MAYNARD® <Asterisk size={14} /></span></div>
      </motion.article>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-heading-row">
        <p className="eyebrow"><Asterisk size={15} /> 03 — Selected work</p>
        <span className="projects-aside">Ideas made tangible<br />2023 — 2026</span>
      </div>
      <FadeIn y={40}>
        <h2 id="projects-title" className="hero-heading section-title projects-title">Project<span className="title-period">.</span></h2>
      </FadeIn>
      <div className="project-stack">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} total={projects.length} />
        ))}
      </div>
      <footer className="projects-footer" id="contact">
        <div>
          <p className="eyebrow"><span className="status-dot" /> Open for select projects</p>
          <h2>Have a good one<br />in mind?</h2>
          <div className="contact-actions" aria-label="Contact MAYNARD">
            <a className="contact-option" href={`https://wa.me/${internationalNumber}`} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={20} strokeWidth={1.7} />
              <span><small>WhatsApp</small><strong>{contactNumber}</strong></span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className="contact-option" href={`tel:+${internationalNumber}`}>
              <Phone aria-hidden="true" size={20} strokeWidth={1.7} />
              <span><small>Call</small><strong>{contactNumber}</strong></span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
        <a className="footer-back-top" href="#hero-title">Back to top <ArrowUpRight aria-hidden="true" size={17} /></a>
        <div className="footer-meta"><span>© MAYNARD 2026</span><a href="#hero-title">Back to top ↑</a><span>Independent creator · Worldwide</span></div>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="site-shell min-h-screen overflow-x-clip bg-[#0C0C0C] font-['Kanit',sans-serif] text-[#D7E2EA]" id="top">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
      </main>
    </MotionConfig>
  );
}
