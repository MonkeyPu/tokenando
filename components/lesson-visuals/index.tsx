import type { ComponentType } from "react";
import type { Look } from "@/lib/assistant";
import { InstantLesson } from "./context";
import StoryBeats from "./StoryBeats";
import { BEATS } from "./beats";
import TuringTest from "./TuringTest";
import HistoryTimeline from "./HistoryTimeline";
import NextToken from "./NextToken";
import SmartAutocomplete from "./SmartAutocomplete";
import TrainingPile from "./TrainingPile";
import AfterTraining from "./AfterTraining";
import FailureModes from "./FailureModes";
import Hallucination from "./Hallucination";
import TokenSplit from "./TokenSplit";
import TokenReuse from "./TokenReuse";
import StrawberryAsk from "./StrawberryAsk";
import LetterBlind from "./LetterBlind";
import VectorMap from "./VectorMap";
import VectorMath from "./VectorMath";
import VectorPredict from "./VectorPredict";
import ContextWindow from "./ContextWindow";
import LanguageCost from "./LanguageCost";
import {
  TierLadder,
  TierSpread,
  VersionChurn,
  JobRouter,
  RocketBulb,
  ClosedBox,
  OpenWeights,
  TradeoffScale,
  TokenMeter,
  ThinkMeter,
  SpendTips,
} from "./choose";

// Register a scene here and reference its key from a card's `visual` field.
// Scenes that show the mascot receive the learner's own `look`, so changing the
// mascot on the profile page changes it inside the lessons too — no extra work.
export const VISUALS: Record<string, ComponentType<{ look: Look }>> = {
  "turing-test": TuringTest,
  "history-timeline": HistoryTimeline,
  "next-token": NextToken,
  "smart-autocomplete": SmartAutocomplete,
  "training-pile": TrainingPile,
  "after-training": AfterTraining,
  "failure-modes": FailureModes,
  hallucination: Hallucination,
  "token-split": TokenSplit,
  "token-reuse": TokenReuse,
  "strawberry-ask": StrawberryAsk,
  "letter-blind": LetterBlind,
  "vector-map": VectorMap,
  "vector-math": VectorMath,
  "vector-predict": VectorPredict,
  "context-window": ContextWindow,
  "language-cost": LanguageCost,
  "tier-ladder": TierLadder,
  "tier-spread": TierSpread,
  "version-churn": VersionChurn,
  "job-router": JobRouter,
  "rocket-bulb": RocketBulb,
  "closed-box": ClosedBox,
  "open-weights": OpenWeights,
  "tradeoff-scale": TradeoffScale,
  "token-meter": TokenMeter,
  "think-meter": ThinkMeter,
  "spend-tips": SpendTips,
};

export default function LessonVisual({
  id,
  look,
  instant = false,
}: {
  id: string;
  look: Look;
  instant?: boolean;
}) {
  const Scene = VISUALS[id];
  if (!Scene) return null;
  // Scenes from course 1 script their own narration inline; later courses use
  // the shared BEATS map, so a scene file only has to draw the picture.
  const beats = BEATS[id];
  return (
    <InstantLesson.Provider value={instant}>
      <figure className={instant ? "lv-wrap lv-instant" : "lv-wrap"} aria-hidden="true">
        <Scene key={id} look={look} />
        {beats && <StoryBeats beats={beats} />}
      </figure>
    </InstantLesson.Provider>
  );
}
