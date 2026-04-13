export type Listing = {
  id: string;
  title: string;
  emoji: string;
  price: string;
  volume: string;
  region: string;
  farmerId: string;
  farmerName: string;
  daysLeft: number;
  description: string;
};

export type Farmer = {
  id: string;
  name: string;
  region: string;
  rating: number;
  reviewsCount: number;
  phone: string;
};

export type Review = {
  id: string;
  farmerId: string;
  author: string;
  date: string;
  text: string;
  rating: number;
};

export const REGIONS = [
  "Արարատ",
  "Արագածոտն",
  "Արմավիր",
  "Վայոց Ձոր",
  "Գեղարքունիք",
  "Կոտայք",
  "Լոռի",
  "Սյունիք",
  "Տավուշ",
  "Շիրակ",
  "Երևան",
];

export const farmers: Farmer[] = [
  {
    id: "f1",
    name: "Արամ Պետրոսյան",
    region: "Արարատ",
    rating: 4.8,
    reviewsCount: 23,
    phone: "+374 91 234 567",
  },
  {
    id: "f2",
    name: "Սաթենիկ Ավագյան",
    region: "Արմավիր",
    rating: 4.9,
    reviewsCount: 41,
    phone: "+374 93 555 012",
  },
  {
    id: "f3",
    name: "Գառնիկ Մկրտչյան",
    region: "Կոտայք",
    rating: 4.6,
    reviewsCount: 12,
    phone: "+374 95 777 888",
  },
];

export const listings: Listing[] = [
  {
    id: "l1",
    title: "Բաց գրունտի լոլիկ",
    emoji: "🍅",
    price: "500 դրամ/կգ",
    volume: "200 կգ",
    region: "Արարատ",
    farmerId: "f1",
    farmerName: "Արամ Պետրոսյան",
    daysLeft: 2,
    description:
      "Թարմ բաց գրունտի լոլիկ, հավաքված երեկ: Կարող եք վերցնել ինքնաառաքումով կամ պայմանավորվել առաքման մասին:",
  },
  {
    id: "l2",
    title: "Ծիրան",
    emoji: "🍑",
    price: "800 դրամ/կգ",
    volume: "150 կգ",
    region: "Արմավիր",
    farmerId: "f2",
    farmerName: "Սաթենիկ Ավագյան",
    daysLeft: 5,
    description:
      "Հասուն Շալախ սորտի ծիրան: Իդեալական է մուրաբայի և կոմպոտի համար:",
  },
  {
    id: "l3",
    title: "Կարտոֆիլ",
    emoji: "🥔",
    price: "250 դրամ/կգ",
    volume: "1000 կգ",
    region: "Կոտայք",
    farmerId: "f3",
    farmerName: "Գառնիկ Մկրտչյան",
    daysLeft: 7,
    description: "Նոր բերքի կարտոֆիլ՝ խոշոր, մաքուր: 50 կգ պարկերով:",
  },
  {
    id: "l4",
    title: "Արենիի խաղող",
    emoji: "🍇",
    price: "700 դրամ/կգ",
    volume: "300 կգ",
    region: "Վայոց Ձոր",
    farmerId: "f1",
    farmerName: "Արամ Պետրոսյան",
    daysLeft: 3,
    description: "Սեղանի խաղող, քաղցր, խիտ ողկույզներով:",
  },
  {
    id: "l5",
    title: "Վարունգ",
    emoji: "🥒",
    price: "400 դրամ/կգ",
    volume: "120 կգ",
    region: "Արարատ",
    farmerId: "f1",
    farmerName: "Արամ Պետրոսյան",
    daysLeft: 4,
    description: "Կարճապտուղ վարունգ, թարմ, հավաքում ենք ամեն առավոտ:",
  },
  {
    id: "l6",
    title: "Դեղձ",
    emoji: "🍑",
    price: "650 դրամ/կգ",
    volume: "200 կգ",
    region: "Արմավիր",
    farmerId: "f2",
    farmerName: "Սաթենիկ Ավագյան",
    daysLeft: 6,
    description: "Նեկտարինի տեսակի դեղձ՝ խոշոր, հյութալի:",
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    farmerId: "f1",
    author: "Աննա Կ.",
    date: "2026 թ. ապրիլի 12",
    text: "Լոլիկը հիանալի է, վերցրինք 50 կգ: Արամը շատ ճշտապահ է, ամեն ինչ պայմանավորվածի պես:",
    rating: 5,
  },
  {
    id: "r2",
    farmerId: "f1",
    author: "Դավիթ Մ.",
    date: "2026 թ. ապրիլի 2",
    text: "Վարունգ վերցրինք մեծածախ ռեստորանի համար: Որակը կայուն է, կպատվիրենք ևս:",
    rating: 5,
  },
  {
    id: "r3",
    farmerId: "f1",
    author: "Ռուբեն Ա.",
    date: "2026 թ. մարտի 25",
    text: "Նորմալ է, բայց ստիպված էի ինքս հեռու գնալ: Այլ դեպքում բողոքներ չկան:",
    rating: 4,
  },
  {
    id: "r4",
    farmerId: "f2",
    author: "Լիլիթ Գ.",
    date: "2026 թ. ապրիլի 10",
    text: "Ծիրանը հրաշք է: Մուրաբա եփեցի, ամբողջ ընտանիքը հիացած է:",
    rating: 5,
  },
  {
    id: "r5",
    farmerId: "f3",
    author: "Աշոտ Վ.",
    date: "2026 թ. ապրիլի 5",
    text: "Կարտոֆիլը լավն է, պարկերը հավասար են ըստ քաշի:",
    rating: 5,
  },
];

export const getListingById = (id: string) => listings.find((l) => l.id === id);
export const getFarmerById = (id: string) => farmers.find((f) => f.id === id);
export const getListingsByFarmer = (farmerId: string) =>
  listings.filter((l) => l.farmerId === farmerId);
export const getReviewsByFarmer = (farmerId: string) =>
  reviews.filter((r) => r.farmerId === farmerId);
