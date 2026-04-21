const wasteItems = [
  {
    name: "Fruit peels",
    category: "Wet",
    method: "Place fruit peels in the wet waste bin or home compost unit. Keep them separate from plastic bags and wrappers.",
    tip: "Use peels for compost where possible, and buy only the amount of fruit you can finish while fresh."
  },
  {
    name: "Vegetable scraps",
    category: "Wet",
    method: "Collect vegetable scraps in a covered wet waste container and send them for composting or municipal wet waste pickup.",
    tip: "Plan meals before shopping so stems, skins, and leftovers stay minimal."
  },
  {
    name: "Cooked food leftovers",
    category: "Wet",
    method: "Dispose of spoiled or unavoidable cooked leftovers in the wet waste bin after draining excess liquid.",
    tip: "Store leftovers in clear containers and eat them within a safe time to prevent food waste."
  },
  {
    name: "Tea leaves",
    category: "Wet",
    method: "Empty used tea leaves into wet waste or compost. Remove staples, strings, or plastic-coated tea bags first.",
    tip: "Choose loose tea or plastic-free tea bags to make composting cleaner."
  },
  {
    name: "Coffee grounds",
    category: "Wet",
    method: "Add used coffee grounds to compost or the wet waste bin. Avoid mixing them with disposable cups or stirrers.",
    tip: "Reuse grounds in compost as a nitrogen-rich addition instead of sending them to landfill."
  },
  {
    name: "Egg shells",
    category: "Wet",
    method: "Crush egg shells lightly and place them in compost or wet waste after removing any packaging.",
    tip: "Add crushed shells to compost in small amounts to improve mineral content."
  },
  {
    name: "Garden leaves",
    category: "Wet",
    method: "Collect dry and fresh garden leaves for composting, leaf mould, or designated organic waste pickup.",
    tip: "Compost garden waste locally instead of burning it or mixing it with dry recyclables."
  },
  {
    name: "Flowers",
    category: "Wet",
    method: "Place natural flowers and garlands in wet waste or compost after removing thread, foil, plastic, or foam.",
    tip: "Choose natural decorations without glitter, synthetic ribbons, or plastic foam bases."
  },
  {
    name: "Paper",
    category: "Dry",
    method: "Keep paper clean and dry, then place it in the dry waste or paper recycling stream.",
    tip: "Print only when necessary and use both sides of paper before recycling."
  },
  {
    name: "Cardboard box",
    category: "Dry",
    method: "Flatten cardboard boxes and place them in dry waste. Remove food residue, tape where practical, and plastic inserts.",
    tip: "Reuse sturdy boxes for storage, shipping, or organizing before recycling them."
  },
  {
    name: "Newspaper",
    category: "Dry",
    method: "Bundle newspapers clean and dry for recycling or place them in the dry waste bin.",
    tip: "Switch to digital bills and updates where paper copies are not needed."
  },
  {
    name: "Plastic bottle",
    category: "Dry",
    method: "Empty, rinse, and dry plastic bottles before placing them in dry recyclable waste. Keep caps attached if accepted locally.",
    tip: "Carry a refillable bottle to reduce disposable plastic bottle use."
  },
  {
    name: "Milk packet",
    category: "Dry",
    method: "Rinse milk packets, let them dry, and place them with dry waste for recycling.",
    tip: "Cut packets neatly and rinse with minimal water to prevent odor and contamination."
  },
  {
    name: "Metal can",
    category: "Dry",
    method: "Empty and rinse metal cans, then place them in dry recyclable waste. Press sharp lids inward where safe.",
    tip: "Choose refill or return systems when available to reduce single-use cans."
  },
  {
    name: "Glass bottle",
    category: "Dry",
    method: "Rinse glass bottles and place them carefully in dry waste or a dedicated glass recycling collection.",
    tip: "Reuse glass jars for pantry storage or bulk purchases before recycling."
  },
  {
    name: "Aluminum foil",
    category: "Dry",
    method: "Clean foil can go into dry waste for recycling. Heavily food-soiled foil should be handled as wet waste if it cannot be cleaned.",
    tip: "Use reusable containers or washable covers instead of foil for everyday storage."
  },
  {
    name: "Tetra pack",
    category: "Dry",
    method: "Rinse, flatten, and place cartons in dry waste where multilayer packaging recycling is accepted.",
    tip: "Pick products with simpler recyclable packaging when you have a choice."
  },
  {
    name: "Cloth fabric",
    category: "Dry",
    method: "Keep clean fabric separate for donation, reuse, textile recycling, or dry waste collection.",
    tip: "Repair, donate, or repurpose clothing before discarding it."
  },
  {
    name: "Old shoes",
    category: "Dry",
    method: "Donate wearable shoes. If unusable, keep them dry and dispose of them through dry waste or textile collection.",
    tip: "Maintain shoes and repair soles early to extend their life."
  },
  {
    name: "Plastic wrapper",
    category: "Dry",
    method: "Collect clean, dry wrappers with dry waste. Avoid mixing them with wet waste because contamination makes recycling difficult.",
    tip: "Choose larger packs or unpackaged alternatives to reduce wrapper waste."
  },
  {
    name: "Broken ceramic cup",
    category: "Dry",
    method: "Wrap sharp ceramic pieces safely in paper and place them in dry waste. Do not mix ceramics with glass recycling.",
    tip: "Use durable cups carefully and repurpose chipped ones as planters when safe."
  },
  {
    name: "Batteries",
    category: "Hazardous",
    method: "Store used batteries in a dry container and drop them at an authorized e-waste or battery collection point.",
    tip: "Use rechargeable batteries for suitable devices to reduce hazardous waste."
  },
  {
    name: "LED bulb",
    category: "Hazardous",
    method: "Do not throw bulbs in regular bins. Place them in protective packaging and take them to an e-waste collection center.",
    tip: "Buy long-life bulbs from reliable brands and handle them gently to prevent breakage."
  },
  {
    name: "Tube light",
    category: "Hazardous",
    method: "Keep tube lights intact, wrap them safely, and hand them over to authorized hazardous or e-waste handlers.",
    tip: "Switch to durable, energy-efficient lighting and dispose of old tubes responsibly."
  },
  {
    name: "Expired medicine",
    category: "Hazardous",
    method: "Return expired medicines to a pharmacy take-back program or local hazardous waste collection. Do not flush them.",
    tip: "Buy medicines in needed quantities and check dates before restocking."
  },
  {
    name: "Paint can",
    category: "Hazardous",
    method: "Take leftover paint and paint cans to a hazardous waste facility. Empty, fully dried cans may be accepted separately.",
    tip: "Estimate paint needs carefully and store leftovers sealed for touch-ups."
  },
  {
    name: "Pesticide bottle",
    category: "Hazardous",
    method: "Keep pesticide containers sealed and send them to hazardous waste collection. Never reuse them for household storage.",
    tip: "Use non-toxic pest control methods first and buy only the smallest required quantity."
  },
  {
    name: "Sanitary waste",
    category: "Hazardous",
    method: "Wrap sanitary pads, tampons, and diapers securely and mark them as sanitary waste according to local collection rules.",
    tip: "Where suitable, consider reusable menstrual products to reduce recurring sanitary waste."
  },
  {
    name: "E-waste charger",
    category: "Hazardous",
    method: "Place broken chargers, cables, and adapters in an e-waste collection stream, not in regular dry waste.",
    tip: "Repair or share working accessories before buying replacements."
  },
  {
    name: "Nail polish bottle",
    category: "Hazardous",
    method: "Dispose of nail polish and remover containers through hazardous waste collection because residues can be flammable.",
    tip: "Finish products fully and avoid buying duplicate shades that expire unused."
  }
];

const categoryStyles = {
  Wet: { color: "var(--wet)", soft: "var(--wet-soft)" },
  Dry: { color: "var(--dry)", soft: "var(--dry-soft)" },
  Hazardous: { color: "var(--hazardous)", soft: "var(--hazardous-soft)" }
};

const searchInput = document.querySelector("#search-input");
const resultsGrid = document.querySelector("#results-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const detailContent = document.querySelector("#detail-content");
const resetButton = document.querySelector("#reset-button");
const filterButtons = document.querySelectorAll(".filter-button");

let activeFilter = "All";
let selectedItemName = "";

function getFilteredItems() {
  const query = searchInput.value.trim().toLowerCase();

  return wasteItems.filter((item) => {
    const matchesFilter = activeFilter === "All" || item.category === activeFilter;
    const searchableText = `${item.name} ${item.category} ${item.method} ${item.tip}`.toLowerCase();
    return matchesFilter && searchableText.includes(query);
  });
}

function getCategoryStyle(category) {
  return categoryStyles[category] || categoryStyles.Dry;
}

function renderResults() {
  const filteredItems = getFilteredItems();
  resultsGrid.innerHTML = "";

  filteredItems.forEach((item) => {
    const style = getCategoryStyle(item.category);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "item-card";
    card.dataset.category = item.category;
    card.setAttribute("aria-label", `View details for ${item.name}`);
    card.style.setProperty("--category-color", style.color);
    card.style.setProperty("--category-soft", style.soft);

    if (item.name === selectedItemName) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <p>${item.method}</p>
      </div>
      <div class="card-meta">
        <span class="badge">${item.category}</span>
        <span class="view-label">View</span>
      </div>
    `;

    card.addEventListener("click", () => selectItem(item));
    resultsGrid.appendChild(card);
  });

  const hasResults = filteredItems.length > 0;
  emptyState.hidden = hasResults;
  resultsGrid.hidden = !hasResults;
  updateResultCount(filteredItems.length);
}

function updateResultCount(count) {
  const label = activeFilter === "All" ? "items" : `${activeFilter.toLowerCase()} items`;
  resultCount.textContent = count === 1 ? "Showing 1 item" : `Showing ${count} ${label}`;
}

function selectItem(item) {
  const style = getCategoryStyle(item.category);
  selectedItemName = item.name;

  detailContent.dataset.category = item.category;
  detailContent.style.setProperty("--category-color", style.color);
  detailContent.style.setProperty("--category-soft", style.soft);
  detailContent.innerHTML = `
    <p class="eyebrow">Selected item</p>
    <h3 id="detail-title">${item.name}</h3>
    <span class="detail-category">${item.category} Waste</span>
    <div class="detail-block">
      <h4>Correct disposal method</h4>
      <p>${item.method}</p>
    </div>
    <div class="detail-block">
      <h4>Waste reduction tip</h4>
      <p>${item.tip}</p>
    </div>
  `;

  renderResults();
}

function setFilter(category) {
  activeFilter = category;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderResults();
}

function resetGuide() {
  searchInput.value = "";
  selectedItemName = "";
  setFilter("All");
  detailContent.removeAttribute("data-category");
  detailContent.removeAttribute("style");
  detailContent.innerHTML = `
    <p class="eyebrow">Selected item</p>
    <h3 id="detail-title">Choose an item</h3>
    <p class="detail-intro">Click any card to view its category, disposal method, and a practical reduction tip.</p>
    <div class="detail-placeholder">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

searchInput.addEventListener("input", renderResults);
resetButton.addEventListener("click", resetGuide);

filterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
});

renderResults();
