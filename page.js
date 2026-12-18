const home = document.querySelector("#home");
const generator = document.querySelector("#generator");
const tester = document.querySelector("#tester");

const generatorForm = document.querySelector("#generatorForm");
const lengthInput = document.querySelector("#length");
const passwordOutput = document.querySelector("#generatedPassword");
const copyButton = document.querySelector("#copyPassword");
const generatorStatus = document.querySelector("#generatorStatus");

const strengthForm = document.querySelector("#strengthForm");
const passwordInput = document.querySelector("#passwordToTest");
const strengthResult = document.querySelector("#strengthResult");
const toggleButton = document.querySelector("#toggleVisibility");

const SYMBOLS = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

function showScreen(screen) {
  home.hidden = screen !== home;
  generator.hidden = screen !== generator;
  tester.hidden = screen !== tester;
  clearSensitiveInputs();
}

function setPasswordVisibility(visible) {
  passwordInput.type = visible ? "text" : "password";
  toggleButton.textContent = visible ? "Hide" : "Show";
  toggleButton.setAttribute("aria-pressed", String(visible));
}

function clearStrengthResult() {
  strengthResult.textContent = "";
  strengthResult.hidden = true;
}

// Clears all passwords and messages
function clearSensitiveInputs() {
  passwordOutput.value = "";
  passwordInput.value = "";
  copyButton.disabled = true;
  generatorStatus.textContent = "";
  clearStrengthResult();
  setPasswordVisibility(false);
}

// Opens the chosen tool
document
  .querySelector("#generate-btn")
  .addEventListener("click", () => showScreen(generator));

document
  .querySelector("#passtest-btn")
  .addEventListener("click", () => showScreen(tester));

// Returns to the home screen
document.querySelectorAll("[data-home]").forEach((button) => {
  button.addEventListener("click", () => showScreen(home));
});

// Picks a secure random number
function secureRandomInt(max) {
  const range = 0x100000000;
  const limit = Math.floor(range / max) * max;
  const value = new Uint32Array(1);

  do {
    crypto.getRandomValues(value);
  } while (value[0] >= limit);

  return value[0] % max;
}

function generatePassword(length) {
  const groups = [
    "abcdefghijklmnopqrstuvwxyz",
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "0123456789",
    SYMBOLS,
  ];
  const alphabet = groups.join("");

  // Adds one of each character type
  const characters = groups.map(
    (group) => group[secureRandomInt(group.length)]
  );

  // Fills the rest and shuffles
  while (characters.length < length) {
    characters.push(alphabet[secureRandomInt(alphabet.length)]);
  }

  for (let i = characters.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [characters[i], characters[j]] = [characters[j], characters[i]];
  }

  return characters.join("");
}

// Stores the words used in passwords
const WORDS = (
  "acorn actor amber anchor angle ankle apple april apron arch " +
  "arrow atlas attic autumn badge bagel baker bamboo banjo barn " +
  "basil basket beach beacon bean bear beaver bench berry bike " +
  "birch bird bison blanket bloom board boat bolt bonus book " +
  "boot bottle bowl brain branch brass bread brick bridge broom " +
  "brush bucket bugle butter button cabin cable cactus cake camel " +
  "camera candle canoe canvas canyon carbon cargo carpet carrot castle " +
  "cave cedar cello chain chair chalk cheese cherry chess chief " +
  "chime cider cinema circle citrus clay cliff clock cloud clover " +
  "coach coast cobra cocoa coconut coffee coin comet copper coral " +
  "cork corn cotton couch cougar crab crane crayon creek crown " +
  "crystal cube cup curtain cycle daisy dance dawn deer delta " +
  "denim desert desk diamond dingo dinner doctor dolphin domino donkey " +
  "door dove dragon drum duck dune eagle earth easel echo " +
  "eel egg elbow elder elm ember engine fabric falcon fan " +
  "farm feather fence fern ferry fiddle field fig film finch " +
  "fire fish flag flame flask fleet flint flower flute foam " +
  "fog forest fork fossil fountain fox frame frog frost fruit " +
  "galaxy garden garlic gate gecko gem ghost ginger giraffe glacier " +
  "glass globe glove goat gold goose grain grape grass gravel " +
  "guitar gull hammer harbor harp hat hawk hazel heart hedge " +
  "helmet hero heron hill honey hood horn horse hotel house " +
  "ice igloo ink iris iron island ivory ivy jacket jade " +
  "jaguar jam jar jazz jelly jet jewel judge juice jungle " +
  "kayak kettle key kite kitten kiwi knight koala ladder lake " +
  "lamp lantern laptop lark lava leaf lemon lens letter lever " +
  "light lily lime linen lion lizard llama lobster lock log " +
  "lotus lunar lynx magnet mango maple marble market mask meadow " +
  "medal melon metal meteor milk mill mint mirror mist mitten " +
  "model monkey moon moose moss moth motor mouse muffin mule " +
  "museum music nail napkin nebula needle nest net nickel night " +
  "noodle north nose note novel nutmeg oak oasis oat ocean " +
  "olive onion opal orange orbit orchid otter oven owl oyster " +
  "paddle page paint palace palm panda paper parade park parrot " +
  "pasta path peach peanut pear pearl pebble pecan pedal pelican " +
  "pencil penguin pepper piano pickle picnic pigeon pillow pilot pine " +
  "pizza planet plant plate plum pocket poem polar pond pony " +
  "poppy porch potato prairie prism puffin pumpkin puppy puzzle quail " +
  "quartz queen quill quilt rabbit raccoon radar radio raft rain " +
  "raisin ranch raven reef ribbon rice ridge ring river road " +
  "robin robot rocket roof rope rose ruby rug ruler saddle " +
  "sail salad salmon salt sand satin saucer scarf school scout " +
  "seal seed shadow shark sheep shelf shell ship shirt shoe " +
  "shore shovel signal silk silver skate sketch sled sloth snail " +
  "snow soap sock sofa solar sonar soup spark sparrow sphere " +
  "spice spider spoon spring sprout squid stable stamp star statue " +
  "steam steel stone stork storm stove straw stream street sugar " +
  "summer summit sun swan sweater swing table tail tango teapot " +
  "temple tennis tent thorn thread throne thumb thunder ticket tide " +
  "tiger timber toast tomato topaz torch tower toy tractor trail " +
  "train tray tree trout truck trumpet tulip tuna tunnel turtle " +
  "tuxedo twig umbrella uncle unicorn valley van vase velvet violin " +
  "vine visor vivid volcano vote voyage wagon waffle walnut walrus " +
  "wand water wave wax whale wheat wheel whisk willow wind " +
  "window wing winter wire wizard wolf wombat wood wool wren " +
  "yacht yak yam yard yarn yogurt zebra zero zinc zipper " +
  "zone zoo "
).trim().split(" ");

// Creates a password like P@55w0rd!#123
function generateWordPassword(length) {
  const digits = "0123456789";
  const swaps = { a: "@", s: "5", o: "0" };
  const pick = (items) => items[secureRandomInt(items.length)];
  // Keeps words that leave a lowercase letter
  const usable = WORDS.filter((word) => /[^aso]/.test(word.slice(1)));
  let password = "";

  while (true) {
    // Saves room for symbols and numbers
    const fits = usable.filter((word) => password.length + word.length + 5 <= length);
    if (fits.length === 0) break;

    const word = pick(fits);
    const rest = [...word.slice(1)].map((letter) => swaps[letter] ?? letter).join("");
    password += word[0].toUpperCase() + rest;
    password += pick(SYMBOLS) + pick(SYMBOLS);
    password += pick(digits) + pick(digits) + pick(digits);
  }

  while (password.length < length) {
    password += pick(digits + SYMBOLS);
  }

  return password;
}

generatorForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const length = Number(lengthInput.value);
  if (!Number.isInteger(length) || length < 12 || length > 128) {
    generatorStatus.textContent = "Choose a whole number from 12 to 128.";
    return;
  }

  passwordOutput.value = generateWordPassword(length);
  copyButton.disabled = false;
  generatorStatus.textContent = "Password generated.";
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(passwordOutput.value);
    generatorStatus.textContent = "Password copied.";
  } catch {
    passwordOutput.select();
    generatorStatus.textContent =
      "Copy unavailable. Select the password and copy it manually.";
  }
});

function passwordStrength(password) {
  const checks = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    [...SYMBOLS].some((symbol) => password.includes(symbol)),
  ];

  const categoriesMet = checks.filter(Boolean).length;

  // Uses the same rules as pass.py
  if (password.length >= 12 && checks.every(Boolean)) {
    return "Strong";
  }
  if (password.length >= 8 && categoriesMet >= 3) {
    return "Moderate";
  }
  return "Weak";
}

// Creates a suggestion based on the user's password
function suggestStrongerPassword(password) {
  const substitutions = { a: "@", e: "3", i: "1", o: "0", s: "$" };
  const modified = [...password]
    .map((character) => substitutions[character.toLowerCase()] ?? character)
    .join("");

  return `${modified}${generatePassword(12)}`;
}

// Matches each rating to a color
const RATING_CLASSES = { Weak: "unsafe", Moderate: "ok", Strong: "safe" };

strengthForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const password = passwordInput.value;
  strengthResult.hidden = false;
  strengthResult.style.overflowWrap = "anywhere"; // Wraps long suggestions

  if (!password) {
    strengthResult.className = "result unsafe";
    strengthResult.textContent = "Enter a password to test.";
    return;
  }

  const rating = passwordStrength(password);
  strengthResult.className = `result ${RATING_CLASSES[rating]}`;
  strengthResult.textContent = `Strength: ${rating}`;

  // Suggests a stronger password if needed
  if (rating !== "Strong") {
    strengthResult.textContent += `. Suggested password: ${suggestStrongerPassword(password)}`;
  }
});

// Hides the old result while typing
passwordInput.addEventListener("input", clearStrengthResult);

toggleButton.addEventListener("click", () => {
  setPasswordVisibility(passwordInput.type === "password");
});

// Clears passwords after 2 idle minutes
const IDLE_LIMIT_MS = 2 * 60 * 1000;
let idleTimer;

function clearAfterInactivity() {
  const hadGenerated = passwordOutput.value !== "";
  const hadTested = passwordInput.value !== "";
  clearSensitiveInputs();

  const message = "Cleared after 2 minutes of inactivity.";
  if (hadGenerated) {
    generatorStatus.textContent = message;
  }
  if (hadTested) {
    strengthResult.className = "result";
    strengthResult.textContent = message;
    strengthResult.hidden = false;
  }
}

function restartIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(clearAfterInactivity, IDLE_LIMIT_MS);
}

["pointerdown", "pointermove", "keydown", "input", "scroll"].forEach((type) => {
  document.addEventListener(type, restartIdleTimer, { passive: true });
});

restartIdleTimer();