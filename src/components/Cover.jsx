import { MotionConfig, motion } from "framer-motion";
import { PenDrawing, EpeeDrawing } from "./CoverDrawings";
import { profile } from "../data/content";

const enter = {
  initial: { opacity: 0, x: -12, y: 8 },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

function HalfText({ kr, title, children, soft }) {
  return (
    <div className="relative px-6 pt-20 md:px-10 md:pt-[16svh]">
      <h2 className="flex items-baseline gap-3 text-5xl leading-none tracking-[-0.03em] lg:text-7xl">
        {title}
        <span lang="ko" className="kr text-xl font-normal tracking-normal lg:text-2xl">
          {kr}
        </span>
      </h2>
      <p className={`mt-4 lg:text-lg ${soft}`}>{children}</p>
      <span className="text-link mt-6 inline-block font-medium">Enter</span>
    </div>
  );
}

export default function Cover() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="cover" data-theme="split" data-group="home">
        <h1 className="sr-only">{profile.name}, the pen and the sword</h1>
        <div className="cover-split">
          <a href="#academics" className="cover-half pen bg-mun text-mun-ink">
            <HalfText kr="문" title="The Pen" soft="text-mun-ink-soft">
              Cancer research, writing, academics
            </HalfText>
            <motion.div className="cover-drawing" {...enter}>
              <PenDrawing />
            </motion.div>
          </a>

          <a href="#varsity" className="cover-half sword bg-mu text-mu-ink">
            <HalfText kr="무" title="The Sword" soft="text-mu-ink-soft">
              Fencing, athletics, service
            </HalfText>
            <motion.div className="cover-drawing" {...enter}>
              <EpeeDrawing />
            </motion.div>
          </a>
        </div>
      </section>
    </MotionConfig>
  );
}
