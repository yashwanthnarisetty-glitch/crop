const app = document.querySelector("#app");

const state = {
  screen: "language",
  language: "English",
  phone: "",
  setupStep: 0,
  farm: {
    name: "",
    state: "Andhra Pradesh",
    district: "Guntur",
    village: "",
    landSize: 8,
    crop: "Tobacco",
    waterSource: "Rainfed",
    soilType: "Black Soil",
  },
  calc: {
    cultivation: 8,
    yield: 45,
    price: 21000,
  },
};

const saved = localStorage.getItem("cropPilotMvp");
if (saved) {
  Object.assign(state, JSON.parse(saved));
}

const saveState = () => {
  localStorage.setItem("cropPilotMvp", JSON.stringify(state));
};

const cropRoadmaps = {
  Tobacco: [
    ["Week 1", "Seedbed preparation", "Prepare raised beds and keep soil moist."],
    ["Week 3", "Transplanting", "Move healthy seedlings to the main field."],
    ["Week 6", "Fertilizer check", "Apply balanced nutrients after field inspection."],
    ["Week 9", "Pest watch", "Check leaves for spots, curling, and stem damage."],
  ],
  Chilli: [
    ["Week 1", "Nursery setup", "Use treated seeds and protect seedlings from heavy rain."],
    ["Week 4", "Transplanting", "Shift seedlings with proper spacing."],
    ["Week 7", "Flowering care", "Avoid water stress and monitor sucking pests."],
    ["Week 12", "Harvest planning", "Pick mature red fruits in multiple rounds."],
  ],
  Maize: [
    ["Week 1", "Seedbed preparation", "Plough field well and prepare furrows for sowing."],
    ["Week 3", "Sowing and herbicide", "Sow seeds 5 cm deep and control weeds early."],
    ["Week 6", "First top dressing", "Apply urea and irrigate immediately."],
    ["Week 9", "Tasseling irrigation", "Keep steady moisture during flowering."],
  ],
  Paddy: [
    ["Week 1", "Nursery preparation", "Prepare nursery bed and soak seeds before sowing."],
    ["Week 4", "Transplanting", "Transplant young seedlings into puddled field."],
    ["Week 8", "Weed management", "Maintain shallow water and remove weeds."],
    ["Week 14", "Harvest check", "Harvest when grains turn golden and firm."],
  ],
};

const marketPrices = [
  ["Chilli", "Rs. 18,500", "+8.2%"],
  ["Tobacco", "Rs. 21,000", "+6.8%"],
  ["Maize", "Rs. 2,200", "+4.1%"],
  ["Paddy", "Rs. 2,380", "+2.4%"],
];

const setupSteps = [
  {
    key: "name",
    label: "Farmer name",
    type: "input",
    placeholder: "e.g. Ram Prasad",
  },
  {
    key: "state",
    label: "State",
    type: "select",
    options: ["Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu"],
  },
  {
    key: "district",
    label: "District",
    type: "select",
    options: ["Guntur", "Krishna", "Prakasam", "Nellore", "Warangal"],
  },
  {
    key: "village",
    label: "Village",
    type: "input",
    placeholder: "e.g. Edlapadu",
  },
  {
    key: "landSize",
    label: "Land size in acres",
    type: "number",
    placeholder: "8",
  },
  {
    key: "crop",
    label: "Main crop",
    type: "select",
    options: ["Tobacco", "Chilli", "Maize", "Paddy"],
  },
  {
    key: "waterSource",
    label: "Water source",
    type: "options",
    options: ["Borewell", "Canal", "Rainfed", "Mixed"],
  },
  {
    key: "soilType",
    label: "Soil type",
    type: "options",
    options: ["Red Soil", "Black Soil", "Sandy Soil", "Do Not Know"],
  },
];

const setScreen = (screen) => {
  state.screen = screen;
  saveState();
  render();
};

const updateFarm = (key, value) => {
  state.farm[key] = key === "landSize" ? Number(value || 0) : value;
  saveState();
};

const shell = (title, body, backTo = "home") => `
  <div class="header">
    <button class="back-button" data-screen="${backTo}" aria-label="Go back">&lt;</button>
    <div>
      <h2>${title}</h2>
    </div>
    <button class="icon-button" data-screen="profile" aria-label="Profile">P</button>
  </div>
  ${body}
  ${bottomNav()}
`;

const bottomNav = () => `
  <nav class="bottom-nav" aria-label="Main navigation">
    ${[
      ["home", "Home"],
      ["roadmap", "Roadmap"],
      ["prices", "Prices"],
      ["calculator", "Profit"],
      ["profile", "Profile"],
    ]
      .map(
        ([screen, label]) => `
          <button class="nav-item ${state.screen === screen ? "is-active" : ""}" data-screen="${screen}">
            ${label}
          </button>
        `,
      )
      .join("")}
  </nav>
`;

const renderLanguage = () => `
  <div class="center-screen">
    <div class="brand-lockup">
      <div class="brand-icon">CP</div>
      <h1>Select Language</h1>
      <p class="muted">Choose your preferred language.</p>
    </div>
    <div class="language-grid">
      <button class="tile is-selected" data-language="Telugu">
        <span>For Andhra Pradesh and Telangana</span>
        <strong>Telugu</strong>
      </button>
      <button class="tile" data-language="English">
        <span>For all regions</span>
        <strong>English</strong>
      </button>
    </div>
  </div>
`;

const renderWelcome = () => `
  <div class="center-screen">
    <div class="brand-lockup">
      <div class="brand-icon">F</div>
      <h1>Welcome Farmer</h1>
      <p class="muted">Grow smarter. Earn better.</p>
    </div>
    <button class="button primary" data-screen="phone">Get Started</button>
  </div>
`;

const renderPhone = () => `
  <div class="center-screen">
    <div class="brand-lockup">
      <div class="brand-icon">M</div>
      <h1>Enter Mobile Number</h1>
      <p class="muted">Use any 10 digit number for this MVP.</p>
    </div>
    <div class="stack">
      <div class="field">
        <label for="phone">Mobile number</label>
        <input id="phone" inputmode="numeric" maxlength="10" value="${state.phone}" placeholder="9876543210" />
      </div>
      <button class="button primary" id="sendOtp">Send OTP</button>
    </div>
  </div>
`;

const renderOtp = () => `
  <div class="center-screen">
    <div class="brand-lockup">
      <div class="brand-icon">OTP</div>
      <h1>Verify OTP</h1>
      <p class="muted">For MVP testing, enter 123456.</p>
    </div>
    <div class="stack">
      <div class="field">
        <label for="otp">OTP</label>
        <input id="otp" inputmode="numeric" maxlength="6" placeholder="123456" />
      </div>
      <button class="button primary" id="verifyOtp">Verify</button>
    </div>
  </div>
`;

const renderSetup = () => {
  const step = setupSteps[state.setupStep];
  const field =
    step.type === "select"
      ? `
        <select id="setupField">
          ${step.options
            .map(
              (option) => `<option ${state.farm[step.key] === option ? "selected" : ""}>${option}</option>`,
            )
            .join("")}
        </select>`
      : step.type === "options"
        ? `<div class="${step.key === "soilType" ? "soil-grid" : "water-grid"}">
            ${step.options
              .map(
                (option) => `
                  <button class="tile option ${state.farm[step.key] === option ? "is-selected" : ""}" data-option="${option}">
                    <strong>${option}</strong>
                  </button>
                `,
              )
              .join("")}
          </div>`
        : `<input id="setupField" type="${step.type}" value="${state.farm[step.key]}" placeholder="${step.placeholder || ""}" />`;

  return `
    <div class="stack">
      <div>
        <p class="small muted">Step ${state.setupStep + 1}/8</p>
        <div class="progress"><span style="width: ${((state.setupStep + 1) / setupSteps.length) * 100}%"></span></div>
      </div>
      <div>
        <h2>Tell us about your farm</h2>
        <p class="muted">This creates a useful dashboard for your crop.</p>
      </div>
      <div class="field">
        <label>${step.label}</label>
        ${field}
      </div>
      <div class="button-row">
        <button class="button secondary" id="setupBack">${state.setupStep === 0 ? "Back" : "Previous"}</button>
        <button class="button primary" id="setupNext">${state.setupStep === setupSteps.length - 1 ? "Complete Setup" : "Next"}</button>
      </div>
    </div>
  `;
};

const renderHome = () => `
  <div class="header">
    <div>
      <h1>Good Morning ${state.farm.name || "Farmer"}</h1>
      <p class="muted">Grow smarter</p>
    </div>
    <span class="badge">${state.farm.crop}</span>
  </div>
  <div class="stack">
    <section class="card pad weather-hero">
      <div>
        <p class="muted">Today's weather</p>
        <div class="temperature">29C</div>
        <strong class="success">Rain expected tomorrow</strong>
        <p class="small warning">Avoid pesticide spraying before rainfall.</p>
      </div>
      <div class="brand-icon">R</div>
    </section>
    <section class="feature-grid">
      ${[
        ["assistant", "Ask AI", "Farming questions"],
        ["roadmap", "Crop Roadmap", "Weekly plan"],
        ["weather", "Weather", "Advisory"],
        ["prices", "Market Prices", "30 day trend"],
        ["calculator", "Profit Calculator", "Estimate income"],
        ["profile", "Profile", "Farm details"],
      ]
        .map(
          ([screen, title, sub]) => `
            <button class="tile" data-screen="${screen}">
              <span>${sub}</span>
              <strong>${title}</strong>
            </button>
          `,
        )
        .join("")}
    </section>
  </div>
  ${bottomNav()}
`;

const renderAssistant = () =>
  shell(
    "Ratnam AI Assistant",
    `
    <div class="stack">
      <div class="card pad">
        <h3>Ask anything about farming</h3>
        <p class="muted">This MVP shows sample answers. Real AI can be added in the next version.</p>
        <div class="button-row">
          <button class="button secondary" data-screen="calculator">Calculator</button>
          <button class="button secondary" data-screen="roadmap">Plan Roadmap</button>
        </div>
      </div>
      <div class="list">
        <div class="list-item">
          <strong>Sample question</strong>
          <span>Can I spray pesticide before rain?</span>
        </div>
        <div class="list-item">
          <strong>Answer</strong>
          <span>Avoid spraying if rain is expected in the next 24 hours.</span>
        </div>
      </div>
    </div>
  `,
  );

const renderWeather = () =>
  shell(
    "Weather Intelligence",
    `
    <div class="stack">
      <section class="card pad weather-hero">
        <div>
          <p class="muted">Rain expected tomorrow</p>
          <div class="temperature">29C</div>
          <p class="small">Humidity 68% | Wind 8 km/h</p>
        </div>
        <span class="badge">Good for irrigation</span>
      </section>
      <section class="card pad">
        <h3>AI weather advice</h3>
        <p class="warning">Rain expected tomorrow. Avoid pesticide spraying and check field drainage.</p>
      </section>
      <div class="list">
        ${["Today 29C", "Tomorrow 28C", "Friday 31C", "Saturday 30C", "Sunday 32C"]
          .map((item) => `<div class="list-item"><strong>${item}</strong><span>Partly cloudy with light rain chance.</span></div>`)
          .join("")}
      </div>
    </div>
  `,
  );

const renderRoadmap = () => {
  const items = cropRoadmaps[state.farm.crop] || cropRoadmaps.Tobacco;
  return shell(
    "Crop Roadmap",
    `
      <div class="stack">
        <div class="card pad">
          <p class="muted">${state.farm.crop} in ${state.farm.district}</p>
          <h3>Your next farming steps</h3>
        </div>
        <div class="list">
          ${items
            .map(
              ([week, title, text]) => `
                <div class="list-item">
                  <span class="success">${week}</span>
                  <strong>${title}</strong>
                  <span>${text}</span>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    `,
  );
};

const renderPrices = () =>
  shell(
    "Market Prices",
    `
    <div class="stack">
      <section class="card pad">
        <p class="muted">${state.farm.district} market estimate</p>
        <h3>Rs. 21,000 / Quintal</h3>
        <p class="success">Price trend is moving upward.</p>
      </section>
      <table class="price-table card">
        <thead>
          <tr><th>Crop</th><th>Current price</th><th>30 day trend</th></tr>
        </thead>
        <tbody>
          ${marketPrices.map(([crop, price, trend]) => `<tr><td>${crop}</td><td>${price}</td><td class="success">${trend}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `,
  );

const renderCalculator = () => {
  const investment = state.calc.cultivation * 16300;
  const revenue = state.calc.yield * state.calc.price;
  const profit = revenue - investment;

  return shell(
    "Profit Calculator",
    `
    <div class="stack">
      <div class="field">
        <label for="calcCrop">Main crop</label>
        <select id="calcCrop">
          ${["Tobacco", "Chilli", "Maize", "Paddy"].map((crop) => `<option ${state.farm.crop === crop ? "selected" : ""}>${crop}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="cultivation">Acres in cultivation</label>
        <input id="cultivation" type="number" value="${state.calc.cultivation}" />
      </div>
      <div class="field">
        <label for="yield">Expected yield in quintals</label>
        <input id="yield" type="number" value="${state.calc.yield}" />
      </div>
      <div class="field">
        <label for="price">Expected price per quintal</label>
        <input id="price" type="number" value="${state.calc.price}" />
      </div>
      <section class="card pad metric-grid">
        <div class="metric"><span class="muted">Investment</span><strong>Rs. ${investment.toLocaleString("en-IN")}</strong></div>
        <div class="metric"><span class="muted">Revenue</span><strong>Rs. ${revenue.toLocaleString("en-IN")}</strong></div>
        <div class="metric"><span class="muted">Profit</span><strong class="${profit >= 0 ? "success" : "warning"}">Rs. ${profit.toLocaleString("en-IN")}</strong></div>
      </section>
    </div>
  `,
  );
};

const renderProfile = () =>
  shell(
    "Profile",
    `
    <div class="stack">
      <section class="card pad brand-lockup">
        <div class="brand-icon">${(state.farm.name || "F").slice(0, 1).toUpperCase()}</div>
        <h3>${state.farm.name || "Farmer"}</h3>
        <p class="muted">${state.farm.village || "Village"}, ${state.farm.district}</p>
        <span class="badge">${state.farm.crop}</span>
      </section>
      <div class="list">
        <button class="list-item" data-screen="setup"><strong>Edit farm settings</strong><span>Change crop, village, soil, and land size.</span></button>
        <div class="list-item"><strong>My Crop Stages</strong><span>${state.farm.crop} roadmap is active.</span></div>
        <div class="list-item"><strong>Language</strong><span>${state.language}</span></div>
        <button class="button danger" id="resetApp">Reset MVP</button>
      </div>
    </div>
  `,
  );

const render = () => {
  const screens = {
    language: renderLanguage,
    welcome: renderWelcome,
    phone: renderPhone,
    otp: renderOtp,
    setup: renderSetup,
    home: renderHome,
    assistant: renderAssistant,
    weather: renderWeather,
    roadmap: renderRoadmap,
    prices: renderPrices,
    calculator: renderCalculator,
    profile: renderProfile,
  };

  app.innerHTML = screens[state.screen]();
  bindEvents();
};

const bindEvents = () => {
  document.querySelectorAll("[data-screen]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.screen === "setup") {
        state.setupStep = 0;
      }
      setScreen(button.dataset.screen);
    });
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      state.language = button.dataset.language;
      setScreen("welcome");
    });
  });

  const phone = document.querySelector("#phone");
  if (phone) {
    phone.addEventListener("input", (event) => {
      state.phone = event.target.value.replace(/\D/g, "").slice(0, 10);
      event.target.value = state.phone;
      saveState();
    });
  }

  const sendOtp = document.querySelector("#sendOtp");
  if (sendOtp) {
    sendOtp.addEventListener("click", () => setScreen("otp"));
  }

  const verifyOtp = document.querySelector("#verifyOtp");
  if (verifyOtp) {
    verifyOtp.addEventListener("click", () => setScreen("setup"));
  }

  const setupField = document.querySelector("#setupField");
  if (setupField) {
    const step = setupSteps[state.setupStep];
    setupField.addEventListener("input", (event) => updateFarm(step.key, event.target.value));
    setupField.addEventListener("change", (event) => updateFarm(step.key, event.target.value));
  }

  document.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => {
      const step = setupSteps[state.setupStep];
      updateFarm(step.key, button.dataset.option);
      render();
    });
  });

  const setupBack = document.querySelector("#setupBack");
  if (setupBack) {
    setupBack.addEventListener("click", () => {
      if (state.setupStep === 0) {
        setScreen("welcome");
        return;
      }
      state.setupStep -= 1;
      saveState();
      render();
    });
  }

  const setupNext = document.querySelector("#setupNext");
  if (setupNext) {
    setupNext.addEventListener("click", () => {
      if (state.setupStep === setupSteps.length - 1) {
        setScreen("home");
        return;
      }
      state.setupStep += 1;
      saveState();
      render();
    });
  }

  ["cultivation", "yield", "price"].forEach((id) => {
    const input = document.querySelector(`#${id}`);
    if (!input) return;
    input.addEventListener("input", (event) => {
      state.calc[id] = Number(event.target.value || 0);
      saveState();
      render();
    });
  });

  const calcCrop = document.querySelector("#calcCrop");
  if (calcCrop) {
    calcCrop.addEventListener("change", (event) => {
      updateFarm("crop", event.target.value);
      render();
    });
  }

  const resetApp = document.querySelector("#resetApp");
  if (resetApp) {
    resetApp.addEventListener("click", () => {
      localStorage.removeItem("cropPilotMvp");
      window.location.reload();
    });
  }
};

render();
