let searchInput = document.querySelector("#searchInput");
let genreInput = document.querySelector("#genreInput");
let statusFilter = document.querySelector("#statusFilter");
let sorty = document.querySelector("#sorty");
let resetBtn = document.querySelector("#resetBtn");
let films = document.querySelector(".films");
let error = document.querySelector(".error");
let title = document.querySelector("#title");
let genre = document.querySelector("#genre");
let statusSelect = document.querySelector("#status");
let ratingInput = document.querySelector("#rating");
let addBtn = document.querySelector("#addBtn");

let filmList = JSON.parse(localStorage.getItem('filmList')) || [
    {id:1, title: "Сверхъестественное", genre: "Мистика", status: "Смотрю", rating: null},
    {id:2, title: "Побег от Фрибус", genre: "Ужасы", status: "Просмотрено", rating: 4},
    {id:3, title: "Последний выживший", genre: "Боевик", status: "Смотрю", rating: null},
    {id:4, title: "Игра престолов", genre: "Фэнтези", status: "Хочу посмотреть", rating: null}
];

function saveToLocalStorage() {
    localStorage.setItem('filmList', JSON.stringify(filmList));
}

function statusCounts() {
    const futureCount = filmList.filter(f => f.status === "Хочу посмотреть").length;
    const simpleCount = filmList.filter(f => f.status === "Смотрю").length;
    const pastCount = filmList.filter(f => f.status === "Просмотрено").length;

    document.querySelector("#countFuture").textContent = `Хочу посмотреть (${futureCount})`;
    document.querySelector("#countSimple").textContent = `Смотрю (${simpleCount})`;
    document.querySelector("#countPast").textContent = `Просмотрено (${pastCount})`;
}

function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '★';
        } else {
            stars += '☆';
        }
    }
    return stars;
}

function renderFilms(list){
    films.innerHTML = "";

    statusCounts(); 

    if (!list || list.length === 0) {
        error.textContent = "Фильм не найден";
        return;
    }
    error.textContent = "";

    list.forEach(film =>{
        let divFilm = document.createElement('div');
        divFilm.classList.add("film");

        let title = document.createElement('p');
        title.textContent = "Название: " + film.title;
    
        let genre = document.createElement('p');
        genre.textContent = "Жанр: " + film.genre;

        let status = document.createElement('p');
        status.textContent = "Статус: " + film.status;

        if (film.status === "Просмотрено" && film.rating) {
            let rating = document.createElement('p');
            rating.textContent = "Рейтинг: " + getStars(film.rating);
            divFilm.appendChild(rating);
        }

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Удалить";
        deleteBtn.addEventListener('click', () => deletefilm(film.id));

        
        let editBtn = document.createElement("button");
        editBtn.textContent = "Редактировать";
        editBtn.addEventListener('click', () => editfilm(film.id));

        divFilm.appendChild(title);
        divFilm.appendChild(genre);
        divFilm.appendChild(status);
        divFilm.appendChild(deleteBtn);
        divFilm.appendChild(editBtn);
        films.appendChild(divFilm);

    });
}

let editingId = null;

function editfilm(id){
    const film = filmList.find(f => f.id === id);
    if(!film) return;

    editingId = id; 

    title.value = film.title;
    genre.value = film.genre;
    
    const statuses = {
        'Хочу посмотреть': 'future',
        'Смотрю': 'simple',
        'Просмотрено': 'past'
    };
    statusSelect.value = statuses[film.status];

    if (film.status === "Просмотрено") {
        ratingInput.style.display = "block";
        ratingInput.value = film.rating || "";
    } else {
        ratingInput.style.display = "none";
        ratingInput.value = "";
    }

    addBtn.value = "Сохранить";
}

function saveFilm(){
    if (!editingId) return;

    const film = filmList.find(f => f.id === editingId);
    if(!film) return;

    const newTitle = title.value.trim();
    const newGenre = genre.value.trim();
    const select = statusSelect.value;
    const newRating = ratingInput.value ? parseInt(ratingInput.value) : null;

    const statuses = {
        'future': 'Хочу посмотреть',
        'simple': 'Смотрю',
        'past': 'Просмотрено'
    };

    if (newTitle === "" || newGenre === "") {
        error.textContent = "Заполните все поля!";
        return;
    }

    film.title = newTitle;
    film.genre = newGenre;
    film.status = statuses[select];
    
    if (statuses[select] === "Просмотрено") {
        film.rating = newRating;
    } else {
        film.rating = null;
    }

    title.value = "";
    genre.value = "";
    statusSelect.value = "future";
    ratingInput.value = "";
    ratingInput.style.display = "none";
    addBtn.value = "Добавить";
    editingId = null;

    saveToLocalStorage();
    renderFilms(filmList);
}

function deletefilm(id){
    const mess = confirm("Удалить этот фильм?");
    if (mess) { 
        filmList = filmList.filter(f => f.id !== id);
        saveToLocalStorage();
        renderFilms(filmList);
    }
}

searchInput.addEventListener('input', () =>{
    const STextInput = searchInput.value.toLowerCase().trim();

    if(STextInput === ""){
        renderFilms(filmList);
        return;
    }

    const search = filmList.filter(film => {
        const titleSearch = film.title.toLowerCase().trim().includes(STextInput);
        return titleSearch;
    })

    renderFilms(search);
});

genreInput.addEventListener('input', () =>{
    const GTextInput = genreInput.value.toLowerCase().trim();

    if(GTextInput === ""){
        renderFilms(filmList);
        return;
    }

    const gen = filmList.filter(film => {
        const genreSearch = film.genre.toLowerCase().trim().includes(GTextInput);
        return genreSearch;
    })

    renderFilms(gen);
});


statusFilter.addEventListener('change', () => {
    const select = statusFilter.value;
    
    const statuses = {
        futureFilter: 'Хочу посмотреть',
        simpleFilter: 'Смотрю',
        pastFilter: 'Просмотрено'
    };

    const Status = statuses[select];

    const filter = filmList.filter(film => film.status === Status);
    
    renderFilms(filter);
});

statusSelect.addEventListener('change', () => {
    if (statusSelect.value === "past") {
        ratingInput.style.display = "block"; 
    } else {
        ratingInput.style.display = "none"; 
        ratingInput.value = ""; 
    }
});

function sortFilms(type) {
    filmList.sort((a, b) => {
        if (type === "nameSort") {
            return a.title.localeCompare(b.title);
        } 
        else if (type === "ratingSort") {
            const ratA = a.rating || 0;
            const ratB = b.rating || 0;
            return ratB - ratA;
        } 
        else if (type === "dateSort") {
            return b.id - a.id;
        }
        return 0;
    });

    renderFilms(filmList);
}

if (sorty) {
    sorty.addEventListener('change', () => {
        sortFilms(sorty.value);
    });
}

resetBtn.addEventListener('click', () => {
    searchInput.value = "";
    genreInput.value = "";
    statusFilter.selectedIndex = 0;
    sorty.selectedIndex = 0;

    renderFilms(filmList);
});


addBtn.addEventListener('click', () => {
    if (editingId) {
        saveFilm();
        return;
    }
    const newTitle = title.value.trim();
    const newGenre = genre.value.trim();
    const select = statusSelect.value;
    const newRating = ratingInput.value ? parseInt(ratingInput.value) : null;
    
    const statuses = {
        'future': 'Хочу посмотреть',
        'simple': 'Смотрю',
        'past': 'Просмотрено'
    };

    const newStatus = statuses[select];

    if(newTitle === "" || newGenre === ""){
        error.textContent = "Заполните все поля!";
        return;
    }
    error.textContent = "";

    const newFilm = {
        id:Date.now(), 
        title: newTitle, 
        genre: newGenre, 
        status: newStatus,
        rating: newStatus === "Просмотрено" ? newRating : null
    };

    filmList.push(newFilm);
    title.value = "";
    genre.value = "";
    statusSelect.value = "future";
    ratingInput.value = "";
    ratingInput.style.display = "none";
    addBtn.value = "Добавить";

    saveToLocalStorage();
    renderFilms(filmList);
});

renderFilms(filmList);

renderFilms(filmList);
