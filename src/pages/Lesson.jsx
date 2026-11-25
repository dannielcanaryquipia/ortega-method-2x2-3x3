import { VStack } from "@astryxdesign/core/Stack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";

// Minimal shell for T4. T5 fills in body, prev/next and the side media.
export default function Lesson({ step }) {
  return (
    <VStack gap={4}>
      <Heading level={1}>{step?.title || "Lesson"}</Heading>
      {step?.sub && <Text type="body" color="secondary">{step.sub}</Text>}
      {step?.body && <Text type="body">{step.body}</Text>}
    </VStack>
  );
}