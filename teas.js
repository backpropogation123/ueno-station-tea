const TEAS = {
  sencha: {
    region: "Shizuoka · Yame · Chiran",
    story:
      "Sencha is Japan’s everyday green: picked, steamed, then rolled. Shizuoka on Honshu grows the most of it; Yame in Fukuoka and Chiran in Kagoshima send the southern cups. Steam keeps it a green tea instead of a Chinese pan-fire.",
  },
  ryokusui: {
    region: "Deep-steam belt · Shizuoka & Kyushu",
    story:
      "Ryokusui is fukamushi sencha — steamed longer so the leaf breaks, the liquor goes jade, and the cup feels thicker. The style took hold on the Makinohara plateau in Shizuoka and in warmer Kyushu gardens.",
  },
  wakochan: {
    region: "Ureshino · Saga, Kyushu",
    story:
      "Wakōcha is Japanese black tea, not an import. Ureshino in Saga is an old tea town; Kyushu was where Japan first tried fully oxidized leaf in the Meiji years. Same Camellia sinensis, withered and rolled until it turns copper.",
  },
  ningyo: {
    region: "Sencha, packed in Tokyo for the train",
    story:
      "A kokeshi tin with sencha bags inside — gift wrapping around the same steamed green. Sencha became Japan’s house tea in the 18th century once steaming replaced older boil-and-powder habits.",
  },
  matcha: {
    region: "Matcha country · Uji & Nishio lineage",
    story:
      "Stone-ground matcha comes from shaded tencha, historically Uji in Kyoto and later Nishio in Aichi. This can is instant — same first-harvest green, made to stir, not whisk. It is not usucha from a mill.",
  },
  yame: {
    region: "Yame · Fukuoka, Kyushu",
    story:
      "Yame sits in southern Fukuoka and is one of Japan’s three gyokuro names, with Uji and Asahina. Gyokuro is shade-grown for weeks so the leaf loads theanine; the gold sencha beside it is the unshaded sister from the same hills.",
  },
  "sencha-bags": {
    region: "Shizuoka & Kyushu gardens",
    story:
      "Stringless sencha bags — 5g in the pot, no clip. Same steamed first-harvest leaf as the bins, cut for travel. Sencha is still what most of Japan drinks at the table.",
  },
  hojicha: {
    region: "Kyoto roast · gardens nationwide",
    story:
      "Hojicha is green tea taken to the roaster. The style is tied to Kyoto in the 1920s, when shops began firing stems and leaf for a nutty, low-bitterness cup. Ours is roasted from first-harvest green, not late-season trim.",
  },
  umekobucha: {
    region: "Kansai household tea",
    story:
      "Ume kobucha is plum and kelp, not a steep of tea bushes. Kansai kitchens have poured it for generations — salty, sour, hot in winter. First-harvest ume with kombu; sip it or cook with it.",
  },
  "black-tea": {
    region: "Darjeeling · Uva · Kandy",
    story:
      "The black-tea shelf is first flush: Darjeeling from the Himalayan foothills, Uva and Kandy from the Sri Lankan highlands, plus rose and chamomile. Different mountains than sencha, same rule — first harvest in the cup.",
  },
  chiran: {
    region: "Chiran · Kagoshima, Kyushu",
    story:
      "Chiran sits on volcanic ground in Kagoshima, the far south of the tea map. Warmth means some of Japan’s earliest picks. Sencha from here runs thick and sweet; we weigh it from the bin.",
  },
  spice: {
    region: "House blend · the Ueno counter",
    story:
      "Not a tea. A jar mix scooped at the stall — original spice for the kitchen next to the leaf. First-harvest is the tea rule; this is the savory shelf beside it.",
  },
};

const HARVEST = "Always first harvest · 一番茶";

function openTea(id) {
  const tea = TEAS[id];
  const btn = document.querySelector(`[data-add][data-id="${id}"]`);
  const dialog = document.getElementById("tea-card");
  if (!tea || !btn || !dialog) return;
  dialog.querySelector("[data-card-img]").src = btn.dataset.img;
  dialog.querySelector("[data-card-img]").alt = btn.dataset.name;
  dialog.querySelector("[data-card-harvest]").textContent =
    id === "spice" ? "House blend · not a tea" : HARVEST;
  dialog.querySelector("[data-card-title]").textContent = btn.dataset.name;
  dialog.querySelector("[data-card-region]").textContent = tea.region;
  dialog.querySelector("[data-card-story]").textContent = tea.story;
  const add = dialog.querySelector("[data-card-add]");
  add.dataset.id = btn.dataset.id;
  add.dataset.name = btn.dataset.name;
  add.dataset.price = btn.dataset.price;
  add.dataset.img = btn.dataset.img;
  dialog.showModal();
}

document.addEventListener("click", (e) => {
  const hit = e.target.closest("[data-tea]");
  if (hit) {
    e.preventDefault();
    openTea(hit.dataset.tea);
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
