
const videos = [
  {
    id: 1,
    title: "Amazing Nature Views - Beautiful World",
    channel: "Nature World",
    category: "Trending",
    views: "1.2M views",
    time: "2 days ago",
    duration: "12:45",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
    description: "Explore beautiful nature and amazing landscapes."
  },
  {
    id: 2,
    title: "Best Music Mix - Relaxing Music",
    channel: "Music Studio",
    category: "Music",
    views: "850K views",
    time: "1 day ago",
    duration: "25:10",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=700",
    description: "Enjoy relaxing music."
  },
  {
    id: 3,
    title: "Epic Gaming Moments You Must See",
    channel: "Gaming Zone",
    category: "Gaming",
    views: "500K views",
    time: "5 days ago",
    duration: "18:32",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700",
    description: "Amazing gaming moments."
  },
  {
    id: 4,
    title: "Learn Coding From Zero to Hero",
    channel: "Code Academy",
    category: "Education",
    views: "320K views",
    time: "3 days ago",
    duration: "32:15",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700",
    description: "Learn programming and coding."
  },
  {
    id: 5,
    title: "Latest Technology and Future Gadgets",
    channel: "Tech World",
    category: "Tech",
    views: "720K views",
    time: "4 days ago",
    duration: "14:20",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700",
    description: "Discover new technology."
  },
  {
    id: 6,
    title: "Beautiful Travel Destinations",
    channel: "Travel Diaries",
    category: "Entertainment",
    views: "950K views",
    time: "6 days ago",
    duration: "10:45",
    image: "https://images.unsplash.com/photo-1500530851077-7f1c9f6c8a4d?w=700",
    description: "Explore beautiful places."
  },
  {
    id: 7,
    title: "Creative Digital Art and Design",
    channel: "Creative Studio",
    category: "Education",
    views: "210K views",
    time: "1 week ago",
    duration: "09:30",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=700",
    description: "Discover creative art and design."
  },
  {
    id: 8,
    title: "Amazing Space and Universe",
    channel: "Science Hub",
    category: "Trending",
    views: "1.5M views",
    time: "2 days ago",
    duration: "20:15",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=700",
    description: "Explore the universe."
  },
  {
    id: 9,
    title: "Beautiful Cinematic Video",
    channel: "Film Makers",
    category: "Entertainment",
    views: "430K views",
    time: "3 days ago",
    duration: "08:20",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=700",
    description: "Enjoy cinematic visuals."
  }
];

const grid = document.getElementById("videoGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

let currentCategory = "All";
let currentSearch = "";

let likedVideos = JSON.parse(
  localStorage.getItem("mytube_likes") || "[]"
);

let savedVideos = JSON.parse(
  localStorage.getItem("mytube_saved") || "[]"
);

let history = JSON.parse(
  localStorage.getItem("mytube_history") || "[]"
);

function renderVideos() {
  const filtered = videos.filter(video => {
    let categoryMatch =
      currentCategory === "All" ||
      currentCategory === "Trending" &&
      video.category === "Trending" ||
      video.category === currentCategory;

    if (currentCategory === "Saved") {
      categoryMatch = savedVideos.includes(video.id);
    }

    if (currentCategory === "History") {
      categoryMatch = history.includes(video.id);
    }

    const searchText =
      (video.title + " " + video.channel + " " + video.category).toLowerCase();

    return categoryMatch &&
      searchText.includes(currentSearch.toLowerCase());
  });

  grid.innerHTML = "";
  emptyState.hidden = filtered.length > 0;

  filtered.forEach((video, index) => {
    const liked = likedVideos.includes(video.id);
    const saved = savedVideos.includes(video.id);

    const card = document.createElement("article");
    card.className = "video-card";
    card.style.animationDelay = `${index * 60}ms`;

    card.innerHTML = `
      <div class="thumbnail" data-play="${video.id}">
        <img src="${video.image}" alt="${video.title}" loading="lazy">
        <div class="play-overlay">
          <div class="play-icon">▶</div>
        </div>
        <span class="duration">${video.duration}</span>
      </div>

      <div class="video-info">
        <div class="channel-avatar">
          ${video.channel.charAt(0)}
        </div>

        <div class="video-details">
          <h3 data-play="${video.id}">${video.title}</h3>
          <p>${video.channel}</p>
          <p>${video.views} · ${video.time}</p>

          <div class="card-actions">
            <button class="${liked ? "liked" : ""}" data-like="${video.id}">
              ${liked ? "♥ Liked" : "♡ Like"}
            </button>

            <button data-save="${video.id}">
              ${saved ? "✓ Saved" : "＋ Save"}
            </button>

            <button data-share="${video.id}">↗ Share</button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  document.getElementById("sectionTitle").textContent =
    currentCategory === "All" ? "Recommended for you" :
    currentCategory === "Saved" ? "Saved Videos" :
    currentCategory === "History" ? "Watch History" :
    currentCategory + " Videos";
}

// Category
function selectCategory(category) {
  currentCategory = category;
  currentSearch = "";
  searchInput.value = "";

  document.querySelectorAll(".category").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  document.querySelectorAll(".side-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  renderVideos();
}

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.category);
  });
});

// Search
function searchVideos() {
  currentSearch = searchInput.value.trim();
  renderVideos();
}

searchInput.addEventListener("input", searchVideos);
document.getElementById("searchBtn").addEventListener("click", searchVideos);

// Video Player
const videoModal = document.getElementById("videoModal");
const videoPlayer = document.getElementById("videoPlayer");

function playVideo(id) {
  const video = videos.find(v => v.id === id);
  if (!video) return;

  document.getElementById("playerTitle").textContent = video.title;
  document.getElementById("playerChannel").textContent =
    video.channel + " · " + video.views;

  document.getElementById("playerDescription").textContent =
    video.description;

  history = [id, ...history.filter(item => item !== id)].slice(0, 50);

  localStorage.setItem("mytube_history", JSON.stringify(history));

  videoModal.classList.add("show");

  videoPlayer.src =
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

  videoPlayer.play().catch(() => {
    showToast("Press Play to start video");
  });
}

grid.addEventListener("click", event => {
  const play = event.target.closest("[data-play]");
  const like = event.target.closest("[data-like]");
  const save = event.target.closest("[data-save]");
  const share = event.target.closest("[data-share]");

  if (play) playVideo(Number(play.dataset.play));

  if (like) {
    const id = Number(like.dataset.like);

    likedVideos = likedVideos.includes(id)
      ? likedVideos.filter(item => item !== id)
      : [...likedVideos, id];

    localStorage.setItem("mytube_likes", JSON.stringify(likedVideos));
    renderVideos();
  }

  if (save) {
    const id = Number(save.dataset.save);

    savedVideos = savedVideos.includes(id)
      ? savedVideos.filter(item => item !== id)
      : [...savedVideos, id];

    localStorage.setItem("mytube_saved", JSON.stringify(savedVideos));
    renderVideos();

    showToast("Saved videos updated!");
  }

  if (share) {
    const id = Number(share.dataset.share);
    const video = videos.find(v => v.id === id);

    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: "Watch this video on MyTube!"
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(video.title)
        .then(() => showToast("Copied!"))
        .catch(() => showToast("Sharing unavailable"));
    } else {
      showToast("Sharing unavailable");
    }
  }
});

// Close Player
function closePlayer() {
  videoPlayer.pause();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  videoModal.classList.remove("show");
}

document.getElementById("closePlayer")
  .addEventListener("click", closePlayer);

videoModal.addEventListener("click", event => {
  if (event.target === videoModal) closePlayer();
});

// Upload Demo
const uploadModal = document.getElementById("uploadModal");

document.getElementById("uploadBtn").addEventListener("click", () => {
  uploadModal.classList.add("show");
});

document.getElementById("closeUpload").addEventListener("click", () => {
  uploadModal.classList.remove("show");
});

document.getElementById("demoUpload").addEventListener("click", () => {
  const title = document.getElementById("uploadTitle").value.trim();
  const url = document.getElementById("uploadUrl").value.trim();
  const message = document.getElementById("uploadMessage");

  if (!title || !url) {
    message.textContent = "Please enter title and video URL.";
    return;
  }

  try {
    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Invalid URL");
    }
  } catch {
    message.textContent = "Please enter a valid video URL.";
    return;
  }

  message.textContent =
    "Demo only: Firebase publishing will be added later.";

  showToast("Upload preview checked!");
});

// Theme
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");

  const light = document.body.classList.contains("light");

  localStorage.setItem("mytube_theme", light ? "light" : "dark");

  document.getElementById("themeBtn").textContent =
    light ? "☾" : "☀";
});

if (localStorage.getItem("mytube_theme") === "light") {
  document.body.classList.add("light");
  document.getElementById("themeBtn").textContent = "☾";
}

// History
document.getElementById("historyBtn").addEventListener("click", () => {
  selectCategory("History");
});

// Saved Videos
document.getElementById("savedBtn").addEventListener("click", () => {
  selectCategory("Saved");
});

// Home
document.getElementById("homeBtn").addEventListener("click", () => {
  selectCategory("All");
});

// Toast
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Start Website
renderVideos();
        
