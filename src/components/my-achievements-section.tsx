"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Achievement {
  id: number;
  title: string;
  linkedInPostUrl: string;
  description: string;
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: "Bulkpe's API",
    linkedInPostUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:share:7229053706892140544",
    description:
      "Built a developer-facing Bulkpe web experience for real-time API testing and code generation across 40+ languages — focused on DX that actually ships into production codebases.",
  },
  {
    id: 2,
    title: "Keyboard Shortcuts for BulkPe",
    linkedInPostUrl:
      "https://www.youtube.com/embed/nOUPGFeymGg?autoplay=1&mute=1&si=1pjjtEI2wNu4c6cn",
    description:
      "Shipped power-user keyboard shortcuts across Bulkpe workflows so operators move faster without hunting menus — productivity as a first-class feature.",
  },
  {
    id: 3,
    title: "30-Day Challenge: MCA Data Download",
    linkedInPostUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7206267300151259136",
    description:
      "Day 30 of the 30-Day Challenge: MCA filing download for vendor due diligence and compliance — one more proof that shipping cadence beats perfectionism.",
  },
];

const AchievementCard: React.FC<{
  title: string;
  linkedInPostUrl: string;
  description: string;
}> = ({ title, linkedInPostUrl, description }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className="hud-panel overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative h-0 overflow-hidden pb-[56.25%]">
        <iframe
          src={linkedInPostUrl}
          frameBorder="0"
          allowFullScreen
          title={title}
          className="absolute left-0 top-0 h-full w-full"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm text-[var(--fog)]">{description}</p>
      </div>
    </motion.div>
  );
};

const MyAchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Unlocked</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
            Achievements
          </h2>
        </motion.div>
        <div className="flex flex-col gap-6 md:gap-8">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              title={achievement.title}
              linkedInPostUrl={achievement.linkedInPostUrl}
              description={achievement.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyAchievementsSection;
