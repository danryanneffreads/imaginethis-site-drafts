// src/data/rooms.ts
// The five rooms of The Common Room at Sandhaven.
// Each is named for a song. Each is real-feeling but fictional.

export type Room = {
  slug: string;
  name: string;
  artist: string;
  category: string;
  oneLine: string;
  blurb: string;
  description: string[];
  goodFor: string;
  amenities: string[];
  photoLabel: string;
  priceFrom: number;
};

export const rooms: Room[] = [
  {
    slug: "bridge-over-troubled-water",
    name: "Bridge Over Troubled Water",
    artist: "Simon & Garfunkel",
    category: "The restful room",
    oneLine: "A ground-floor room with a garden door and the deepest tub in the house.",
    blurb:
      "Ground floor, garden door, the deepest soaking tub in the house, river stones in the soap dish. The quietest corner of the Common Room.",
    description: [
      "Bridge sits on the ground floor at the back of the house, with its own door to the garden. The morning light is soft and slow — it comes in through linen curtains and settles on the wood floor like it means to stay for a while.",
      "The bath has a deep soaking tub, the kind you can sink into after a long walk on the dunes. There's a small wooden stool beside it for a book, a glass of something, or both. The water is from the well; we put it in a glass carafe on the dresser for you.",
      "The bed is a king. The linens are heavy in the good way — washed in unscented soap, dried on the line when the weather agrees. The nightstand has a small reading lamp and a clock that doesn't tick.",
    ],
    goodFor:
      "A slow morning, a long walk after, anyone who needs the quietest room in the house.",
    amenities: [
      "King bed",
      "Deep soaking tub",
      "Private door to the garden",
      "Water glass carafe (well water)",
      "Reading lamp",
      "Underfloor heating in the bath",
    ],
    photoLabel:
      "Bridge room — garden door half open, morning light on the wood floor",
    priceFrom: 215,
  },
  {
    slug: "here-comes-the-sun",
    name: "Here Comes the Sun",
    artist: "The Beatles",
    category: "The morning room",
    oneLine: "The brightest room in the house. East-facing windows and a sun-room reading nook.",
    blurb:
      "Second floor, east-facing, the brightest room in the house. A reading nook in the bay window where the light pools until mid-morning.",
    description: [
      "Here Comes the Sun is on the second floor at the front of the house, with two east-facing windows that catch the sunrise like it owes them money. The light stays in this room longer than anywhere else in the inn — by ten in the morning, the whole bed is warm.",
      "There's a reading nook in the bay window: a built-in bench, two linen cushions, a small shelf with whatever we're reading and a few dog-eared paperbacks we've left for guests. The walls are the palest yellow you can paint a wall and still call it a wall.",
      "The bath is small but bright, with a clawfoot tub under its own window. The water pressure is excellent. The towels are thick.",
    ],
    goodFor:
      "Early risers, anyone who needs a brighter day, readers who like a place to sit.",
    amenities: [
      "Queen bed",
      "Clawfoot tub",
      "Sun-room reading nook with built-in bench",
      "Two east-facing windows",
      "Heated towel rail",
    ],
    photoLabel:
      "Here Comes the Sun — reading nook in the bay window, morning light on the cushions",
    priceFrom: 195,
  },
  {
    slug: "harvest-moon",
    name: "Harvest Moon",
    artist: "Neil Young",
    category: "The evening room",
    oneLine: "Clawfoot tub, fireplace, and a north-facing window for the moon.",
    blurb:
      "Third floor, north-facing, with a clawfoot tub, a fireplace, and a window we position the bed toward for stargazing.",
    description: [
      "Harvest Moon is the most-cited room in our guest book. It sits on the third floor, at the back of the house, with a north-facing window we deliberately positioned the bed toward. When the moon is out, you can see it from the pillows. When it isn't, the stars are still there.",
      "There's a fireplace we light in the colder months — October through April, mostly — and a small table by the tub with a kettle and a tin of the same tea we drink downstairs. The clawfoot tub is original to the house, 1908, refinished but unapologetic about its age.",
      "The room runs cooler than the rest of the house, which is either a feature or a bug depending on the kind of sleeper you are. We keep an extra wool blanket in the closet and a hot water bottle on the shelf.",
    ],
    goodFor:
      "A weekend with someone you love, a book you want to finish, anyone who needs the room to feel like a held breath.",
    amenities: [
      "King bed",
      "Clawfoot tub (1908, refinished)",
      "Wood-burning fireplace (Oct–Apr)",
      "Tea station",
      "North-facing window for stargazing",
      "Wool blanket and hot water bottle",
    ],
    photoLabel:
      "Harvest Moon — fireplace lit, clawfoot tub, moonlight through the north window",
    priceFrom: 235,
  },
  {
    slug: "come-on-up-to-the-house",
    name: "Come On Up to the House",
    artist: "Tom Waits",
    category: "The suite",
    oneLine: "The largest room in the house. Two lounge chairs, a fireplace, and a record player.",
    blurb:
      "The largest room in the house. Top floor, separate sitting area, two lounge chairs by the window, a record player with a small stack of records we're not precious about.",
    description: [
      "Come On Up to the House is the room we built for stays that aren't quick. Top floor, the largest footprint in the inn, with a separate sitting area framed by two deep lounge chairs we found at an estate sale in Traverse City.",
      "There's a fireplace. There's a record player — a 1972 Pioneer we restored last winter — with a small stack of records we're not precious about. Pet Sounds, Blue, For Emma, a scratched copy of Mule Variations. Take them out of the sleeves, put them back when you're done. We don't mind.",
      "The bed is a king, but there's room for a rollaway in the sitting area if you're traveling with someone small. The bath has a walk-in shower and a deep tub. The windows face west, so the light at the end of the day is the show.",
    ],
    goodFor:
      "A longer stay, a celebration, anniversaries, anyone who needs room to spread out and a record to put on.",
    amenities: [
      "King bed (rollaway available on request)",
      "Walk-in shower and deep tub",
      "Wood-burning fireplace",
      "1972 Pioneer record player with curated stack",
      "Two deep lounge chairs",
      "West-facing windows",
    ],
    photoLabel:
      "Come On Up to the House — fireplace lit, two lounge chairs by the west window",
    priceFrom: 285,
  },
  {
    slug: "river",
    name: "River",
    artist: "Joni Mitchell",
    category: "The winter room",
    oneLine: "The smallest room in the house. A fireplace, wool throws, and a stack of books.",
    blurb:
      "Third floor corner, the smallest and coziest room in the house. A fireplace, wool throws, and a stack of books we keep meaning to get back to.",
    description: [
      "River is the smallest room in the inn, and we mean that as a recommendation. It sits on the third floor in the corner, with a low ceiling, a single window facing the cedars, and the kind of quiet that asks something of you.",
      "The bed is a double — narrow by some standards, generous by ours — with a heavy wool blanket and a second wool blanket folded at the foot for the months that need it. There's a fireplace, lit from October through April, and a small armchair beside it with a reading lamp and a stack of books we keep meaning to get back to.",
      "The bath is compact: a shower, no tub, the smallest sink in the house. The towels are flannel in winter, cotton in summer. We keep a kettle in the hallway alcove with tea and instant coffee, and a small bottle of sherry in the cold months for the kind of evening that wants it.",
    ],
    goodFor:
      "Solo travel, a quiet week, a good book, anyone who has been too loud for too long.",
    amenities: [
      "Double bed",
      "Wood-burning fireplace (Oct–Apr)",
      "Wool blankets and flannel towels (winter)",
      "Stack of books (curated, mostly dog-eared)",
      "Armchair with reading lamp",
      "Tea and instant coffee in the hallway alcove",
    ],
    photoLabel:
      "River — small room, fireplace lit, wool blanket, stack of books on the nightstand",
    priceFrom: 175,
  },
];

export const getRoomBySlug = (slug: string): Room | undefined =>
  rooms.find((r) => r.slug === slug);
