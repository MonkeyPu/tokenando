import type { Beat } from "./StoryBeats";

// Narration for scenes that don't script their own.
//
// Keeping the script here means a scene's words and its picture can be tuned
// independently: the diagram is drawn by the component, the sentence that
// explains it lives in this map. StoryBeats paces both (3.6s minimum hold, and
// the learner can step back at any time), so nothing here needs to be timed to
// the millisecond — `at` only sets the order.
export const BEATS: Record<string, Beat[]> = {
  // ---- Course 2: Tokens --------------------------------------------------
  "token-split": [
    { at: 0, text: "Ten letters: s t r a w b e r r y." },
    { at: 2, text: "The model is handed two pieces instead: straw + berry." },
    { at: 4, text: "It never sees the letters — only the chunks." },
    { at: 6, text: "Rule of thumb: 750 words ≈ 1,000 tokens." },
  ],
  "token-reuse": [
    { at: 0, text: "'run', 'running', 'runner' — the same piece appears in all three." },
    { at: 2, text: "So the model sees the words are related." },
    { at: 4, text: "Pieces get reused, so ~200,000 of them cover almost any word." },
  ],
  "strawberry-ask": [
    { at: 0, text: "The classic trick: how many r's are in strawberry?" },
    { at: 2, text: "The AI answers: two." },
    { at: 4, text: "The word has three." },
    { at: 6, text: "It guessed from patterns — it couldn't count the letters." },
  ],
  "letter-blind": [
    { at: 0, text: "You see letters. You can count them." },
    { at: 2, text: "The model sees chunks, with no letters inside." },
    { at: 4, text: "So it can be completely sure and still wrong." },
  ],
  "vector-map": [
    { at: 0, text: "Every token becomes a long list of numbers." },
    { at: 2, text: "Those numbers are coordinates: a map of meaning." },
    { at: 4, text: "Words used alike land close together." },
    { at: 6, text: "King, queen, crown — one cluster. Apple, fruit — another." },
  ],
  "vector-math": [
    { at: 0, text: "Take king, subtract man, add woman." },
    { at: 2, text: "Two arrows, the same direction: man → woman, king → queen." },
    { at: 4, text: "You land on queen." },
    { at: 6, text: "We draw it in 2D. Real models use hundreds of dimensions." },
  ],
  "vector-predict": [
    { at: 0, text: "Your words become vectors." },
    { at: 2, text: "It looks at the ideas nearby." },
    { at: 4, text: "It predicts the most likely next token — then the next." },
    { at: 6, text: "That, in a loop, is the whole answer." },
  ],
  "context-window": [
    { at: 0, text: "The context window fills up as you chat." },
    { at: 2, text: "Past the limit, the oldest messages go grey." },
    { at: 4, text: "Summarised or dropped — early details are lost." },
  ],
  "language-cost": [
    { at: 0, text: "The same sentence, in English: few tokens." },
    { at: 2, text: "In Spanish: the same meaning, more tokens." },
    { at: 4, text: "More tokens means more cost and less room." },
    { at: 6, text: "Tokenizers learned mostly from English." },
  ],

  // ---- Course 3: Choose a model -----------------------------------------
  "tier-ladder": [
    { at: 0, text: "Five tiers, from a greyhound to a rocket." },
    { at: 2, text: "Frontier: hardest jobs — slowest and priciest." },
    { at: 4, text: "Production: strong at code and research, at scale." },
    { at: 6, text: "Everyday, fast and value cover the rest." },
    { at: 8, text: "Climb only as high as the job needs." },
  ],
  "tier-spread": [
    { at: 0, text: "Everyday: reliable for most tasks." },
    { at: 2, text: "Fast: instant and cheap, weak at multi-step work." },
    { at: 4, text: "Value: huge context for very little money." },
    { at: 6, text: "Most everyday jobs land here, not at the top." },
  ],
  "version-churn": [
    { at: 0, text: "Opus, Sonnet, Haiku — then Fable arrives." },
    { at: 2, text: "Every family renames its models every few months." },
    { at: 4, text: "Learn the tier, and you can find the new name." },
  ],
  "job-router": [
    { at: 0, text: "Hard reasoning in? A frontier model." },
    { at: 2, text: "Essays, code, chat? Everyday or flagship." },
    { at: 4, text: "Grammar and summaries? Fast is plenty." },
    { at: 6, text: "Match the tier to the job, every time." },
  ],
  "rocket-bulb": [
    { at: 0, text: "A rocket scientist, to change a lightbulb." },
    { at: 2, text: "Slow, expensive, and completely unnecessary." },
    { at: 4, text: "The question is never which tier is best." },
    { at: 6, text: "It's which tier fits this job." },
  ],
  "closed-box": [
    { at: 0, text: "Closed models live behind the company's doors." },
    { at: 2, text: "You use an app or an API — nothing to download." },
    { at: 4, text: "You can't look inside, and your messages reach them." },
  ],
  "open-weights": [
    { at: 0, text: "Open weights are published to download." },
    { at: 2, text: "Llama, Qwen — anyone can inspect and run them." },
    { at: 4, text: "Hugging Face is where they're shared." },
    { at: 6, text: "Free to use, and private if you run it at home." },
  ],
  "tradeoff-scale": [
    { at: 0, text: "Closed: usually the strongest and the easiest." },
    { at: 2, text: "But it costs money, and your messages leave." },
    { at: 4, text: "Open: free, private, yours to change." },
    { at: 6, text: "But you need hardware and know-how." },
  ],
  "token-meter": [
    { at: 0, text: "You pay for tokens in, and tokens out." },
    { at: 2, text: "Bigger models charge more for each one." },
    { at: 4, text: "Wordy prompts and long chats add up fast." },
  ],
  "think-meter": [
    { at: 0, text: "A plain model answers straight away." },
    { at: 2, text: "A reasoning model thinks first — in tokens." },
    { at: 4, text: "That's the bill, and that's the wait." },
    { at: 6, text: "Worth it for hard problems. Not for easy ones." },
  ],
  "spend-tips": [
    { at: 0, text: "Be specific, so it can't ramble." },
    { at: 2, text: "Start a new chat for a new topic." },
    { at: 4, text: "Pick a smaller model for simple jobs." },
    { at: 6, text: "Three habits, a much smaller bill." },
  ],
};
