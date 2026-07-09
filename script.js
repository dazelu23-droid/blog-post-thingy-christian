const state = {
  screen: "login",
  tab: "feed",
  user: null,
  loginEmail: "",
  loginPass: "",
  loginError: "",
  suName: "",
  suEmail: "",
  suPass: "",
  suError: "",
  draft: "",
  search: "",
  posts: [
    {
      id: "a1",
      author: "Marisol Vega",
      handle: "@marisol",
      color: "#7a8b4f",
      time: "2h",
      text: "Started keeping a paper journal again and honestly my brain feels about 40% quieter. Anyone else stepping back from the doomscroll?",
      likes: 128,
      liked: false,
      comments: 24,
      image: null
    },
    {
      id: "a2",
      author: "Devon Park",
      handle: "@devon",
      color: "#d98a3d",
      time: "4h",
      text: "Made it up to the roof for exactly the right six minutes tonight.",
      likes: 342,
      liked: true,
      comments: 51,
      image: "sunset"
    },
    {
      id: "a3",
      author: "Tomas Ridley",
      handle: "@tomas",
      color: "#9c6b4e",
      time: "6h",
      text: "Hot take: group chats peaked at four people. After that it is just a committee.",
      likes: 891,
      liked: false,
      comments: 203,
      image: null
    },
    {
      id: "a4",
      author: "Nia Okonkwo",
      handle: "@nia",
      color: "#b5484b",
      time: "8h",
      text: "First loaf that did not come out like a brick. Small wins. Recipe is in the replies for anyone brave enough.",
      likes: 210,
      liked: false,
      comments: 38,
      image: "bread"
    },
    {
      id: "a5",
      author: "Sam Iverson",
      handle: "@sam",
      color: "#6b8e5a",
      time: "yesterday",
      text: "Reminder that you can just text someone \"thinking of you\" with no agenda attached. Try it today.",
      likes: 1204,
      liked: true,
      comments: 87,
      image: null
    }
  ],
  people: [
    { name: "Priya Nair", handle: "@priya", color: "#d98a3d", following: false },
    { name: "Marcus Lee", handle: "@marcus", color: "#9c6b4e", following: false },
    { name: "June Alvarez", handle: "@june", color: "#7a8b4f", following: true }
  ]
};

const app = document.querySelector("#app");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

function initials(name) {
  return (name || "You")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getCurrentUser() {
  return state.user || { name: "", handle: "", color: "#c4562f" };
}

function setState(next) {
  Object.assign(state, next);
  render();
}

function avatar(name, color, size = "md", asButton = false, attrs = "") {
  const tag = asButton ? "button" : "div";
  return `<${tag} class="avatar ${size}" style="background:${color}" ${attrs}>${escapeHtml(initials(name))}</${tag}>`;
}

function authScreen(kind) {
  const isLogin = kind === "login";
  return `
    <section class="screen auth" data-screen="${kind}">
      <div class="auth-panel ${kind}">
        <div class="auth-kicker">${isLogin ? "Social / V1.0" : "Join / Free Forever"}</div>
        <div class="brand-block">
          <div class="auth-logo">EMBER</div>
          <div class="auth-copy">${isLogin
            ? "The warm little corner of the internet where your people actually show up."
            : "No ads. No infinite scroll traps. Just the handful of people you actually like."}</div>
        </div>
        <div class="auth-footer">&copy; 2026 - Made for humans</div>
        <div class="ring ${kind}" aria-hidden="true"></div>
      </div>
      <div class="auth-form-wrap">
        ${isLogin ? loginForm() : signupForm()}
      </div>
    </section>
  `;
}

function loginForm() {
  return `
    <form class="auth-form" data-action="login">
      <div class="section-kicker">// Log in</div>
      <h1>Welcome back.</h1>
      <p class="lede">Pick up right where you left off.</p>
      <label class="field">
        <span>Email</span>
        <input class="input" name="loginEmail" type="email" autocomplete="email" placeholder="you@email.com" value="${escapeHtml(state.loginEmail)}">
      </label>
      <label class="field">
        <span>Password</span>
        <input class="input" name="loginPass" type="password" autocomplete="current-password" placeholder="Password" value="${escapeHtml(state.loginPass)}">
      </label>
      ${state.loginError ? `<div class="error">! ${escapeHtml(state.loginError)}</div>` : ""}
      <button class="btn btn-primary btn-wide" type="submit">Log in &rarr;</button>
      <div class="form-note">New to Ember? <a href="#" data-action="go-signup">Create an account</a></div>
      <div class="fine-print">Demo - any email + password works</div>
    </form>
  `;
}

function signupForm() {
  return `
    <form class="auth-form" data-action="signup">
      <div class="section-kicker">// Create account</div>
      <h1>Get started.</h1>
      <p class="lede">Takes about twenty seconds.</p>
      <label class="field">
        <span>Name</span>
        <input class="input" name="suName" type="text" autocomplete="name" placeholder="Your name" value="${escapeHtml(state.suName)}">
      </label>
      <label class="field">
        <span>Email</span>
        <input class="input" name="suEmail" type="email" autocomplete="email" placeholder="you@email.com" value="${escapeHtml(state.suEmail)}">
      </label>
      <label class="field">
        <span>Password</span>
        <input class="input" name="suPass" type="password" autocomplete="new-password" placeholder="Make it a good one" value="${escapeHtml(state.suPass)}">
      </label>
      ${state.suError ? `<div class="error">! ${escapeHtml(state.suError)}</div>` : ""}
      <button class="btn btn-primary btn-wide" type="submit">Create account &rarr;</button>
      <div class="form-note">Already have one? <a href="#" data-action="go-login">Log in</a></div>
    </form>
  `;
}

function signedOutScreen() {
  return `
    <section class="screen signed-out">
      <div class="signed-out-card">
        <div class="section-kicker">// Signed off</div>
        <div class="mark">E</div>
        <h1>You're logged out.</h1>
        <p class="lede">Your feed will be right here when you get back. Nothing rushing you.</p>
        <button class="btn btn-primary" data-action="go-login">Log back in &rarr;</button>
        <div class="form-note">or <a href="#" data-action="go-signup">create a new account</a></div>
      </div>
    </section>
  `;
}

function appScreen() {
  const user = getCurrentUser();
  return `
    <section class="screen">
      <header class="topbar">
        <div class="topbar-inner">
          <div class="app-logo">EMBER</div>
          <label class="search">
            <span>&#8981;</span>
            <input name="search" type="search" placeholder="Search posts and people" value="${escapeHtml(state.search)}">
          </label>
          <div class="spacer"></div>
          <button class="btn btn-primary btn-pill" data-action="tab-compose">+ <span>Post</span></button>
          ${avatar(user.name, user.color, "sm", true, "data-action=\"tab-profile\" aria-label=\"Open profile\"")}
        </div>
      </header>
      ${mobileNav()}
      <div class="app-shell">
        ${leftNav()}
        <section class="main-feed">
          ${state.tab === "feed" ? feedView() : ""}
          ${state.tab === "compose" ? composeView() : ""}
          ${state.tab === "profile" ? profileView() : ""}
        </section>
        ${rightRail()}
      </div>
    </section>
  `;
}

function navButton(tab, label) {
  const active = state.tab === tab ? " active" : "";
  return `
    <button class="nav-btn${active}" data-action="tab-${tab}">
      <span class="dot"></span>
      ${label}
    </button>
  `;
}

function leftNav() {
  const user = getCurrentUser();
  return `
    <aside class="left-nav">
      ${navButton("feed", "FEED")}
      ${navButton("compose", "COMPOSE")}
      ${navButton("profile", "PROFILE")}
      <div class="rule"></div>
      <div class="mini-profile">
        ${avatar(user.name, user.color, "sm")}
        <div>
          <div class="name">${escapeHtml(user.name)}</div>
          <div class="handle">${escapeHtml(user.handle)}</div>
        </div>
      </div>
      <button class="nav-btn btn-logout" data-action="logout">&#9211; LOG OUT</button>
    </aside>
  `;
}

function mobileNav() {
  return `
    <nav class="mobile-nav">
      ${navButton("feed", "FEED")}
      ${navButton("compose", "COMPOSE")}
      ${navButton("profile", "PROFILE")}
    </nav>
  `;
}

function filteredPosts() {
  const q = state.search.trim().toLowerCase();
  if (!q) return state.posts;
  return state.posts.filter((post) => {
    return post.text.toLowerCase().includes(q)
      || post.author.toLowerCase().includes(q)
      || post.handle.toLowerCase().includes(q);
  });
}

function feedView() {
  const user = getCurrentUser();
  const posts = filteredPosts();
  return `
    <div class="card composer">
      ${avatar(user.name, user.color, "md")}
      <form class="composer-form" data-action="publish-inline">
        <textarea name="draft" rows="2" placeholder="What's on your mind?">${escapeHtml(state.draft)}</textarea>
        <div class="composer-actions">
          <span class="hint">Posts to ${escapeHtml(user.handle)}</span>
          <button class="btn btn-primary btn-pill" type="submit">Share</button>
        </div>
      </form>
    </div>
    ${posts.length ? posts.map(postCard).join("") : emptySearch()}
  `;
}

function emptySearch() {
  return `
    <div class="card empty">
      <div class="empty-title">No posts found.</div>
      <div class="empty-copy">Try a different search or clear the search box.</div>
    </div>
  `;
}

function postCard(post) {
  const liked = post.liked ? " liked" : "";
  const media = post.image ? `
    <div class="media-art media-${post.image}">
      <span>${post.image === "sunset" ? "Sunset from the roof" : "Fresh sourdough loaf"}</span>
    </div>
  ` : "";

  return `
    <article class="card post">
      <div class="post-head">
        ${avatar(post.author, post.color, "md")}
        <div>
          <div class="post-author">${escapeHtml(post.author)}</div>
          <div class="post-meta">${escapeHtml(post.handle)} - ${escapeHtml(post.time)}</div>
        </div>
      </div>
      <div class="post-text">${escapeHtml(post.text)}</div>
      ${media}
      <div class="post-actions">
        <button class="action-btn${liked}" data-action="like" data-id="${escapeHtml(post.id)}">
          <span>${post.liked ? "&#9829;" : "&#9825;"}</span> ${post.likes}
        </button>
        <div class="action-btn" aria-label="${post.comments} comments">&#9675; ${post.comments}</div>
        <div class="share">SHARE</div>
      </div>
    </article>
  `;
}

function composeView() {
  const user = getCurrentUser();
  return `
    <form class="card compose-card" data-action="publish-compose">
      <div class="section-kicker">// New post</div>
      <div class="compose-grid">
        ${avatar(user.name, user.color, "md")}
        <div class="composer-form">
          <div class="post-author">${escapeHtml(user.name)}</div>
          <div class="post-meta">${escapeHtml(user.handle)}</div>
          <textarea class="textarea" name="draft" rows="6" placeholder="Say something worth showing up for...">${escapeHtml(state.draft)}</textarea>
          <div class="compose-actions">
            <button class="btn btn-ghost btn-pill" type="button" data-action="tab-feed">Cancel</button>
            <button class="btn btn-primary btn-pill" type="submit">Publish &rarr;</button>
          </div>
        </div>
      </div>
    </form>
  `;
}

function profileView() {
  const user = getCurrentUser();
  const myPosts = state.posts.filter((post) => post.handle === user.handle);
  return `
    <div class="card profile-card">
      <div class="profile-cover"></div>
      <div class="profile-body">
        ${avatar(user.name, user.color, "lg")}
        <div class="profile-name">${escapeHtml(user.name)}</div>
        <div class="handle">${escapeHtml(user.handle)}</div>
        <div class="stats">
          <div><strong>${myPosts.length}</strong> <span>POSTS</span></div>
          <div><strong>184</strong> <span>FRIENDS</span></div>
          <div><strong>92</strong> <span>FOLLOWING</span></div>
        </div>
      </div>
    </div>
    <div class="rail-title">// Your posts</div>
    ${myPosts.length ? myPosts.map(postCard).join("") : `
      <div class="card empty">
        <div class="empty-title">Nothing here yet.</div>
        <div class="empty-copy">Your posts will live here. Start with a hello.</div>
        <button class="btn btn-primary btn-pill" data-action="tab-compose">Write your first post &rarr;</button>
      </div>
    `}
  `;
}

function rightRail() {
  return `
    <aside class="right-rail">
      <div class="card rail-card">
        <div class="rail-title">People you may know</div>
        ${state.people.map(personRow).join("")}
      </div>
      <div class="callout">
        <div class="rail-title">// Today on Ember</div>
        <p>Quieter feeds, warmer people. That's the whole pitch.</p>
      </div>
      <div class="copyright">EMBER &copy; 2026</div>
    </aside>
  `;
}

function personRow(person) {
  return `
    <div class="person-row">
      ${avatar(person.name, person.color, "sm")}
      <div class="person-info">
        <div class="name">${escapeHtml(person.name)}</div>
        <div class="handle">${escapeHtml(person.handle)}</div>
      </div>
      <button class="follow ${person.following ? "btn-ghost" : "btn-dark"}" data-action="follow" data-handle="${escapeHtml(person.handle)}">
        ${person.following ? "FOLLOWING" : "FOLLOW"}
      </button>
    </div>
  `;
}

function doLogin(form) {
  const data = new FormData(form);
  const email = String(data.get("loginEmail") || "").trim();
  const pass = String(data.get("loginPass") || "").trim();
  if (!email || !pass) {
    setState({ loginEmail: email, loginPass: pass, loginError: "Enter your email and password to continue." });
    return;
  }
  const base = (email.split("@")[0] || "you").replace(/[^a-z0-9]/gi, "") || "you";
  const name = base.charAt(0).toUpperCase() + base.slice(1);
  setState({
    user: { name, handle: `@${base.toLowerCase()}`, color: "#c4562f" },
    screen: "app",
    tab: "feed",
    loginEmail: email,
    loginPass: "",
    loginError: ""
  });
}

function doSignup(form) {
  const data = new FormData(form);
  const name = String(data.get("suName") || "").trim();
  const email = String(data.get("suEmail") || "").trim();
  const pass = String(data.get("suPass") || "").trim();
  if (!name || !email || !pass) {
    setState({ suName: name, suEmail: email, suPass: pass, suError: "Fill in all three fields to continue." });
    return;
  }
  const handle = `@${name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "you"}`;
  setState({
    user: { name, handle, color: "#6b8e5a" },
    screen: "app",
    tab: "feed",
    suName: name,
    suEmail: email,
    suPass: "",
    suError: ""
  });
}

function publish(form) {
  const data = new FormData(form);
  const text = String(data.get("draft") || "").trim();
  state.draft = text;
  if (!text) {
    render();
    return;
  }
  const user = getCurrentUser();
  const post = {
    id: `p${Date.now()}`,
    author: user.name,
    handle: user.handle,
    color: user.color,
    time: "now",
    text,
    likes: 0,
    liked: false,
    comments: 0,
    image: null
  };
  setState({ posts: [post, ...state.posts], draft: "", tab: "feed" });
}

function handleSubmit(event) {
  const form = event.target.closest("form");
  if (!form) return;
  const action = form.dataset.action;
  if (!action) return;
  event.preventDefault();

  if (action === "login") doLogin(form);
  if (action === "signup") doSignup(form);
  if (action === "publish-inline" || action === "publish-compose") publish(form);
}

function handleInput(event) {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLTextAreaElement)) return;

  if (target.name && target.name in state) {
    state[target.name] = target.value;
  }
}

function handleClick(event) {
  const trigger = event.target.closest("[data-action]");
  if (!trigger) return;

  const action = trigger.dataset.action;
  if (trigger.tagName === "A" || trigger.tagName === "BUTTON") {
    event.preventDefault();
  }

  if (action === "go-signup") setState({ screen: "signup" });
  if (action === "go-login") setState({ screen: "login" });
  if (action === "logout") setState({ screen: "loggedout", user: null, search: "", tab: "feed" });
  if (action === "tab-feed") setState({ tab: "feed" });
  if (action === "tab-compose") setState({ tab: "compose" });
  if (action === "tab-profile") setState({ tab: "profile" });
  if (action === "like") {
    const id = trigger.dataset.id;
    const posts = state.posts.map((post) => {
      if (post.id !== id) return post;
      const liked = !post.liked;
      return { ...post, liked, likes: post.likes + (liked ? 1 : -1) };
    });
    setState({ posts });
  }
  if (action === "follow") {
    const handle = trigger.dataset.handle;
    const people = state.people.map((person) => {
      return person.handle === handle ? { ...person, following: !person.following } : person;
    });
    setState({ people });
  }
}

function render() {
  if (state.screen === "login") app.innerHTML = authScreen("login");
  if (state.screen === "signup") app.innerHTML = authScreen("signup");
  if (state.screen === "loggedout") app.innerHTML = signedOutScreen();
  if (state.screen === "app") app.innerHTML = appScreen();
}

app.addEventListener("submit", handleSubmit);
app.addEventListener("input", handleInput);
app.addEventListener("click", handleClick);

render();
