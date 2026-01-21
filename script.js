// 1. Initialize Icons with Safety Check
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        let attempts = 0;
        const interval = setInterval(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
                clearInterval(interval);
            }
            attempts++;
            if(attempts > 50) clearInterval(interval);
        }, 100);
    }
});

// 2. Spotlight Effect
const spotlight = document.getElementById('spotlight');
window.addEventListener('mousemove', (e) => {
    spotlight.style.background =
        `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(255, 159, 80, 0.15), transparent 80%)`;
});

// 3. Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('bg-black/90', 'backdrop-blur-md', 'border-b', 'border-neutral-800', 'py-3');
        navbar.classList.remove('py-5');
    } else {
        navbar.classList.remove('bg-black/90', 'backdrop-blur-md', 'border-b', 'border-neutral-800', 'py-3');
        navbar.classList.add('py-5');
    }
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
    });
}

// 4. Three.js & Parallax Background
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    if(!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const particleCount = 600;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 120;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
        speeds[i] = Math.random() * 0.08 + 0.02;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('speed', new THREE.BufferAttribute(speeds, 1));

    const material = new THREE.PointsMaterial({
        color: 0xff9f50,
        size: 0.3,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let mouseX = 0, mouseY = 0;
    const bg = document.getElementById('parallax-bg');

    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;

        if (bg) {
            bg.style.transform =
                `translate(${mouseX * 15}px, ${mouseY * 10}px) scale(1.05)`;
        }
    });

    const animate = () => {
        requestAnimationFrame(animate);

        const pos = geometry.attributes.position.array;
        const spd = geometry.attributes.speed.array;

        for (let i = 0; i < particleCount; i++) {
            pos[i * 3 + 1] += spd[i];
            if (pos[i * 3 + 1] > 40) {
                pos[i * 3 + 1] = -40;
                pos[i * 3] = (Math.random() - 0.5) * 120;
            }
        }

        geometry.attributes.position.needsUpdate = true;

        camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

setTimeout(initThreeJS, 100);

/********* TRUTH ENGINE (HARD-CODED DEMO) *********/

const PRODUCTS = [
  {
    name: "iPhone 15 Pro (128 GB)",
    id: "AMZ-IP15P",
    original: 134900,
    final: 114499,
    tips: [
      "Fake MRP detected",
      "HDFC card discount applied",
      "Exchange bonus unlocked"
    ]
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    id: "FLP-XM5",
    original: 29990,
    final: 19499,
    tips: [
      "Hidden coupon applied",
      "Bank cashback stacked",
      "Festive pricing anomaly"
    ]
  }
];

let truthRunning = false;

function randomProduct() {
  return PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
}

function startScanFromUser() {
  const input = document.getElementById("product-url");
  const error = document.getElementById("input-error");

  if (!input || !input.value.trim()) {
    error.textContent = "Paste a product link to test";
    error.classList.remove("opacity-0");
    setTimeout(() => error.classList.add("opacity-0"), 1500);
    return;
  }
  startScan(randomProduct());
}

function runRandomScan() {
  startScan(randomProduct());
}

function startScan(product) {
  if (truthRunning) return;
  truthRunning = true;

  const shell = document.getElementById("scanner-shell");
  const imageWrap = document.getElementById("image-wrap");
  const title = document.getElementById("product-title");
  const pid = document.getElementById("product-id");
  const priceO = document.getElementById("price-original");
  const priceF = document.getElementById("price-final");
  const saved = document.getElementById("saved-msg");
  const list = document.getElementById("savings-list");
  const status = document.getElementById("status-pill");

  list.innerHTML = "";
  saved.classList.add("opacity-0");
  priceF.classList.add("opacity-0");

  title.textContent = product.name;
  pid.textContent = "ID: " + product.id;
  priceO.textContent = "₹" + product.original.toLocaleString("en-IN");
  priceF.textContent = "₹" + product.final.toLocaleString("en-IN");

  status.textContent = "Scanning…";
  shell.classList.add("card-glow");
  imageWrap.classList.add("scanning");

  setTimeout(() => {
    imageWrap.classList.remove("scanning");
    priceO.classList.add("line-through", "text-neutral-500", "text-xl");
    priceF.classList.remove("opacity-0");

    product.tips.forEach((tip, i) => {
      setTimeout(() => {
        const row = document.createElement("div");
        row.className =
          "pop-item flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-lg text-xs";

        row.innerHTML = `
          <span class="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center">
            <i data-lucide="check" class="w-3 h-3 text-orange-300"></i>
          </span>
          <span>${tip}</span>
        `;

        list.appendChild(row);
        lucide.createIcons();
      }, i * 350);
    });

    const diff = product.original - product.final;
    saved.innerHTML = `You saved <b>₹${diff.toLocaleString("en-IN")}</b>`;
    saved.classList.remove("opacity-0");

    status.textContent = "Best Price Found";
    truthRunning = false;
  }, 1400);
}

