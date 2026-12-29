"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";
import type { Project } from "@/lib/projects";
import type { SkillGroup } from "@/lib/skills";

type SkillWallProps = {
  groups: readonly SkillGroup[];
  projects: readonly Pick<Project, "slug" | "title" | "tech">[];
};

/**
 * Pointing at a skill marks the projects that used it, and pointing at a
 * project marks its skills. Keyboard focus and a tap do the same as a hover.
 */
export function SkillWall({ groups, projects }: SkillWallProps) {
  const [active, setActive] = useState<string | null>(null);

  const point = (name: string) => ({
    onPointerEnter: () => setActive(name),
    onPointerLeave: () => setActive(null),
    onFocus: () => setActive(name),
    onBlur: () => setActive(null),
    onClick: () => setActive(name),
  });

  return (
    <>
      <p className="mb-4 max-w-[62ch] text-lg">
        Solid words were used in the projects below. Pick one to see where.
      </p>
      <div className="bg-paper border-ink top-header sticky z-10 border-y-2 py-2">
        <ul className="flex flex-wrap gap-x-4 max-sm:text-sm">
          {projects.map((project) => (
            <li key={project.slug}>
              <a
                href={`#project-${project.slug}`}
                className={cn(
                  "inline-block px-1 py-1 font-semibold underline decoration-2 underline-offset-4 transition",
                  (active === project.title ||
                    project.tech.includes(active ?? "")) &&
                    "bg-fire-deep text-paper",
                )}
                {...point(project.title)}
              >
                {project.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {groups.map((group) => (
        <div
          key={group.title}
          className="border-ink grid gap-x-8 gap-y-3 border-b-2 py-6 lg:grid-cols-[11rem_1fr]"
        >
          <h3 className="text-base font-semibold lg:pt-3">{group.title}</h3>
          <ul className="font-display flex flex-wrap gap-x-7 gap-y-2 text-[clamp(2rem,5vw,4.25rem)] leading-none uppercase">
            {group.items.map((item) => {
              const users = projects.filter((p) => p.tech.includes(item));
              if (users.length === 0) {
                return (
                  <li key={item} className="hollow">
                    {item}
                  </li>
                );
              }
              const marked =
                active === item || users.some((p) => p.title === active);
              return (
                <li key={item}>
                  <button
                    type="button"
                    className={cn(
                      "text-left uppercase transition",
                      marked && "text-fire",
                    )}
                    {...point(item)}
                  >
                    {item}
                    <span className="sr-only">
                      , used in {users.map((p) => p.title).join(" and ")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}
