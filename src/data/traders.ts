export type Trader = {
  id: string;
  name: string;
  image: string;
  description: string;
};

export const traders: Trader[] = [
  {
    id: "doggy",
    name: "Doggy",
    image: "/images/traders/doggy.jpg",
    description: "Doggy is the founder of the IFG trading strategy. Combining ICT concepts, he founded this entry model around 3 years ago.",
  },
  {
    id: "pb-blake",
    name: "PB Blake",
    image: "/images/traders/pb-blake.jpg",
    description: "PB Blake managed to create a whole trading model and called it MECH model by using higher timeframe gaps, narrative, and liquidity combined with the highest timeframe inversion on the manipulation leg.",
  },
  {
    id: "pb-patty",
    name: "PB Patty",
    image: "/images/traders/pb-patty.jpg",
    description: "Started the PB Trading channel with PB Blake and also created the MECH model and made hella bread using this strategy.",
  },
];
