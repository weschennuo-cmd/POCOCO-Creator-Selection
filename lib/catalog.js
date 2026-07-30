import { withBasePath } from "./base-path";

export const projectors = [
  { id: "blue-pink", name: "Blue & Pink", tone: "linear-gradient(145deg,#7bd5ff 0 48%,#f3a9d4 52% 100%)" },
  { id: "black", name: "Black", tone: "linear-gradient(145deg,#171820,#454755)" },
  { id: "silver", name: "Silver", tone: "linear-gradient(145deg,#f4f5f7,#a8aeba)" },
  { id: "white", name: "White", tone: "linear-gradient(145deg,#fff,#e6e8ef)" }
];

export const collections = [
  { id: "moon-and-stars", name: "Moon and Stars", recommended: true, monochrome: true, description: "Crisp lunar details and dramatic monochrome skies that read beautifully on camera.", discs: ["Andromeda Stars", "Full Moon", "Meteor Shower", "Moon in Space", "Moon Phase", "The Black Hole"] },
  { id: "deep-sea-marvels", name: "Deep Sea Marvels", recommended: true, monochrome: true, description: "A cinematic black-and-white ocean world with whales, jellyfish and deep-sea detail.", discs: ["Devilfish Mischief", "Laid-back Jellyfish", "Whale's Dance"] },
  { id: "aurora-and-deep-sea", name: "Aurora and Deep Sea", description: "Glowing auroras meet luminous underwater worlds.", discs: ["Aurora Australis", "Aurora Borealis", "Aurora Forest", "Aurora Whales", "Jellyfish World", "Underwater World"] },
  { id: "dreamy-nature", name: "Dreamy Nature", description: "Color-rich travel scenes and dreamy natural landscapes.", discs: ["Alpine Aurora", "Maldives Memoirs", "Purple Fuji Mountain", "Pyramid Sky", "Santorini Sunset", "Starry Beach"] },
  { id: "enchanted-harmonies", name: "Enchanted Harmonies", description: "Soft, playful scenes with butterflies, jellyfish and moonlight.", discs: ["Butterfly Ballet", "Jellyfish Waltz", "Lunar Serenade"] },
  { id: "fixed-star-and-nebula", name: "Fixed Star And Nebula", description: "Detailed deep-space photography and iconic nebula formations.", discs: ["Cosmic Cliffs", "Helix Nebula", "Pillars of Creation", "Skull and Crossbones Nebula", "Southern Ring", "Stephan's Quintet"] },
  { id: "gorgeous-nebula", name: "Gorgeous Nebula", description: "Bold, saturated galaxies and nebulae for a colorful cosmic atmosphere.", discs: ["Bubble Nebula", "Cigar Galaxy", "Large Magellanic", "Lobster Nebula", "Orion Nebula", "Whirlpool Galaxies"] },
  { id: "immersive-planet", name: "Immersive Planet", description: "A tour of the solar system featuring eight striking planets.", discs: ["Earth", "Jupiter", "Mars", "Mercury", "Neptune", "Saturn", "Uranus", "Venus"] },
  { id: "realistic-constellation-1", name: "Realistic Constellation-1", description: "Six zodiac constellations drawn across a realistic night sky.", discs: ["Aquarius", "Capricornus", "Gemini", "Libra", "Taurus", "Virgo"] },
  { id: "realistic-constellation-2", name: "Realistic Constellation-2", description: "The second zodiac collection, with six additional constellations.", discs: ["Aries", "Cancer", "Leo", "Pisces", "Sagittarius", "Scorpio"] }
];

export const allDiscs = collections.flatMap((collection) =>
  collection.discs.map((name) => ({
    id: `${collection.id}--${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name,
    collectionId: collection.id,
    collection: collection.name,
    type: collection.monochrome ? "mono" : "color",
    image: withBasePath(`/media/${collection.id}/${encodeURIComponent(name)}.webp`)
  }))
);

export const initialInventory = Object.fromEntries(allDiscs.map((disc) => [disc.id, true]));
export const collectionCover = (collection) => withBasePath(`/media/${collection.id}/${encodeURIComponent(collection.name)}.webp`);
