// ========== DATA ==========
const characters = [
  "Tanjiro Kamado", "Nezuko Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira",
  "Giyu Tomioka", "Kyojuro Rengoku", "Shinobu Kocho", "Mitsuri Kanroji",
  "Obanai Iguro", "Sanemi Shinazugawa", "Muichiro Tokito", "Tengen Uzui",
  "Satoru Gojo", "Yuji Itadori", "Megumi Fushiguro", "Nobara Kugisaki",
  "Sukuna", "Toji Fushiguro", "Suguru Geto", "Mahito", "Yuta Okkotsu",
  "Maki Zenin", "Panda", "Toge Inumaki", "Aoi Todo",
  "Monkey D. Luffy", "Roronoa Zoro", "Sanji", "Nami", "Usopp", "Chopper",
  "Nico Robin", "Franky", "Brook", "Jinbe", "Shanks", "Trafalgar Law",
  "Portgas D. Ace", "Sabo", "Eustass Kid", "Katakuri", "Doflamingo",
  "Naruto Uzumaki", "Sasuke Uchiha", "Sakura Haruno", "Kakashi Hatake",
  "Itachi Uchiha", "Madara Uchiha", "Obito Uchiha", "Minato Namikaze",
  "Jiraiya", "Gaara", "Rock Lee", "Shikamaru Nara", "Hinata Hyuga",
  "Levi Ackerman", "Eren Yeager", "Mikasa Ackerman", "Armin Arlert",
  "Erwin Smith", "Hange Zoe", "Reiner Braun", "Annie Leonhart",
  "Goku", "Vegeta", "Gohan", "Piccolo", "Frieza", "Cell", "Majin Buu",
  "Trunks", "Broly", "Jiren", "Whis", "Beerus",
  "Ichigo Kurosaki", "Rukia Kuchiki", "Byakuya Kuchiki", "Aizen",
  "Kenpachi Zaraki", "Toshiro Hitsugaya", "Uryu Ishida",
  "Light Yagami", "L Lawliet", "Misa Amane", "Ryuk",
  "Edward Elric", "Alphonse Elric", "Roy Mustang", "Winry Rockbell",
  "Killua Zoldyck", "Gon Freecss", "Kurapika", "Hisoka", "Chrollo",
  "Saitama", "Genos", "Tatsumaki", "Garou", "King",
  "Sung Jinwoo", "Cha Hae-In", "Go Gunhee",
  "Denji", "Power", "Makima", "Aki Hayakawa", "Himeno", "Reze",
  "Anya Forger", "Loid Forger", "Yor Forger",
  "Frieren", "Himmel", "Fern", "Stark",
  "Maomao", "Jinshi",
  "Izuku Midoriya", "Katsuki Bakugo", "Shoto Todoroki", "All Might",
  "Ochaco Uraraka", "Shigaraki Tomura", "Dabi", "Hawks",
  "Lelouch Lamperouge", "C.C.", "Suzaku Kururugi",
  "Spike Spiegel", "Faye Valentine", "Jet Black",
  "Guts", "Griffith", "Casca",
  "Jotaro Kujo", "Dio Brando", "Joseph Joestar", "Giorno Giovanna",
  "Johnny Joestar", "Gyro Zeppeli",
  "Rimuru Tempest", "Ainz Ooal Gown", "Subaru Natsuki", "Emilia",
  "Rem", "Ram", "Aqua", "Kazuma", "Darkness", "Megumin",
  "Zero Two", "Hiro", "Ichigo", "Darling in the Franxx",
  "Senku Ishigami", "Tsukasa", "Chrome",
  "Isagi Yoichi", "Bachira", "Nagi", "Rin Itoshi", "Barou",
  "Thorfinn", "Askeladd", "Canute",
  "Mob", "Reigen Arataka", "Dimple",
  "Violet Evergarden", "Asuna", "Kirito", "Sinon",
  "Alucard", "Integra Hellsing", "Seras Victoria",
  "Koro-sensei", "Nagisa Shiota",
  "Yagami Light", "Near", "Mello"
];

const styles = [
  "Reverse Edit",
  "Shaky Edit",
  "Manga Edit",
  "Manga Panel Edit",
  "Velocity Edit",
  "Flow Edit",
  "Roto Edit",
  "Vibe / Aesthetic Edit",
  "Candy Style",
  "Glitch Edit",
  "Typography Edit",
  "Free Fire Style Edit",
  "Hybrid Edit",
  "Overlay Style",
  "AMV Classic",
  "Position Shake",
  "Smooth Transition Edit",
  "Beat Sync Edit",
  "Color Grade Heavy",
  "Black & White Edit",
  "Cinematic Edit",
  "Speed Ramp Edit",
  "Masking Edit",
  "Clone / Duplicate Edit",
  "Jugg Style",
  "Opium Edit",
  "Mograph Edit",
  "3D / Blender Style",
  "Raw / Daddy Edit",
  "Edgy Edit"
];

const funks = [
  "Taka Taka Funk",
  "BAD MAN FUNK",
  "Comfort Funk",
  "Haunt Funk",
  "MONTAGEM AGORA",
  "MONTAGEM BELEZA ETEREA",
  "Funk do Bounce",
  "Death Funk",
  "Glory x Aura",
  "Hypnotic Funk",
  "Matushka Ultrafunk",
  "INVOCADO",
  "PR Funk",
  "Blue Horizon Funk",
  "FUNK DO WINDHA",
  "Automotivo Mangos",
  "Slide da Theme",
  "Orquestra Maldita",
  "Judas Funk",
  "FUNK DE BELEZA",
  "NO SIGNAL FUNK",
  "HERO FUNK",
  "HOLY WAR FUNK",
  "Find Cash Funk",
  "Montagem Coma",
  "Toda Sua",
  "Canto de Luna",
  "Montagem Vandela",
  "SARAVIA FUNK",
  "Áurea Cósmica",
  "EL BEIBI FUNK",
  "CORRUPÇÃO FUNK",
  "Fragment (Slowed)",
  "Antropologia Sintetica",
  "Brodyaga Funk",
  "Tuca Donka",
  "Montagem Amedrontadora",
  "Rei Do Brasil",
  "La Espada",
  "Fluxxwave",
  "Sea of Problems",
  "Metamorphosis x Dream",
  "Gigachad Theme Funk",
  "Wake Up Funk",
  "Neon Blade Funk"
];

// ========== STATE ==========
let stage = 1; // 1 = character, 2 = style, 3 = funk
let selected = { character: null, style: null, funk: null };
let isSpinning = false;

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const currentResult = document.getElementById("currentResult");
const finalBox = document.getElementById("finalBox");
const finalText = document.getElementById("finalText");
const restartBtn = document.getElementById("restartBtn");

const colors = [
  "#ff6ec4", "#7873f5", "#4facfe", "#00f2fe",
  "#43e97b", "#fa709a", "#fee140", "#30cfd0",
  "#a18cd1", "#fbc2eb", "#f6d365", "#fda085"
];

function getCurrentList() {
  if (stage === 1) return characters;
  if (stage === 2) return styles;
  return funks;
}

function drawWheel(rotation = 0) {
  const list = getCurrentList();
  const len = list.length;
  const arc = (2 * Math.PI) / len;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = canvas.width / 2 - 4;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);

  for (let i = 0; i < len; i++) {
    const start = i * arc;
    const end = start + arc;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();

    // Text
    ctx.save();
    ctx.rotate(start + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.font = "bold 11px system-ui";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 3;
    const text = list[i].length > 16 ? list[i].slice(0, 14) + "…" : list[i];
    ctx.fillText(text, radius - 12, 4);
    ctx.restore();
  }

  // Center circle
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, 2 * Math.PI);
  ctx.fillStyle = "#1a1a2e";
  ctx.fill();
  ctx.strokeStyle = "#ff6ec4";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.restore();
}

function spin() {
  if (isSpinning) return;
  isSpinning = true;
  spinBtn.disabled = true;

  const list = getCurrentList();
  const spins = 5 + Math.random() * 4; // 5-9 full rotations
  const randomIndex = Math.floor(Math.random() * list.length);
  const arc = (2 * Math.PI) / list.length;
  // Pointer is at top ( -PI/2 ), so we adjust
  const targetAngle = spins * 2 * Math.PI + (list.length - randomIndex) * arc - arc / 2;

  const start = performance.now();
  const duration = 4500 + Math.random() * 1500; // 4.5 - 6s

  function animate(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = targetAngle * ease;

    drawWheel(current);

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // Finished
      const result = list[randomIndex];
      if (stage === 1) selected.character = result;
      if (stage === 2) selected.style = result;
      if (stage === 3) selected.funk = result;

      currentResult.innerHTML = `<strong>${result}</strong>`;
      isSpinning = false;
      spinBtn.disabled = false;

      if (stage < 3) {
        stage++;
        updateSteps();
        setTimeout(() => {
          drawWheel(0);
          currentResult.textContent = "Press SPIN for next stage";
        }, 900);
      } else {
        // Show final
        finalText.innerHTML = `
          <strong>${selected.character}</strong><br>
          in a <strong>${selected.style}</strong> style<br>
          with <strong>${selected.funk}</strong>
        `;
        finalBox.style.display = "block";
        spinBtn.style.display = "none";
      }
    }
  }

  requestAnimationFrame(animate);
}

function updateSteps() {
  document.getElementById("step1").classList.toggle("active", stage === 1);
  document.getElementById("step2").classList.toggle("active", stage === 2);
  document.getElementById("step3").classList.toggle("active", stage === 3);
}

function restart() {
  stage = 1;
  selected = { character: null, style: null, funk: null };
  finalBox.style.display = "none";
  spinBtn.style.display = "inline-block";
  currentResult.textContent = "Press SPIN to start";
  updateSteps();
  drawWheel(0);
}

spinBtn.addEventListener("click", spin);
restartBtn.addEventListener("click", restart);

// Initial draw
drawWheel(0);
updateSteps();