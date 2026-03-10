export interface Movie {
  id: string;
  title: string;
  year: number;
  posterUrl?: string;
}

export interface Character {
  id: string;
  hero: string;
  fullName: string;
  description: string;
  image: string;
  backgroundColor: string; // Tailwind color class or hex
  themeColor: string; // Primary accent color
  affiliation: string;
  baseOfOperations: string;
  movies: Movie[];
}

export const characters: Character[] = [
  {
    id: "spider-man",
    hero: "Spider-Man",
    fullName: "Peter Parker",
    description: "Bitten by a radioactive spider, Peter Parker utilizes his resulting superpowers to help others as the friendly neighborhood Spider-Man. With great power comes great responsibility.",
    image: "/characters/thor.png",
    backgroundColor: "from-red-900 via-red-800 to-black",
    themeColor: "#E23636",
    affiliation: "Avengers",
    baseOfOperations: "New York City",
    movies: [
      { id: "sm-hc", title: "Spider-Man: Homecoming", year: 2017 },
      { id: "sm-ffh", title: "Spider-Man: Far From Home", year: 2019 },
      { id: "sm-nwh", title: "Spider-Man: No Way Home", year: 2021 },
    ],
  },
  {
    id: "thor",
    hero: "Thor",
    fullName: "Thor Odinson",
    description: "The God of Thunder, Thor wields the enchanted hammer Mjolnir and the mystical axe Stormbreaker. As an Avenger, he protects both Asgard and Midgard from cosmic threats.",
    image: "/characters/thor.png",
    backgroundColor: "from-blue-900 via-indigo-900 to-black",
    themeColor: "#2F80ED",
    affiliation: "Avengers, Asgardians",
    baseOfOperations: "Asgard (formerly)",
    movies: [
      { id: "thor-1", title: "Thor", year: 2011 },
      { id: "thor-tdw", title: "Thor: The Dark World", year: 2013 },
      { id: "thor-rag", title: "Thor: Ragnarok", year: 2017 },
      { id: "thor-lat", title: "Thor: Love and Thunder", year: 2022 },
    ],
  },
  {
    id: "scarlet-witch",
    hero: "Scarlet Witch",
    fullName: "Wanda Maximoff",
    description: "Possessing incredibly powerful chaos magic and telekinetic abilities, Wanda Maximoff transitioned from a troubled adversary to a formidable Avenger.",
    image: "/characters/thor.png",
    backgroundColor: "from-rose-900 via-red-950 to-black",
    themeColor: "#E11D48",
    affiliation: "Avengers",
    baseOfOperations: "Mount Wundagore (formerly)",
    movies: [
      { id: "a-aou", title: "Avengers: Age of Ultron", year: 2015 },
      { id: "ca-cw", title: "Captain America: Civil War", year: 2016 },
      { id: "wv", title: "WandaVision", year: 2021 },
      { id: "ds-mom", title: "Doctor Strange in the Multiverse of Madness", year: 2022 },
    ],
  },
  {
    id: "ant-man",
    hero: "Ant-Man",
    fullName: "Scott Lang",
    description: "Armed with a super-suit with the astonishing ability to shrink in scale but increase in strength, master thief Scott Lang must embrace his inner-hero.",
    image: "/characters/thor.png",
    backgroundColor: "from-stone-800 via-zinc-900 to-black",
    themeColor: "#EF4444",
    affiliation: "Avengers",
    baseOfOperations: "San Francisco",
    movies: [
      { id: "am", title: "Ant-Man", year: 2015 },
      { id: "am-watw", title: "Ant-Man and the Wasp", year: 2018 },
      { id: "am-q", title: "Ant-Man and the Wasp: Quantumania", year: 2023 },
    ],
  },
  {
    id: "war-machine",
    hero: "War Machine",
    fullName: "James Rhodes",
    description: "Colonel James 'Rhodey' Rhodes dons heavily-armed combat armor designed by Tony Stark to defend his country and the world as the mighty War Machine.",
    image: "/characters/thor.png",
    backgroundColor: "from-gray-800 via-slate-900 to-black",
    themeColor: "#9CA3AF",
    affiliation: "United States Air Force, Avengers",
    baseOfOperations: "Washington D.C.",
    movies: [
      { id: "im2", title: "Iron Man 2", year: 2010 },
      { id: "im3", title: "Iron Man 3", year: 2013 },
      { id: "ca-cw-wm", title: "Captain America: Civil War", year: 2016 },
      { id: "a-eg", title: "Avengers: Endgame", year: 2019 },
    ],
  }
];
