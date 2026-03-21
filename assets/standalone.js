(() => {
  const SEED_DATA = {
    admin: {
      email: "admin@savory.local",
      password: "SavoryAdmin2026!",
      name: "Savory Admin",
    },
    products: [
      {
        id: "weeknight-cookbook",
        name: "Weeknight Reset Kit",
        slug: "weeknight-reset-kit",
        category: "Meal Plans",
        price: 27,
        compareAt: 54,
        badge: "Sale",
        accent: "#caa9f4",
        imagePath:
          "vendor/framer/images/CgZGSaqsJpzhwHeOEYgdd0mdSE__scale-down-to_3D2048_26width_3D1456_26height_3D2184.jpg",
        tagline: "Low-stress dinner structure for seven nights.",
        description:
          "A digital system of weeknight meal flows, grocery cues, and prep shortcuts for cooks who want dinner to feel easier.",
      },
      {
        id: "five-ingredient-kitchen",
        name: "Recipe Newsletter Templates",
        slug: "recipe-newsletter-templates",
        category: "Templates",
        price: 37,
        compareAt: 67,
        badge: "Sale",
        accent: "#f2cc53",
        imagePath:
          "vendor/framer/images/rwVsHN2z0xmbPJE9QYWKdZo44__scale-down-to_3D2048_26width_3D1456_26height_3D2184.jpg",
        tagline: "Email sequences tailored for food drops and launches.",
        description:
          "Welcome, nurture, and launch emails built for recipe creators, memberships, and digital kitchen offers.",
      },
      {
        id: "sunday-reset-plan",
        name: "Social Launch Canva Bundle",
        slug: "social-launch-canva-bundle",
        category: "Templates",
        price: 67,
        compareAt: 147,
        badge: "Sale",
        accent: "#f1c948",
        imagePath:
          "vendor/framer/images/8uizOnW5kYp69uo8wuXAcQSAzK4__scale-down-to_3D2048_26width_3D1456_26height_3D2184.jpg",
        tagline: "A polished content system for promos, stories, and launch weeks.",
        description:
          "Transform your recipe drops with adaptable social graphics, caption frameworks, and high-clarity launch assets.",
      },
      {
        id: "digital-product-playbook",
        name: "Digital Product Business eBook",
        slug: "digital-product-business-ebook",
        category: "Ebooks",
        price: 27,
        compareAt: 47,
        badge: "Sale",
        accent: "#ec7d90",
        imagePath:
          "vendor/framer/images/J1HDYzTZrxiodQ4UQZVzVpb7fMQ__scale-down-to_3D2048_26width_3D1456_26height_3D2184.jpg",
        tagline: "A roadmap for packaging ideas into confident offers.",
        description:
          "A practical eBook for turning recipes, planning systems, and creator knowledge into structured digital products.",
      },
      {
        id: "profitable-niche-guide",
        name: "Find Your Profitable Niche",
        slug: "find-your-profitable-niche",
        category: "Courses & Guides",
        price: 47,
        compareAt: 97,
        badge: "Sale",
        accent: "#c6a3ef",
        imagePath:
          "vendor/framer/images/4PmOSx2RxPYA3O7PZSjKw4xSk__scale-down-to_3D2048_26width_3D1456_26height_3D2184.jpg",
        tagline: "Validate the offer before you build the full system.",
        description:
          "A guided workshop for identifying the angle, audience, and positioning that can carry a recipe-led business.",
      },
      {
        id: "launch-strategy-kit",
        name: "Launch Strategy Kit",
        slug: "launch-strategy-kit",
        category: "Marketing Kits",
        price: 97,
        compareAt: 197,
        badge: "Sale",
        accent: "#c44fa6",
        imagePath:
          "vendor/framer/images/lKYtT7B2AbUJZ5c3A5uvBDLFAKA__scale-down-to_3D2048_26width_3D1456_26height_3D2184.jpg",
        tagline: "Confident launches for meal plans, notes, and creator drops.",
        description:
          "A campaign pack with launch timing, messaging hooks, and conversion touchpoints for digital product releases.",
      },
    ],
    posts: [
      {
        id: "journal-weeknight-routines",
        slug: "weeknight-routines-that-actually-make-dinner-easier",
        title: "Weeknight Routines That Actually Make Dinner Easier",
        category: "Workflow",
        excerpt:
          "The small prep habits I rely on when I want dinner to feel calm instead of rushed.",
        publishedAt: "2026-02-11T16:00:00.000Z",
        isPublished: true,
        content: `## Start with one reliable anchor
Choose one habit that makes every weeknight feel lighter. For me, that means keeping one washed green, one cooked grain, and one quick sauce in the fridge. Dinner gets easier when the first move is already made.

## Treat prep like editing, not meal prep theater
You do not need twelve containers lined up on the counter to be prepared. Most of the time, the win is smaller than that.

- Wash herbs and greens as soon as they come home.
- Roast one tray of vegetables with salt and olive oil.
- Mix one dressing that works on grain bowls, salads, and leftovers.

These are the kinds of tasks that shorten the distance between "I am tired" and "Dinner is on the table."

## Build a repeatable base
I like to rotate between a grain bowl, a soup, a pasta, and a tray bake. The ingredients change, but the structure stays familiar. Repetition is useful because it removes decision fatigue and leaves room for actual flavor.

If dinner has been feeling hard lately, do not overhaul the whole week. Pick one anchor, repeat it twice, and let the rhythm do the work.`,
      },
      {
        id: "journal-pantry-guide",
        slug: "how-i-build-a-small-but-powerful-pantry",
        title: "How I Build a Small but Powerful Pantry",
        category: "Pantry",
        excerpt:
          "A compact pantry matters more than an ambitious one. These are the ingredients I buy on purpose and use constantly.",
        publishedAt: "2026-02-18T16:00:00.000Z",
        isPublished: true,
        content: `## Fewer ingredients, better overlap
My pantry works best when each jar or tin can move across multiple meals. That usually means choosing ingredients with range instead of novelty.

## What earns permanent shelf space
- White beans for soups, pastas, and mashable lunches.
- Good tomatoes for sauces and quick braises.
- Oats for breakfast, baking, and savory crumbs.
- Nuts and seeds for texture when a meal feels flat.
- One sturdy vinegar, one softer vinegar, and one chile element.

## Stock for texture as much as flavor
Crunch is the thing most home kitchens forget. Toasted breadcrumbs, seeds, crisp onions, and chopped nuts make leftovers feel rebuilt instead of reheated.

## Keep the list honest
If I have not reached for something in months, it probably belongs somewhere else. A strong pantry is not large. It is recognizable, dependable, and easy to cook from on an ordinary Wednesday.`,
      },
      {
        id: "journal-testing-checklist",
        slug: "the-recipe-testing-checklist-i-use-before-sharing-anything",
        title: "The Recipe Testing Checklist I Use Before Sharing Anything",
        category: "Behind the Scenes",
        excerpt:
          "A recipe should survive a real kitchen, a distracted cook, and a slightly different ingredient before I call it finished.",
        publishedAt: "2026-02-24T16:00:00.000Z",
        isPublished: true,
        content: `## First test for the ideal path
The first version tells me what the dish wants to be. I am looking for the shape of it: how it cooks, where the flavor lands, and which step feels more complicated than it needs to be.

## Second test for real-life friction
The second round is always about pressure testing.

- Can I make this with one less bowl?
- Does the timing still work if the onions take longer?
- Will the texture hold if the cook uses a different pan?
- Is the ingredient list doing too much?

## Write for the moment someone hesitates
Good instructions answer the questions that appear mid-recipe. How thick should the sauce look? How soft should the vegetables be? What can be made ahead? I rewrite around those moments.

## Finish with trust
If a recipe only works when everything goes exactly right, it is not ready. The goal is not perfection. The goal is confidence.`,
      },
      {
        id: "journal-low-stress-hosting",
        slug: "hosting-a-seasonal-dinner-without-turning-it-into-a-production",
        title: "Hosting a Seasonal Dinner Without Turning It Into a Production",
        category: "Hosting",
        excerpt:
          "The dinners people remember are usually the ones that feel warm, easy, and a little unfussy.",
        publishedAt: "2026-03-03T16:00:00.000Z",
        isPublished: true,
        content: `## Pick one thing that feels special
When I host, I choose a single focal point. Maybe it is the dessert, maybe it is the pasta, maybe it is one cocktail with a seasonal note. Everything else should support that decision instead of competing with it.

## Keep the menu in conversation
I want contrast on the table: something warm, something crisp, something bright, something soft. That usually matters more than chasing a theme.

## Protect the hour before people arrive
- Set the table early.
- Make the playlist before you start cooking.
- Prep the final garnish in advance.
- Leave one dish unfinished on purpose so the kitchen still smells alive when guests arrive.

## Hospitality lives in pacing
People relax when the host looks relaxed. Serve food in waves. Let there be pauses. Keep something simple for dessert. The point is not to impress the room. The point is to make it feel easy to stay.`,
      },
    ],
  };

  const STORAGE_KEYS = {
    users: "savory-standalone-users-v2",
    session: "savory-standalone-session-v2",
    cart: "savory-standalone-cart-v2",
    posts: "savory-standalone-posts-v2",
    newsletter: "savory-standalone-newsletter-v2",
    favorites: "savory-standalone-favorites-v2",
    orders: "savory-standalone-orders-v2",
    products: "savory-standalone-products-v3",
  };

  const LISTING_ROUTES = new Set([
    "/all-recipes",
    "/all-recipes/vegan-recipes",
    "/all-recipes/gluten-free-recipes",
  ]);

  const SHOP_BUTTON_LABELS = /(buy now|shop all)/i;
  const HOME_STATE = {
    slideIndex: 0,
    filter: "all",
  };
  let toastTimer = null;
  let searchIndexCache = {};

  const scriptUrl =
    document.currentScript?.src ||
    Array.from(document.scripts)
      .map((script) => script.src)
      .find((src) => /assets\/standalone\.js(?:\?|$)/.test(src)) ||
    new URL("assets/standalone.js", window.location.href).href;

  const siteRoot = new URL("../", scriptUrl).href;

  function toSiteHref(pathname = "") {
    return new URL(pathname.replace(/^\/+/, ""), siteRoot).href;
  }

  function routeToHref(route) {
    if (!route || route === "/") {
      return siteRoot;
    }
    return toSiteHref(`${route.replace(/^\/+/, "")}/`);
  }

  function buildHref(route, params = {}) {
    const url = new URL(routeToHref(route));
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, value);
      }
    });
    return url.href;
  }

  function getRelativePathname() {
    const rootPath = new URL(siteRoot).pathname;
    const currentPath = window.location.pathname;

    if (rootPath !== "/" && currentPath.startsWith(rootPath)) {
      const sliced = currentPath.slice(rootPath.length);
      return `/${sliced.replace(/^\/+/, "")}`;
    }

    return currentPath;
  }

  function normalizeRoute(pathname) {
    let value = pathname || "/";
    value = value.replace(/index\.html$/i, "");
    if (!value.startsWith("/")) {
      value = `/${value}`;
    }
    value = value.replace(/\/{2,}/g, "/");
    if (value.length > 1 && value.endsWith("/")) {
      value = value.slice(0, -1);
    }
    return value || "/";
  }

  function getCurrentRoute() {
    return normalizeRoute(getRelativePathname());
  }

  function showToast(messageText) {
    let toast = document.querySelector(".standalone-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "standalone-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = messageText;
    toast.classList.add("is-visible");

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4200);
  }

  function readJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Local storage is unavailable in this browser.");
    }

    document.dispatchEvent(new CustomEvent("standalone:state"));
  }

  function uid(prefix) {
    return `${prefix}-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
  }

  function slugify(value) {
    return String(value || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function humanizeSegment(value) {
    return String(value || "")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (match) => match.toUpperCase());
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function iconSvg(name) {
    const icons = {
      search:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="M16 16L21 21"></path></svg>',
      cart:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5H6l2.1 9h9.5l2-7.2H8.2"></path><circle cx="10" cy="19" r="1.6"></circle><circle cx="18" cy="19" r="1.6"></circle></svg>',
      user:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M5 20c1.7-3 4.1-4.5 7-4.5S17.3 17 19 20"></path></svg>',
      eye:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 12s3.8-5.5 10.5-5.5S22.5 12 22.5 12 18.7 17.5 12 17.5 1.5 12 1.5 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
      arrowRight:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13"></path><path d="M12 5l7 7-7 7"></path></svg>',
      arrowLeft:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6"></path><path d="M12 5l-7 7 7 7"></path></svg>',
    };

    return icons[name] || "";
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(value || 0));
  }

  function formatDate(value) {
    return new Date(value).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function estimateReadingTime(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 180));
  }

  function renderRichText(content) {
    const blocks = String(content || "")
      .trim()
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean);

    return blocks
      .map((block) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);

        if (lines.every((line) => line.startsWith("- "))) {
          return `<ul>${lines
            .map((line) => `<li>${escapeHtml(line.slice(2))}</li>`)
            .join("")}</ul>`;
        }

        if (lines[0].startsWith("## ")) {
          return `<h2>${escapeHtml(lines[0].slice(3))}</h2>${
            lines.length > 1 ? `<p>${escapeHtml(lines.slice(1).join(" "))}</p>` : ""
          }`;
        }

        if (lines[0].startsWith("### ")) {
          return `<h3>${escapeHtml(lines[0].slice(4))}</h3>${
            lines.length > 1 ? `<p>${escapeHtml(lines.slice(1).join(" "))}</p>` : ""
          }`;
        }

        return `<p>${escapeHtml(lines.join(" "))}</p>`;
      })
      .join("");
  }

  function getUsers() {
    return readJson(STORAGE_KEYS.users, []);
  }

  function setUsers(users) {
    writeJson(STORAGE_KEYS.users, users);
  }

  function getSession() {
    return readJson(STORAGE_KEYS.session, null);
  }

  function setSession(session) {
    writeJson(STORAGE_KEYS.session, session);
  }

  function normalizeProduct(product, index = 0) {
    const fallback =
      SEED_DATA.products.find((entry) => entry.id === product?.id) ||
      SEED_DATA.products[index % SEED_DATA.products.length] ||
      {};

    return {
      ...fallback,
      ...product,
      price: Number(product?.price ?? fallback.price ?? 0),
      compareAt: Number(product?.compareAt ?? fallback.compareAt ?? 0),
      imagePath: product?.imagePath || fallback.imagePath,
      accent: product?.accent || fallback.accent || "#caa9f4",
      badge: product?.badge || fallback.badge || "Sale",
    };
  }

  function getProducts() {
    const stored = readJson(STORAGE_KEYS.products, []);
    const storedMap = new Map(stored.map((product) => [product.id, product]));

    const seededProducts = SEED_DATA.products.map((seed, index) =>
      normalizeProduct(
        storedMap.has(seed.id) ? { ...seed, ...storedMap.get(seed.id) } : seed,
        index,
      ),
    );

    const extraProducts = stored
      .filter((product) => !SEED_DATA.products.some((seed) => seed.id === product.id))
      .map((product, index) => normalizeProduct(product, seededProducts.length + index));

    return [...seededProducts, ...extraProducts];
  }

  function setProducts(products) {
    writeJson(STORAGE_KEYS.products, products);
  }

  function getPosts() {
    return readJson(STORAGE_KEYS.posts, SEED_DATA.posts);
  }

  function setPosts(posts) {
    writeJson(STORAGE_KEYS.posts, posts);
  }

  function getNewsletterEntries() {
    return readJson(STORAGE_KEYS.newsletter, []);
  }

  function setNewsletterEntries(entries) {
    writeJson(STORAGE_KEYS.newsletter, entries);
  }

  function getFavoritesMap() {
    return readJson(STORAGE_KEYS.favorites, {});
  }

  function setFavoritesMap(favorites) {
    writeJson(STORAGE_KEYS.favorites, favorites);
  }

  function getOrders() {
    return readJson(STORAGE_KEYS.orders, []);
  }

  function setOrders(orders) {
    writeJson(STORAGE_KEYS.orders, orders);
  }

  function getCart() {
    return readJson(STORAGE_KEYS.cart, { items: [], updatedAt: null });
  }

  function setCart(cart) {
    writeJson(STORAGE_KEYS.cart, cart);
  }

  function ensureSeedState() {
    const users = getUsers();
    if (!users.length) {
      setUsers([
        {
          id: "savory-admin",
          name: SEED_DATA.admin.name,
          email: SEED_DATA.admin.email,
          password: SEED_DATA.admin.password,
          role: "admin",
          bio: "Local-only admin account for the standalone Savory build.",
          createdAt: new Date("2026-02-01T10:00:00.000Z").toISOString(),
        },
      ]);
    }

    if (!window.localStorage.getItem(STORAGE_KEYS.products)) {
      setProducts(SEED_DATA.products);
    }

    if (!window.localStorage.getItem(STORAGE_KEYS.posts)) {
      setPosts(SEED_DATA.posts);
    }
  }

  function getCurrentUser() {
    const session = getSession();
    if (!session?.userId) {
      return null;
    }
    return getUsers().find((user) => user.id === session.userId) || null;
  }

  function isAdmin(user = getCurrentUser()) {
    return Boolean(user && user.role === "admin");
  }

  function signIn(email, password) {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const user = getUsers().find((entry) => entry.email.toLowerCase() === normalizedEmail);

    if (!user || user.password !== password) {
      return { ok: false, message: "Invalid email or password." };
    }

    setSession({
      userId: user.id,
      signedInAt: new Date().toISOString(),
    });

    return { ok: true, user };
  }

  function signUp(name, email, password) {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const users = getUsers();

    if (users.some((entry) => entry.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: "This email is already registered." };
    }

    const user = {
      id: uid("user"),
      name: String(name || "").trim() || "Savory Reader",
      email: normalizedEmail,
      password: String(password || ""),
      role: "user",
      bio: "",
      createdAt: new Date().toISOString(),
    };

    setUsers([...users, user]);
    setSession({
      userId: user.id,
      signedInAt: new Date().toISOString(),
    });

    return { ok: true, user };
  }

  function signOut() {
    setSession(null);
  }

  function updateProfile(updates) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      return;
    }

    const users = getUsers().map((user) =>
      user.id === currentUser.id
        ? {
            ...user,
            ...updates,
            email: String(updates.email || user.email).trim().toLowerCase(),
          }
        : user,
    );

    setUsers(users);
  }

  function getPublishedPosts() {
    return getPosts()
      .filter((post) => post.isPublished)
      .sort((left, right) => new Date(right.publishedAt) - new Date(left.publishedAt));
  }

  function upsertPost(payload) {
    const posts = getPosts();
    const existingIndex = posts.findIndex((post) => post.id === payload.id);
    const base = existingIndex >= 0 ? posts[existingIndex] : null;
    const post = {
      id: base?.id || uid("post"),
      title: payload.title,
      slug: payload.slug || slugify(payload.title),
      category: payload.category || "Journal",
      excerpt: payload.excerpt,
      content: payload.content,
      isPublished: Boolean(payload.isPublished),
      publishedAt:
        payload.isPublished && !payload.publishedAt
          ? base?.publishedAt || new Date().toISOString()
          : payload.publishedAt || base?.publishedAt || new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      posts.splice(existingIndex, 1, post);
    } else {
      posts.unshift(post);
    }

    setPosts(posts);
    return post;
  }

  function deletePost(postId) {
    setPosts(getPosts().filter((post) => post.id !== postId));
  }

  function saveNewsletter(email, context) {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail) {
      return false;
    }

    const entries = getNewsletterEntries();
    const existing = entries.find((entry) => entry.email === normalizedEmail);

    if (existing) {
      existing.context = context;
      existing.updatedAt = new Date().toISOString();
      setNewsletterEntries([...entries]);
      return true;
    }

    setNewsletterEntries([
      {
        id: uid("subscriber"),
        email: normalizedEmail,
        context,
        createdAt: new Date().toISOString(),
      },
      ...entries,
    ]);

    return true;
  }

  function getUserFavorites(userId) {
    return getFavoritesMap()[userId] || [];
  }

  function toggleFavorite(route) {
    const user = getCurrentUser();
    if (!user) {
      return { ok: false };
    }

    const favorites = getFavoritesMap();
    const current = favorites[user.id] || [];

    favorites[user.id] = current.includes(route)
      ? current.filter((value) => value !== route)
      : [route, ...current];

    setFavoritesMap(favorites);
    return { ok: true, active: favorites[user.id].includes(route) };
  }

  function getDetailedCartItems() {
    const cart = getCart();
    const products = getProducts();

    return cart.items
      .map((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        if (!product) {
          return null;
        }

        return {
          ...item,
          product,
          total: item.quantity * product.price,
        };
      })
      .filter(Boolean);
  }

  function getCartCount() {
    return getDetailedCartItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartSubtotal() {
    return getDetailedCartItems().reduce((sum, item) => sum + item.total, 0);
  }

  function addProductToCart(productId, quantity = 1) {
    const cart = getCart();
    const nextItems = [...cart.items];
    const match = nextItems.find((item) => item.productId === productId);

    if (match) {
      match.quantity += quantity;
    } else {
      nextItems.push({
        productId,
        quantity,
        addedAt: new Date().toISOString(),
      });
    }

    setCart({
      items: nextItems,
      updatedAt: new Date().toISOString(),
    });
  }

  function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeCartItem(productId);
      return;
    }

    const cart = getCart();
    const nextItems = cart.items.map((item) =>
      item.productId === productId ? { ...item, quantity } : item,
    );

    setCart({
      items: nextItems,
      updatedAt: new Date().toISOString(),
    });
  }

  function removeCartItem(productId) {
    const cart = getCart();
    setCart({
      items: cart.items.filter((item) => item.productId !== productId),
      updatedAt: new Date().toISOString(),
    });
  }

  function clearCart() {
    setCart({
      items: [],
      updatedAt: new Date().toISOString(),
    });
  }

  function placeLocalOrder() {
    const user = getCurrentUser();
    if (!user) {
      return { ok: false, needsAuth: true };
    }

    const items = getDetailedCartItems();
    if (!items.length) {
      return { ok: false, message: "Your cart is empty." };
    }

    const orders = getOrders();
    const orderNumber = `SV-${String(orders.length + 1).padStart(4, "0")}`;
    const order = {
      id: uid("order"),
      orderNumber,
      userId: user.id,
      status: "Processing",
      total: getCartSubtotal(),
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        category: item.product.category,
        price: item.product.price,
        quantity: item.quantity,
      })),
    };

    setOrders([order, ...orders]);
    clearCart();
    return { ok: true, order };
  }

  function inferTitleFromRoute(route) {
    if (route === "/") {
      return "Home";
    }

    const parts = route.split("/").filter(Boolean);
    return humanizeSegment(parts[parts.length - 1]);
  }

  function getSearchRecord(route) {
    return searchIndexCache[route] || null;
  }

  function getRouteTitle(route) {
    const record = getSearchRecord(route);
    return (
      record?.h1?.find(Boolean) ||
      record?.h2?.find(Boolean) ||
      record?.title ||
      inferTitleFromRoute(route)
    );
  }

  function getRouteExcerpt(route) {
    const record = getSearchRecord(route);
    if (!record) {
      return "";
    }

    return (
      record.description ||
      record.p?.find((paragraph) => paragraph.length > 40) ||
      ""
    );
  }

  function classifyRoute(route) {
    if (route.startsWith("/all-recipes/") && !LISTING_ROUTES.has(route)) {
      return "recipe";
    }

    if (route.startsWith("/categories/")) {
      return "category";
    }

    return "page";
  }

  function buildSearchDocuments() {
    const docs = [];

    Object.entries(searchIndexCache).forEach(([route, record]) => {
      if (route === "/404") {
        return;
      }

      docs.push({
        id: `route:${route}`,
        type: classifyRoute(route),
        title: getRouteTitle(route),
        excerpt: getRouteExcerpt(route),
        url: routeToHref(route),
        meta: route,
        body: [
          record.title,
          record.description,
          ...(record.h1 || []),
          ...(record.h2 || []),
          ...(record.h3 || []),
          ...(record.p || []),
        ]
          .filter(Boolean)
          .join(" "),
      });
    });

    getPublishedPosts().forEach((post) => {
      docs.push({
        id: `post:${post.id}`,
        type: "blog",
        title: post.title,
        excerpt: post.excerpt,
        url: buildHref("/blog/post", { slug: post.slug }),
        meta: post.category,
        body: `${post.title} ${post.excerpt} ${post.content}`,
      });
    });

    return docs;
  }

  function scoreDocument(document, tokens) {
    const haystack = `${document.title} ${document.excerpt} ${document.body}`.toLowerCase();
    let score = 0;

    tokens.forEach((token) => {
      if (document.title.toLowerCase().includes(token)) {
        score += 14;
      }
      if (document.excerpt.toLowerCase().includes(token)) {
        score += 8;
      }
      if (haystack.includes(token)) {
        score += 4;
      }
      if (document.meta.toLowerCase().includes(token)) {
        score += 2;
      }
    });

    return score;
  }

  function runSearch(query, filter) {
    const normalizedQuery = String(query || "").trim().toLowerCase();
    if (!normalizedQuery) {
      return [];
    }

    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return buildSearchDocuments()
      .filter((document) => (filter === "all" ? true : document.type === filter))
      .map((document) => ({
        ...document,
        score: scoreDocument(document, tokens),
      }))
      .filter((document) => document.score > 0)
      .sort((left, right) => right.score - left.score);
  }

  function hideBadge() {
    const badge = document.getElementById("__framer-badge-container");
    if (badge) {
      badge.remove();
    }
  }

  function setQueryParams(entries) {
    const url = new URL(window.location.href);
    Object.entries(entries).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") {
        url.searchParams.delete(key);
      } else {
        url.searchParams.set(key, value);
      }
    });
    window.history.replaceState({}, "", url);
  }

  function getRedirectTarget() {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    if (redirect && redirect.startsWith("/")) {
      return routeToHref(redirect);
    }
    return null;
  }

  function redirectToAuth(targetRoute) {
    window.location.href = buildHref("/auth", { redirect: targetRoute || getCurrentRoute() });
  }

  function injectDock() {
    const currentRoute = getCurrentRoute();
    let dock = document.querySelector(".standalone-dock");

    if (!dock) {
      dock = document.createElement("nav");
      dock.className = "standalone-dock";
      dock.setAttribute("aria-label", "Standalone navigation");
      document.body.appendChild(dock);
    }

    const currentUser = getCurrentUser();
    const links = [
      {
        label: "Search",
        href: routeToHref("/search"),
        current: currentRoute === "/search",
      },
      {
        label: "Journal",
        href: routeToHref("/blog"),
        current: currentRoute === "/blog" || currentRoute === "/blog/post",
      },
      {
        label: "Cart",
        href: routeToHref("/cart"),
        current: currentRoute === "/cart",
        badge: getCartCount(),
      },
    ];

    if (currentUser) {
      links.push({
        label: "Dashboard",
        href: routeToHref("/dashboard"),
        current: currentRoute === "/dashboard",
      });
    } else {
      links.push({
        label: "Sign In",
        href: buildHref("/auth", { redirect: currentRoute }),
        current: currentRoute === "/auth",
      });
    }

    if (isAdmin(currentUser)) {
      links.push({
        label: "Admin",
        href: routeToHref("/admin"),
        current: currentRoute === "/admin",
      });
    }

    dock.innerHTML = links
      .map(
        (link) => `
          <a class="standalone-dock__link${link.current ? " is-current" : ""}" href="${link.href}">
            <span>${escapeHtml(link.label)}</span>
            ${link.badge ? `<span class="standalone-dock__badge">${link.badge}</span>` : ""}
          </a>
        `,
      )
      .join("");

    dock.classList.toggle("standalone-hidden", currentRoute === "/");
  }

  function bindNewsletterForms() {
    document.querySelectorAll('form[data-framer-name="Newsletter Form"]').forEach((form) => {
      if (form.dataset.standaloneBound === "true") {
        return;
      }

      form.dataset.standaloneBound = "true";

      let message = form.querySelector(".standalone-form-message");
      if (!message) {
        message = document.createElement("p");
        message.className = "standalone-form-message";
        message.hidden = true;
        form.appendChild(message);
      }

      form.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          event.stopImmediatePropagation();

          const emailInput = form.querySelector('input[type="email"]');
          const emailValue = emailInput?.value?.trim();
          const saved = saveNewsletter(emailValue, getCurrentRoute());

          message.hidden = false;
          message.textContent = saved
            ? `Saved locally: ${emailValue}. Review subscribers from the admin dashboard.`
            : "Add an email address before submitting.";

          if (saved) {
            showToast("Newsletter subscriber saved to the local standalone dashboard.");
          }

          if (saved && emailInput) {
            emailInput.value = "";
          }
        },
        true,
      );
    });
  }

  function getVisibleShopLinks() {
    const links = Array.from(document.querySelectorAll("a[data-standalone-shop-link]")).filter((link) => {
      const style = window.getComputedStyle(link);
      return style.display !== "none" && style.visibility !== "hidden" && link.offsetParent !== null;
    });

    const seen = new Set();
    return links.filter((link) => {
      const rect = link.getBoundingClientRect();
      const signature = `${Math.round(rect.top)}:${Math.round(rect.left)}:${link.textContent.trim()}`;
      if (seen.has(signature)) {
        return false;
      }
      seen.add(signature);
      return true;
    });
  }

  function bindStandaloneShopLinks() {
    if (getCurrentRoute() !== "/shop") {
      return;
    }

    const products = getProducts();
    getVisibleShopLinks().forEach((link, index) => {
      if (link.dataset.standaloneBound === "true") {
        return;
      }

      const product = products[index] || products[index % products.length];
      if (!product) {
        return;
      }

      link.dataset.standaloneBound = "true";
      link.dataset.productId = product.id;

      link.querySelectorAll("p, span").forEach((node) => {
        if (SHOP_BUTTON_LABELS.test(node.textContent.trim())) {
          node.textContent = "Add to Cart";
        }
      });

      link.addEventListener("click", (event) => {
        event.preventDefault();
        addProductToCart(product.id, 1);
        showToast(`${product.name} added to cart.`);
      });
    });
  }

  function getHomepageProducts() {
    return getProducts().slice(0, 6);
  }

  function getHomepageFilterKey(value) {
    return slugify(value || "all");
  }

  function injectHomepageRedesign() {
    const route = getCurrentRoute();
    const existing = document.querySelector(".standalone-homepage");

    if (route !== "/") {
      if (existing) {
        existing.remove();
      }
      document.body.classList.remove("standalone-homepage-mode");
      return;
    }

    const main = document.getElementById("main");
    if (!main) {
      return;
    }

    document.body.classList.add("standalone-homepage-mode");

    const currentUser = getCurrentUser();
    const products = getHomepageProducts();
    const posts = getPublishedPosts().slice(0, 3);
    const heroProducts = products.slice(0, 3);
    const categories = Array.from(new Set(products.map((product) => product.category))).map((label) => ({
      key: getHomepageFilterKey(label),
      label,
    }));

    if (!heroProducts.length) {
      if (existing) {
        existing.remove();
      }
      return;
    }

    if (HOME_STATE.slideIndex >= heroProducts.length) {
      HOME_STATE.slideIndex = 0;
    }

    if (
      HOME_STATE.filter !== "all" &&
      !categories.some((category) => category.key === HOME_STATE.filter)
    ) {
      HOME_STATE.filter = "all";
    }

    const activeSlide = heroProducts[HOME_STATE.slideIndex];
    const visibleProducts = products.filter((product) =>
      HOME_STATE.filter === "all"
        ? true
        : getHomepageFilterKey(product.category) === HOME_STATE.filter,
    );

    let page = existing;
    if (!page) {
      page = document.createElement("div");
      page.className = "standalone-homepage";
      main.before(page);
    }

    page.innerHTML = `
      <div class="standalone-homepage__inner">
        <header class="standalone-home-header">
          <a class="standalone-home-brand" href="${routeToHref("/")}">
            <span class="standalone-home-brand__mark">SV</span>
            <span class="standalone-home-brand__copy">
              <strong>Savory</strong>
              <span>studio</span>
            </span>
          </a>
          <nav class="standalone-home-nav" aria-label="Homepage navigation">
            ${[
              ["Shop", routeToHref("/shop")],
              ["Recipes", routeToHref("/all-recipes")],
              ["Blog", routeToHref("/blog")],
              ["About Us", routeToHref("/about")],
              [
                "Dashboard",
                currentUser ? routeToHref("/dashboard") : buildHref("/auth", { redirect: "/dashboard" }),
              ],
              ["Admin", routeToHref("/admin")],
            ]
              .map(
                ([label, href]) => `
                  <a class="standalone-home-nav__link" href="${href}">${escapeHtml(label)}</a>
                `,
              )
              .join("")}
          </nav>
          <div class="standalone-home-tools">
            <a class="standalone-home-tools__item" href="${routeToHref("/search")}" aria-label="Search">
              <span class="standalone-home-tools__icon">${iconSvg("search")}</span>
            </a>
            <a class="standalone-home-tools__item" href="${routeToHref("/cart")}" aria-label="Cart">
              <span class="standalone-home-tools__icon">${iconSvg("cart")}</span>
              ${
                getCartCount()
                  ? `<span class="standalone-home-tools__badge">${getCartCount()}</span>`
                  : ""
              }
            </a>
            <a class="standalone-home-tools__account" href="${
              currentUser
                ? routeToHref(isAdmin(currentUser) ? "/admin" : "/dashboard")
                : buildHref("/auth", { redirect: "/dashboard" })
            }">
              <span class="standalone-home-tools__icon">${iconSvg("user")}</span>
              <span>${escapeHtml(currentUser ? currentUser.name.split(" ")[0] : "Sign In")}</span>
            </a>
          </div>
        </header>

        <section class="standalone-home-hero">
          <div class="standalone-home-hero__copy">
            <p class="standalone-home-kicker">Local storefront edition</p>
            <h1 class="standalone-home-hero__title">SAVORY STUDIO</h1>
            <p class="standalone-home-hero__body">
              Premium kitchen guides, creator notes, and digital recipe tools in one standalone build.
              The homepage now leans into the bold storefront rhythm from your reference screenshots.
            </p>
            <div class="standalone-home-hero__actions">
              <a class="standalone-home-button standalone-home-button--solid" href="${routeToHref("/shop")}">
                Browse Shop
              </a>
              <a class="standalone-home-button standalone-home-button--ghost" href="${routeToHref("/blog")}">
                Read Journal
              </a>
            </div>
          </div>

          <div class="standalone-home-stage" style="--home-stage-accent:${escapeHtml(activeSlide.accent)}">
            <div
              class="standalone-home-stage__backdrop"
              style="background-image:url('${toSiteHref(activeSlide.imagePath)}')"
            ></div>
            <div class="standalone-home-stage__wash"></div>
            <button
              class="standalone-home-stage__arrow standalone-home-stage__arrow--left"
              type="button"
              data-home-slide="prev"
              aria-label="Previous featured product"
            >
              ${iconSvg("arrowLeft")}
            </button>
            <button
              class="standalone-home-stage__arrow standalone-home-stage__arrow--right"
              type="button"
              data-home-slide="next"
              aria-label="Next featured product"
            >
              ${iconSvg("arrowRight")}
            </button>
            <article class="standalone-home-stage__poster">
              <span class="standalone-home-stage__badge">${escapeHtml(activeSlide.badge || "Feature")}</span>
              <div class="standalone-home-stage__poster-image">
                <img src="${toSiteHref(activeSlide.imagePath)}" alt="${escapeHtml(activeSlide.name)}">
              </div>
              <div class="standalone-home-stage__poster-copy">
                <p class="standalone-home-stage__eyebrow">${escapeHtml(activeSlide.category)}</p>
                <h2>${escapeHtml(activeSlide.name)}</h2>
                <p>${escapeHtml(activeSlide.tagline)}</p>
                <div class="standalone-home-stage__price-row">
                  <strong>${formatCurrency(activeSlide.price)}</strong>
                  ${
                    activeSlide.compareAt
                      ? `<span>${formatCurrency(activeSlide.compareAt)}</span>`
                      : ""
                  }
                </div>
              </div>
            </article>
            <div class="standalone-home-stage__rail">
              ${heroProducts
                .map(
                  (product, index) => `
                    <button
                      class="standalone-home-stage__rail-item${
                        index === HOME_STATE.slideIndex ? " is-active" : ""
                      }"
                      type="button"
                      data-home-slide-to="${index}"
                    >
                      <span>${escapeHtml(product.name)}</span>
                      <small>${escapeHtml(product.category)}</small>
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="standalone-home-shelf">
          <div class="standalone-home-shelf__filters" aria-label="Product filters">
            <button
              class="standalone-home-filter${HOME_STATE.filter === "all" ? " is-active" : ""}"
              type="button"
              data-home-filter="all"
            >
              All Products
            </button>
            ${categories
              .map(
                (category) => `
                  <button
                    class="standalone-home-filter${
                      HOME_STATE.filter === category.key ? " is-active" : ""
                    }"
                    type="button"
                    data-home-filter="${escapeHtml(category.key)}"
                  >
                    ${escapeHtml(category.label)}
                  </button>
                `,
              )
              .join("")}
          </div>

          <div class="standalone-home-grid">
            ${visibleProducts
              .map(
                (product) => `
                  <article class="standalone-home-card" style="--home-card-accent:${escapeHtml(product.accent)}">
                    <div class="standalone-home-card__media">
                      <span class="standalone-home-card__badge">${escapeHtml(product.badge || "Sale")}</span>
                      <img src="${toSiteHref(product.imagePath)}" alt="${escapeHtml(product.name)}">
                    </div>
                    <div class="standalone-home-card__body">
                      <p class="standalone-home-card__category">${escapeHtml(product.category)}</p>
                      <h3 class="standalone-home-card__title">${escapeHtml(product.name)}</h3>
                      <p class="standalone-home-card__copy">${escapeHtml(product.description)}</p>
                      <div class="standalone-home-card__price">
                        <strong>${formatCurrency(product.price)}</strong>
                        ${
                          product.compareAt
                            ? `<span>${formatCurrency(product.compareAt)}</span>`
                            : ""
                        }
                      </div>
                      <div class="standalone-home-card__actions">
                        <a class="standalone-home-card__cta" href="${routeToHref("/shop")}">
                          <span>View Product</span>
                          <span class="standalone-home-card__cta-icon">${iconSvg("arrowRight")}</span>
                        </a>
                        <a
                          class="standalone-home-card__icon"
                          href="${buildHref("/search", { q: product.name })}"
                          aria-label="Search for ${escapeHtml(product.name)}"
                        >
                          ${iconSvg("eye")}
                        </a>
                        <button
                          class="standalone-home-card__icon"
                          type="button"
                          data-home-add-to-cart="${escapeHtml(product.id)}"
                          aria-label="Add ${escapeHtml(product.name)} to cart"
                        >
                          ${iconSvg("cart")}
                        </button>
                      </div>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="standalone-home-notes">
          <div class="standalone-home-notes__heading">
            <div>
              <p class="standalone-home-kicker">From the journal</p>
              <h2>Notes, tests, and launch thinking.</h2>
            </div>
            <a class="standalone-home-button standalone-home-button--ghost" href="${routeToHref("/blog")}">
              See all notes
            </a>
          </div>
          <div class="standalone-home-notes__grid">
            ${posts
              .map(
                (post) => `
                  <a
                    class="standalone-home-note"
                    href="${buildHref("/blog/post", { slug: post.slug })}"
                  >
                    <span class="standalone-home-note__tag">${escapeHtml(post.category)}</span>
                    <h3>${escapeHtml(post.title)}</h3>
                    <p>${escapeHtml(post.excerpt)}</p>
                    <div class="standalone-home-note__meta">
                      <span>${formatDate(post.publishedAt)}</span>
                      <span>${estimateReadingTime(post.content)} min read</span>
                    </div>
                  </a>
                `,
              )
              .join("")}
          </div>
        </section>
      </div>
    `;

    page.querySelectorAll("[data-home-slide]").forEach((button) => {
      button.addEventListener("click", () => {
        const direction = button.dataset.homeSlide === "next" ? 1 : -1;
        HOME_STATE.slideIndex =
          (HOME_STATE.slideIndex + direction + heroProducts.length) % heroProducts.length;
        injectHomepageRedesign();
      });
    });

    page.querySelectorAll("[data-home-slide-to]").forEach((button) => {
      button.addEventListener("click", () => {
        HOME_STATE.slideIndex = Number(button.dataset.homeSlideTo) || 0;
        injectHomepageRedesign();
      });
    });

    page.querySelectorAll("[data-home-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        HOME_STATE.filter = button.dataset.homeFilter || "all";
        injectHomepageRedesign();
      });
    });

    page.querySelectorAll("[data-home-add-to-cart]").forEach((button) => {
      button.addEventListener("click", () => {
        addProductToCart(button.dataset.homeAddToCart, 1);
        const product = getProducts().find((entry) => entry.id === button.dataset.homeAddToCart);
        if (product) {
          showToast(`${product.name} added to cart.`);
        }
      });
    });
  }

  function isRecipeDetailRoute(route) {
    return route.startsWith("/all-recipes/") && !LISTING_ROUTES.has(route);
  }

  function injectFavoriteButton() {
    const route = getCurrentRoute();
    const existing = document.querySelector(".standalone-favorite-fab");

    if (!isRecipeDetailRoute(route)) {
      if (existing) {
        existing.remove();
      }
      return;
    }

    const currentUser = getCurrentUser();
    const isSaved = currentUser ? getUserFavorites(currentUser.id).includes(route) : false;
    const button = existing || document.createElement("button");
    button.className = `standalone-favorite-fab${isSaved ? " is-active" : ""}`;
    button.type = "button";
    button.innerHTML = `${isSaved ? "Saved in dashboard" : "Save recipe"}`;

    if (!existing) {
      button.addEventListener("click", () => {
        const user = getCurrentUser();
        if (!user) {
          showToast("Create an account to save recipes.");
          redirectToAuth(route);
          return;
        }

        const result = toggleFavorite(route);
        showToast(result.active ? "Recipe saved to your dashboard." : "Recipe removed from saved recipes.");
      });

      document.body.appendChild(button);
    }
  }

  function injectHomepageJournal() {
    const route = getCurrentRoute();
    if (route !== "/" || document.body.classList.contains("standalone-homepage-mode")) {
      const existing = document.querySelector(".standalone-home-journal");
      if (existing) {
        existing.remove();
      }
      return;
    }

    const footer = document.querySelector("footer");
    if (!footer) {
      return;
    }

    let section = document.querySelector(".standalone-home-journal");
    if (!section) {
      section = document.createElement("section");
      section.className = "standalone-home-journal";
      footer.before(section);
    }

    const posts = getPublishedPosts().slice(0, 3);
    section.innerHTML = `
      <div class="standalone-home-journal__panel">
        <p class="standalone-kicker">Fresh Notes</p>
        <h2 class="standalone-section-title">A local journal layer now sits on top of the recipe site.</h2>
        <p class="standalone-section-copy">
          Inspired by the Vesper dashboard and blog structure, this standalone build now includes
          editable journal posts, local search, and account tools without any external backend.
        </p>
        <div class="standalone-home-journal__cards">
          ${posts
            .map(
              (post) => `
                <a class="standalone-journal-card" href="${buildHref("/blog/post", { slug: post.slug })}">
                  <span class="standalone-tag">${escapeHtml(post.category)}</span>
                  <h3 class="standalone-journal-card__title">${escapeHtml(post.title)}</h3>
                  <p class="standalone-card__copy">${escapeHtml(post.excerpt)}</p>
                  <div class="standalone-meta">
                    <span>${formatDate(post.publishedAt)}</span>
                    <span>${estimateReadingTime(post.content)} min read</span>
                  </div>
                </a>
              `,
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderAuthApp(root) {
    const currentUser = getCurrentUser();
    if (currentUser) {
      root.innerHTML = `
        <div class="standalone-card">
          <p class="standalone-card__eyebrow">Session Active</p>
          <h2 class="standalone-card__title">You are already signed in.</h2>
          <p class="standalone-card__copy">
            ${escapeHtml(currentUser.email)} is currently active in this standalone build.
          </p>
          <div class="standalone-inline-actions" style="margin-top:18px">
            <a class="standalone-button" href="${routeToHref(isAdmin(currentUser) ? "/admin" : "/dashboard")}">
              ${isAdmin(currentUser) ? "Open Admin" : "Open Dashboard"}
            </a>
            <button class="standalone-button standalone-button--ghost" type="button" data-signout>
              Sign Out
            </button>
          </div>
        </div>
      `;

      root.querySelector("[data-signout]")?.addEventListener("click", () => {
        signOut();
        showToast("Signed out.");
      });
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode") === "signup" ? "signup" : "signin";
    const redirectTarget = getRedirectTarget() || routeToHref("/dashboard");

    root.innerHTML = `
      <div class="standalone-auth-toggle">
        <button type="button" class="${mode === "signin" ? "is-active" : ""}" data-mode="signin">Sign In</button>
        <button type="button" class="${mode === "signup" ? "is-active" : ""}" data-mode="signup">Create Account</button>
      </div>
      <div class="standalone-grid standalone-grid--two">
        <div class="standalone-card">
          <p class="standalone-card__eyebrow">${mode === "signin" ? "Welcome Back" : "Create Your Account"}</p>
          <h2 class="standalone-card__title">${mode === "signin" ? "Access your local dashboard." : "Start saving recipes, orders, and notes."}</h2>
          <p class="standalone-card__copy">
            This is a fully local auth system inspired by the Vesper flow. Accounts, sessions, and profiles live in browser storage only.
          </p>
          <form class="standalone-form" data-auth-form style="margin-top:18px">
            ${
              mode === "signup"
                ? `
                  <label class="standalone-field">
                    <span class="standalone-label">Name</span>
                    <input class="standalone-input" type="text" name="name" placeholder="Sarah Miller" required>
                  </label>
                `
                : ""
            }
            <label class="standalone-field">
              <span class="standalone-label">Email</span>
              <input class="standalone-input" type="email" name="email" placeholder="you@example.com" required>
            </label>
            <label class="standalone-field">
              <span class="standalone-label">Password</span>
              <input class="standalone-input" type="password" name="password" minlength="6" required>
            </label>
            <div class="standalone-inline-actions">
              <button class="standalone-button" type="submit">${mode === "signin" ? "Sign In" : "Create Account"}</button>
            </div>
            <p class="standalone-muted" data-auth-message></p>
          </form>
        </div>
        <div class="standalone-panel">
          <p class="standalone-card__eyebrow">Local Demo Credentials</p>
          <h2 class="standalone-panel__title">Admin account</h2>
          <p class="standalone-card__copy">${escapeHtml(SEED_DATA.admin.email)}</p>
          <p class="standalone-card__copy">${escapeHtml(SEED_DATA.admin.password)}</p>
          <div class="standalone-divider"></div>
          <div class="standalone-callout">
            New accounts become standard user accounts. The seeded admin profile unlocks the local admin dashboard, blog management, product controls, analytics, and newsletter review.
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        setQueryParams({
          mode: button.dataset.mode === "signup" ? "signup" : null,
        });
        renderCustomApp();
      });
    });

    root.querySelector("[data-auth-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const message = root.querySelector("[data-auth-message]");
      let result;

      if (mode === "signin") {
        result = signIn(form.get("email"), form.get("password"));
      } else {
        result = signUp(form.get("name"), form.get("email"), form.get("password"));
      }

      if (!result.ok) {
        if (message) {
          message.textContent = result.message;
        }
        return;
      }

      if (message) {
        message.textContent = "";
      }

      showToast(mode === "signin" ? "Signed in successfully." : "Account created successfully.");
      window.location.href = result.user.role === "admin" ? routeToHref("/admin") : redirectTarget;
    });
  }

  function renderDashboardApp(root) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      redirectToAuth("/dashboard");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const activeTab = params.get("tab") || "overview";
    const favorites = getUserFavorites(currentUser.id);
    const userOrders = getOrders().filter((order) => order.userId === currentUser.id);
    const cartCount = getCartCount();
    const favoriteCards = favorites.map((route) => ({
      route,
      title: getRouteTitle(route),
      excerpt: getRouteExcerpt(route),
    }));

    root.innerHTML = `
      <div class="standalone-inline-actions" style="justify-content:space-between;margin-bottom:18px">
        <div class="standalone-tabs" style="margin-bottom:0">
          ${[
            ["overview", "Overview"],
            ["orders", "Orders"],
            ["profile", "Profile"],
            ["wishlist", "Saved Recipes"],
            ["payment", "Payment"],
          ]
            .map(
              ([key, label]) => `
                <button class="standalone-tab${activeTab === key ? " is-active" : ""}" type="button" data-dashboard-tab="${key}">
                  ${label}
                </button>
              `,
            )
            .join("")}
        </div>
        <button class="standalone-button standalone-button--ghost" type="button" data-dashboard-signout>
          Sign Out
        </button>
      </div>

      ${
        activeTab === "overview"
          ? `
            <div class="standalone-grid standalone-grid--four">
              <div class="standalone-stat">
                <p class="standalone-stat__label">Saved Recipes</p>
                <p class="standalone-stat__value">${favorites.length}</p>
                <p class="standalone-stat__meta">Recipes you saved from the main site.</p>
              </div>
              <div class="standalone-stat">
                <p class="standalone-stat__label">Orders</p>
                <p class="standalone-stat__value">${userOrders.length}</p>
                <p class="standalone-stat__meta">Local checkout stubs placed from the cart.</p>
              </div>
              <div class="standalone-stat">
                <p class="standalone-stat__label">Cart Items</p>
                <p class="standalone-stat__value">${cartCount}</p>
                <p class="standalone-stat__meta">Items currently waiting in your local cart.</p>
              </div>
              <div class="standalone-stat">
                <p class="standalone-stat__label">Member Since</p>
                <p class="standalone-stat__value">${formatDate(currentUser.createdAt)}</p>
                <p class="standalone-stat__meta">This profile exists only in browser storage.</p>
              </div>
            </div>
            <div class="standalone-grid standalone-grid--two" style="margin-top:18px">
              <div class="standalone-panel">
                <p class="standalone-card__eyebrow">Profile Snapshot</p>
                <h2 class="standalone-panel__title">${escapeHtml(currentUser.name)}</h2>
                <p class="standalone-card__copy">${escapeHtml(currentUser.email)}</p>
                <p class="standalone-card__copy">${escapeHtml(currentUser.bio || "Add a short profile note from the Profile tab.")}</p>
              </div>
              <div class="standalone-panel">
                <p class="standalone-card__eyebrow">Quick Actions</p>
                <div class="standalone-inline-actions">
                  <a class="standalone-button" href="${routeToHref("/cart")}">Open Cart</a>
                  <a class="standalone-button standalone-button--ghost" href="${routeToHref("/search")}">Search Recipes</a>
                  <a class="standalone-button standalone-button--ghost" href="${routeToHref("/blog")}">Read Journal</a>
                </div>
              </div>
            </div>
          `
          : ""
      }

      ${
        activeTab === "orders"
          ? `
            ${
              userOrders.length
                ? `
                  <div class="standalone-list">
                    ${userOrders
                      .map(
                        (order) => `
                          <div class="standalone-list-item">
                            <div class="standalone-inline-actions" style="justify-content:space-between">
                              <div>
                                <p class="standalone-card__eyebrow">${escapeHtml(order.orderNumber)}</p>
                                <h2 class="standalone-card__title">${formatCurrency(order.total)}</h2>
                              </div>
                              <span class="standalone-pill">${escapeHtml(order.status)}</span>
                            </div>
                            <div class="standalone-meta">
                              <span>${formatDate(order.createdAt)}</span>
                              <span>${order.items.length} item${order.items.length === 1 ? "" : "s"}</span>
                            </div>
                            <div class="standalone-divider"></div>
                            <div class="standalone-list">
                              ${order.items
                                .map(
                                  (item) => `
                                    <div>
                                      <strong>${escapeHtml(item.name)}</strong>
                                      <div class="standalone-meta">
                                        <span>${escapeHtml(item.category)}</span>
                                        <span>${item.quantity} x ${formatCurrency(item.price)}</span>
                                      </div>
                                    </div>
                                  `,
                                )
                                .join("")}
                            </div>
                          </div>
                        `,
                      )
                      .join("")}
                  </div>
                `
                : `<div class="standalone-empty">No orders yet. Add one of the shop products to your cart, then place a local test order.</div>`
            }
          `
          : ""
      }

      ${
        activeTab === "profile"
          ? `
            <div class="standalone-panel">
              <form class="standalone-form standalone-form--split" data-profile-form>
                <label class="standalone-field">
                  <span class="standalone-label">Name</span>
                  <input class="standalone-input" type="text" name="name" value="${escapeHtml(currentUser.name)}" required>
                </label>
                <label class="standalone-field">
                  <span class="standalone-label">Email</span>
                  <input class="standalone-input" type="email" name="email" value="${escapeHtml(currentUser.email)}" required>
                </label>
                <label class="standalone-field" style="grid-column:1 / -1">
                  <span class="standalone-label">Bio</span>
                  <textarea class="standalone-textarea" name="bio" placeholder="A short note about what you cook and save most often.">${escapeHtml(currentUser.bio || "")}</textarea>
                </label>
                <div class="standalone-inline-actions" style="grid-column:1 / -1">
                  <button class="standalone-button" type="submit">Save Profile</button>
                </div>
              </form>
            </div>
          `
          : ""
      }

      ${
        activeTab === "wishlist"
          ? `
            ${
              favoriteCards.length
                ? `
                  <div class="standalone-list">
                    ${favoriteCards
                      .map(
                        (card) => `
                          <a class="standalone-journal-card" href="${routeToHref(card.route)}">
                            <span class="standalone-tag">Saved Recipe</span>
                            <h2 class="standalone-journal-card__title">${escapeHtml(card.title)}</h2>
                            <p class="standalone-card__copy">${escapeHtml(card.excerpt || "Open the recipe to review ingredients and steps.")}</p>
                          </a>
                        `,
                      )
                      .join("")}
                  </div>
                `
                : `<div class="standalone-empty">No saved recipes yet. Open any recipe detail page and use the save button to add it here.</div>`
            }
          `
          : ""
      }

      ${
        activeTab === "payment"
          ? `
            <div class="standalone-callout">
              Payment methods are intentionally stubbed in this standalone build. Orders are created locally so you can review the dashboard flow without a live payment processor.
            </div>
          `
          : ""
      }
    `;

    root.querySelectorAll("[data-dashboard-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        setQueryParams({ tab: button.dataset.dashboardTab });
        renderCustomApp();
      });
    });

    root.querySelector("[data-dashboard-signout]")?.addEventListener("click", () => {
      signOut();
      window.location.href = routeToHref("/");
    });

    root.querySelector("[data-profile-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      updateProfile({
        name: form.get("name"),
        email: form.get("email"),
        bio: form.get("bio"),
      });
      showToast("Profile updated locally.");
    });
  }

  function renderAdminApp(root) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      redirectToAuth("/admin");
      return;
    }

    if (!isAdmin(currentUser)) {
      root.innerHTML = `
        <div class="standalone-empty">
          You do not have access to the local admin dashboard. Sign in with the seeded admin account to manage products, journal posts, subscribers, and analytics.
        </div>
      `;
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const activeTab = params.get("tab") || "analytics";
    const posts = getPosts();
    const products = getProducts();
    const users = getUsers();
    const subscribers = getNewsletterEntries();
    const orders = getOrders();
    const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

    root.innerHTML = `
      <div class="standalone-inline-actions" style="justify-content:space-between;margin-bottom:18px">
        <div class="standalone-tabs" style="margin-bottom:0">
          ${[
            ["analytics", "Analytics"],
            ["products", "Products"],
            ["blog", "Blog"],
            ["newsletter", "Newsletter"],
          ]
            .map(
              ([key, label]) => `
                <button class="standalone-tab${activeTab === key ? " is-active" : ""}" type="button" data-admin-tab="${key}">
                  ${label}
                </button>
              `,
            )
            .join("")}
        </div>
        <button class="standalone-button standalone-button--ghost" type="button" data-admin-signout>
          Sign Out
        </button>
      </div>

      ${
        activeTab === "analytics"
          ? `
            <div class="standalone-grid standalone-grid--four">
              <div class="standalone-stat">
                <p class="standalone-stat__label">Local Revenue</p>
                <p class="standalone-stat__value">${formatCurrency(revenue)}</p>
                <p class="standalone-stat__meta">Computed from local test orders.</p>
              </div>
              <div class="standalone-stat">
                <p class="standalone-stat__label">Orders</p>
                <p class="standalone-stat__value">${orders.length}</p>
                <p class="standalone-stat__meta">Standalone checkout records.</p>
              </div>
              <div class="standalone-stat">
                <p class="standalone-stat__label">Subscribers</p>
                <p class="standalone-stat__value">${subscribers.length}</p>
                <p class="standalone-stat__meta">Emails captured from newsletter forms.</p>
              </div>
              <div class="standalone-stat">
                <p class="standalone-stat__label">Users</p>
                <p class="standalone-stat__value">${users.length}</p>
                <p class="standalone-stat__meta">Local signups stored in browser storage.</p>
              </div>
            </div>
            <div class="standalone-grid standalone-grid--two" style="margin-top:18px">
              <div class="standalone-panel">
                <p class="standalone-card__eyebrow">Recent Orders</p>
                ${
                  orders.length
                    ? `
                      <div class="standalone-list">
                        ${orders
                          .slice(0, 5)
                          .map(
                            (order) => `
                              <div class="standalone-list-item">
                                <div class="standalone-inline-actions" style="justify-content:space-between">
                                  <strong>${escapeHtml(order.orderNumber)}</strong>
                                  <span class="standalone-pill">${escapeHtml(order.status)}</span>
                                </div>
                                <div class="standalone-meta">
                                  <span>${formatDate(order.createdAt)}</span>
                                  <span>${formatCurrency(order.total)}</span>
                                </div>
                              </div>
                            `,
                          )
                          .join("")}
                      </div>
                    `
                    : `<div class="standalone-empty">No orders have been placed yet.</div>`
                }
              </div>
              <div class="standalone-panel">
                <p class="standalone-card__eyebrow">Publishing Snapshot</p>
                <div class="standalone-list">
                  <div class="standalone-list-item">
                    <strong>${posts.filter((post) => post.isPublished).length} published posts</strong>
                    <div class="standalone-meta">
                      <span>${posts.length} total journal entries</span>
                    </div>
                  </div>
                  <div class="standalone-list-item">
                    <strong>${products.length} catalog items</strong>
                    <div class="standalone-meta">
                      <span>Used by the local cart and order flow</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
          : ""
      }

      ${
        activeTab === "products"
          ? `
            <div class="standalone-grid standalone-grid--two">
              <div class="standalone-list">
                ${products
                  .map(
                    (product) => `
                      <div class="standalone-list-item">
                        <div class="standalone-inline-actions" style="justify-content:space-between">
                          <div>
                            <p class="standalone-card__eyebrow">${escapeHtml(product.category)}</p>
                            <h2 class="standalone-card__title">${escapeHtml(product.name)}</h2>
                          </div>
                          <button class="standalone-button standalone-button--ghost" type="button" data-edit-product="${product.id}">
                            Edit
                          </button>
                        </div>
                        <p class="standalone-card__copy">${escapeHtml(product.description)}</p>
                        <div class="standalone-meta">
                          <span>${formatCurrency(product.price)}</span>
                          <span>${escapeHtml(product.tagline)}</span>
                        </div>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
              <div class="standalone-panel">
                <p class="standalone-card__eyebrow">Edit Catalog Item</p>
                <form class="standalone-form" data-product-form>
                  <input type="hidden" name="id" value="${escapeHtml(products[0]?.id || "")}">
                  <label class="standalone-field">
                    <span class="standalone-label">Name</span>
                    <input class="standalone-input" type="text" name="name" value="${escapeHtml(products[0]?.name || "")}" required>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Category</span>
                    <input class="standalone-input" type="text" name="category" value="${escapeHtml(products[0]?.category || "")}" required>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Price</span>
                    <input class="standalone-input" type="number" name="price" min="0" step="1" value="${escapeHtml(products[0]?.price || 0)}" required>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Tagline</span>
                    <input class="standalone-input" type="text" name="tagline" value="${escapeHtml(products[0]?.tagline || "")}" required>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Description</span>
                    <textarea class="standalone-textarea" name="description" required>${escapeHtml(products[0]?.description || "")}</textarea>
                  </label>
                  <div class="standalone-inline-actions">
                    <button class="standalone-button" type="submit">Save Product</button>
                  </div>
                </form>
              </div>
            </div>
          `
          : ""
      }

      ${
        activeTab === "blog"
          ? `
            <div class="standalone-grid standalone-grid--two">
              <div class="standalone-list">
                ${posts
                  .map(
                    (post) => `
                      <div class="standalone-list-item">
                        <div class="standalone-inline-actions" style="justify-content:space-between">
                          <div>
                            <p class="standalone-card__eyebrow">${escapeHtml(post.category)}</p>
                            <h2 class="standalone-card__title">${escapeHtml(post.title)}</h2>
                          </div>
                          <span class="standalone-pill">${post.isPublished ? "Published" : "Draft"}</span>
                        </div>
                        <p class="standalone-card__copy">${escapeHtml(post.excerpt)}</p>
                        <div class="standalone-inline-actions" style="margin-top:14px">
                          <button class="standalone-button standalone-button--ghost" type="button" data-edit-post="${post.id}">Edit</button>
                          <button class="standalone-button standalone-button--ghost" type="button" data-toggle-post="${post.id}">
                            ${post.isPublished ? "Unpublish" : "Publish"}
                          </button>
                          <button class="standalone-button standalone-button--ghost" type="button" data-delete-post="${post.id}">
                            Delete
                          </button>
                        </div>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
              <div class="standalone-panel">
                <p class="standalone-card__eyebrow">Create or Edit Post</p>
                <form class="standalone-form" data-post-form>
                  <input type="hidden" name="id" value="">
                  <label class="standalone-field">
                    <span class="standalone-label">Title</span>
                    <input class="standalone-input" type="text" name="title" required>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Category</span>
                    <input class="standalone-input" type="text" name="category" value="Journal" required>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Excerpt</span>
                    <textarea class="standalone-textarea" name="excerpt" required></textarea>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Content</span>
                    <textarea class="standalone-textarea" name="content" required></textarea>
                  </label>
                  <label class="standalone-field">
                    <span class="standalone-label">Published</span>
                    <select class="standalone-select" name="isPublished">
                      <option value="true">Published</option>
                      <option value="false">Draft</option>
                    </select>
                  </label>
                  <div class="standalone-inline-actions">
                    <button class="standalone-button" type="submit">Save Post</button>
                  </div>
                </form>
              </div>
            </div>
          `
          : ""
      }

      ${
        activeTab === "newsletter"
          ? `
            ${
              subscribers.length
                ? `
                  <div class="standalone-panel">
                    <table class="standalone-table">
                      <thead>
                        <tr>
                          <th>Email</th>
                          <th>Source Route</th>
                          <th>Saved</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${subscribers
                          .map(
                            (entry) => `
                              <tr>
                                <td>${escapeHtml(entry.email)}</td>
                                <td>${escapeHtml(entry.context || "/")}</td>
                                <td>${formatDate(entry.createdAt || entry.updatedAt)}</td>
                              </tr>
                            `,
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </div>
                `
                : `<div class="standalone-empty">No newsletter submissions yet. Use any footer form on the mirrored pages to add local subscribers here.</div>`
            }
          `
          : ""
      }
    `;

    root.querySelectorAll("[data-admin-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        setQueryParams({ tab: button.dataset.adminTab });
        renderCustomApp();
      });
    });

    root.querySelector("[data-admin-signout]")?.addEventListener("click", () => {
      signOut();
      window.location.href = routeToHref("/");
    });

    root.querySelectorAll("[data-edit-product]").forEach((button) => {
      button.addEventListener("click", () => {
        const product = getProducts().find((entry) => entry.id === button.dataset.editProduct);
        const form = root.querySelector("[data-product-form]");
        if (!product || !form) {
          return;
        }
        form.elements.id.value = product.id;
        form.elements.name.value = product.name;
        form.elements.category.value = product.category;
        form.elements.price.value = product.price;
        form.elements.tagline.value = product.tagline;
        form.elements.description.value = product.description;
      });
    });

    root.querySelector("[data-product-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const productsList = getProducts().map((product) =>
        product.id === form.get("id")
          ? {
              ...product,
              name: form.get("name"),
              category: form.get("category"),
              price: Number(form.get("price")),
              tagline: form.get("tagline"),
              description: form.get("description"),
            }
          : product,
      );

      setProducts(productsList);
      showToast("Catalog updated locally.");
    });

    root.querySelectorAll("[data-edit-post]").forEach((button) => {
      button.addEventListener("click", () => {
        const post = getPosts().find((entry) => entry.id === button.dataset.editPost);
        const form = root.querySelector("[data-post-form]");
        if (!post || !form) {
          return;
        }

        form.elements.id.value = post.id;
        form.elements.title.value = post.title;
        form.elements.category.value = post.category;
        form.elements.excerpt.value = post.excerpt;
        form.elements.content.value = post.content;
        form.elements.isPublished.value = post.isPublished ? "true" : "false";
      });
    });

    root.querySelectorAll("[data-toggle-post]").forEach((button) => {
      button.addEventListener("click", () => {
        const post = getPosts().find((entry) => entry.id === button.dataset.togglePost);
        if (!post) {
          return;
        }
        upsertPost({
          ...post,
          isPublished: !post.isPublished,
        });
        showToast(post.isPublished ? "Post unpublished." : "Post published.");
      });
    });

    root.querySelectorAll("[data-delete-post]").forEach((button) => {
      button.addEventListener("click", () => {
        deletePost(button.dataset.deletePost);
        showToast("Post deleted.");
      });
    });

    root.querySelector("[data-post-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      upsertPost({
        id: form.get("id") || undefined,
        title: form.get("title"),
        category: form.get("category"),
        excerpt: form.get("excerpt"),
        content: form.get("content"),
        isPublished: form.get("isPublished") === "true",
      });
      event.currentTarget.reset();
      showToast("Journal post saved locally.");
    });
  }

  function renderCartApp(root) {
    const items = getDetailedCartItems();
    const subtotal = getCartSubtotal();
    const currentUser = getCurrentUser();

    root.innerHTML = items.length
      ? `
          <div class="standalone-shell-subgrid">
            <div class="standalone-list">
              ${items
                .map(
                  (item) => `
                    <div class="standalone-cart-item">
                      <div class="standalone-cart-item__meta">
                        <span class="standalone-tag">${escapeHtml(item.product.category)}</span>
                        <h2 class="standalone-card__title">${escapeHtml(item.product.name)}</h2>
                        <p class="standalone-card__copy">${escapeHtml(item.product.description)}</p>
                        <div class="standalone-meta">
                          <span>${formatCurrency(item.product.price)}</span>
                          <span>${escapeHtml(item.product.tagline)}</span>
                        </div>
                      </div>
                      <div class="standalone-summary">
                        <div class="standalone-stepper">
                          <button type="button" data-cart-minus="${item.productId}">-</button>
                          <span>${item.quantity}</span>
                          <button type="button" data-cart-plus="${item.productId}">+</button>
                        </div>
                        <strong class="standalone-text-right">${formatCurrency(item.total)}</strong>
                        <button class="standalone-button standalone-button--ghost" type="button" data-cart-remove="${item.productId}">
                          Remove
                        </button>
                      </div>
                    </div>
                  `,
                )
                .join("")}
            </div>
            <div class="standalone-panel">
              <p class="standalone-card__eyebrow">Order Summary</p>
              <h2 class="standalone-panel__title">${formatCurrency(subtotal)}</h2>
              <p class="standalone-card__copy">${getCartCount()} item${getCartCount() === 1 ? "" : "s"} in your local cart.</p>
              <div class="standalone-divider"></div>
              <div class="standalone-inline-actions">
                <button class="standalone-button" type="button" data-place-order>
                  ${currentUser ? "Place Local Order" : "Sign In to Checkout"}
                </button>
                <a class="standalone-button standalone-button--ghost" href="${routeToHref("/shop")}">Back to Shop</a>
              </div>
              <p class="standalone-card__copy" style="margin-top:16px">
                Orders here are local-only test orders. They appear in the user dashboard and admin analytics without calling any payment provider.
              </p>
            </div>
          </div>
        `
      : `
          <div class="standalone-empty">
            Your cart is empty. Visit the local shop page and use the updated product buttons to add the digital products into this standalone cart flow.
          </div>
        `;

    root.querySelectorAll("[data-cart-minus]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = getDetailedCartItems().find((entry) => entry.productId === button.dataset.cartMinus);
        if (item) {
          updateCartQuantity(item.productId, item.quantity - 1);
        }
      });
    });

    root.querySelectorAll("[data-cart-plus]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = getDetailedCartItems().find((entry) => entry.productId === button.dataset.cartPlus);
        if (item) {
          updateCartQuantity(item.productId, item.quantity + 1);
        }
      });
    });

    root.querySelectorAll("[data-cart-remove]").forEach((button) => {
      button.addEventListener("click", () => {
        removeCartItem(button.dataset.cartRemove);
        showToast("Item removed from cart.");
      });
    });

    root.querySelector("[data-place-order]")?.addEventListener("click", () => {
      const result = placeLocalOrder();
      if (result.needsAuth) {
        redirectToAuth("/cart");
        return;
      }
      if (!result.ok) {
        showToast(result.message);
        return;
      }
      showToast(`Order ${result.order.orderNumber} created locally.`);
      window.location.href = buildHref("/dashboard", { tab: "orders" });
    });
  }

  function renderSearchApp(root) {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q") || "";
    const filter = params.get("type") || "all";
    const results = runSearch(query, filter);

    root.innerHTML = `
      <div class="standalone-panel">
        <form class="standalone-form standalone-form--split" data-search-form>
          <label class="standalone-field" style="grid-column:1 / -1">
            <span class="standalone-label">Search</span>
            <input class="standalone-input" type="search" name="q" value="${escapeHtml(query)}" placeholder="Search recipes, categories, pages, and journal posts">
          </label>
          <div class="standalone-tabs">
            ${[
              ["all", "All"],
              ["recipe", "Recipes"],
              ["blog", "Journal"],
              ["page", "Pages"],
            ]
              .map(
                ([key, label]) => `
                  <button class="standalone-tab${filter === key ? " is-active" : ""}" type="button" data-search-filter="${key}">
                    ${label}
                  </button>
                `,
              )
              .join("")}
          </div>
          <div class="standalone-inline-actions" style="justify-content:flex-end">
            <button class="standalone-button" type="submit">Search</button>
          </div>
        </form>
      </div>
      <div class="standalone-results">
        ${
          query
            ? results.length
              ? results
                  .map(
                    (result) => `
                      <a class="standalone-journal-card" href="${result.url}">
                        <span class="standalone-tag">${escapeHtml(result.type)}</span>
                        <h2 class="standalone-journal-card__title">${escapeHtml(result.title)}</h2>
                        <p class="standalone-card__copy">${escapeHtml(result.excerpt || "Open this result to explore the full content.")}</p>
                        <div class="standalone-meta">
                          <span>${escapeHtml(result.meta)}</span>
                        </div>
                      </a>
                    `,
                  )
                  .join("")
              : `<div class="standalone-empty">No local results matched "${escapeHtml(query)}". Try broader recipe terms or switch back to All.</div>`
            : `<div class="standalone-empty">Search across the mirrored recipe archive and the new local journal system from one place.</div>`
        }
      </div>
    `;

    root.querySelectorAll("[data-search-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        setQueryParams({
          type: button.dataset.searchFilter === "all" ? null : button.dataset.searchFilter,
        });
        renderCustomApp();
      });
    });

    root.querySelector("[data-search-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      setQueryParams({
        q: form.get("q"),
      });
      renderCustomApp();
    });
  }

  function renderBlogIndexApp(root) {
    const posts = getPublishedPosts();

    root.innerHTML = posts.length
      ? `
          <div class="standalone-grid standalone-grid--two">
            ${posts
              .map(
                (post) => `
                  <a class="standalone-journal-card" href="${buildHref("/blog/post", { slug: post.slug })}">
                    <span class="standalone-tag">${escapeHtml(post.category)}</span>
                    <h2 class="standalone-journal-card__title">${escapeHtml(post.title)}</h2>
                    <p class="standalone-card__copy">${escapeHtml(post.excerpt)}</p>
                    <div class="standalone-meta">
                      <span>${formatDate(post.publishedAt)}</span>
                      <span>${estimateReadingTime(post.content)} min read</span>
                    </div>
                  </a>
                `,
              )
              .join("")}
          </div>
        `
      : `<div class="standalone-empty">No published journal posts yet. Use the local admin dashboard to create the first one.</div>`;
  }

  function renderBlogPostApp(root) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const post = getPublishedPosts().find((entry) => entry.slug === slug);

    if (!post) {
      root.innerHTML = `
        <div class="standalone-empty">
          This journal entry is not available. Return to the journal index to browse the published posts.
        </div>
      `;
      return;
    }

    const related = getPublishedPosts()
      .filter((entry) => entry.slug !== post.slug)
      .slice(0, 3);

    root.innerHTML = `
      <div class="standalone-panel">
        <span class="standalone-tag">${escapeHtml(post.category)}</span>
        <h2 class="standalone-section-title" style="font-size:clamp(34px,5vw,68px);margin-top:18px">${escapeHtml(post.title)}</h2>
        <p class="standalone-section-copy">${escapeHtml(post.excerpt)}</p>
        <div class="standalone-meta">
          <span>${formatDate(post.publishedAt)}</span>
          <span>${estimateReadingTime(post.content)} min read</span>
        </div>
        <div class="standalone-divider"></div>
        <div class="standalone-prose">${renderRichText(post.content)}</div>
      </div>
      ${
        related.length
          ? `
            <div class="standalone-divider"></div>
            <div class="standalone-grid standalone-grid--three">
              ${related
                .map(
                  (entry) => `
                    <a class="standalone-journal-card" href="${buildHref("/blog/post", { slug: entry.slug })}">
                      <span class="standalone-tag">${escapeHtml(entry.category)}</span>
                      <h3 class="standalone-journal-card__title">${escapeHtml(entry.title)}</h3>
                      <p class="standalone-card__copy">${escapeHtml(entry.excerpt)}</p>
                    </a>
                  `,
                )
                .join("")}
            </div>
          `
          : ""
      }
    `;
  }

  function renderCustomApp() {
    const root = document.querySelector("[data-standalone-app]");
    if (!root) {
      return;
    }

    switch (root.dataset.standaloneApp) {
      case "auth":
        renderAuthApp(root);
        break;
      case "dashboard":
        renderDashboardApp(root);
        break;
      case "admin":
        renderAdminApp(root);
        break;
      case "cart":
        renderCartApp(root);
        break;
      case "search":
        renderSearchApp(root);
        break;
      case "blog-index":
        renderBlogIndexApp(root);
        break;
      case "blog-post":
        renderBlogPostApp(root);
        break;
      default:
        break;
    }
  }

  function refreshUi() {
    hideBadge();
    injectDock();
    bindNewsletterForms();
    bindStandaloneShopLinks();
    injectHomepageRedesign();
    injectFavoriteButton();
    injectHomepageJournal();
    renderCustomApp();
  }

  async function loadSearchIndex() {
    try {
      const response = await fetch(toSiteHref("capture/search-index.json"));
      if (!response.ok) {
        return;
      }
      searchIndexCache = await response.json();
      document.dispatchEvent(new CustomEvent("standalone:state"));
    } catch {
      searchIndexCache = {};
    }
  }

  ensureSeedState();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshUi, { once: true });
  } else {
    refreshUi();
  }

  document.addEventListener("standalone:state", refreshUi);
  window.addEventListener("storage", refreshUi);
  loadSearchIndex();
})();
