const TEAS = {
  sencha: {
    region: "Shizuoka · Yame · Chiran",
    volcanic: true,
    map: { kind: "japan", prefs: ["shizuoka", "fukuoka", "kagoshima"] },
    story:
      "Sencha is Japan’s everyday green: picked, steamed, then rolled. Shizuoka on Honshu grows the most of it; Yame in Fukuoka and Chiran in Kagoshima send the southern cups from Kyushu’s volcanic ground. Steam keeps it a green tea instead of a Chinese pan-fire.",
  },
  ryokusui: {
    region: "Deep-steam belt · Shizuoka & Kyushu",
    volcanic: true,
    map: { kind: "japan", prefs: ["shizuoka", "fukuoka"] },
    story:
      "Ryokusui is fukamushi sencha — steamed longer so the leaf breaks, the liquor goes jade, and the cup feels thicker. The style took hold on the Makinohara plateau in Shizuoka and in warmer Kyushu gardens on volcanic soil.",
  },
  wakochan: {
    region: "Ureshino · Saga, Kyushu",
    volcanic: true,
    map: { kind: "japan", prefs: ["saga"] },
    story:
      "Wakōcha is Japanese black tea, not an import. Ureshino in Saga sits on Kyushu’s volcanic ground — an old tea town, and where Japan first tried fully oxidized leaf in the Meiji years. Same Camellia sinensis, withered and rolled until it turns copper.",
  },
  ningyo: {
    region: "Sencha, packed in Tokyo for the train",
    volcanic: true,
    map: { kind: "japan", prefs: ["tokyo", "shizuoka"] },
    story:
      "A kokeshi tin with sencha bags inside — gift wrapping around the same steamed green, including Kyushu leaf from volcanic ground. Sencha became Japan’s house tea in the 18th century once steaming replaced older boil-and-powder habits.",
  },
  matcha: {
    region: "Matcha country · Uji & Nishio lineage",
    volcanic: false,
    map: { kind: "japan", prefs: ["kyoto", "aichi"] },
    story:
      "Stone-ground matcha comes from shaded tencha, historically Uji in Kyoto and later Nishio in Aichi. This can is instant — same first-harvest green, made to stir, not whisk. It is not usucha from a mill.",
  },
  yame: {
    region: "Yame · Fukuoka, Kyushu",
    volcanic: true,
    map: { kind: "japan", prefs: ["fukuoka"] },
    story:
      "Yame sits in southern Fukuoka on Kyushu’s volcanic ground and is one of Japan’s three gyokuro names, with Uji and Asahina. Gyokuro is shade-grown for weeks so the leaf loads theanine; the gold sencha beside it is the unshaded sister from the same hills.",
  },
  "sencha-bags": {
    region: "Shizuoka & Kyushu gardens",
    volcanic: true,
    map: { kind: "japan", prefs: ["shizuoka", "fukuoka"] },
    story:
      "Stringless sencha bags — 5g in the pot, no clip. Same steamed first-harvest leaf as the bins, including Kyushu gardens on volcanic ground, cut for travel. Sencha is still what most of Japan drinks at the table.",
  },
  "sencha-pouch": {
    region: "煎茶 · Sencha · Shizuoka & Kyushu gardens",
    volcanic: true,
    map: { kind: "japan", prefs: ["shizuoka", "fukuoka"] },
    story:
      "Convenience sencha bags — 2g × 15, for a cup not a pot. Same steamed first-harvest leaf as the bins, including Kyushu gardens on volcanic ground.",
  },
  hojicha: {
    region: "Kyoto roast · gardens nationwide",
    volcanic: false,
    map: { kind: "japan", prefs: ["kyoto"] },
    story:
      "Hojicha is green tea taken to the roaster. The style is tied to Kyoto in the 1920s, when shops began firing stems and leaf for a nutty, low-bitterness cup. These bags are 2g × 16, roasted from first-harvest green, not late-season trim.",
  },
  umekobucha: {
    region: "Kansai household tea",
    volcanic: false,
    map: { kind: "japan", prefs: ["osaka"] },
    story:
      "Ume kobucha is plum and kelp, not a steep of tea bushes. Kansai kitchens have poured it for generations — salty, sour, hot in winter. First-harvest ume with kombu; sip it or cook with it.",
  },
  "black-tea": {
    region: "Darjeeling · Uva · Kandy",
    volcanic: false,
    map: { kind: "asia", spots: ["darjeeling", "kandy"] },
    story:
      "The black-tea shelf is first flush: Darjeeling from the Himalayan foothills, Uva and Kandy from the Sri Lankan highlands, plus rose and chamomile. Different mountains than sencha, same rule — first harvest in the cup.",
  },
  chiran: {
    region: "Chiran · Kagoshima, Kyushu",
    volcanic: true,
    map: { kind: "japan", prefs: ["kagoshima"] },
    story:
      "Chiran sits on volcanic ground in Kagoshima, the far south of Kyushu. Warmth means some of Japan’s earliest picks. Sencha from here runs thick and sweet; we weigh it from the bin.",
  },
  spice: {
    region: "山椒 · Sancho Pepper · Wakayama prefecture",
    volcanic: false,
    map: { kind: "japan", prefs: ["wakayama"] },
    story:
      "Sancho Pepper (山椒) is Japanese mountain pepper — Zanthoxylum, not a tea bush. It comes from Wakayama prefecture. Numbing, citrus, used on eel and in the jar at the counter.",
  },
};

const HARVEST = "Always first harvest · 一番茶";

function paintMap(dialog, tea) {
  const japan = dialog.querySelector('[data-map="japan"]');
  const asia = dialog.querySelector('[data-map="asia"]');
  japan.hidden = tea.map.kind !== "japan";
  asia.hidden = tea.map.kind !== "asia";
  dialog.querySelectorAll("[data-pref]").forEach((el) => {
    el.classList.toggle("on", (tea.map.prefs || []).includes(el.dataset.pref));
  });
  dialog.querySelectorAll("[data-spot]").forEach((el) => {
    el.classList.toggle("on", (tea.map.spots || []).includes(el.dataset.spot));
  });
  const note = dialog.querySelector("[data-card-volcanic]");
  note.hidden = !tea.volcanic;
  if (tea.volcanic) note.textContent = "Kyushu leaf is grown on volcanic ground.";
}

function openTea(id) {
  const tea = TEAS[id];
  const btn = document.querySelector(`[data-add][data-id="${id}"]`);
  const dialog = document.getElementById("tea-card");
  if (!tea || !btn || !dialog) return;
  dialog.querySelector("[data-card-img]").src = btn.dataset.img;
  dialog.querySelector("[data-card-img]").alt = btn.dataset.name;
  dialog.querySelector("[data-card-harvest]").textContent =
    id === "spice" ? "Sancho Pepper · not a tea" : HARVEST;
  dialog.querySelector("[data-card-title]").textContent = btn.dataset.name;
  dialog.querySelector("[data-card-region]").textContent = tea.region;
  dialog.querySelector("[data-card-story]").textContent = tea.story;
  paintMap(dialog, tea);
  const add = dialog.querySelector("[data-card-add]");
  add.dataset.id = btn.dataset.id;
  add.dataset.name = btn.dataset.name;
  add.dataset.price = btn.dataset.price;
  add.dataset.img = btn.dataset.img;
  dialog.showModal();
  dialog.classList.remove("zoomed");
}

document.addEventListener("click", (e) => {
  const hit = e.target.closest("[data-tea]");
  if (hit) {
    e.preventDefault();
    openTea(hit.dataset.tea);
    return;
  }
  if (e.target.closest("[data-card-img]")) {
    document.getElementById("tea-card").classList.toggle("zoomed");
    return;
  }
  if (e.target.closest("[data-close]") || e.target.id === "tea-card") {
    document.getElementById("tea-card").close();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const hit = e.target.closest("[data-tea]");
  if (!hit) return;
  e.preventDefault();
  openTea(hit.dataset.tea);
});

function shelfPrefs() {
  const set = new Set();
  Object.values(TEAS).forEach((tea) => {
    (tea.map.prefs || []).forEach((p) => set.add(p));
  });
  return set;
}

function paintHeaderMap() {
  const src = document.querySelector('#tea-card [data-map="japan"]');
  const slot = document.querySelector("[data-header-map]");
  if (!src || !slot) return;
  const copy = src.cloneNode(true);
  copy.removeAttribute("hidden");
  copy.setAttribute("aria-hidden", "true");
  copy.setAttribute("width", "198");
  copy.setAttribute("height", "168");
  const on = shelfPrefs();
  copy.querySelectorAll("[data-pref]").forEach((el) => {
    el.classList.toggle("on", on.has(el.dataset.pref));
  });
  slot.replaceWith(copy);
}

paintHeaderMap();
