import bassAsset from "@/assets/bas-squier-precision.jpg.asset.json";
import ukuleleAsset from "@/assets/ukulele-harley-benton.jpg.asset.json";
import guitarAsset from "@/assets/chitara-yamaha.jpg.asset.json";

export const SHOP_NAME = "A Doua Coardă";

export type Instrument = {
  slug: string;
  name: string;
  brand: string;
  kind: string;
  tagline: string;
  description: string;
  condition: string;
  conditionNote: string;
  /** How the photo was edited; shown under the photo. */
  editNote: string;
  priceLei: number;
  specs: { label: string; value: string }[];
  image: { url: string; width: number; height: number; alt: string };
};

export const instruments: Instrument[] = [
  {
    slug: "bas-squier-precision",
    name: "Squier Precision Bass",
    brand: "Squier",
    kind: "Chitară bas",
    tagline: "Sunburst clasic, cu două doze pentru mai multe culori de sunet.",
    description:
      "Un bas cu patru corzi în finisaj sunburst, cu pickguard negru și combinație de doze P + J. Formă cunoscută, gât confortabil, bun atât pentru repetiții, cât și pentru scenă.",
    condition: "Stare bună",
    conditionNote:
      "Are urme de folosire: o ciupitură vizibilă pe marginea pickguard-ului, în partea de jos. Restul finisajului arată îngrijit.",
    editNote:
      "Am editat fotografia prin schimbarea culorii fundalului în roz și adăugarea unui cadru decorativ cu buline.",
    priceLei: 1150,
    specs: [
      { label: "Corzi", value: "4" },
      { label: "Doze", value: "P + J" },
      { label: "Finisaj", value: "Sunburst în 3 tonuri" },
      { label: "Pickguard", value: "Negru" },
    ],
    image: {
      url: bassAsset.url,
      width: 1066,
      height: 1599,
      alt: "Chitară bas Squier Precision Bass sunburst, cu pickguard negru, văzută din față",
    },
  },
  {
    slug: "ukulele-harley-benton",
    name: "Ukulele Harley Benton",
    brand: "Harley Benton",
    kind: "Ukulele",
    tagline: "Roșu aprins, cu forma unei chitare electrice în miniatură.",
    description:
      "Un ukulele cu patru corzi și corp cu decupaj, în roșu lucios cu margini deschise la culoare. Marcajele trapezoidale de pe tastieră îi dau un aer de chitară rock, la o dimensiune care încape în orice rucsac.",
    condition: "Stare foarte bună",
    conditionNote: "Fără urme vizibile de folosire în fotografie.",
    editNote:
      "Am modificat culoarea ukuleleului, transformând-o în roșu. Ulterior am folosit instrumentul Gradient Tool, aplicând un efect de iluminare cu ajutorul opțiunii Radial Gradient, alegând modul de amestecare Lighten din meniul Layers.",
    priceLei: 420,
    specs: [
      { label: "Corzi", value: "4" },
      { label: "Corp", value: "Cu decupaj (cutaway)" },
      { label: "Finisaj", value: "Roșu lucios" },
      { label: "Tastieră", value: "Marcaje trapezoidale" },
    ],
    image: {
      url: ukuleleAsset.url,
      width: 1066,
      height: 1599,
      alt: "Ukulele roșu Harley Benton cu decupaj, așezat pe o pânză albastră",
    },
  },
  {
    slug: "chitara-yamaha",
    name: "Chitară electrică Yamaha",
    brand: "Yamaha",
    kind: "Chitară electrică",
    tagline: "Neagră, cu trei doze și tremolo — făcută pentru rock.",
    description:
      "O chitară electrică cu șase corzi, în negru lucios, cu configurație de doze humbucker – single – humbucker, tremolo și selector de doze. Versatilă, de la sunete curate la distors greu.",
    condition: "Stare acceptabilă",
    conditionNote:
      "Are urme clare de folosire: vopseaua este sărită în câteva locuri pe marginile corpului. Sunt urme estetice, vizibile în fotografie.",
    editNote:
      "În această imagine am folosit instrumentul Object Selection Tool pentru a selecta obiectul dorit, apoi am aplicat efectul Outer Glow, alegând culoarea albă pentru a crea o aură luminoasă în jurul chitarei.",
    priceLei: 850,
    specs: [
      { label: "Corzi", value: "6" },
      { label: "Doze", value: "HSH" },
      { label: "Punte", value: "Tremolo" },
      { label: "Finisaj", value: "Negru lucios" },
    ],
    image: {
      url: guitarAsset.url,
      width: 1024,
      height: 1536,
      alt: "Chitară electrică Yamaha neagră cu trei doze și tremolo, văzută din față",
    },
  },
];

export function getInstrument(slug: string): Instrument | undefined {
  return instruments.find((instrument) => instrument.slug === slug);
}

/** Formats a whole-lei price the same way on server and browser (1150 -> "1.150 lei"). */
export function formatPrice(priceLei: number): string {
  return `${String(Math.round(priceLei)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} lei`;
}
