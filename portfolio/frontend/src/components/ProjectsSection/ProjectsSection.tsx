import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { portfolioAPI, IProject } from "@/services/api";
import TextType from "../TextType";
import "./ProjectsSection.css";

const IMAGES = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
];

const calculateSpotlightValues = (radius: number) => ({ proximity: radius * 0.5, fadeDistance: radius * 0.75 });

const updateCardGlowProperties = (card: Element, mouseX: number, mouseY: number, glow: number, radius: number) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;
  (card as HTMLElement).style.setProperty('--glow-x', `${relativeX}%`);
  (card as HTMLElement).style.setProperty('--glow-y', `${relativeY}%`);
  (card as HTMLElement).style.setProperty('--glow-intensity', glow.toString());
  (card as HTMLElement).style.setProperty('--glow-radius', `${radius}px`);
};

const GlobalSpotlight = ({ gridRef, enabled = true, spotlightRadius = 300, glowColor = "132, 0, 255" }: any) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gridRef?.current || !enabled) return;

    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `position: fixed; width: 800px; height: 800px; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(${glowColor}, 0.15) 0%, rgba(${glowColor}, 0.08) 15%, rgba(${glowColor}, 0.04) 25%, rgba(${glowColor}, 0.02) 40%, rgba(${glowColor}, 0.01) 65%, transparent 70%); z-index: 200; opacity: 0; transform: translate(-50%, -50%); mix-blend-mode: screen;`;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !gridRef.current) return;
      const section = gridRef.current.closest('section');
      const rect = section?.getBoundingClientRect();
      const mouseInside = rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      const cards = gridRef.current.querySelectorAll('.magic-bento-card');

      if (!mouseInside) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
        cards.forEach((card) => card.style.setProperty('--glow-intensity', '0'));
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;
      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const distance = Math.hypot(e.clientX - (cardRect.left + cardRect.width / 2), e.clientY - (cardRect.top + cardRect.height / 2)) - Math.max(cardRect.width, cardRect.height) / 2;
        minDistance = Math.min(minDistance, Math.max(0, distance));
        const clampedDistance = Math.max(0, distance);
        const glow = clampedDistance <= proximity ? 1 : clampedDistance <= fadeDistance ? (fadeDistance - clampedDistance) / (fadeDistance - proximity) : 0;
        updateCardGlowProperties(card, e.clientX, e.clientY, glow, spotlightRadius);
      });

      gsap.to(spotlightRef.current, { left: e.clientX, top: e.clientY, duration: 0.1, ease: 'power2.out' });
      gsap.to(spotlightRef.current, { opacity: minDistance <= proximity ? 0.8 : minDistance <= fadeDistance ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 : 0, duration: 0.2, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      gridRef.current?.querySelectorAll('.magic-bento-card').forEach((card) => card.style.setProperty('--glow-intensity', '0'));
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      spotlightRef.current?.remove();
    };
  }, [gridRef, enabled, spotlightRadius, glowColor]);

  return null;
};

export default function ProjectsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await portfolioAPI.getProjects();
        setProjects(data);
      } catch (err) {
        console.error('Failed to fetch projects:', err);
        setError(err instanceof Error ? err.message : 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (error) {
    return (
      <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500"
          >
            <TextType
              as="span"
              text="Projects"
              startOnVisible={true}
              typingSpeed={60}
              loop={false}
              showCursor={true}
              cursorClassName="text-purple-500"
            />
          </motion.h2>
        </div>
        <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 rounded-lg text-red-800 dark:text-red-200">
          <p>Failed to load projects: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500">
      <GlobalSpotlight gridRef={gridRef} />
      <div className="mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500"
        >
          <TextType
            as="span"
            text="Projects"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-purple-500"
          />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-zinc-600 dark:text-zinc-400 mt-4 max-w-2xl transition-colors duration-500"
        >
          A showcase of complex systems, AI applications, and scalable platforms I've engineered.
        </motion.p>
      </div>

      <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
        {loading ? (
          // Loading skeleton
          <>
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={`skeleton-${i}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="group relative rounded-[2rem] overflow-hidden glass-panel animate-pulse"
              >
                <div className="aspect-[4/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="h-8 bg-zinc-300 dark:bg-zinc-700 rounded w-2/3 mb-4" />
                  <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full mb-6" />
                </div>
              </motion.div>
            ))}
          </>
        ) : projects.length > 0 ? (
          projects.map((project, index) => {
            const projectImage = project.image || IMAGES[index % IMAGES.length];
            const projectLink = project.live_url || project.repository_url;

            const CardContainer = projectLink ? "a" : "div";
            const cardProps = projectLink
              ? { href: projectLink, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="magic-bento-card magic-bento-card--border-glow group relative rounded-[2rem] overflow-hidden glass-panel cursor-pointer hover:bg-white/80 dark:hover:bg-zinc-900/50 block transition-colors duration-500"
              >
                <CardContainer {...cardProps} className="block relative h-full w-full">
                  <div className="aspect-[4/3] overflow-hidden bg-transparent relative transition-colors duration-500">
                    <img
                      src={projectImage}
                      alt={project.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = IMAGES[index % IMAGES.length];
                      }}
                      className="w-full h-full object-cover opacity-80 dark:opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 dark:from-black dark:via-black/50 to-transparent transition-colors duration-500" />
                  </div>

                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="flex justify-between items-end mb-4">
                      <h3 className="text-2xl font-bold text-black dark:text-white transition-colors duration-500">
                        {project.title}
                      </h3>
                      {projectLink && (
                        <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 backdrop-blur-md flex items-center justify-center text-black dark:text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-black/10 dark:border-white/20">
                          <ArrowUpRight className="w-5 h-5" />
                        </div>
                      )}
                    </div>

                    <p className="text-zinc-700 dark:text-zinc-300 text-sm mb-6 line-clamp-2 transition-colors duration-500">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech_list.slice(0, 3).map((tech, idx) => (
                        <span
                          key={`${project.id}-tech-${idx}`}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-200 backdrop-blur-md border border-black/10 dark:border-white/10 transition-colors duration-500"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech_list.length > 3 && (
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/5 dark:bg-white/5 text-zinc-500 dark:text-zinc-400 backdrop-blur-md border border-black/5 dark:border-white/5 transition-colors duration-500">
                          +{project.tech_list.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContainer>
              </motion.div>
            );
          })
        ) : (
          <div className="col-span-2 text-center py-12">
            <p className="text-zinc-600 dark:text-zinc-400">No projects found.</p>
          </div>
        )}
      </div>
    </section>
  );
}