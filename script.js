// ==========================================
// APNE VIDEOS YAHAN ADD KAREIN (BINA API KE)
// ==========================================
// Aap YouTube link ya direct .mp4 link dono use kar sakte hain!
let videosData = [
    {
        id: 1,
        title: "HTML & CSS Full Course - Build Your First Website",
        channel: "CodeWithAjeet",
        views: "120K views",
        time: "2 days ago",
        category: "Coding",
        url: "https://www.youtube.com/watch?v=G3e-cpL7ofc",
        thumbnail: "https://img.youtube.com/vi/G3e-cpL7ofc/maxresdefault.jpg",
        description: "Is video mein hum step-by-step HTML aur CSS seekhenge aur apni pehli website banayenge."
    },
    {
        id: 2,
        title: "Big Buck Bunny - Sample Direct MP4 Video",
        channel: "Open Movies",
        views: "1.5M views",
        time: "1 year ago",
        category: "Trending",
        url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/800px-Big_buck_bunny_poster_big.jpg",
        description: "Yeh ek direct MP4 video hai jo bina YouTube ke seedha HTML5 video player mein chal raha hai."
    },
    {
        id: 3,
        title: "Lofi Hip Hop Radio - Beats to Relax/Code To",
        channel: "Chill Beats",
        views: "85K views",
        time: "5 hours ago",
        category: "Music",
        url: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
        thumbnail: "https://img.youtube.com/vi/jfKfPfyJRdk/maxresdefault.jpg",
        description: "Coding karte waqt sunne ke liye best relaxing lofi music."
    },
    {
        id: 4,
        title: "JavaScript Tutorial for Beginners in Hindi",
        channel: "Dev Master",
        views: "450K views",
        time: "3 weeks ago",
        category: "Coding",
        url: "https://www.youtube.com/watch?v=W6NZfCO5SIk",
        thumbnail: "https://img.youtube.com/vi/W6NZfCO5SIk/maxresdefault.jpg",
        description: "JavaScript ke basics se lekar DOM manipulation tak sab kuch ek hi video mein."
    },
    {
        id: 5,
        title: "Future of AI & Technology in 2026",
        channel: "Tech Insider",
        views: "310K views",
        time: "4 days ago",
        category: "Tech",
        url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Elephants_Dream_s5_both.jpg/800px-Elephants_Dream_s5_both.jpg",
        description: "Aane wale samay mein AI kaise hamari duniya badal raha hai."
    },
    {
        id: 6,
        title: "Epic Gaming Montage 4K 60FPS",
        channel: "ProGamerZ",
        views: "92K views",
        time: "1 week ago",
        category: "Gaming",
        url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
        description: "Best gaming highlights aur action moments."
    }
];

// LocalStorage se saved videos load karein (agar user ne add kiye hon)
const savedVideos = localStorage.getItem('mytube_videos');
if (savedVideos) {
    videosData = JSON.parse(savedVideos);
}

const videoGrid = document.getElementById('video-grid');
const playerSection = document.getElementById('player-section');
const videoContainer = document.getElementById('video-container');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// Helper: YouTube URL se Video ID nikalna
function getYouTubeId(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

// Videos ko screen par dikhana
function renderVideos(videos) {
    videoGrid.innerHTML = '';
    if (videos.length === 0) {
        videoGrid.innerHTML = '<p style="color:#aaa; grid-column: 1/-1; text-align:center; padding: 40px;">Koi video nahi mila!</p>';
        return;
    }

    videos.forEach(video => {
        const ytId = getYouTubeId(video.url);
        const thumbUrl = video.thumbnail || (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80');
        const badge = ytId ? 'YouTube' : 'MP4';

        const card = document.createElement('div');
        card.className = 'video-card';
        card.onclick = () => playVideo(video);

        card.innerHTML = `
            <div class="thumbnail-box">
                <img src="${thumbUrl}" alt="${video.title}" loading="lazy">
                <span class="badge-type">${badge}</span>
            </div>
            <div class="card-info">
                <div class="card-avatar">${video.channel.charAt(0).toUpperCase()}</div>
                <div class="card-text">
                    <h3>${video.title}</h3>
                    <p>${video.channel}</p>
                    <p>${video.views} • ${video.time}</p>
                </div>
            </div>
        `;
        videoGrid.appendChild(card);
    });
}

// Video Play Karna
function playVideo(video) {
    playerSection.classList.remove('hidden');
    const ytId = getYouTubeId(video.url);

    if (ytId) {
        videoContainer.innerHTML = `
            <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
    } else {
        videoContainer.innerHTML = `
            <video controls autoplay>
                <source src="${video.url}" type="video/mp4">
                Aapka browser video tag support nahi karta.
            </video>
        `;
    }

    document.getElementById('player-title').innerText = video.title;
    document.getElementById('player-channel').innerText = video.channel;
    document.getElementById('player-avatar').innerText = video.channel.charAt(0).toUpperCase();
    document.getElementById('player-views').innerText = `${video.views} • ${video.time}`;
    document.getElementById('player-desc').innerText = video.description || 'No description provided.';
    
    // Reset like button
    const likeBtn = document.getElementById('like-btn');
    likeBtn.innerHTML = '<i class="far fa-thumbs-up"></i> <span id="like-count">Like</span>';
    likeBtn.style.color = '#fff';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Player Band Karna
function closePlayer() {
    playerSection.classList.add('hidden');
    videoContainer.innerHTML = '';
}

// Category Filter
function filterCategory(category, element) {
    // Update active states
    document.querySelectorAll('.pill, .nav-links li').forEach(el => el.classList.remove('active'));
    if (element) element.classList.add('active');

    if (category === 'All') {
        renderVideos(videosData);
    } else {
        const filtered = videosData.filter(v => v.category.toLowerCase() === category.toLowerCase());
        renderVideos(filtered);
    }
}

// Search Functionality
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = videosData.filter(v => 
        v.title.toLowerCase().includes(query) || 
        v.channel.toLowerCase().includes(query) ||
        v.category.toLowerCase().includes(query)
    );
    renderVideos(filtered);
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Sidebar Toggle
document.getElementById('menu-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('collapsed');
});

// Like & Share Buttons
document.getElementById('like-btn').addEventListener('click', function() {
    this.innerHTML = '<i class="fas fa-thumbs-up"></i> <span>Liked</span>';
    this.style.color = '#3ea6ff';
});

document.getElementById('share-btn').addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Website link copy ho gaya hai!');
});

// Add Video Modal Logic
const modal = document.getElementById('add-modal');
document.getElementById('add-video-modal-btn').onclick = () => modal.classList.remove('hidden');
document.getElementById('close-modal').onclick = () => modal.classList.add('hidden');

document.getElementById('add-video-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newVideo = {
        id: Date.now(),
        title: document.getElementById('vid-title').value,
        channel: document.getElementById('vid-channel').value,
        url: document.getElementById('vid-url').value,
        thumbnail: document.getElementById('vid-thumb').value,
        category: document.getElementById('vid-category').value,
        description: document.getElementById('vid-desc').value,
        views: '1 view',
        time: 'Just now'
    };

    videosData.unshift(newVideo);
    localStorage.setItem('mytube_videos', JSON.stringify(videosData));
    renderVideos(videosData);
    modal.classList.add('hidden');
    e.target.reset();
});

function resetHome() {
    closePlayer();
    searchInput.value = '';
    renderVideos(videosData);
}

// Initial Render
renderVideos(videosData);
