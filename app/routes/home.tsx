import { About, ContactSection, Hero, HighlightsSection, Skills, Work } from "../components/Landing";
import { useScrollScene } from "../lib/scrollScene.ts";
import { projects } from "../content/projects.ts";
import { profile } from "../content/profile.ts";
import { pageMeta } from "../lib/meta.ts";

export function meta() {
  return pageMeta({
    title: `${profile.siteName}: developer portfolio`,
    description: `${profile.tagline}. Freelancing since ${profile.freelanceSince}. ${projects.length} case studies of Laravel, Flutter, Node and integration work, each backed by its commit or build history.`,
    path: "/",
  });
}

/** The home page: one scrolling page from introduction to contact. */
export default function Home() {
  useScrollScene();
  return (
    <div className="landing">
      <Hero />
      <About />
      <Work />
      <Skills />
      <HighlightsSection />
      <ContactSection />
    </div>
  );
}
