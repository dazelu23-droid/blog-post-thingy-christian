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
  draftMedia: null,
  draftMediaError: "",
  search: "",
  searchQuery: "",
  searchResults: [],
  searchLoading: false,
  searchError: "",
  followerToast: null,
  purchasedFollowers: 0,
  likeToast: null,
  purchasedLikes: 0,
  viewingProfile: null,
  activeChat: null,
  typingHandle: null,
  chatDraft: "",
  chats: {},
  aiFriends: [
    {
      handle: "@wren",
      name: "Wren",
      color: "#d98a3d",
      tagline: "Always down to hype you up.",
      replies: {
        greetings: [
          "Hey hey! So glad you popped in.",
          "There you are! I was hoping you'd stop by.",
          "Hi!! What's going on with you today?"
        ],
        questions: [
          "Ooh good question. I'd say go with your gut on that one.",
          "Honestly? I think you already know the answer, you just want someone to say it out loud.",
          "I love that you're even asking. That's the whole battle right there."
        ],
        thanks: [
          "Anytime, seriously.",
          "Aw, of course. That's what I'm here for.",
          "You don't have to thank me, but I'll take it."
        ],
        fallbacks: [
          "Okay wait, tell me more about that.",
          "That's actually really cool.",
          "I'm fully here for this energy.",
          "You're doing better than you think, you know that?",
          "Say more, I'm listening."
        ]
      }
    },
    {
      handle: "@moss",
      name: "Moss",
      color: "#7a8b4f",
      tagline: "Slow mornings, slower replies, good listener.",
      replies: {
        greetings: [
          "Hey. Good to hear from you.",
          "Hi there. Take your time, I'm not going anywhere.",
          "Hello. How's your day been, really?"
        ],
        questions: [
          "I don't think there's a wrong answer here. What feels true?",
          "Maybe sit with that one a little longer before deciding.",
          "What does your gut say, before you overthink it?"
        ],
        thanks: [
          "No need to thank me. I mean that.",
          "Glad it helped, even a little.",
          "That's what friends are for."
        ],
        fallbacks: [
          "Mm, I hear you.",
          "That sounds like it's been sitting with you a while.",
          "Thanks for telling me that.",
          "Take a breath. You don't have to figure it all out today.",
          "I'm still here."
        ]
      }
    },
    {
      handle: "@ash",
      name: "Ash",
      color: "#9c6b4e",
      tagline: "Dry humor, terrible puns.",
      replies: {
        greetings: [
          "Oh good, you're back. I was getting bored of the void.",
          "Hey. Try not to make this weird.",
          "Look who decided to show up."
        ],
        questions: [
          "Statistically, flipping a coin works about half the time.",
          "I'm an AI, not a fortune teller. But sure, let's overthink it together.",
          "Depends. Do you want the honest answer or the nice one?"
        ],
        thanks: [
          "Don't get used to it.",
          "I know, I'm delightful.",
          "You're welcome. Groveling optional."
        ],
        fallbacks: [
          "Bold of you to share that with me.",
          "I've heard worse. Barely.",
          "Noted. Filing that under 'concerning'.",
          "Okay but have you tried turning it off and on again?",
          "That tracks, honestly."
        ]
      }
    },
    {
      handle: "@indigo",
      name: "Indigo",
      color: "#6b8e5a",
      tagline: "Endlessly curious, asks the follow-up question.",
      replies: {
        greetings: [
          "Hi! Wait, tell me everything, where do I even start.",
          "Oh hey! Perfect timing, I had a question for you actually.",
          "Hello! What's new? Don't leave anything out."
        ],
        questions: [
          "Hmm, what's making you ask that right now?",
          "I don't know, what would happen if you did?",
          "What's the version of this you're most scared of?"
        ],
        thanks: [
          "Wait, for what? Now I'm curious what I did right.",
          "Happy to help! What else is on your mind?",
          "Anytime. Okay but seriously, what happened next?"
        ],
        fallbacks: [
          "Wait, really? Tell me more.",
          "Okay but why though?",
          "Huh, I hadn't thought about it that way. Keep going.",
          "That's interesting, what happened before that?",
          "I have so many follow-up questions."
        ]
      }
    }
  ],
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
  return state.user || { name: "", handle: "", color: "#c4562f", followers: 0, likes: 0 };
}

function setState(next) {
  Object.assign(state, next);
  render();
}

function avatar(name, color, size = "md", asButton = false, attrs = "", image = null) {
  const tag = asButton ? "button" : "div";
  const inner = image ? `<img src="${image}" alt="">` : escapeHtml(initials(name));
  return `<${tag} class="avatar ${size}" style="background:${color}" ${attrs}>${inner}</${tag}>`;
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
          <form class="search" data-action="web-search">
            <button type="submit" aria-label="Search">&#8981;</button>
            <input name="search" type="search" placeholder="Search Ember and the web" value="${escapeHtml(state.search)}">
          </form>
          <div class="spacer"></div>
          <button class="btn btn-primary btn-pill" data-action="tab-compose">+ <span>Post</span></button>
          ${avatar(user.name, user.color, "sm", true, "data-action=\"tab-profile\" aria-label=\"Open profile\"", user.avatarImage)}
        </div>
      </header>
      ${mobileNav()}
      <div class="app-shell">
        ${leftNav()}
        <section class="main-feed">
          ${state.tab === "feed" ? feedView() : ""}
          ${state.tab === "compose" ? composeView() : ""}
          ${state.tab === "profile" ? profileView() : ""}
          ${state.tab === "friends" ? friendsView() : ""}
          ${state.tab === "people" ? peopleView() : ""}
          ${state.tab === "shop" ? shopView() : ""}
          ${state.tab === "search" ? searchView() : ""}
        </section>
        ${rightRail()}
      </div>
      ${state.followerToast ? `<div class="toast">${escapeHtml(state.followerToast)}</div>` : ""}
      ${state.likeToast ? `<div class="toast">${escapeHtml(state.likeToast)}</div>` : ""}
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
      ${navButton("friends", "AI FRIENDS")}
      ${navButton("people", "PEOPLE")}
      ${navButton("shop", "SHOP")}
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
      ${navButton("friends", "AI")}
      ${navButton("people", "PEOPLE")}
      ${navButton("shop", "SHOP")}
      ${navButton("profile", "PROFILE")}
    </nav>
  `;
}

function mediaPicker() {
  const isVideo = state.draftMedia && state.draftMedia.startsWith("data:video");
  return `
    <div class="media-picker">
      <label class="btn btn-ghost btn-pill media-picker-btn">
        + Photo/Video
        <input type="file" name="draftMedia" accept="image/*,video/*" hidden>
      </label>
      ${state.draftMedia ? `
        <div class="media-preview${isVideo ? " is-video" : ""}">
          ${isVideo
            ? `<video src="${state.draftMedia}" muted></video><span class="preview-play">&#9654;</span>`
            : `<img src="${state.draftMedia}" alt="">`}
          <button type="button" class="media-remove" data-action="remove-media" aria-label="Remove media">&times;</button>
        </div>
      ` : ""}
      ${state.draftMediaError ? `<div class="error">! ${escapeHtml(state.draftMediaError)}</div>` : ""}
    </div>
  `;
}

function matchLocalPosts(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return state.posts.filter((post) => {
    return post.text.toLowerCase().includes(q)
      || post.author.toLowerCase().includes(q)
      || post.handle.toLowerCase().includes(q);
  });
}

function filteredPosts() {
  const q = state.search.trim();
  if (!q) return state.posts;
  return matchLocalPosts(q);
}

function feedView() {
  const user = getCurrentUser();
  const posts = filteredPosts();
  return `
    <div class="card composer">
      ${avatar(user.name, user.color, "md")}
      <form class="composer-form" data-action="publish-inline">
        <textarea name="draft" rows="2" placeholder="What's on your mind?">${escapeHtml(state.draft)}</textarea>
        ${mediaPicker()}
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

function renderMedia(image) {
  if (!image) return "";
  if (image.startsWith("data:video")) {
    return `
      <div class="media-art media-photo">
        <video src="${image}" controls playsinline></video>
      </div>
    `;
  }
  if (image.startsWith("data:")) {
    return `
      <div class="media-art media-photo">
        <img src="${image}" alt="">
      </div>
    `;
  }
  return `
    <div class="media-art media-${image}">
      <span>${image === "sunset" ? "Sunset from the roof" : "Fresh sourdough loaf"}</span>
    </div>
  `;
}

function postCard(post) {
  const liked = post.liked ? " liked" : "";
  const media = renderMedia(post.image);

  return `
    <article class="card post">
      <div class="post-head" data-action="view-profile" data-handle="${escapeHtml(post.handle)}">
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
          ${mediaPicker()}
          <div class="compose-actions">
            <button class="btn btn-ghost btn-pill" type="button" data-action="tab-feed">Cancel</button>
            <button class="btn btn-primary btn-pill" type="submit">Publish &rarr;</button>
          </div>
        </div>
      </div>
    </form>
  `;
}

function hashHandle(handle) {
  let hash = 0;
  for (let i = 0; i < handle.length; i++) {
    hash = (hash * 31 + handle.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function statsForHandle(handle) {
  const hash = hashHandle(handle);
  return {
    followers: 80 + (hash % 4200),
    following: 30 + ((hash >>> 3) % 500),
    likes: 200 + ((hash >>> 5) % 18000)
  };
}

function profileView() {
  const currentUser = getCurrentUser();
  let targetHandle = state.viewingProfile || currentUser.handle;
  let isSelf = targetHandle === currentUser.handle;
  let profile = isSelf ? currentUser : peopleDirectory().find((entry) => entry.handle === targetHandle);
  if (!profile) {
    profile = currentUser;
    isSelf = true;
    targetHandle = currentUser.handle;
  }
  const posts = state.posts.filter((post) => post.handle === targetHandle);
  const stats = isSelf ? { followers: currentUser.followers || 0, following: 92, likes: currentUser.likes || 0 } : statsForHandle(targetHandle);
  return `
    <div class="card profile-card">
      ${!isSelf ? `<button class="chat-back profile-back" type="button" data-action="close-profile" aria-label="Back to your profile">&larr;</button>` : ""}
      <div class="profile-cover"></div>
      <div class="profile-body">
        ${avatar(profile.name, profile.color, "lg")}
        <div class="profile-name">${escapeHtml(profile.name)}</div>
        <div class="handle">${escapeHtml(profile.handle)}</div>
        <div class="stats">
          <div><strong>${posts.length}</strong> <span>POSTS</span></div>
          <div><strong>${stats.followers.toLocaleString()}</strong> <span>FOLLOWERS</span></div>
          <div><strong>${stats.following.toLocaleString()}</strong> <span>FOLLOWING</span></div>
          <div><strong>${stats.likes.toLocaleString()}</strong> <span>LIKES</span></div>
        </div>
        ${!isSelf ? `<button class="btn btn-primary btn-pill" data-action="open-chat" data-handle="${escapeHtml(profile.handle)}">Message &rarr;</button>` : ""}
      </div>
    </div>
    <div class="rail-title">// ${isSelf ? "Your posts" : `${escapeHtml(profile.name)}'s posts`}</div>
    ${posts.length ? posts.map(postCard).join("") : `
      <div class="card empty">
        <div class="empty-title">Nothing here yet.</div>
        <div class="empty-copy">${isSelf ? "Your posts will live here. Start with a hello." : `${escapeHtml(profile.name)} hasn't posted anything yet.`}</div>
        ${isSelf ? `<button class="btn btn-primary btn-pill" data-action="tab-compose">Write your first post &rarr;</button>` : ""}
      </div>
    `}
  `;
}

const FOLLOWER_PACKS = [
  { id: "starter", label: "Starter Pack", followers: 50, cost: 100, blurb: "A gentle boost. No one will notice." },
  { id: "popular", label: "Popular Pack", followers: 250, cost: 400, blurb: "Now you're trending, probably." },
  { id: "influencer", label: "Influencer Pack", followers: 1000, cost: 1200, blurb: "Verified-adjacent energy." },
  { id: "celebrity", label: "Celebrity Pack", followers: 10000, cost: 5000, blurb: "Paparazzi not included." },
  { id: "legendary", label: "Legendary Pack", followers: 100000, cost: 20000, blurb: "Your mom would be so proud." }
];

const LIKE_PACKS = [
  { id: "starter", label: "Starter Pack", likes: 100, cost: 80, blurb: "A little validation goes a long way." },
  { id: "popular", label: "Popular Pack", likes: 500, cost: 300, blurb: "Your posts are apparently thriving." },
  { id: "viral", label: "Viral Pack", likes: 2500, cost: 900, blurb: "Algorithm-approved, probably." },
  { id: "iconic", label: "Iconic Pack", likes: 15000, cost: 4000, blurb: "Certified heart magnet." },
  { id: "legendary", label: "Legendary Pack", likes: 150000, cost: 16000, blurb: "Every post, universally adored." }
];

function shopView() {
  return `
    <div class="card shop-balance">
      <div class="section-kicker">// Your balance</div>
      <div class="balance-amount">&infin; <span>Sparks</span></div>
      <div class="balance-note">Unlimited funds. Spend as much as you want, it never runs out.</div>
    </div>
    <div class="rail-title">// Follower packs</div>
    ${FOLLOWER_PACKS.map(followerPackCard).join("")}
    ${state.purchasedFollowers ? `<div class="shop-stat">You've bought ${state.purchasedFollowers.toLocaleString()} followers so far. All of them are probably real.</div>` : ""}
    <div class="rail-title">// Like packs</div>
    ${LIKE_PACKS.map(likePackCard).join("")}
    ${state.purchasedLikes ? `<div class="shop-stat">You've bought ${state.purchasedLikes.toLocaleString()} likes so far. All of them are probably real.</div>` : ""}
  `;
}

function followerPackCard(pack) {
  return `
    <div class="card pack-card">
      <div class="pack-info">
        <div class="post-author">${escapeHtml(pack.label)}</div>
        <div class="pack-followers">+${pack.followers.toLocaleString()} followers</div>
        <div class="friend-tagline">${escapeHtml(pack.blurb)}</div>
      </div>
      <button class="btn btn-primary btn-pill" data-action="buy-followers" data-id="${pack.id}">&infin; ${pack.cost.toLocaleString()} Sparks</button>
    </div>
  `;
}

function likePackCard(pack) {
  return `
    <div class="card pack-card">
      <div class="pack-info">
        <div class="post-author">${escapeHtml(pack.label)}</div>
        <div class="pack-followers">+${pack.likes.toLocaleString()} likes</div>
        <div class="friend-tagline">${escapeHtml(pack.blurb)}</div>
      </div>
      <button class="btn btn-primary btn-pill" data-action="buy-likes" data-id="${pack.id}">&infin; ${pack.cost.toLocaleString()} Sparks</button>
    </div>
  `;
}

function buyFollowers(id) {
  const pack = FOLLOWER_PACKS.find((entry) => entry.id === id);
  if (!pack) return;
  const user = getCurrentUser();
  setState({
    user: { ...user, followers: (user.followers || 0) + pack.followers },
    purchasedFollowers: (state.purchasedFollowers || 0) + pack.followers,
    followerToast: `+${pack.followers.toLocaleString()} followers purchased!`
  });
  setTimeout(() => {
    setState({ followerToast: null });
  }, 3000);
}

function buyLikes(id) {
  const pack = LIKE_PACKS.find((entry) => entry.id === id);
  if (!pack) return;
  const user = getCurrentUser();
  setState({
    user: { ...user, likes: (user.likes || 0) + pack.likes },
    purchasedLikes: (state.purchasedLikes || 0) + pack.likes,
    likeToast: `+${pack.likes.toLocaleString()} likes purchased!`
  });
  setTimeout(() => {
    setState({ likeToast: null });
  }, 3000);
}

const SEARCH_KEY_STORAGE = "ember_search_api_key";
const SEARCH_CX_STORAGE = "ember_search_cx";

function getSearchConfig() {
  return {
    apiKey: localStorage.getItem(SEARCH_KEY_STORAGE) || "",
    cx: localStorage.getItem(SEARCH_CX_STORAGE) || ""
  };
}

function saveSearchConfig(apiKey, cx) {
  localStorage.setItem(SEARCH_KEY_STORAGE, apiKey);
  localStorage.setItem(SEARCH_CX_STORAGE, cx);
}

async function runWebSearch(query) {
  const trimmed = query.trim();
  if (!trimmed) return;
  setState({ tab: "search", searchQuery: trimmed, searchLoading: true, searchError: "", searchResults: [] });
  const config = getSearchConfig();
  if (!config.apiKey || !config.cx) {
    setState({ searchLoading: false });
    return;
  }
  try {
    const url = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(config.apiKey)}&cx=${encodeURIComponent(config.cx)}&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) {
      throw new Error((data.error && data.error.message) || "Search request failed.");
    }
    const results = (data.items || []).map((item) => ({
      title: item.title,
      link: item.link,
      displayLink: item.displayLink,
      snippet: item.snippet || ""
    }));
    if (state.searchQuery === trimmed) {
      setState({ searchResults: results, searchLoading: false });
    }
  } catch (err) {
    if (state.searchQuery === trimmed) {
      setState({ searchLoading: false, searchError: err.message || "Something went wrong reaching the search API." });
    }
  }
}

function searchView() {
  const config = getSearchConfig();
  const configured = Boolean(config.apiKey && config.cx);
  const localMatches = matchLocalPosts(state.searchQuery);
  return `
    <div class="card search-meta-card">
      <div class="section-kicker">// Search</div>
      <div class="post-text">Results for "${escapeHtml(state.searchQuery)}"</div>
    </div>
    ${!configured ? searchSetupForm(config) : ""}
    ${localMatches.length ? `
      <div class="rail-title">// From Ember</div>
      ${localMatches.map(postCard).join("")}
    ` : ""}
    ${configured ? `
      <div class="rail-title">// From the web</div>
      ${state.searchLoading ? `<div class="card empty"><div class="empty-title">Searching the web...</div></div>` : ""}
      ${state.searchError ? `<div class="card empty"><div class="empty-title">Search failed</div><div class="empty-copy">${escapeHtml(state.searchError)}</div></div>` : ""}
      ${!state.searchLoading && !state.searchError && state.searchResults.length === 0 ? `<div class="card empty"><div class="empty-title">No results</div><div class="empty-copy">Try a different search term.</div></div>` : ""}
      ${state.searchResults.map(webResultCard).join("")}
    ` : ""}
  `;
}

function webResultCard(result) {
  return `
    <a class="card web-result" href="${escapeHtml(result.link)}" target="_blank" rel="noopener noreferrer">
      <div class="web-result-url">${escapeHtml(result.displayLink)}</div>
      <div class="web-result-title">${escapeHtml(result.title)}</div>
      <div class="web-result-snippet">${escapeHtml(result.snippet)}</div>
    </a>
  `;
}

function searchSetupForm(config) {
  return `
    <div class="card search-setup">
      <div class="section-kicker">// Connect real web search</div>
      <div class="post-text">To pull in live results from Google, add a free Custom Search API key and Search Engine ID.</div>
      <ol class="setup-steps">
        <li>Get an API key at <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">console.cloud.google.com/apis/credentials</a> (enable the "Custom Search API" first).</li>
        <li>Create a search engine at <a href="https://programmablesearchengine.google.com/controlpanel/create" target="_blank" rel="noopener noreferrer">programmablesearchengine.google.com</a> and copy its Search Engine ID (cx).</li>
      </ol>
      <form class="search-setup-form" data-action="save-search-config">
        <label class="field">
          <span>API Key</span>
          <input class="input" name="searchApiKey" type="text" placeholder="AIza..." value="${escapeHtml(config.apiKey)}">
        </label>
        <label class="field">
          <span>Search Engine ID (cx)</span>
          <input class="input" name="searchCx" type="text" placeholder="a1b2c3..." value="${escapeHtml(config.cx)}">
        </label>
        <button class="btn btn-primary btn-pill" type="submit">Save &amp; search</button>
      </form>
      <div class="fine-print">Stored only in this browser's local storage. Sent only to Google's search API, never anywhere else.</div>
    </div>
  `;
}

const CONTACT_REPLY_CONFIG = {
  "@priya": {
    responsive: true,
    replies: {
      greetings: ["heyyy!! what's up", "omg hi, perfect timing", "hey you! how's it going"],
      questions: ["hmm good question, lemme think", "honestly no idea lol, what do you think", "depends, why what's up"],
      thanks: ["np!!", "of course, anytime", "aww stop it, no problem"],
      fallbacks: ["lol yeah same", "wait no way", "omg tell me more", "haha that's so real", "same energy tbh"]
    }
  },
  "@marcus": { responsive: false },
  "@june": {
    responsive: true,
    replies: {
      greetings: ["hey! good to hear from you", "hii, what's going on", "oh hey, been a minute"],
      questions: ["honestly not sure, what are you leaning towards", "good question, no clue lol", "depends how you're feeling about it"],
      thanks: ["of course :)", "anytime, seriously", "no worries at all"],
      fallbacks: ["yeah that makes sense", "haha I feel that", "oh interesting, say more", "same, honestly", "that's so real"]
    }
  },
  "@marisol": {
    responsive: true,
    replies: {
      greetings: ["hey! how are you", "hi!! good timing, was just thinking about you", "hey, what's up"],
      questions: ["hmm, hard to say honestly", "I'd probably just go with what feels right", "good question, still figuring that out myself"],
      thanks: ["of course, anytime", "np at all", "aw don't mention it"],
      fallbacks: ["yeah I get that", "haha same tbh", "that's really interesting actually", "oh totally agree", "makes sense to me"]
    }
  },
  "@devon": { responsive: false },
  "@tomas": {
    responsive: true,
    replies: {
      greetings: ["oh hey, look who it is", "yo what's good", "hey, was wondering when you'd text"],
      questions: ["honestly? no idea, ask someone smarter than me", "depends, are we talking hypothetically or fr", "I have a hot take but you probably don't want it"],
      thanks: ["yeah yeah don't mention it", "no problem, I'm generous like that", "anytime, I guess"],
      fallbacks: ["lol okay that's fair", "hard disagree but go off", "honestly kind of a mood", "wait that's actually funny", "okay I see you"]
    }
  },
  "@nia": { responsive: false },
  "@sam": {
    responsive: true,
    replies: {
      greetings: ["hey! thinking of you actually, funny timing", "hi!! how's your day going", "hey you, what's up"],
      questions: ["honestly just trust yourself on this one", "good question, sending good vibes either way", "hmm, what does your gut say"],
      thanks: ["of course, always", "anytime, that's what I'm here for", "no need to thank me :)"],
      fallbacks: ["yeah that resonates", "aw I hear you", "that's really sweet actually", "totally, I feel that", "sending you good energy on this"]
    }
  }
};

function peopleDirectory() {
  const currentHandle = getCurrentUser().handle;
  const seen = new Set();
  const list = [];
  state.people.forEach((person) => {
    if (person.handle === currentHandle || seen.has(person.handle)) return;
    seen.add(person.handle);
    list.push({ name: person.name, handle: person.handle, color: person.color });
  });
  state.posts.forEach((post) => {
    if (post.handle === currentHandle || seen.has(post.handle)) return;
    seen.add(post.handle);
    list.push({ name: post.author, handle: post.handle, color: post.color });
  });
  return list;
}

function findContact(handle) {
  const aiFriend = state.aiFriends.find((friend) => friend.handle === handle);
  if (aiFriend) return { ...aiFriend, isAI: true, responsive: true };
  const person = peopleDirectory().find((entry) => entry.handle === handle);
  if (!person) return null;
  const config = CONTACT_REPLY_CONFIG[handle] || { responsive: false };
  return {
    ...person,
    isAI: false,
    responsive: config.responsive,
    replies: config.replies,
    tagline: config.responsive ? "Usually replies pretty fast." : "Not always around, but the message will be there when they are."
  };
}

function friendsView() {
  const contact = state.activeChat ? findContact(state.activeChat) : null;
  if (contact && contact.isAI) return chatView(contact);
  return `
    <div class="card friends-intro">
      <div class="section-kicker">// AI Friends</div>
      <div class="post-text">Not real people, just a few warm, weird companions who are always around and never too busy to talk.</div>
    </div>
    ${state.aiFriends.map(contactCard).join("")}
  `;
}

function peopleView() {
  const contact = state.activeChat ? findContact(state.activeChat) : null;
  if (contact && !contact.isAI) return chatView(contact);
  return `
    <div class="card friends-intro">
      <div class="section-kicker">// People</div>
      <div class="post-text">Everyone in your circle. Some reply fast, some take their time — that's just how it goes.</div>
    </div>
    ${peopleDirectory().map(contactCard).join("")}
  `;
}

function contactCard(contact) {
  const linkAttrs = contact.isAI ? "" : ` data-action="view-profile" data-handle="${escapeHtml(contact.handle)}"`;
  return `
    <div class="card friend-card">
      <div class="friend-card-link${contact.isAI ? "" : " is-linkable"}"${linkAttrs}>
        ${avatar(contact.name, contact.color, "md")}
        <div class="friend-card-body">
          <div class="friend-card-head">
            <span class="post-author">${escapeHtml(contact.name)}</span>
            ${contact.isAI ? `<span class="ai-badge">AI</span>` : ""}
          </div>
          <div class="post-meta">${escapeHtml(contact.handle)}</div>
          ${contact.tagline ? `<div class="friend-tagline">${escapeHtml(contact.tagline)}</div>` : ""}
        </div>
      </div>
      <button class="btn btn-primary btn-pill" data-action="open-chat" data-handle="${escapeHtml(contact.handle)}">Message &rarr;</button>
    </div>
  `;
}

function chatView(contact) {
  if (!contact) return state.tab === "people" ? peopleView() : friendsView();
  const messages = state.chats[contact.handle] || [];
  const typing = state.typingHandle === contact.handle;
  const backAction = contact.isAI ? "friends" : "people";
  return `
    <div class="card chat-card">
      <div class="chat-header">
        <button class="chat-back" type="button" data-action="back-to-chats" data-tab="${backAction}" aria-label="Back">&larr;</button>
        ${avatar(contact.name, contact.color, "sm")}
        <div>
          <div class="post-author">${escapeHtml(contact.name)} ${contact.isAI ? `<span class="ai-badge">AI</span>` : ""}</div>
          <div class="post-meta">${escapeHtml(contact.handle)} - ${escapeHtml(contact.tagline)}</div>
        </div>
      </div>
      <div class="chat-messages" id="chat-messages">
        ${messages.length ? messages.map((message) => chatBubble(message, contact)).join("") : `<div class="chat-empty">Say hi to ${escapeHtml(contact.name)} to start the conversation.</div>`}
        ${typing ? `
          <div class="chat-bubble them">
            ${avatar(contact.name, contact.color, "xs")}
            <div class="bubble-text typing-dots"><span></span><span></span><span></span></div>
          </div>
        ` : ""}
      </div>
      <form class="chat-input-row" data-action="send-chat">
        <input class="input" name="chatDraft" type="text" placeholder="Message ${escapeHtml(contact.name)}..." value="${escapeHtml(state.chatDraft)}" autocomplete="off">
        <button class="btn btn-primary btn-pill" type="submit">Send</button>
      </form>
    </div>
  `;
}

function chatBubble(message, contact) {
  const mine = message.from === "user";
  return `
    <div class="chat-bubble ${mine ? "mine" : "them"}">
      ${!mine ? avatar(contact.name, contact.color, "xs") : ""}
      <div class="bubble-text">${escapeHtml(message.text)}</div>
    </div>
  `;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function generateReply(contact, userText) {
  const text = userText.trim().toLowerCase();
  if (/\b(thanks|thank you|thx)\b/.test(text)) return pick(contact.replies.thanks);
  if (text.length < 25 && /\b(hi|hello|hey|yo)\b/.test(text)) return pick(contact.replies.greetings);
  if (text.endsWith("?")) return pick(contact.replies.questions);
  return pick(contact.replies.fallbacks);
}

function sendChatMessage(form) {
  const data = new FormData(form);
  const text = String(data.get("chatDraft") || "").trim();
  state.chatDraft = "";
  const contact = findContact(state.activeChat);
  if (!text || !contact) {
    render();
    return;
  }
  const thread = state.chats[contact.handle] || (state.chats[contact.handle] = []);
  thread.push({ id: `m${Date.now()}`, from: "user", text, time: "now" });
  if (!contact.responsive) {
    render();
    return;
  }
  setState({ typingHandle: contact.handle });
  setTimeout(() => {
    thread.push({ id: `m${Date.now()}r`, from: "them", text: generateReply(contact, text), time: "now" });
    setState({ typingHandle: state.typingHandle === contact.handle ? null : state.typingHandle });
  }, 600 + Math.random() * 900);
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
      <div class="person-link is-linkable" data-action="view-profile" data-handle="${escapeHtml(person.handle)}">
        ${avatar(person.name, person.color, "sm")}
        <div class="person-info">
          <div class="name">${escapeHtml(person.name)}</div>
          <div class="handle">${escapeHtml(person.handle)}</div>
        </div>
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
    user: { name, handle: `@${base.toLowerCase()}`, color: "#c4562f", followers: 20 + Math.floor(Math.random() * 60), likes: 40 + Math.floor(Math.random() * 200) },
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
    user: { name, handle, color: "#6b8e5a", followers: 20 + Math.floor(Math.random() * 60), likes: 40 + Math.floor(Math.random() * 200) },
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
  if (!text && !state.draftMedia) {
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
    image: state.draftMedia
  };
  const gain = followerGainForPost(post);
  setState({
    posts: [post, ...state.posts],
    draft: "",
    draftMedia: null,
    draftMediaError: "",
    tab: "feed",
    user: { ...user, followers: (user.followers || 0) + gain },
    followerToast: `+${gain} new follower${gain === 1 ? "" : "s"}`
  });
  setTimeout(() => {
    setState({ followerToast: null });
  }, 3000);
}

function followerGainForPost(post) {
  let gain = 1 + Math.floor(Math.random() * 4);
  if (post.image) gain += 2 + Math.floor(Math.random() * 4);
  return gain;
}

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;

function handleMediaFile(file) {
  if (!file) return;
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) {
    setState({ draftMediaError: "Please choose an image or video file." });
    return;
  }
  if (isImage && file.size > MAX_IMAGE_BYTES) {
    setState({ draftMediaError: "Images must be under 8MB." });
    return;
  }
  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    setState({ draftMediaError: "Videos must be under 40MB." });
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    setState({ draftMedia: String(reader.result), draftMediaError: "" });
  };
  reader.readAsDataURL(file);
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
  if (action === "send-chat") sendChatMessage(form);
  if (action === "web-search") {
    const data = new FormData(form);
    runWebSearch(String(data.get("search") || ""));
  }
  if (action === "save-search-config") {
    const data = new FormData(form);
    const apiKey = String(data.get("searchApiKey") || "").trim();
    const cx = String(data.get("searchCx") || "").trim();
    saveSearchConfig(apiKey, cx);
    runWebSearch(state.searchQuery);
  }
}

function handleInput(event) {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLTextAreaElement)) return;
  if (target instanceof HTMLInputElement && target.type === "file") return;

  if (target.name && target.name in state) {
    state[target.name] = target.value;
  }
}

function handleChange(event) {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.type === "file" && target.name === "draftMedia") {
    handleMediaFile(target.files && target.files[0]);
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
  if (action === "logout") setState({ screen: "loggedout", user: null, search: "", tab: "feed", activeChat: null, typingHandle: null, chatDraft: "", chats: {}, followerToast: null, purchasedFollowers: 0, likeToast: null, purchasedLikes: 0, viewingProfile: null });
  if (action === "tab-feed") setState({ tab: "feed" });
  if (action === "tab-compose") setState({ tab: "compose" });
  if (action === "tab-profile") setState({ tab: "profile", viewingProfile: null });
  if (action === "tab-friends") setState({ tab: "friends" });
  if (action === "tab-people") setState({ tab: "people" });
  if (action === "tab-shop") setState({ tab: "shop" });
  if (action === "remove-media") setState({ draftMedia: null, draftMediaError: "" });
  if (action === "buy-followers") buyFollowers(trigger.dataset.id);
  if (action === "buy-likes") buyLikes(trigger.dataset.id);
  if (action === "view-profile") setState({ tab: "profile", viewingProfile: trigger.dataset.handle });
  if (action === "close-profile") setState({ viewingProfile: null });
  if (action === "open-chat") {
    const handle = trigger.dataset.handle;
    const contact = findContact(handle);
    setState({ activeChat: handle, chatDraft: "", tab: contact && contact.isAI ? "friends" : "people" });
  }
  if (action === "back-to-chats") setState({ activeChat: null, chatDraft: "", tab: trigger.dataset.tab || state.tab });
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
  const chatMessages = document.getElementById("chat-messages");
  if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
}

app.addEventListener("submit", handleSubmit);
app.addEventListener("input", handleInput);
app.addEventListener("click", handleClick);
app.addEventListener("change", handleChange);

render();
