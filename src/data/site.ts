// Everything a guest reads on the site lives in this file: the hotel's details,
// rooms, dining, offers and directions. Change it here and every page follows.
// All names, places and numbers below are fictional placeholders.

export type Palette = {
  wall: string;
  floor: string;
  linen: string;
  throw: string;
  wood: string;
};

export type Room = {
  slug: string;
  number: string;
  name: string;
  kind: string;
  summary: string;
  description: string[];
  size: string;
  beds: string;
  sleeps: number;
  view: string;
  rateFrom: number;
  amenities: string[];
  palette: Palette;
  // Which drawn views appear in the gallery, in order. See src/components/RoomScene.astro.
  gallery: { view: "bed" | "window" | "bath" | "desk" | "porch"; caption: string }[];
};

export const site = {
  name: "Saltmarsh House",
  tagline: "Fourteen rooms at the edge of the Coldham marsh",
  description:
    "Saltmarsh House is a fourteen-room hotel on the tidal marsh at Coldham Staithe on the North Norfolk coast, with a dining room that cooks what the boats and farms bring in.",
  email: "stay@saltmarshhouse.example",
  phone: "01632 960148",
  address: {
    street: "2 Heron Lane",
    city: "Coldham Staithe",
    region: "Norfolk",
    postal: "PE31 8QJ",
    country: "GB",
  },
  checkIn: "3pm",
  checkOut: "11am",
  currency: "GBP",

  // Booking: set PUBLIC_BOOKING_URL (or bookingUrl below) to your booking engine's
  // address. The widget adds the guest's dates, guests and room as query parameters
  // named in bookingParams, so match them to what your booking engine expects.
  // With no URL set, the widget sends guests to the enquiry form instead.
  bookingUrl: "",
  bookingParams: {
    checkIn: "arrive",
    checkOut: "depart",
    adults: "adults",
    children: "children",
    room: "room",
  },

  nav: [
    { label: "Rooms", href: "/rooms/" },
    { label: "Dining", href: "/dining/" },
    { label: "Offers", href: "/offers/" },
    { label: "Getting here", href: "/location/" },
    { label: "Contact", href: "/contact/" },
  ],

  home: {
    headline: "A quiet house on the tide line",
    intro:
      "Fourteen rooms in an 1890s lodging house on the Coldham marsh, with wide windows over the reeds, a dining room with a wood grill, and a staithe where the tide sets the timetable.",
    arrival: {
      title: "Arriving",
      text: [
        "The lane ends at the house. Leave the car under the elms and come in through the porch, where there's always a pot of tea and someone to carry bags up the stairs.",
        "Rooms are ready from 3pm. If you arrive early, the bar keeps your luggage, and the marsh path starts at the bottom of the garden.",
      ],
      facts: [
        { label: "Rooms", value: "14" },
        { label: "Check-in", value: "3pm" },
        { label: "Check-out", value: "11am" },
        { label: "From Norwich", value: "1 hr 10 min" },
      ],
    },
  },

  dining: {
    name: "The Long Room",
    intro:
      "Breakfast for house guests, dinner for everyone. The menu changes with the catch at Coldham Staithe and three farms within ten miles. Most of the cooking happens over a wood grill at the end of the room.",
    hours: [
      { meal: "Breakfast", days: "Daily", time: "7.30 to 10.30am", note: "House guests" },
      { meal: "Lunch on the terrace", days: "Friday to Sunday", time: "12 to 2.30pm", note: "May to October" },
      { meal: "Dinner", days: "Wednesday to Sunday", time: "6 to 9pm", note: "Booking recommended" },
      { meal: "Bar", days: "Daily", time: "4 to 11pm", note: "Small plates until 10" },
    ],
    menus: [
      {
        title: "Breakfast",
        items: [
          { name: "Brown butter porridge", detail: "Blackberry compote, cream from Alder Farm", price: 8 },
          { name: "Smoked haddock hash", detail: "Crisp potatoes, soft egg, chives", price: 13 },
          { name: "Buttermilk pancakes", detail: "Heather honey from the Saxby hives", price: 10 },
          { name: "The full Norfolk", detail: "Two eggs, bacon, sausage, toast, roast tomato", price: 15 },
        ],
      },
      {
        title: "Dinner",
        items: [
          { name: "Coldham oysters", detail: "Half dozen, cider mignonette", price: 16 },
          { name: "Grilled mackerel", detail: "Charred leeks, buttermilk, dill oil", price: 15 },
          { name: "Hake in brown butter", detail: "Mussels, white beans, samphire", price: 27 },
          { name: "Half chicken from the grill", detail: "Bread sauce, greens, pan juices", price: 24 },
          { name: "Burnt honey tart", detail: "Crème fraîche, sea salt", price: 9 },
        ],
      },
    ],
    note: "Tell us about allergies when you book. The kitchen cooks without gluten or dairy on request.",
  },

  location: {
    intro:
      "Coldham Staithe sits at the end of a lane on the North Norfolk coast, past the last petrol station and the fish shed. The house is the white one at the end of Heron Lane.",
    directions: [
      {
        mode: "By car",
        text: "From the A149 coast road, take the B1155 north at Saxby for 4 miles. Turn left at the fish shed onto Heron Lane. Parking is free under the elms, and there are two chargers for electric cars.",
      },
      {
        mode: "By train and bus",
        text: "Take the train to King's Lynn, then the coast bus to Saxby (about 50 minutes). We collect guests from the Saxby stop at 4.10pm and 6.40pm. Tell us which one when you book.",
      },
      {
        mode: "By air",
        text: "Norwich is the nearest airport, 1 hour 10 minutes by car. We can arrange a driver for about £95 each way.",
      },
      {
        mode: "By boat",
        text: "Our staithe takes boats up to 9 metres at high water. Ring ahead and we'll tell you the tide.",
      },
    ],
    nearby: [
      { name: "Coldham marsh path", distance: "At the gate", text: "A two-mile loop on boardwalk and sea bank, best at low tide for egrets and redshank." },
      { name: "Fish shed", distance: "0.3 miles", text: "Crab, mussels and samphire off the boats, weekday mornings." },
      { name: "Holm Spit lighthouse", distance: "4 miles", text: "A short drive and a shorter walk across the dunes." },
      { name: "Saxby", distance: "4 miles", text: "Bookshop, bakery, a proper butcher and the Saturday market." },
    ],
  },

  offers: [
    {
      title: "Three nights, midweek",
      season: "November to April",
      text: "Stay Sunday to Thursday for three nights and the third is on us. Breakfast every morning and a late check-out on the last day.",
      terms: "Sunday to Thursday arrivals. Not with other offers.",
      code: "MIDWEEK3",
    },
    {
      title: "Marsh and table",
      season: "All year",
      text: "Two nights, dinner for two in the Long Room on the first night, and a packed lunch for the marsh path or the lighthouse.",
      terms: "From £560 for two guests in a Marsh Room.",
      code: "TABLE2",
    },
    {
      title: "The whole house",
      season: "By arrangement",
      text: "All fourteen rooms, the Long Room and the staithe for a wedding, a reunion or a company that wants to think somewhere quiet.",
      terms: "Two nights minimum. Write to us for dates.",
      code: "",
    },
  ],

  contactTopics: ["A stay", "Dinner in the Long Room", "The whole house", "Something else"],

  footer: {
    note: "Open all year except the first two weeks of January.",
    social: [
      { label: "Instagram", href: "https://instagram.com/" },
    ],
  },
};

export const rooms: Room[] = [
  {
    slug: "marsh-room",
    number: "3",
    name: "Marsh Room",
    kind: "Double room",
    summary: "A bright corner room over the reeds, with a window seat and a desk facing the water.",
    description: [
      "Marsh rooms are on the first floor at the back of the house, looking straight out over the reeds to the channel. In the morning the light comes in low and gold across the bed.",
      "There's a window seat wide enough to nap on, a writing desk, and a shower room with tiles made in Saxby.",
    ],
    size: "22 m²",
    beds: "1 double",
    sleeps: 2,
    view: "Marsh",
    rateFrom: 185,
    amenities: ["Window seat", "Writing desk", "Walk-in shower", "Cotton bedding", "Wool blankets", "Coffee and tea tray", "Wi-Fi", "Robes"],
    palette: { wall: "#e7e3d8", floor: "#b99a74", linen: "#f6f3ec", throw: "#8a9b8a", wood: "#8b6a4a" },
    gallery: [
      { view: "bed", caption: "The bed, facing the marsh" },
      { view: "window", caption: "Window seat over the reeds" },
      { view: "desk", caption: "Writing desk and lamp" },
      { view: "bath", caption: "Shower room with Saxby tiles" },
    ],
  },
  {
    slug: "harbor-room",
    number: "7",
    name: "Harbour Room",
    kind: "King room",
    summary: "At the front of the house, with two tall windows over the harbour and a deep roll-top bath.",
    description: [
      "Harbour rooms look over the lane to the harbour and the boats on their moorings. They're the largest of the standard rooms, with a king-size bed and two armchairs by the windows.",
      "The bathroom has a deep cast-iron bath and a separate shower.",
    ],
    size: "29 m²",
    beds: "1 king-size",
    sleeps: 2,
    view: "Harbour",
    rateFrom: 225,
    amenities: ["Roll-top bath", "Separate shower", "Two armchairs", "Cotton bedding", "Coffee and tea tray", "Wi-Fi", "Robes", "Blackout curtains"],
    palette: { wall: "#dfe4e2", floor: "#a88b6a", linen: "#f7f6f1", throw: "#4f6a73", wood: "#6e5440" },
    gallery: [
      { view: "bed", caption: "King-size bed between the windows" },
      { view: "bath", caption: "Cast-iron roll-top bath" },
      { view: "window", caption: "The harbour from the armchairs" },
    ],
  },
  {
    slug: "loft-suite",
    number: "12",
    name: "Loft Suite",
    kind: "Suite",
    summary: "The whole top floor under the eaves, with a sitting room, a bath by the window and room for a family.",
    description: [
      "The Loft Suite takes the attic of the house: a bedroom under the roof beams, a sitting room with a sofa bed, and a bath set under a dormer so you can watch the tide come in while you soak.",
      "It sleeps four, and the stairs are steep enough to feel like a hideout.",
    ],
    size: "52 m²",
    beds: "1 king-size, 1 sofa bed",
    sleeps: 4,
    view: "Marsh and harbour",
    rateFrom: 345,
    amenities: ["Sitting room", "Deep bath", "Sofa bed", "Record player", "Cotton bedding", "Coffee and tea tray", "Wi-Fi", "Robes"],
    palette: { wall: "#ece6da", floor: "#9e7f5e", linen: "#f8f5ee", throw: "#b4876a", wood: "#7a5a3f" },
    gallery: [
      { view: "bath", caption: "Bath under the dormer" },
      { view: "bed", caption: "Bedroom under the beams" },
      { view: "desk", caption: "Sitting room corner" },
      { view: "window", caption: "Dormer view at high tide" },
    ],
  },
  {
    slug: "garden-room",
    number: "1",
    name: "Garden Room",
    kind: "Double room, step-free",
    summary: "On the ground floor, opening onto its own terrace and the garden, with a step-free shower.",
    description: [
      "The Garden Room is on the ground floor with a door to a small terrace and the garden beyond. Everything is step-free, from the lane to the shower.",
      "Dogs are welcome here, with a bed, bowls and a towel by the door for after the marsh.",
    ],
    size: "24 m²",
    beds: "1 double",
    sleeps: 2,
    view: "Garden",
    rateFrom: 170,
    amenities: ["Private terrace", "Step-free access", "Level-access shower", "Dogs welcome", "Cotton bedding", "Coffee and tea tray", "Wi-Fi"],
    palette: { wall: "#e5e6db", floor: "#b08f6b", linen: "#f5f3ea", throw: "#9a8f5c", wood: "#836247" },
    gallery: [
      { view: "bed", caption: "The bed and the garden door" },
      { view: "porch", caption: "Private terrace" },
      { view: "bath", caption: "Level-access shower" },
    ],
  },
  {
    slug: "boathouse",
    number: "14",
    name: "The Boathouse",
    kind: "Cottage",
    summary: "A one-room cottage on the staithe, set apart from the house, with a wood-burner.",
    description: [
      "The old boathouse sits at the end of the garden on the staithe. It has one big room with a king-size bed, a wood-burner, and doors that open onto the water.",
      "Breakfast can come down on a tray, and the house is a two-minute walk up the lawn.",
    ],
    size: "35 m²",
    beds: "1 king-size",
    sleeps: 2,
    view: "Water on three sides",
    rateFrom: 310,
    amenities: ["Wood-burner", "Private mooring", "Breakfast on a tray", "Outdoor shower", "Cotton bedding", "Wi-Fi", "Robes"],
    palette: { wall: "#d9d6cb", floor: "#8f7356", linen: "#f6f4ed", throw: "#6b5a48", wood: "#5f4733" },
    gallery: [
      { view: "porch", caption: "Doors onto the staithe" },
      { view: "bed", caption: "King-size bed and the stove" },
      { view: "window", caption: "Water on three sides" },
    ],
  },
];
