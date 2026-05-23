// Dom Elements
const newsGrid = document.getElementById('news-grid');
const navButtons = document.querySelectorAll('.nav-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// 1. Core Fetch Function
async function fetchNews(category = 'general', query = '') {
    newsGrid.innerHTML = '<div class="loading">Loading top global stories...</div>';
    
    // GNews API construction
    let url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&apikey=${API_KEY}`;
    
    // Switch to search query endpoint if a search keyword exists
    if (query) {
        url = `https://gnews.io/api/v4/search?q=${query}&lang=en&country=us&max=10&apikey=${API_KEY}`;
    }

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        displayNews(data.articles);
    } catch (error) {
        console.error("Error fetching news:", error);
        newsGrid.innerHTML = `<div class="error">Failed to load news articles. (Using fallback mock data mode)</div>`;
    }
}

// 2. DOM Rendering Function
function displayNews(articles) {
    newsGrid.innerHTML = ''; // Clear loading message
    
    if (!articles || articles.length === 0) {
        newsGrid.innerHTML = '<div class="no-results">No articles found matching your criteria.</div>';
        return;
    }

    articles.forEach(article => {
        const card = document.createElement('div');
        card.classList.add('news-card');

        card.innerHTML = `
            <div class="card-img">
                <img src="${article.image || 'https://via.placeholder.com/400x250?text=News+Image'}" alt="News Image">
            </div>
            <div class="card-content">
                <span class="source-tag">${article.source.name || 'Global News'}</span>
                <h3>${article.title}</h3>
                <p>${article.description || 'No description available for this headline.'}</p>
                <a href="${article.url}" target="_blank" class="read-more-btn">Read Full Article</a>
            </div>
        `;
        newsGrid.appendChild(card);
    });
}

// 3. Category Filter Navigation Event Listeners
navButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Remove active class from old button, add to current one
        document.querySelector('.nav-btn.active').classList.remove('active');
        e.target.classList.add('active');
        
        const category = e.target.getAttribute('data-category');
        searchInput.value = ''; // Reset search bar text when switching categories
        fetchNews(category);
    });
});

// 4. Keyword Search Event Listeners
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchNews('general', query);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            fetchNews('general', query);
        }
    }
});

// Initial load invocation when the browser first boots up
fetchNews();