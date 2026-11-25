import { Link } from "react-router-dom";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import CubePlayer from "../components/CubePlayer.jsx";

export default function Lesson({ step, prev, next }) {
  if (!step) {
    return (
      <VStack gap={4}>
        <Heading level={1}>Lesson</Heading>
        <Text type="body" color="secondary">This lesson is not available yet.</Text>
      </VStack>
    );
  }

  const hasMedia = !!step.alg;
  const body = (
    <VStack gap={2} className="bento-cell">
      <Heading level={2}>What to do</Heading>
      <Text type="body">{step.body}</Text>
      {Array.isArray(step.tips) && step.tips.length > 0 && (
        <Grid columns={{ minWidth: 220, max: 3 }} gap={2}>
          {step.tips.map((t) => (
            <VStack key={t.t} gap={1}>
              <Text weight="bold">{t.t}</Text>
              <Text type="body" color="secondary">{t.d}</Text>
            </VStack>
          ))}
        </Grid>
      )}
    </VStack>
  );

  const nav = (
    <HStack gap={2} wrap="wrap" className="case__pn">
      {prev ? (
        <Button
          label={prev.title}
          variant="secondary"
          size="sm"
          as={Link}
          href={prev.path}
          icon={<Icon icon={CaretLeft} size="sm" aria-hidden="true" />}
        />
      ) : (
        <Text as="span" />
      )}
      {next ? (
        <Button
          label={next.title}
          variant="secondary"
          size="sm"
          as={Link}
          href={next.path}
          icon={<Icon icon={CaretRight} size="sm" aria-hidden="true" />}
        />
      ) : (
        <Text as="span" />
      )}
    </HStack>
  );

  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <Heading level={1}>{step.title}</Heading>
        {step.sub && <Text type="body" color="secondary">{step.sub}</Text>}
      </VStack>

      {hasMedia ? (
        <VStack className="notation">
          <Grid columns={{ minWidth: 280, max: 2 }} gap={3} className="notation__list bento-list">
            <GridSpan columns="full">{body}</GridSpan>
            <GridSpan columns="full">
              <VStack gap={2} className="bento-cell">{nav}</VStack>
            </GridSpan>
          </Grid>
          <VStack as="aside" className="notation__player">
            <VStack className="sticky">
              <VStack gap={1}>
                <Text weight="bold" size="xl">Example</Text>
                <Text type="body" color="secondary">{step.algLabel || "Watch the move sequence."}</Text>
              </VStack>
              <CubePlayer alg={step.alg} puzzle={step.puzzle || "3x3x3"} stickering={step.stickering} anchor="start" autoLoop compact showFingers />
            </VStack>
          </VStack>
        </VStack>
      ) : (
        <Grid columns={{ minWidth: 280, max: 2 }} gap={3} className="bento-list">
          <GridSpan columns="full">{body}</GridSpan>
          <GridSpan columns="full">
            <VStack gap={2} className="bento-cell">{nav}</VStack>
          </GridSpan>
        </Grid>
      )}
    </VStack>
  );
}