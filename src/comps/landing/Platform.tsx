import { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

type Agent = {
  name: string;
  role?: string;
  about?: string;
  comingSoon?: boolean;
  fan: { x: string; y: number; rotate: number; z: number };
};

const AGENTS: Agent[] = [
  { name: "Scribe", role: "Job Architect", about: "Define role requirements, establish screening criteria, share them with hiring manager for feedback, and post the role on socials.", fan: { x: "158%", y: 64, rotate: -11, z: 1 } },
  { name: "Scout", role: "Screener", about: "Connect your existing hiring tool, score applications against the approved criteria, and receive a competitive ranked shortlist.", fan: { x: "95%", y: 24, rotate: -7, z: 2 } },
  { name: "Sync", role: "Interview Scheduler", about: "Connect your calendar, coordinate interviewer availability, find open interview times, and manage candidate interview invitations.", fan: { x: "32%", y: 4, rotate: -2, z: 3 } },
  { name: "Pulse", role: "Communicator", about: "Generate candidate email templates, manage candidate updates, automate application follow-ups, and hiring communications.", fan: { x: "-32%", y: 4, rotate: 2, z: 3 } },
  { name: "Hunt", comingSoon: true, fan: { x: "-95%", y: 24, rotate: 7, z: 2 } },
  { name: "Probe", comingSoon: true, fan: { x: "-158%", y: 64, rotate: 11, z: 1 } },
];

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1240px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

function AgentCard({ agent, num, openness, mobile }: { agent: Agent; num: number; openness: MotionValue<number>; mobile: boolean }) {
  const x = useTransform(openness, [0, 1], [agent.fan.x, "0%"]);
  const y = useTransform(openness, [0, 1], [agent.fan.y, 0]);
  const rotate = useTransform(openness, [0, 1], [agent.fan.rotate, 0]);
  const delay = (num - 1) * 0.12;

  return (
    <motion.div className="agent-slot" style={{ x, y, rotate, zIndex: agent.fan.z }}>
      <motion.div
        key={String(mobile)}
        className="agent-card"
        data-num={String(num).padStart(2, "0")}
        initial={mobile ? { opacity: 0, y: 56, scale: 0.92, filter: "blur(10px)" } : false}
        whileInView={mobile ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : undefined}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {mobile && (
          <motion.div
            className="agent-bar"
            style={{ transformOrigin: "left", scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: delay + 0.35, ease: EASE }}
          />
        )}
        <img
          className={agent.comingSoon ? "agent-img agent-egg" : "agent-img"}
          src={`/images/agents/${agent.comingSoon ? "avatars" : "cutouts"}/${agent.name.toLowerCase()}${agent.comingSoon ? "-egg" : ""}.webp`}
          alt=""
          width={320}
          height={320}
          loading="lazy"
        />
        {agent.comingSoon && <span className="agent-status">Hatching soon</span>}
        {agent.about && <p className="agent-about mt-2">{agent.about}</p>}
        <div className="agent-foot">
          <div className="agent-name syne">{agent.name}</div>
          {agent.role && <div className="agent-role">{agent.role}</div>}
        </div>
      </motion.div>
    </motion.div>
  );
}

const SNAP = 1;
const LOOSEN = 0.3;

export default function Platform() {
  const rowRef = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  const openness = useMotionValue(0);
  const open = useRef(false);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "end 85%"] });

  const sync = (p: number) => {
    if (p >= SNAP) {
      if (!open.current) {
        open.current = true;
        animate(openness, 1, { duration: 0.9, ease: EASE });
      }
    } else if (open.current) {
      open.current = false;
      animate(openness, (LOOSEN * p) / SNAP, { duration: 0.6, ease: EASE });
    } else if (!openness.isAnimating()) {
      openness.set((LOOSEN * p) / SNAP);
    }
  };

  useMotionValueEvent(scrollYProgress, "change", sync);
  useEffect(() => sync(scrollYProgress.get()), []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="platform" id="platform">
      <div className="platform-inner">
        <motion.h2
          className="platform-title syne"
          initial={{ opacity: 0, y: 28, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
        >
          Agents that work as an <em>entire hiring team</em>
        </motion.h2>
        <motion.p
          className="platform-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
        >
          Create roles, connect your existing hiring tool, generate ranked shortlist, <br /> schedule interviews, and manage candidate communications
        </motion.p>
        <div ref={rowRef} className="platform-grid">
          {AGENTS.map((agent, i) => (
            <AgentCard key={agent.name} agent={agent} num={i + 1} openness={openness} mobile={mobile} />
          ))}
        </div>
      </div>
    </section>
  );
}
