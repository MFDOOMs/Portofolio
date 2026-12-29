/**
 * Six of the fifteen statements in the project's questionnaire, two for each
 * dimension, word for word and in its order.
 */
export const statements = [
  {
    style: "Visual",
    text: "I learn better by reading what the teacher writes on the chalkboard.",
  },
  {
    style: "Auditory",
    text: "When the teacher tells me the instructions, I understand better.",
  },
  {
    style: "Kinesthetic",
    text: "I prefer to learn by doing something in class.",
  },
  {
    style: "Visual",
    text: "I learn better by reading than by listening to someone.",
  },
  {
    style: "Auditory",
    text: "I learn better in class when the teacher gives a lecture.",
  },
  {
    style: "Kinesthetic",
    text: "I enjoy learning in class by doing experiments.",
  },
] as const;

export const styles = ["Visual", "Auditory", "Kinesthetic"] as const;
export type Style = (typeof styles)[number];

/** One answer per statement, 1 to 5; null while unanswered. */
export type Answers = readonly (number | null)[];

/** Mean answer per style, 0 while nothing in it is answered. */
export function scores(answers: Answers): Record<Style, number> {
  const mean = (style: Style) => {
    const given = answers.filter(
      (answer, i) => answer !== null && statements[i].style === style,
    ) as number[];
    return given.length ? given.reduce((a, b) => a + b, 0) / given.length : 0;
  };
  return {
    Visual: mean("Visual"),
    Auditory: mean("Auditory"),
    Kinesthetic: mean("Kinesthetic"),
  };
}

/**
 * The strongest style, or "Inconclusive" when there is no single one: the
 * short version of the project's validation layer. Null until all are answered.
 */
export function verdict(answers: Answers): Style | "Inconclusive" | null {
  if (answers.includes(null)) return null;
  const result = scores(answers);
  const highest = Math.max(...Object.values(result));
  const leaders = styles.filter((style) => result[style] === highest);
  return leaders.length === 1 ? leaders[0] : "Inconclusive";
}
