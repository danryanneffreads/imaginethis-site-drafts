// src/data/town-picks.ts
// "Our Town" — curated picks, written in the innkeepers' voice.
// Not a guidebook. A guide from us, to you.

export type TownPick = {
  number: number;
  category: string;
  title: string;
  body: string;
};

export const townPicks: TownPick[] = [
  {
    number: 1,
    category: "Coffee",
    title: "Coffee at the bookshop on Mill Street.",
    body:
      "The bookshop has been a bookshop for thirty years and a coffee shop for ten. The espresso is good; the company is better. They know your name by the second visit. Sit by the front window if you can, especially in winter.",
  },
  {
    number: 2,
    category: "Outdoors",
    title: "The dunes at the state park.",
    body:
      "Fifteen minutes north of town, on the road to the lake. Go in the morning. Bring water. Walk until your legs hurt, then walk back. The view from the top of the tallest dune is the best thing about this town, and we say that knowing the rest of the town is good.",
  },
  {
    number: 3,
    category: "Saturday morning",
    title: "The Friday farmers market.",
    body:
      "On the square, May through October, 8am to noon. The cheese guy is the reason we go. Arrive by nine or accept second-best. The bread woman is the second reason. The flower stand is the third. Bring cash and a tote; leave the list at home.",
  },
  {
    number: 4,
    category: "View",
    title: "The bell tower.",
    body:
      "Up the hill, behind the old science building. Open Saturday mornings in the warmer months, by appointment the rest of the year. The view is better than it has any right to be. You can see the lake, the dunes, and on a clear day, the curve of the horizon that reminds you what county you're in.",
  },
  {
    number: 5,
    category: "Evening",
    title: "A pint at the Riverside.",
    body:
      "Down by the water, just past the boat launch. Order the brown. Sit outside if it's warm enough; sit inside if it's not. The bartender's name is Tom. He has worked there longer than some of the buildings. The french fries are homemade. The music is whatever he feels like.",
  },
  {
    number: 6,
    category: "Dawn",
    title: "The community rowing club.",
    body:
      "Saturday at dawn, on the bay. You don't have to know anyone. They'll put you in a boat, give you an oar, and tell you when to pull. Coffee and toast in the boathouse after. It's the best way to see the town that nobody talks about.",
  },
  {
    number: 7,
    category: "Lunch",
    title: "The kitchen at the back of the hardware store.",
    body:
      "Sam used to own the hardware store. The new owners kept the kitchen in the back because it was the best lunch counter in town. Soup, a sandwich, a piece of pie. The pie is the reason. Cash only, no substitutions, closed Sundays.",
  },
  {
    number: 8,
    category: "Late night",
    title: "The reading room at the public library.",
    body:
      "On the corner of Walnut and Third. Open until nine most nights. Long oak tables, tall windows, a clock that ticks. Free coffee in the lobby, free quiet on the second floor. The kind of place you go when you need to remember you have a brain.",
  },
];
