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

function renderFilms(list){
    films.innerHTML = "";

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

renderFilms(filmList);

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

resetBtn.addEventListener('click', () => {
    searchInput.value = "";
    genreInput.value = "";
    statusFilter.selectedIndex = 0;
    sorty.selectedIndex = 0;

    renderFilms(filmList);
});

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

    addBtn.value = "Сохранить";
}

function saveFilm(){
    if (!editingId) return;

    const film = filmList.find(f => f.id === editingId);
    if(!film) return;

    const newTitle = title.value.trim();
    const newGenre = genre.value.trim();
    const select = statusSelect.value;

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
    

    title.value = "";
    genre.value = "";
    statusSelect.value = "future";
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


addBtn.addEventListener('click', () => {
    if (editingId) {
        saveFilm();
        return;
    }
    const newTitle = title.value.trim();
    const newGenre = genre.value.trim();
    const select = statusSelect.value;

    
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
    };

    filmList.push(newFilm);
    title.value = "";
    genre.value = "";
    statusSelect.value = "future";
    addBtn.value = "Добавить";

    saveToLocalStorage();
    renderFilms(filmList);
});
