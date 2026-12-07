import { Link } from "react-router-dom";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import ResponsiveTable from "../components/ResponsiveTable.jsx";
import { PRACTICE_PLAN, PRACTICE_RULES, METHOD_ABOUT } from "../data/method.js";

const columns = [
  { key: "week", header: "Week" },
  { key: "focus", header: "Focus" },
  { key: "drill", header: "Daily drill" },
  { key: "target", header: "Target" },
];

export default function PracticePlan() {
  const start = METHOD_ABOUT.stats.find((s) => s.label === "Current 3x3 average");
  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <Heading level={1}>Practice plan</Heading>
        <Text type="body" color="secondary">8 weeks, from Ortega to a sub-28 s average</Text>
      </VStack>

      <Grid columns={{ minWidth: 280, max: 2 }} gap={3} className="bento-list">
        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Text type="body">
              Each week adds one skill. Starting point: {start ? start.value : "my current average"}.
            </Text>
            <VStack gap={1}>
              {PRACTICE_RULES.map((r) => (
                <Text key={r} type="body" color="secondary">• {r}</Text>
              ))}
            </VStack>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <ResponsiveTable data={PRACTICE_PLAN} columns={columns} idKey="week" />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <HStack gap={2} wrap="wrap" className="case__pn">
            <Button label="Trainer" variant="secondary" size="sm" as={Link} href="/trainer" />
            <Button label="Timer" variant="secondary" size="sm" as={Link} href="/timer" />
          </HStack>
        </GridSpan>
      </Grid>
    </VStack>
  );
}
