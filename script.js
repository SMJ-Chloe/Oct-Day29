const API_KEY = '5bccf15eff992bc40b0234d11b84356c';
const API_URL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const IMG_FALLBACK = 'https://via.placeholder.com/500x750?text=No+Image';

const moviesContainer = document.getElementById('moviesContainer');

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            moviesContainer.innerHTML = '<div class="loading">영화를 찾을 수 없습니다.</div>';
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        moviesContainer.innerHTML = '<div class="loading">영화를 불러오는 중 오류가 발생했습니다.</div>';
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `${IMG_BASE_URL}${movie.poster_path}` 
        : IMG_FALLBACK;
    
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    const releaseDate = movie.release_date ? (() => {
        const d = new Date(movie.release_date);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    })() : 'N/A';
    
    card.innerHTML = `
        <img src="${posterPath}" 
             alt="${movie.title}" 
             class="movie-poster"
             loading="lazy"
             onerror="this.src='${IMG_FALLBACK}'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-rating">
                <span class="rating-info">
                    <span>⭐</span>
                    <span>${rating}</span>
                </span>
                <span class="release-date">${releaseDate}</span>
            </div>
        </div>
    `;
    
    // 카드 클릭 시 상세 정보 표시 (선택사항)
    card.addEventListener('click', () => {
        console.log('영화 선택:', movie.title);
    });
    
    return card;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});

