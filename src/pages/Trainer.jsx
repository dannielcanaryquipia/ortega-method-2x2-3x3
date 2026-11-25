import { useEffect, useMemo, useState } from "react";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Card } from "@astryxdesign/core/Card";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Button } from "@astryxdesign/core/Button";
import { SETS } from "../data/sets.js";
import { setStatus, useProgress } from "../lib/progress.js";
import { markTrainer, useTrainer } from "../lib/trainer.js";
import CaseImage from "../components/CaseImage.jsx";

const TRAINABLE = SETS.filter((s) => s.cases.length > 0);

function weightFor(id, progress, trainer) {
  let w = 1;
  const status = progress[id];
  if (status === "learning") w += 4;
  if (!status) w += 1;
  const t = trainer[id];
  if (t?.again) w += t.again * 3;
  return w;
}

function pickCase(cases, progress, trainer, currentId) {
  if (cases.length === 0) return null;
  const pool = cases.length > 1 ? cases.filter((c) => c.id !== currentId) : cases;
  let total = 0;
  const weights = pool.map((c) => {
    const w = weightFor(c.id, progress, trainer);
    total += w;
    return w;
  });
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i += 1) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

export default function Trainer() {
  const progress = useProgress();
  const trainer = useTrainer();
  const [selected, setSelected] = useState(() => [TRAINABLE[0]?.id].filter(Boolean));
  const [revealed, setRevealed] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const cases = useMemo(
    () => TRAINABLE.filter((s) => selected.includes(s.id)).flatMap((s) => s.cases.map((c) => ({ ...c, set: s }))),
    [selected],
  );

  useEffect(() => {
    if (cases.length === 0) {
      setCurrentId(null);
      setRevealed(false);
      return;
    }
    if (!currentId || !cases.some((c) => c.id === currentId)) {
      setCurrentId(pickCase(cases, progress, trainer, null)?.id ?? null);
      setRevealed(false);
    }
  }, [cases, currentId, progress, trainer]);

  const current = cases.find((c) => c.id === currentId) || null;

  const toggleSet = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
  };

  const answer = (result) => {
    if (!current) return;
    const nextProgress = { ...progress, [current.id]: result === "got" ? "learned" : "learning" };
    const prevTrainer = trainer[current.id] || { seen: 0, again: 0 };
    const nextTrainer = {
      ...trainer,
      [current.id]: {
        seen: prevTrainer.seen + 1,
        again: prevTrainer.again + (result === "again" ? 1 : 0),
      },
    };
    setStatus(current.id, nextProgress[current.id]);
    markTrainer(current.id, result === "got" ? "got" : "again");
    const next = pickCase(cases, nextProgress, nextTrainer, current.id);
    setCurrentId(next?.id ?? null);
    setRevealed(false);
  };

  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Heading level={1}>Trainer</Heading>
        <Text type="body" color="secondary">
          Drill random cases from the sets you choose. Reveal the algorithm, then mark whether you got it or need to see it again.
        </Text>
      </VStack>

      <VStack gap={2}>
        <Text type="supporting" color="secondary">Sets</Text>
        <HStack gap={2} wrap="wrap" className="chips--scroll">
          {TRAINABLE.map((s) => (
            <Button
              key={s.id}
              label={`${s.title} (${s.cases.length})`}
              variant={selected.includes(s.id) ? "primary" : "secondary"}
              size="sm"
              onClick={() => toggleSet(s.id)}
            />
          ))}
        </HStack>
      </VStack>

      {current ? (
        <Card elevation="low">
          <VStack gap={4} hAlign="center">
            <VStack gap={1} hAlign="center">
              <Text type="supporting" color="accent">{current.set.title} · {current.group}</Text>
              <Heading level={2}>{current.name}</Heading>
            </VStack>

            <VStack className="trainer__img" hAlign="center">
              <CaseImage alg={current.alg} view={current.set.view} slot={current.slot} />
            </VStack>

            {!revealed ? (
              <Button label="Show algorithm" variant="primary" onClick={() => setRevealed(true)} />
            ) : (
              <VStack gap={3} hAlign="center" width="full">
                <code className="alg alg--big">{current.alg}</code>
                {current.recog && <Text type="body" color="secondary">{current.recog}</Text>}
                <HStack gap={2} wrap="wrap" hAlign="center">
                  <Button label="Again" variant="secondary" onClick={() => answer("again")} />
                  <Button label="Got it" variant="primary" onClick={() => answer("got")} />
                </HStack>
              </VStack>
            )}
          </VStack>
        </Card>
      ) : (
        <Text type="body" color="secondary">Pick a set to start training.</Text>
      )}
    </VStack>
  );
}
