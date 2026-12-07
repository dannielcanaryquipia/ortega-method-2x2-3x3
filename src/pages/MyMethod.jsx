import { Link } from "react-router-dom";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import ResponsiveTable from "../components/ResponsiveTable.jsx";
import { Icon } from "@astryxdesign/core/Icon";
import { CaretRight } from "@phosphor-icons/react";
import {
  METHOD_ABOUT,
  METHOD_EVOLUTION,
  METHOD_FAMILY,
  UPGRADE_PATH,
  SPEED_TIPS,
  GEAR,
  METHOD_TODO,
} from "../data/method.js";

const evolutionColumns = [
  { key: "phase", header: "Phase", },
  { key: "before", header: "Before" },
  { key: "now", header: "Now" },
  { key: "gain", header: "Where the time comes from" },
];

const upgradeColumns = [
  { key: "step", header: "When", },
  { key: "name", header: "Corners method" },
  { key: "algs", header: "Algorithms" },
  { key: "looks", header: "Looks" },
  { key: "note", header: "Notes" },
];

function TipGrid({ items }) {
  return (
    <Grid columns={{ minWidth: 220, max: 2 }} gap={3}>
      {items.map((t) => (
        <VStack key={t.t} gap={1}>
          <Text weight="bold">{t.t}</Text>
          <Text type="body" color="secondary">{t.d}</Text>
        </VStack>
      ))}
    </Grid>
  );
}

export default function MyMethod() {
  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <Heading level={1}>{METHOD_ABOUT.title}</Heading>
        <Text type="body" color="secondary">{METHOD_ABOUT.sub}</Text>
      </VStack>

      <Grid columns={{ minWidth: 280, max: 2 }} gap={3} className="bento-list">
        <GridSpan columns="full">
          <VStack gap={3} className="bento-cell">
            <Text type="body">{METHOD_ABOUT.intro}</Text>
            <Grid columns={{ minWidth: 160, max: 4 }} gap={3}>
              {METHOD_ABOUT.stats.map((s) => (
                <VStack key={s.label} gap={1}>
                  <Text type="supporting" color="secondary">{s.label}</Text>
                  <Text weight="bold">{s.value}</Text>
                </VStack>
              ))}
            </Grid>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>From 5 phases to 4</Heading>
            <Text type="body" color="secondary">The method stays corners-first. The changes are fewer looks in the corners and one planned edge phase instead of two.</Text>
            <ResponsiveTable data={METHOD_EVOLUTION} columns={evolutionColumns} idKey="phase" />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>Where it fits</Heading>
            <TipGrid items={METHOD_FAMILY} />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>Upgrade path for the corners</Heading>
            <ResponsiveTable data={UPGRADE_PATH} columns={upgradeColumns} idKey="step" />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>Speed tips</Heading>
            <TipGrid items={SPEED_TIPS} />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>My cube</Heading>
            <Grid columns={{ minWidth: 260, max: 2 }} gap={3}>
              {GEAR.map((g) => (
                <VStack key={g.name} gap={1}>
                  <Text type="supporting" color="secondary">{g.role}</Text>
                  <Text weight="bold">{g.name}</Text>
                  <Text type="body" color="secondary">{g.note}</Text>
                </VStack>
              ))}
            </Grid>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>Still to write down</Heading>
            <Text type="body" color="secondary">These parts are mine to define. The site fills in automatically once they're in the data files.</Text>
            <TipGrid items={METHOD_TODO} />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <HStack gap={2} wrap="wrap" className="case__pn">
            <Button label="Practice plan" variant="secondary" size="sm" as={Link} href="/practice/plan" />
            <Button
              label="Start: Corners"
              variant="primary"
              size="sm"
              as={Link}
              href="/cf/corners"
              icon={<Icon icon={CaretRight} size="sm" aria-hidden="true" />}
            />
          </HStack>
        </GridSpan>
      </Grid>
    </VStack>
  );
}
