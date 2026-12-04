import { card, q, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: "How images are made",
    cards: [
      card("Noise into a picture", "An image model doesn't draw the way you would. It starts with random noise and removes a little of it at every step, again and again, until a picture appears: a cat, in watercolour, wearing a hat.\n\nThe prompt steers the clean-up. Training taught it what 'cat' and 'watercolour' look like by pairing hundreds of millions of pictures with their captions.", "diffusion"),
      card("It makes pixels, it doesn't look them up", "There is no album of photos stored inside the model. It keeps patterns, then produces new pixel values from them.\n\nThat is why it can hand you six fingers, a nonsense map of a real town, or a portrait of somebody who never existed. Nothing was copied — and nothing was checked.", "not-search"),
    ],
    questions: [
      q("How does an image model make a picture?", ["It searches a huge library of photos and picks the closest one", "It cuts pieces out of photos it has seen and pastes them together", "It starts from noise and removes a bit of it step by step", "It draws shapes with a pen tool, the way a person would"], 2, "Noise in, steps of clean-up, picture out — steered by your prompt."),
      q("Why can it draw a convincing portrait of someone who does not exist?", ["It combines patterns it learned, so a new face is just as easy as a real one", "It copies faces from social media and changes the eyes", "Every face it draws belongs to a real person somewhere", "It asks another AI to invent a face for it"], 0, "It produces new pixels from learned patterns, so invented faces come free."),
      q("A generated map shows streets that don't exist. What's the lesson?", ["Maps from AI are always wrong, so never use them", "It produces what looks right, not what is true", "It only works for countries it has been told about", "The map is fine and your town has simply changed"], 1, "Plausible is not the same as true — that goes for pixels as well as words."),
    ],
  },
  {
    title: "Deepfakes and proof",
    cards: [
      card("A face and a voice you can copy", "Cloning a voice takes a few seconds of audio. Swapping a face takes a handful of photos, most of which are already public. Both are now one free app away.\n\nSo the useful question has changed. Not 'is this fake?' — 'where did this arrive from, and can I check it anywhere else?'", "deepfake"),
      card("Proof that travels with the file", "Cameras and editing apps can attach Content Credentials (the C2PA standard): a signed record of what was captured, what was edited, and by whom.\n\nIt is a strong clue, not a force field. Screenshot the image and the record is gone, so a missing credential proves nothing — only a present one proves something.", "c2pa"),
    ],
    questions: [
      q("What is the most useful question to ask about a suspicious video?", ["Was it made with AI, yes or no?", "How many pixels are in the frame?", "Where did it come from, and can I find it somewhere else?", "Does the person look slightly strange around the eyes?"], 2, "Provenance beats eyeballing: check the source and look for a second, independent one."),
      q("What do Content Credentials actually tell you?", ["That the file is definitely not fake", "That a record of capture and edits was attached and signed", "That the person in the picture gave permission", "That the file has never been shared before"], 1, "They prove a record exists and was signed — not that the content is true."),
      q("Someone screenshots a photo, so the credentials disappear. What does that mean?", ["The photo is definitely a deepfake", "The credentials were never there", "Nothing on its own — absence is not evidence", "The screenshot is illegal to share"], 2, "Credentials can be stripped by ordinary use, so a missing one proves nothing either way."),
    ],
  },
  {
    title: "Who chooses what you see",
    cards: [
      card("The feed is a prediction", "A recommender does what every model does — it predicts. Only this time the thing being predicted is what you will watch, tap or reply to next.\n\nYour behaviour is the training signal. Watching a video to the end is a vote for more of it, whether or not you enjoyed it.", "feed-rank"),
      card("Bubbles, and how to leave one", "Give the model only what it already predicts you like, and the suggestions narrow. Not always a dramatic 'echo chamber' — often just the same four creators and a slightly smaller world.\n\nEngagement is not the same as what serves you. Feed it something else on purpose, or use 'not interested', and watch what changes.", "bubble"),
    ],
    questions: [
      q("What is a recommendation feed actually predicting?", ["Which posts are the most true", "What you will watch, tap or reply to next", "Which videos were made most recently", "What your friends have already watched"], 1, "It predicts your next action, because your action is what it is scored on."),
      q("You watch a video all the way through and hate it. What does the feed learn?", ["That you disliked it and will show less of it", "Nothing, because it cannot read your feelings", "That you watched it, so it should show more like it", "That you want a completely different topic"], 2, "It learns from behaviour — finishing counts as engagement, whatever you felt."),
      q("Which is the most reliable way to change what you are shown?", ["Complain about it out loud to a friend", "Deliberately watch and search for something different", "Delete the app and reinstall it", "Watch the same things for longer, more carefully"], 1, "You change a recommender by changing the signal you feed it."),
    ],
  },
  {
    title: "Bias is in the data",
    cards: [
      card("The data is the world", "A model learns whatever its examples show, including the unfair parts. Photos of nurses skew one way and photos of engineers another; a hiring model trained on ten years of decisions learns those decisions.\n\nNobody programs the bias in. It arrives inside the examples, and stays invisible until somebody measures it.", "bias-data"),
      card("Average accuracy hides the worst case", "A face unlock that is 98% accurate on average can be far worse for some groups than others — darker skin, women, children, people wearing glasses.\n\nSo 'accurate' is an unfinished sentence. Accurate for whom, in what light, tested by whom? An average hides exactly the people an error hurts most.", "bias-error"),
    ],
    questions: [
      q("Where does bias in an AI system usually come from?", ["A programmer deliberately writing unfair rules", "Patterns in the training examples, including unfair ones", "The user typing in a biased way", "Bad luck in the random seed"], 1, "It is learned from the data, which is a record of the world as it is."),
      q("A system is '98% accurate'. Why is that not enough to trust it?", ["98% is a low score in general", "Accuracy is impossible to measure", "The average can hide much worse results for particular groups", "Nobody knows what accuracy means"], 2, "Look for results broken down by group — the average is where unfairness hides."),
      q("Who often labels the data that trains these models?", ["Paid contractors, sometimes in low-wage countries", "The engineers who build the model, for free", "The model labels itself with no humans involved", "Volunteers who opt in out of curiosity"], 0, "Human labellers do this work, often invisibly — which raises its own fairness questions."),
    ],
  },
  {
    title: "How good is it, really?",
    cards: [
      card("A score is a test, not a truth", "A benchmark is a fixed exam: questions with known answers. A model can be excellent at the exam and useless at your task, and newer models may have seen those exam questions during training.\n\nLeaderboards rank models on those exams. They don't rank them on your homework, your language or your budget.", "benchmark"),
      card("Read the model card", "Serious labs publish a model card: training cut-off, what data went in, known limits, safety tests, and who the model is not for.\n\nRead the limitations first. A number in a launch video is a claim; a documented limitation is information.", "model-card"),
    ],
    questions: [
      q("What does a high benchmark score tell you?", ["The model will do well on your particular task", "It did well on that fixed set of test questions", "The model is safe to use for anything", "Nothing at all — scores are meaningless"], 1, "It is evidence about one exam, not about your task."),
      q("Why might a benchmark score be too flattering?", ["The test questions can end up in the training data", "Benchmarks are always written by the model itself", "Scores are rounded up to the nearest ten", "Only the slowest models are allowed to take them"], 0, "If a model has seen the exam, the score stops measuring what it claims to."),
      q("Where on a model card should a careful reader look first?", ["The model's name and version number", "The size of the file in gigabytes", "The limitations and who it is not for", "The list of awards it has won"], 2, "Documented limitations are the most honest part of a model card."),
    ],
  },
];
