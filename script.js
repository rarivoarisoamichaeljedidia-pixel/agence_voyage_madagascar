(function() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const paginationDiv = document.getElementById('pagination');
        
    let currentIndex = 0;
    let slidesPerView = 1;
    let totalSlides = document.querySelectorAll('.cart').length;
    let slideWidth = 0; 
    let gap = 30;       
    
    function updateSlidesPerView() {
        const width = window.innerWidth;
        if (width >= 1024) slidesPerView = 3;
        else if (width >= 640) slidesPerView = 2;
        else slidesPerView = 1;
        
        if (width < 640) gap = 20;
        else gap = 30;
               
        track.style.gap = gap + 'px';
    }
    function getSlideWidth() {
        
        const containerWidth = track.parentElement.clientWidth;
        const totalGap = gap * (slidesPerView - 1);
        return (containerWidth - totalGap) / slidesPerView;
    }
    function updateTrackPosition() {
        const width = getSlideWidth();
        
        const translateX = -currentIndex * (width + gap);
        track.style.transform = `translateX(${translateX}px)`;
    }
    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) dot.classList.add('active');
            else dot.classList.remove('active');
        });
    }
    function goToSlide(index) {
        if (index < 0) index = 0;
        if (index >= totalSlides - slidesPerView + 1) {
            index = totalSlides - slidesPerView;
        }
        if (index < 0) index = 0;
        currentIndex = index;
        updateTrackPosition();
        updateDots();
    }
    function nextSlide() {
        let maxIndex = totalSlides - slidesPerView;
        if (currentIndex < maxIndex) {
            goToSlide(currentIndex + 1);
        } else if (currentIndex === maxIndex && maxIndex >= 0) {
            goToSlide(0);
        }
    }
    function prevSlide() {
        if (currentIndex > 0) {
            goToSlide(currentIndex - 1);
        } else {
            
            let maxIndex = totalSlides - slidesPerView;
            if (maxIndex >= 0) goToSlide(maxIndex);
        }
    }
    function buildPagination() {
        paginationDiv.innerHTML = '';
        const totalDots = totalSlides - slidesPerView + 1;
        if (totalDots <= 0) return;
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            paginationDiv.appendChild(dot);
        }
    }
    function refreshLayout() {
        updateSlidesPerView();        
        const newTotalDots = totalSlides - slidesPerView + 1;
        if (currentIndex >= newTotalDots) currentIndex = Math.max(0, newTotalDots - 1);
        buildPagination();
        updateTrackPosition();
        updateDots();
    }
    
    window.addEventListener('resize', () => {
        refreshLayout();
    });
    
    updateSlidesPerView();
    refreshLayout();
    
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchEndX < touchStartX - 40) nextSlide();
        if (touchEndX > touchStartX + 40) prevSlide();
    });
})();
