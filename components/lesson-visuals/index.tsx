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
import {
  JobReshaped,
  TaskSplit,
  EntryExposed,
  BotsLoop,
  CloneApplications,
  HumanRoute,
  SynthesisFunnel,
  EmpathyPulse,
  PromptFrame,
  TokenJourney,
  GpuParallel,
  DataCentreSize,
  CoolingCompare,
  ClaimCheck,
  ClaimScope,
} from "./effects";
import {
  UseSpectrum,
  BlurryLine,
  DetectorGuess,
  Perplexity,
  FalseFlags,
  Burstiness,
  ExcerptCompare,
  AiWords,
  ProcessTrail,
  SoundLikeYou,
} from "./integrity";
import {
  CloudVsLocal,
  SmallModels,
  NameParts,
  InstructVsBase,
  ParamSize,
  MixtureOfExperts,
  InstallTools,
  Quantize,
  OfflineProof,
  LocalTradeoffs,
  CloudWhen,
} from "./local";
import {
  Diffusion,
  NotSearch,
  Deepfake,
  C2pa,
  FeedRank,
  Bubble,
  BiasData,
  BiasError,
  Benchmark,
  ModelCard,
} from "./trust";
import {
  Companion,
  Dependence,
  VoiceScam,
  ScamChecks,
  Temperature,
  Miscalibrated,
  AgentLoop,
  Injection,
  Copyright,
  AiAct,
} from "./safely";
import {
  PromptLazy,
  PromptFour,
  ConfidentClaim,
  HypothesisCheck,
  MessageLeaves,
  KeepOut,
  PilotChoice,
  Disclosure,
  EffortSkill,
  MitStudy,
  GoodRule,
} from "./usewell";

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
  // Course 4: how AI changes work
  "job-reshaped": JobReshaped,
  "task-split": TaskSplit,
  "entry-exposed": EntryExposed,
  "bots-loop": BotsLoop,
  "clone-applications": CloneApplications,
  "human-route": HumanRoute,
  "synthesis-funnel": SynthesisFunnel,
  "empathy-pulse": EmpathyPulse,
  "prompt-frame": PromptFrame,
  "token-journey": TokenJourney,
  "gpu-parallel": GpuParallel,
  "data-centre-size": DataCentreSize,
  "cooling-compare": CoolingCompare,
  "claim-check": ClaimCheck,
  "claim-scope": ClaimScope,
  // Course 5: using AI honestly
  "use-spectrum": UseSpectrum,
  "blurry-line": BlurryLine,
  "detector-guess": DetectorGuess,
  perplexity: Perplexity,
  "false-flags": FalseFlags,
  burstiness: Burstiness,
  "excerpt-compare": ExcerptCompare,
  "ai-words": AiWords,
  "process-trail": ProcessTrail,
  "sound-like-you": SoundLikeYou,
  // Course 6: AI on your own computer
  "cloud-vs-local": CloudVsLocal,
  "small-models": SmallModels,
  "name-parts": NameParts,
  "instruct-vs-base": InstructVsBase,
  "param-size": ParamSize,
  "mixture-of-experts": MixtureOfExperts,
  "install-tools": InstallTools,
  quantize: Quantize,
  "offline-proof": OfflineProof,
  "local-tradeoffs": LocalTradeoffs,
  "cloud-when": CloudWhen,
  // Course 7: using AI well
  "prompt-lazy": PromptLazy,
  "prompt-four": PromptFour,
  "confident-claim": ConfidentClaim,
  "hypothesis-check": HypothesisCheck,
  "message-leaves": MessageLeaves,
  "keep-out": KeepOut,
  "pilot-choice": PilotChoice,
  disclosure: Disclosure,
  "effort-skill": EffortSkill,
  "mit-study": MitStudy,
  "good-rule": GoodRule,
  // Course 8: AI and trust
  diffusion: Diffusion,
  "not-search": NotSearch,
  deepfake: Deepfake,
  c2pa: C2pa,
  "feed-rank": FeedRank,
  bubble: Bubble,
  "bias-data": BiasData,
  "bias-error": BiasError,
  benchmark: Benchmark,
  "model-card": ModelCard,
  // Course 9: AI in your life, safely
  companion: Companion,
  dependence: Dependence,
  "voice-scam": VoiceScam,
  "scam-checks": ScamChecks,
  temperature: Temperature,
  miscalibrated: Miscalibrated,
  "agent-loop": AgentLoop,
  injection: Injection,
  copyright: Copyright,
  "ai-act": AiAct,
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
