import pin from './images/pin.svg';

export async function initPagination(apiUrl, containerSelector, paginationSelector, itemsPerPage = 3) {
    let currentPage = 1;
    let projects = [];

    async function loadProjects() {
        const response = await fetch(apiUrl);
        projects = await response.json();
        renderProjects();
    }

    function renderProjects() {
        const container = document.querySelector(containerSelector);
        container.innerHTML = '';

        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageProjects = projects.slice(start, end);

        pageProjects.forEach(proj => {
            const wrapper = document.createElement('div');
            wrapper.className = 'project-wrapper';

            const imgUrl = proj.image || proj.photo || proj.img || proj.imageUrl || '';

            wrapper.innerHTML = `
                <img class="pin" src="${pin}" alt="pin">
                <div class="project-card">
                    <div class="card-header">
                        <div class="project-year">${proj.year || ''}</div>
                        <div class="project-type">${proj.type || ''}</div>
                    </div>
                    ${imgUrl ? `<img class="project-photo" src="${imgUrl}" alt="project photo">` : ''}
                    <h2>${proj.title || ''}</h2>
                    ${proj.address ? `<p>${proj.address}</p>` : ''}
                    ${proj.tags && proj.tags.length 
                        ? `<div class="project-tags">${proj.tags.map(tag => `<span>${tag}</span>`).join('')}</div>` 
                        : ''}
                    <canvas class="torn-bottom"></canvas>
                </div>
            `;
            container.appendChild(wrapper);
        });

        renderPagination();

        document.querySelectorAll('.torn-bottom').forEach(canvas => {
            drawTorn(canvas);
            window.addEventListener('resize', () => drawTorn(canvas));
        });
    }

    function renderPagination() {
        const pagination = document.querySelector(paginationSelector);
        pagination.innerHTML = '';

        const totalPages = Math.ceil(projects.length / itemsPerPage);

        const prevBtn = document.createElement('button');
        prevBtn.textContent = '« Назад';
        prevBtn.classList.add('pagination-btn');
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            currentPage--;
            renderProjects();
        });
        pagination.appendChild(prevBtn);

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            btn.classList.add('pagination-btn');
            if (i === currentPage) btn.classList.add('active');
            btn.disabled = (i === currentPage);
            btn.addEventListener('click', () => {
                currentPage = i;
                renderProjects();
            });
            pagination.appendChild(btn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Вперед »';
        nextBtn.classList.add('pagination-btn');
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => {
            currentPage++;
            renderProjects();
        });
        pagination.appendChild(nextBtn);
    }

    function drawTorn(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = 20;

        ctx.strokeStyle = '#ccc';
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);

        const step = 10;
        for (let x = 0; x <= canvas.width; x += step) {
            const y = canvas.height / 2 + (Math.random() * canvas.height / 2 - canvas.height / 4);
            ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    await loadProjects();
}
