import { useMemo, useState } from "react";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import CubePlayer from "./CubePlayer.jsx";

// Shared 3D walkthrough for the corners-first phases with white on the left and yellow on
// the right. The player is turned with `z` after the site's usual `z2`, so white sits left,
// yellow right, green in front. `stickering` greys out pieces that don't matter.
//   guide:  { title, hold, read, pattern, fingers }
//   tabs:   optional [{ id, label }] — cases carry `tab`; omit for a single list
//   cases:  [{ id, name, alg, tab? , group? }]
//   lines:  (case) => string[]  step-by-step explanation
//   extra:  (case) => string     optional line under the algorithm (e.g. recognition)
//   pickLabel, stickering(case), slot(case), watch
export default function CfExplorer({ guide, tabs, cases, lines, extra, pickLabel, stickering, slot, watch }) {
  const [tab, setTab] = useState(tabs ? tabs[0].id : null);
  const shown = tabs ? cases.filter((c) => c.tab === tab) : cases;
  const [id, setId] = useState(shown[0].id);
  const current = shown.find((c) => c.id === id) || shown[0];
  const steps = useMemo(() => lines(current), [current, lines]);

  const pickTab = (t) => { setTab(t); setId(cases.find((c) => c.tab === t).id); };

  return (
    <VStack gap={3} className="notation">
      <Grid columns={{ minWidth: 280, max: 2 }} gap={3} className="notation__list bento-list">
        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>{guide.title}</Heading>
            <Text type="body">{guide.hold}</Text>
            <Text type="body" color="secondary">{guide.read}</Text>
            {tabs && (
              <HStack gap={2} wrap="wrap" className="chips--scroll">
                {tabs.map((t) => (
                  <Button key={t.id} label={t.label} variant={tab === t.id ? "primary" : "secondary"} size="sm" onClick={() => pickTab(t.id)} />
                ))}
              </HStack>
            )}
            {pickLabel && <Text type="supporting" color="secondary">{typeof pickLabel === "function" ? pickLabel(tab) : pickLabel}</Text>}
            <HStack gap={2} wrap="wrap" className="chips--scroll">
              {shown.map((c) => (
                <Button key={c.id} label={c.name} variant={current.id === c.id ? "primary" : "secondary"} size="sm" onClick={() => setId(c.id)} />
              ))}
            </HStack>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <HStack gap={2} vAlign="center" wrap="wrap">
              <Text weight="bold" size="xl">{current.alg}</Text>
              <Text type="supporting" color="secondary">{current.alg.split(" ").length} moves · M and U only</Text>
            </HStack>
            {extra && extra(current) && <Text type="body">{extra(current)}</Text>}
            <VStack gap={1}>
              {steps.map((s, i) => (
                <Text key={i} type="body" color={i === 0 ? "primary" : "secondary"}>{s}</Text>
              ))}
            </VStack>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Text weight="bold">Why it works</Text>
            <Text type="body" color="secondary">{guide.pattern}</Text>
            <Text weight="bold">Finger tricks</Text>
            <Text type="body" color="secondary">{guide.fingers}</Text>
          </VStack>
        </GridSpan>
      </Grid>

      <VStack as="aside" className="notation__player">
        <VStack className="sticky">
          <VStack gap={1}>
            <Text weight="bold" size="xl">Watch it</Text>
            <Text type="body" color="secondary">{watch}</Text>
          </VStack>
          <CubePlayer key={current.id} alg={current.alg} setup="z" stickering={stickering(current)} anchor="end" slot={slot ? slot(current) : undefined} compact showFingers />
        </VStack>
      </VStack>
    </VStack>
  );
}
