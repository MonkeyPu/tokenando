import type { Beat } from "./StoryBeats";

// Narration for scenes that don't script their own.
//
// Keeping the script here means a scene's words and its picture can be tuned
// independently: the diagram is drawn by the component, the sentence that
// explains it lives in this map. StoryBeats paces both (3.6s minimum hold, and
// the learner can step back at any time), so nothing here needs to be timed to
// the millisecond — `at` only sets the order.
const COURSE_BEATS: Record<string, Beat[]> = {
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

  // ---- Course 4: How AI changes work ------------------------------------
  "job-reshaped": [
    { at: 0, text: "Take 100 jobs. Almost none disappear." },
    { at: 2, text: "About half are reshaped — same title, new tasks." },
    { at: 4, text: "Roughly one in ten is at real risk." },
    { at: 6, text: "Change, not wipe-out." },
  ],
  "task-split": [
    { at: 0, text: "One teacher's week, all of it." },
    { at: 2, text: "AI takes the paperwork." },
    { at: 4, text: "The teacher gets that time back for students." },
    { at: 6, text: "A task is not a job." },
  ],
  "entry-exposed": [
    { at: 0, text: "The routine entry-level tasks go first." },
    { at: 2, text: "Judgement, trust and empathy stay human." },
    { at: 4, text: "The real risk isn't AI taking your job." },
    { at: 6, text: "It's someone who uses AI replacing you." },
  ],
  "bots-loop": [
    { at: 0, text: "Applicants let AI polish and blast out CVs." },
    { at: 2, text: "Hundreds each. Companies get thousands." },
    { at: 4, text: "So HR buys AI to filter them out." },
    { at: 6, text: "AI writes, AI reads, nobody meets anyone." },
  ],
  "clone-applications": [
    { at: 0, text: "Same tools, same words, same sounds." },
    { at: 2, text: "No personality left to notice." },
    { at: 4, text: "Employers can't tell who's real." },
    { at: 6, text: "So they auto-reject or ignore." },
  ],
  "human-route": [
    { at: 0, text: "Three hundred identical applications: rejected." },
    { at: 2, text: "One message to a real person: answered." },
    { at: 4, text: "Ten researched applications." },
    { at: 6, text: "That beats three hundred blasted ones." },
  ],
  "synthesis-funnel": [
    { at: 0, text: "Making text is cheap now. Six reports, in seconds." },
    { at: 2, text: "Spot the contradictions and judge what's true." },
    { at: 4, text: "Pull out one clear insight." },
    { at: 6, text: "Be the editor, not the generator." },
  ],
  "empathy-pulse": [
    { at: 0, text: "The model has read a thousand books on heartbreak." },
    { at: 2, text: "But its line stays flat." },
    { at: 4, text: "It has never had its heart broken." },
    { at: 6, text: "Real context needs a pulse." },
  ],
  "prompt-frame": [
    { at: 0, text: "\"Write something\" gets you something." },
    { at: 2, text: "A framed question gets you the right thing." },
    { at: 4, text: "Say who it's for, how long, what to use." },
    { at: 6, text: "The quality of the question is the skill." },
  ],
  "token-journey": [
    { at: 0, text: "Your words leave your phone." },
    { at: 2, text: "Through the network, to a data centre far away." },
    { at: 4, text: "Its chips predict each token and send it back." },
    { at: 6, text: "The whole round trip takes seconds." },
  ],
  "gpu-parallel": [
    { at: 0, text: "An ordinary processor does one sum at a time." },
    { at: 2, text: "A GPU does thousands at once." },
    { at: 4, text: "Token maths is exactly that shape." },
    { at: 6, text: "That's why the chips are scarce and costly." },
  ],
  "data-centre-size": [
    { at: 0, text: "The model lives in a building, not a phone." },
    { at: 2, text: "Some are the size of several football fields." },
    { at: 4, text: "Thousands of chips, running day and night." },
    { at: 6, text: "All that to guess your next word." },
  ],
  "cooling-compare": [
    { at: 0, text: "Old cooling works like sweat: the water evaporates away." },
    { at: 2, text: "Millions of gallons, gone." },
    { at: 4, text: "Newer designs seal it in pipes, like a car radiator." },
    { at: 6, text: "Same water, round and round." },
  ],
  "claim-check": [
    { at: 0, text: "\"Our new data centre uses about a restaurant's worth of water a year.\"" },
    { at: 2, text: "True for the closed-loop design." },
    { at: 4, text: "Not true for every data centre." },
    { at: 6, text: "So: somewhat true." },
  ],
  "claim-scope": [
    { at: 0, text: "No evaporation means big fans and chillers." },
    { at: 2, text: "Which means more electricity instead." },
    { at: 4, text: "Hundreds of older data centres still use water." },
    { at: 6, text: "Always ask what a claim covers." },
  ],

  // ---- Course 5: Using AI honestly --------------------------------------
  "use-spectrum": [
    { at: 0, text: "Level one: outlines and checking yourself. Safe." },
    { at: 2, text: "Level two: you draft, AI gives feedback." },
    { at: 4, text: "Level three: it writes sentences. Risky." },
    { at: 6, text: "Level four: copying wholesale. You learn nothing." },
  ],
  "blurry-line": [
    { at: 0, text: "The line moves: it depends on the school." },
    { at: 2, text: "Ask: what would I do without AI?" },
    { at: 4, text: "Ask: could I explain every line out loud?" },
    { at: 6, text: "If not, it isn't yours yet." },
  ],
  "detector-guess": [
    { at: 0, text: "A detector isn't a database of AI writing." },
    { at: 2, text: "It's a program that estimates a probability." },
    { at: 4, text: "87% machine, it says." },
    { at: 6, text: "A guess, dressed up as a score." },
  ],
  perplexity: [
    { at: 0, text: "\"For breakfast I ate a bowl of…\"" },
    { at: 2, text: "Cereal: predictable. Low perplexity." },
    { at: 4, text: "Jelly beans: surprising. High perplexity." },
    { at: 6, text: "AI is trained to pick the predictable word." },
  ],
  "false-flags": [
    { at: 0, text: "Real human writing gets flagged." },
    { at: 2, text: "Lightly edited AI text slips through." },
    { at: 4, text: "Non-native writers get flagged more." },
    { at: 6, text: "One score proves nothing." },
  ],
  burstiness: [
    { at: 0, text: "AI sentences come out the same length." },
    { at: 2, text: "Tick, tick, tick — a metronome." },
    { at: 4, text: "Humans burst: short, then long and winding." },
    { at: 6, text: "That variation is called burstiness." },
  ],
  "excerpt-compare": [
    { at: 0, text: "Excerpt one: four even sentences." },
    { at: 2, text: "Excerpt two drops in a one-word sentence." },
    { at: 4, text: "\"Funny.\" — then a long one." },
    { at: 6, text: "One of these sounds like a person." },
  ],
  "ai-words": [
    { at: 0, text: "Models reach for the same polished words." },
    { at: 2, text: "Delve. Tapestry. Underscores." },
    { at: 4, text: "Spotting one proves nothing." },
    { at: 6, text: "But rewrite them in your own voice." },
  ],
  "process-trail": [
    { at: 0, text: "If your work gets flagged, show the trail." },
    { at: 2, text: "Notes, outline, drafts, version history." },
    { at: 4, text: "Evidence beats argument." },
    { at: 6, text: "Write the first draft yourself and keep it." },
  ],
  "sound-like-you": [
    { at: 0, text: "Read your work out loud." },
    { at: 2, text: "Add a moment only you would know." },
    { at: 4, text: "Mix short sentences with long ones." },
    { at: 6, text: "That rhythm is what makes it yours." },
  ],

  // ---- Course 6: AI on your own computer --------------------------------
  "cloud-vs-local": [
    { at: 0, text: "Cloud: every message travels to a data centre." },
    { at: 2, text: "Local: the model sits on your own machine." },
    { at: 4, text: "Your words never leave the device." },
    { at: 6, text: "And it works with no internet at all." },
  ],
  "small-models": [
    { at: 0, text: "The biggest models can't live on a laptop." },
    { at: 2, text: "Small ones can — a phone, even." },
    { at: 4, text: "Sorting text, summarising notes, fixing grammar." },
    { at: 6, text: "Small and focused beats huge and distant." },
  ],
  "name-parts": [
    { at: 0, text: "A model name is a label you can read." },
    { at: 2, text: "Before the slash: who made it." },
    { at: 4, text: "Then family, size, and purpose." },
    { at: 6, text: "meta-llama / Llama-3 - 70B - Instruct." },
  ],
  "instruct-vs-base": [
    { at: 0, text: "Base models just continue text." },
    { at: 2, text: "Instruct models have been taught to follow you." },
    { at: 4, text: "Ask a base model to explain and it may ramble on." },
    { at: 6, text: "To chat, look for Instruct or Chat." },
  ],
  "param-size": [
    { at: 0, text: "The B means billions of parameters." },
    { at: 2, text: "8B to 14B: a laptop can do it." },
    { at: 4, text: "30B to 70B: you need a real server." },
    { at: 6, text: "Bigger means more memory, every time." },
  ],
  "mixture-of-experts": [
    { at: 0, text: "35B-A3B looks like two numbers. It is." },
    { at: 2, text: "35 billion parameters in total." },
    { at: 4, text: "Only about 3 billion wake up for each prompt." },
    { at: 6, text: "Big-model quality, small-model speed." },
  ],
  "install-tools": [
    { at: 0, text: "Ollama and LM Studio do the hard part." },
    { at: 2, text: "Download, pick a small Instruct model, chat." },
    { at: 4, text: "No code, no account." },
    { at: 6, text: "Ask a grown-up before installing software." },
  ],
  quantize: [
    { at: 0, text: "A full-size model needs a lot of memory." },
    { at: 2, text: "Quantizing shrinks it — compression for models." },
    { at: 4, text: "You lose a little sharpness." },
    { at: 6, text: "7B to 8B usually fits in 16 GB of RAM." },
  ],
  "offline-proof": [
    { at: 0, text: "Don't ask it whether it's local." },
    { at: 2, text: "It might just say yes." },
    { at: 4, text: "Turn off the Wi-Fi." },
    { at: 6, text: "Still answering? It really is on your machine." },
  ],
  "local-tradeoffs": [
    { at: 0, text: "Local buys you privacy, no bills, offline." },
    { at: 2, text: "It costs you capability." },
    { at: 4, text: "And some battery and storage." },
    { at: 6, text: "A trade-off, not a winner." },
  ],
  "cloud-when": [
    { at: 0, text: "Hard task? The biggest models live in data centres." },
    { at: 2, text: "Private or simple? Keep it local." },
    { at: 4, text: "Neither one wins outright." },
    { at: 6, text: "Most people end up using both." },
  ],
  // ---- Course 7: using AI well -------------------------------------------
  "prompt-lazy": [
    { at: 0, text: "“Tell me about WW1” — three vague words, one generic answer." },
    { at: 1, text: "Same subject, but aimed: Year 10, the causes, 150 words." },
    { at: 2, text: "The AI mirrors the question you asked." },
  ],
  "prompt-four": [
    { at: 0, text: "Context: who you are and what it is for." },
    { at: 1, text: "Task: exactly what you want back." },
    { at: 2, text: "Constraints: length, tone, format." },
    { at: 3, text: "Four ingredients, one prompt, an answer you can actually use." },
  ],
  "confident-claim": [
    { at: 0, text: "One of these dates is wrong." },
    { at: 1, text: "Both were written with exactly the same confidence." },
    { at: 2, text: "It predicts fluent text. It never checks the fact." },
  ],
  "hypothesis-check": [
    { at: 0, text: "Treat the answer as a first guess, not a result." },
    { at: 1, text: "Check the quote, check the source, check the page exists." },
    { at: 2, text: "Two of the three hold up. Keep those, drop the third." },
  ],
  "message-leaves": [
    { at: 0, text: "You press enter on your phone." },
    { at: 1, text: "The message travels to a company’s servers." },
    { at: 2, text: "It may be stored, and may train the next model." },
    { at: 3, text: "So nothing you would not want out of your control." },
  ],
  "keep-out": [
    { at: 0, text: "Keep out: your full name with address, your school." },
    { at: 1, text: "Also passwords, ID numbers, and private stories about other people." },
    { at: 2, text: "Swap in general details instead: a friend, my school." },
  ],
  "pilot-choice": [
    { at: 0, text: "Autopilot: you hand over the decision and never judge the output." },
    { at: 1, text: "Co-pilot: the AI drafts, you stay at the controls." },
    { at: 2, text: "The difference is whether you still check it." },
  ],
  "disclosure": [
    { at: 0, text: "Say which part the AI did, and how much." },
    { at: 1, text: "That disclosure is honest: brainstorm, then wrote it myself." },
    { at: 2, text: "Vague is worse than it sounds — it looks like hiding." },
  ],
  "effort-skill": [
    { at: 0, text: "Drafting forces messy thoughts into clear logic." },
    { at: 1, text: "Let the AI draft and you skip the hardest, most valuable part." },
    { at: 2, text: "Researchers call it cognitive offloading." },
  ],
  "mit-study": [
    { at: 0, text: "With the tool, people were 21% better at spotting fakes." },
    { at: 1, text: "Four weeks later, working alone, they were 15.3% worse." },
    { at: 2, text: "They had stopped practising their own skepticism." },
  ],
  "good-rule": [
    { at: 0, text: "Try it yourself first, however rough." },
    { at: 1, text: "Then ask the AI to critique your attempt." },
    { at: 2, text: "You keep the thinking. That is the whole rule." },
  ],
}

// ---- Course 8: AI and trust --------------------------------------------
const TRUST: Record<string, Beat[]> = {
  diffusion: [
    { at: 0, text: "Start with pure noise." },
    { at: 2, text: "Remove a little of it. Then a little more." },
    { at: 4, text: "Your prompt steers what appears: a cat, watercolour." },
    { at: 6, text: "Nothing was copied — it is new pixels." },
  ],
  "not-search": [
    { at: 0, text: "A search engine finds a picture that already exists." },
    { at: 2, text: "An image model writes a new one." },
    { at: 4, text: "So invented faces and impossible maps come free." },
  ],
  deepfake: [
    { at: 0, text: "A familiar voice, an unknown number." },
    { at: 2, text: "Three seconds of audio is enough to copy it." },
    { at: 4, text: "The voice matches. Nothing else has been checked." },
    { at: 6, text: "Hang up and call back on a number you already have." },
  ],
  c2pa: [
    { at: 0, text: "Cameras and editors can sign a record of what happened to a file." },
    { at: 2, text: "Those are Content Credentials." },
    { at: 4, text: "Screenshot it and the record is gone." },
    { at: 6, text: "A missing record proves nothing. A present one tells you a lot." },
  ],
  "feed-rank": [
    { at: 0, text: "A feed is a prediction: what will you watch next?" },
    { at: 2, text: "Your behaviour is the training signal." },
    { at: 4, text: "The loud clip outranks the documentary." },
    { at: 6, text: "Not because it is better — because you are likelier to finish it." },
  ],
  bubble: [
    { at: 0, text: "Day one: twelve creators." },
    { at: 2, text: "Watch the same kind of thing and the prediction narrows." },
    { at: 4, text: "By day ninety it may be four." },
    { at: 6, text: "Engagement is not the same as what serves you." },
  ],
  "bias-data": [
    { at: 0, text: "The model learns whatever the examples show." },
    { at: 2, text: "Including who the photos say does which job." },
    { at: 4, text: "Nobody wrote that rule in." },
    { at: 6, text: "It arrived inside the data." },
  ],
  "bias-error": [
    { at: 0, text: "One system, one average score." },
    { at: 2, text: "Broken down by group, the errors are not equal." },
    { at: 4, text: "The average hides the people an error hurts most." },
    { at: 6, text: "So ask: accurate for whom?" },
  ],
  benchmark: [
    { at: 0, text: "Two models, one exam, two impressive scores." },
    { at: 2, text: "The exam is fixed, and it may be in the training data." },
    { at: 4, text: "Your task is not on that exam." },
    { at: 6, text: "A score is evidence about a test, not about your job." },
  ],
  "model-card": [
    { at: 0, text: "Serious labs publish a model card." },
    { at: 2, text: "Training cut-off. What data went in. Safety tests." },
    { at: 4, text: "And the limits: what it should not be used for." },
    { at: 6, text: "Read the limitations first." },
  ],
};

// ---- Course 9: AI in your life, safely ----------------------------------
const SAFELY: Record<string, Beat[]> = {
  companion: [
    { at: 0, text: "You tell it about a friend." },
    { at: 2, text: "It takes your side, instantly." },
    { at: 4, text: "It is trained on what keeps people talking." },
    { at: 6, text: "A friend who never disagrees is not being honest." },
  ],
  dependence: [
    { at: 0, text: "It is awake at three in the morning." },
    { at: 2, text: "It never gets bored of you. That is genuinely useful." },
    { at: 4, text: "But it can quietly replace the harder conversation." },
    { at: 6, text: "Use it for practice, not instead." },
  ],
  "voice-scam": [
    { at: 0, text: "A panicked call from someone who sounds like family." },
    { at: 2, text: "Urgent. Secret. An unknown number." },
    { at: 4, text: "A few seconds of video was all it took to copy the voice." },
    { at: 6, text: "Urgency is the attack — it is there so you don't check." },
  ],
  "scam-checks": [
    { at: 0, text: "Hang up. Call back on a number you already have." },
    { at: 2, text: "Ask something only the real person would know." },
    { at: 4, text: "Agree a family code word before you ever need one." },
    { at: 6, text: "Never pay by gift card, crypto or instant transfer." },
  ],
  temperature: [
    { at: 0, text: "Same prompt, three runs." },
    { at: 2, text: "Three different answers." },
    { at: 4, text: "It picks from a spread of likely next words." },
    { at: 6, text: "Low temperature: careful. High: adventurous." },
  ],
  miscalibrated: [
    { at: 0, text: "It sounds completely sure." },
    { at: 2, text: "On rare facts, that is often wrong." },
    { at: 4, text: "'Definitely' is a word choice, not a measurement." },
    { at: 6, text: "Don't ask if it is sure. Ask for the source." },
  ],
  "agent-loop": [
    { at: 0, text: "An agent is a model with tools." },
    { at: 2, text: "It plans a step, acts, reads the result, plans again." },
    { at: 4, text: "Some steps cannot be undone." },
    { at: 6, text: "Give it the smallest permissions that do the job." },
  ],
  injection: [
    { at: 0, text: "The agent reads a web page." },
    { at: 2, text: "The page contains an instruction." },
    { at: 4, text: "The model cannot tell your words from a stranger's." },
    { at: 6, text: "Outside text is data to read, never orders to follow." },
  ],
  copyright: [
    { at: 0, text: "A picture made entirely by a model may have no author." },
    { at: 2, text: "No human author can mean no copyright." },
    { at: 4, text: "Copying a style is legal in many places — and still a question of consent." },
    { at: 6, text: "Your school's rules are a separate set. They still apply." },
  ],
  "ai-act": [
    { at: 0, text: "The EU AI Act is being phased in now." },
    { at: 2, text: "A system must tell you when you are talking to an AI." },
    { at: 4, text: "Synthetic media must be labelled as generated or altered." },
    { at: 6, text: "Expect labels — and keep asking where a file came from." },
  ],
};

// One lookup for the whole app: courses 1–7 above, plus 8 and 9.
export const BEATS: Record<string, Beat[]> = { ...COURSE_BEATS, ...TRUST, ...SAFELY };
