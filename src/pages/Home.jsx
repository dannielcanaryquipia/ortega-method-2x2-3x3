import { Link } from "react-router-dom";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Card } from "@astryxdesign/core/Card";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Button } from "@astryxdesign/core/Button";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Icon } from "@astryxdesign/core/Icon";
import { ArrowRight } from "@phosphor-icons/react";
import { SETS } from "../data/sets.js";
import { CF_PHASES } from "../data/cornersFirst.js";
import { METHOD_ABOUT } from "../data/method.js";
import { useProgress } from "../lib/progress.js";
import CaseImage from "../components/CaseImage.jsx";

export default function Home() {
  const progress = useProgress();
  const showcase = { "ortega-oll": "ortega-oll-sune", "ortega-pbl": "ortega-pbl-adj-top" };

  const findSet = (id) => SETS.find((s) => s.id === id);

  const trackOne = [
    { title: "Notation", sub: "Moves & finger tricks", intro: "R, R', R2, wide moves, M E S slices and x y z rotations, with the finger trick for each.", path: "/notation", meta: null, ex: null, view: null, total: null, learned: null },
    { title: "First face", sub: "Make the white face", intro: "Build the white face on the 2x2 before orienting the top.", path: "/ortega/first-face", meta: "Lesson", ex: null, view: null, total: null, learned: null },
    ...["ortega-oll", "ortega-pbl"].map((id) => {
      const s = findSet(id);
      const learned = s.cases.filter((c) => progress[c.id] === "learned").length;
      const ex = s.cases.find((c) => c.id === showcase[s.id]) || s.cases[0];
      return { title: s.title, sub: s.subtitle, intro: s.intro, path: s.path, meta: `${learned}/${s.cases.length} learned`, ex, view: s.view, total: s.cases.length, learned };
    }),
  ];

  const trackTwo = [
    { title: METHOD_ABOUT.title, sub: METHOD_ABOUT.sub, intro: METHOD_ABOUT.intro, path: "/cf/about", meta: "About", ex: null, view: null, total: null, learned: null },
    ...CF_PHASES.map((p) => ({
    title: p.title,
    sub: p.sub,
    intro: p.body,
    path: p.id === "corners" ? "/cf/corners" : p.id === "ud-edges" ? "/cf/ud-edges" : p.id === "eo" ? "/cf/eo" : "/cf/middle",
    meta: p.cases.length ? `${p.cases.length} cases` : "Lesson",
    ex: null,
    view: null,
    total: null,
    learned: null,
  })),
  ];

  const renderTrack = (label, steps) => (
    <VStack gap={3}>
      <Heading level={2}>{label}</Heading>
      {steps.map((st, i) => (
        <Card key={st.path} elevation="low">
          <VStack gap={3}>
            <HStack gap={2} vAlign="center">
              <Text weight="bold">{i + 1}. {st.title}</Text>
              <Text type="supporting" color="secondary">{st.sub}</Text>
            </HStack>
            <Text type="body" color="secondary">{st.intro}</Text>
            {st.total != null && (
              <ProgressBar label={`${st.learned} of ${st.total} learned`} value={(100 * st.learned) / st.total} hasValueLabel />
            )}
            <HStack gap={2} vAlign="center" hAlign="between">
              <HStack gap={2} vAlign="center">
                {st.ex && <VStack width={72}><CaseImage alg={st.ex.alg} view={st.view} slot={st.ex.slot} /></VStack>}
                {st.meta && <Text type="supporting" color="secondary">{st.meta}</Text>}
              </HStack>
              <Button label="Open" variant="secondary" size="sm" href={st.path} as={Link} />
            </HStack>
          </VStack>
        </Card>
      ))}
    </VStack>
  );

  return (
    <VStack gap={6}>
      <VStack gap={3}>
        <Heading level={1}>Solve corners first — on the 2x2 and the 3x3.</Heading>
        <Text type="body" color="secondary">
          Learn Ortega on the 2x2, then use the same corners to solve a 3x3 your own way. Every case has a diagram and a 3D cube that plays the algorithm move by move.
        </Text>
        <Button label="Start with notation" variant="primary" endContent={<Icon icon={ArrowRight} size="sm" />} href="/notation" as={Link} width="fit-content" />
      </VStack>
      {renderTrack("2x2 Ortega", trackOne)}
      {renderTrack("3x3 Corners-First", trackTwo)}
    </VStack>
  );
}