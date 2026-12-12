// Aset 3D dari Polyfork (https://polyfork.dev) — dimuat langsung dari CDN Polyfork.
// Model GLB free berlisensi CC BY 4.0; kredit per aset tercantum di bawah dan di footer aplikasi.
// Catatan lisensi: untuk platform publik, model dimuat dari https://polyfork.dev/cdn/{id}.glb
// (hotlink CDN), bukan disalin ke server sendiri.
const CDN = "https://polyfork.dev/cdn";
const FILES = "https://polyfork.dev/files";

export const POLYFORK = {
  schoolkid: {
    id: "schoolkid-da94c1",
    name: "Schoolkid",
    glb: `${CDN}/schoolkid-da94c1.glb`,
    img: `${FILES}/schoolkid-da94c1/renders/hero.png`,
    credit: "Schoolkid by Polyfork (https://polyfork.dev/asset/schoolkid-da94c1), CC BY 4.0",
  },
  marketStall: {
    id: "market-stall-7423ce",
    name: "Market Stall",
    glb: `${CDN}/market-stall-7423ce.glb`,
    img: `${FILES}/market-stall-7423ce/renders/hero.png`,
    credit: "Market Stall by Polyfork (https://polyfork.dev/asset/market-stall-7423ce), CC BY 4.0",
  },
  cornerShop: {
    id: "corner-shop-5aec8c",
    name: "Corner Shop",
    img: `${FILES}/corner-shop-5aec8c/renders/hero.png`,
    credit: "Corner Shop by Polyfork (https://polyfork.dev/asset/corner-shop-5aec8c), CC BY 4.0",
  },
  robot: {
    id: "service-robot-93f82e",
    name: "Service Robot",
    img: `${FILES}/service-robot-93f82e/renders/hero.png`,
    credit: "Service Robot by Polyfork (https://polyfork.dev/asset/service-robot-93f82e), CC BY 4.0",
  },
  coin: {
    id: "gold-coin-29afc1",
    name: "Gold Coin",
    img: `${FILES}/gold-coin-29afc1/renders/hero.png`,
    credit: "Gold Coin by Polyfork (https://polyfork.dev/asset/gold-coin-29afc1), CC BY 4.0",
  },
  coinStack: {
    id: "gold-coin-stack-a9ef52",
    name: "Gold Coin Stack",
    img: `${FILES}/gold-coin-stack-a9ef52/renders/hero.png`,
    credit: "Gold Coin Stack by Polyfork (https://polyfork.dev/asset/gold-coin-stack-a9ef52), CC BY 4.0",
  },
  backpack: {
    id: "pupil-backpack-d9b5fb",
    name: "Pupil Backpack",
    img: `${FILES}/pupil-backpack-d9b5fb/renders/hero.png`,
    credit: "Pupil Backpack by Polyfork (https://polyfork.dev/asset/pupil-backpack-d9b5fb), CC BY 4.0",
  },
  book: {
    id: "open-book-9d546e",
    name: "Open Book",
    img: `${FILES}/open-book-9d546e/renders/hero.png`,
    credit: "Open Book by Polyfork (https://polyfork.dev/asset/open-book-9d546e), CC BY 4.0",
  },
  rocket: {
    id: "toy-rocket-e51241",
    name: "Toy Rocket",
    img: `${FILES}/toy-rocket-e51241/renders/hero.png`,
    credit: "Toy Rocket by Polyfork (https://polyfork.dev/asset/toy-rocket-e51241), CC BY 4.0",
  },
  tree: {
    id: "plane-tree-01be2e",
    name: "Plane Tree",
    img: `${FILES}/plane-tree-01be2e/renders/hero.png`,
    credit: "Plane Tree by Polyfork (https://polyfork.dev/asset/plane-tree-01be2e), CC BY 4.0",
  },
  laptop: {
    id: "laptop-e775ba",
    name: "Laptop",
    img: `${FILES}/laptop-e775ba/renders/hero.png`,
    credit: "Laptop by Polyfork (https://polyfork.dev/asset/laptop-e775ba), CC BY 4.0",
  },
};

export const POLYFORK_CREDITS = Object.values(POLYFORK).map((a) => a.credit);
