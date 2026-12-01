// Supply real destinations before publishing. Empty values never become dead links.
export const contact = { email: "", github: "", linkedin: "" };

export const rooms = [
  ["home", "Home", "Title screen"],
  ["about", "About", "Operator record"],
  ["projects", "Projects", "Work selection"],
  ["skills", "Skills", "Systems map"],
  ["journey", "Game dev journey", "Campaign route"],
  ["concept", "Game concept", "Narrative dossier"],
  ["contact", "Contact", "Communications"]
];

export const works = [
  {
    title: "World Select", type: "Interactive portfolio", scene: "gate",
    status: "This implementation", tech: "React / JavaScript / CSS",
    pitch: "A portfolio you navigate like a game, with a different spatial composition for every room.",
    note: "Built around procedural vector scenery, hash-linked rooms, and keyboard navigation. The scenery is decorative: every action also has a labeled HTML control.",
    repo: ""
  },
  {
    title: "Motion Chamber", type: "Proposed prototype", scene: "chamber",
    status: "Learning brief · not yet built", tech: "Engine undecided",
    pitch: "One chamber. One moving body. A small proposed study of what makes a character feel responsive.",
    note: "The planned test compares acceleration, braking, and camera follow in one repeatable room. A useful first deliverable would be a playable build and a short before-and-after comparison.",
    repo: ""
  },
  {
    title: "Untitled Historical Epic", type: "Narrative concept", scene: "epic",
    status: "Concept / learning project", tech: "Research / narrative design",
    pitch: "A story-driven historical adventure concept set in ancient Sri Lanka.",
    note: "The starting idea follows King Dutugemunu from childhood through important events in his life. The landscape shown here is an imagined mood study, not a historical reconstruction.",
    repo: ""
  }
];

export const disciplines = [
  ["Programming", "Designing rules", "Inputs, state changes, and feedback: the building blocks of a playable system."],
  ["Game development", "Current learning focus", "Starting with small loops: read input, update the world, show the result."],
  ["Software development", "Structuring systems", "Separating data, presentation, and interaction so a project can grow without losing clarity."],
  ["Networking", "Connecting systems", "Thinking about communication, delay, and what happens when a connection fails."],
  ["Cybersecurity", "Defensive thinking", "Considering trust boundaries and how an application handles untrusted input."],
  ["DevOps", "Delivery learning track", "Exploring version control, repeatable builds, and a straightforward release process."]
];

export const missions = [
  ["Programming fundamentals", "Foundation", "Use small exercises to practice state, control flow, and decomposition."],
  ["Game development fundamentals", "Current focus", "Understand the relationship between input, simulation, rendering, and feedback."],
  ["Build a first small game", "Planned", "Finish one short experience with a clear beginning, objective, and ending."],
  ["Historical narrative concepts", "Concept stage", "Develop the premise while keeping source notes separate from fictional decisions."],
  ["Develop portfolio games", "Planned", "Pair playable work with concise explanations of the design decisions."],
  ["Publish games", "Long-term objective", "Prepare a release that someone else can install, understand, and play."],
  ["Postgraduate opportunities", "Long-term objective", "Assemble work that demonstrates design thinking, technical ability, and curiosity."]
];
