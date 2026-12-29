import { SkillWall } from "@/components/sections/SkillWall";
import { Section } from "@/components/ui/Section";
import { projects } from "@/lib/projects";
import { skills } from "@/lib/skills";

/**
 * Skills: a wall of type instead of proficiency bars. A self-assigned
 * percentage cannot be checked by the reader, so the wall shows the evidence:
 * solid words were used in a project on this page, hollow ones were not.
 */
export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <SkillWall
        groups={Object.values(skills)}
        projects={projects.map(({ slug, title, tech }) => ({
          slug,
          title,
          tech,
        }))}
      />
    </Section>
  );
}
