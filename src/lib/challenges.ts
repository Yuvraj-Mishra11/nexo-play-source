export type Category =
  | "Funny"
  | "Creative"
  | "Brain"
  | "Adventure"
  | "Fitness"
  | "Mystery"
  | "Kindness"
  | "Surprise";

export type Difficulty = "easy" | "medium" | "hard";

export interface Challenge {
  id: string;
  category: Category;
  title: string;
  description: string;
  points: number;
  difficulty: Difficulty;
  minutes: number;
}

export const CHALLENGES: Challenge[] = [
  { id: "f1", category: "Funny", title: "Weirdest fact text", description: "Text a friend the weirdest true fact you know. Screenshot their reply.", points: 40, difficulty: "easy", minutes: 2 },
  { id: "f2", category: "Funny", title: "Terrible impression", description: "Record a 15s voice note doing a terrible impression of a celebrity. Send it to a friend.", points: 60, difficulty: "easy", minutes: 3 },
  { id: "c1", category: "Creative", title: "Object as art", description: "Take one everyday object and photograph it like it's in a museum. One shot only.", points: 80, difficulty: "medium", minutes: 5 },
  { id: "c2", category: "Creative", title: "Six-word story", description: "Write a story in exactly six words. It has to make someone feel something.", points: 50, difficulty: "easy", minutes: 3 },
  { id: "b1", category: "Brain", title: "Speed math", description: "Solve 5 mental math problems in under 60 seconds. No calculator.", points: 70, difficulty: "medium", minutes: 2 },
  { id: "b2", category: "Brain", title: "Explain like I'm 5", description: "Explain how the internet works to an imaginary 5-year-old. Out loud.", points: 60, difficulty: "medium", minutes: 4 },
  { id: "a1", category: "Adventure", title: "10-minute walk", description: "Leave the building. Walk 10 minutes in a direction you never go. Photograph one thing.", points: 100, difficulty: "medium", minutes: 20 },
  { id: "a2", category: "Adventure", title: "New coffee spot", description: "Find a café you've never been to and order something you can't pronounce.", points: 120, difficulty: "hard", minutes: 30 },
  { id: "fi1", category: "Fitness", title: "20 pushups", description: "Do 20 pushups right now. Modify as needed. Log how it felt.", points: 60, difficulty: "easy", minutes: 3 },
  { id: "fi2", category: "Fitness", title: "Silent minute", description: "Sit perfectly still and silent for 60 seconds. No phone. Just breathe.", points: 40, difficulty: "easy", minutes: 1 },
  { id: "m1", category: "Mystery", title: "Blind pick", description: "Open a random book to a random page. Read the first sentence out loud. That's your mantra today.", points: 50, difficulty: "easy", minutes: 2 },
  { id: "m2", category: "Mystery", title: "Secret compliment", description: "Compliment a stranger anonymously (leave a note, send a DM, etc).", points: 90, difficulty: "medium", minutes: 5 },
  { id: "k1", category: "Kindness", title: "Thank-you text", description: "Text someone who helped you in the last year. Be specific.", points: 80, difficulty: "easy", minutes: 3 },
  { id: "k2", category: "Kindness", title: "Donate 10 minutes", description: "Spend 10 minutes helping someone with something they've been putting off.", points: 110, difficulty: "medium", minutes: 10 },
  { id: "s1", category: "Surprise", title: "Song roulette", description: "Play the first song from a genre you never listen to. Full song. No skipping.", points: 45, difficulty: "easy", minutes: 4 },
  { id: "s2", category: "Surprise", title: "Draw with wrong hand", description: "Draw a self-portrait with your non-dominant hand. 60 seconds.", points: 55, difficulty: "easy", minutes: 2 },
];

export function randomChallenge(exclude?: string): Challenge {
  const pool = exclude ? CHALLENGES.filter((c) => c.id !== exclude) : CHALLENGES;
  return pool[Math.floor(Math.random() * pool.length)]!;
}

export function challengeById(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}

export const CATEGORY_ORDER: Category[] = [
  "Funny",
  "Creative",
  "Brain",
  "Adventure",
  "Fitness",
  "Mystery",
  "Kindness",
  "Surprise",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Funny: "var(--neon-amber)",
  Creative: "var(--neon-purple)",
  Brain: "var(--neon-cyan)",
  Adventure: "var(--neon-blue)",
  Fitness: "var(--neon-green)",
  Mystery: "var(--neon-purple)",
  Kindness: "var(--neon-green)",
  Surprise: "var(--neon-amber)",
};