let moviesearch = document.querySelector("#searchbox")
let count = 0;
document.querySelector(".iconfortheme").addEventListener("click", function () {
    if (count % 2 == 0) {
        document.querySelector(".searchbutton").classList.add('backcolor');
        document.querySelector(".moviemaincard").classList.add('backcolor', 'a');
        document.querySelector(".favicon").classList.add('backcolor');
        document.querySelector(".plotcard").classList.add('backcolor', 'b');
        document.querySelector("#movie1").classList.add('backcolor', 'b');
        document.querySelector("#movie2").classList.add('backcolor', 'b');
        document.querySelector("#movie3").classList.add('backcolor', 'b');
        document.querySelector("#movie4").classList.add('backcolor', 'b');
        document.querySelector(".actorscard").classList.add('backcolor', 'b');
        document.querySelector(".writer").classList.add('backcolor', 'b');
        document.querySelector(".director").classList.add('backcolor', 'b');
        document.querySelector(".iconfortheme").classList.add('backcolor');
        document.querySelector("#searchbox").classList.add('c');
        document.querySelector(".contain").classList.add('d');
        document.body.style.backgroundColor = "grey";
    }
    else {
        document.querySelector(".searchbutton").classList.remove('backcolor');
        document.querySelector(".moviemaincard").classList.remove('backcolor', 'a');
        document.querySelector(".favicon").classList.remove('backcolor');
        document.querySelector(".plotcard").classList.remove('backcolor', 'b');
        document.querySelector("#movie1").classList.remove('backcolor', 'b');
        document.querySelector("#movie2").classList.remove('backcolor', 'b');
        document.querySelector("#movie3").classList.remove('backcolor', 'b');
        document.querySelector("#movie4").classList.remove('backcolor', 'b');
        document.querySelector(".actorscard").classList.remove('backcolor', 'b');
        document.querySelector(".writer").classList.remove('backcolor', 'b');
        document.querySelector(".director").classList.remove('backcolor', 'b');
        document.querySelector(".iconfortheme").classList.remove('backcolor');
        document.querySelector("#searchbox").classList.remove('c');
        document.querySelector(".contain").classList.remove('d');
        document.body.style.backgroundColor = "rgb(31,31,30)"
    }
    count++;
})
document.querySelector("#searchbox").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.querySelector(".searchbutton").click()
    }
})
document.querySelector(".searchbutton").addEventListener("click", function () {
    let movie = moviesearch.value.trim();
    let apia = "384f7fd5";
    const urla = `https://www.omdbapi.com/?apikey=${apia}&t=${movie}`
    let apib = "e316d45fbff27b40b9c1960d5a25841c";
    const urlb =
        `https://api.themoviedb.org/3/search/movie?api_key=${apib}&query=${movie}`;
    async function suggestedmovie() {
        try {
            const anotherresponse =
                await fetch(urlb);
            if (!anotherresponse.ok) {
                throw new Error("No suggested movie");
            }
            const anotherdata =
                await anotherresponse.json();
            let movieid =
                anotherdata.results[0].id;
            console.log(movieid);
            const recommendationurl =
                `https://api.themoviedb.org/3/movie/${movieid}/recommendations?api_key=${apib}`;
            const recommendationresponse =
                await fetch(recommendationurl);
            const recommendationdata =
                await recommendationresponse.json();
            console.log(recommendationdata);
            let movies = recommendationdata.results;
            console.log(movies);
            for (let i = 0; i < 4; i++) {

                let poster =
                    `https://image.tmdb.org/t/p/w500${movies[i].poster_path}`;

                let title =
                    movies[i].title;

                let rating =
                    movies[i]
                        .vote_average
                        .toFixed(1);

                let year =
                    movies[i]
                        .release_date
                        .slice(0, 4);

                document.querySelector(
                    `#movie${i + 1} .moviename`
                ).textContent =
                    title;

                document.querySelector(
                    `#movie${i + 1} .movieyear`
                ).textContent =
                    year;

                document.querySelector(
                    `#movie${i + 1} .movierating`
                ).textContent =
                    rating;

                document.querySelector(
                    `#movie${i + 1} .movieposter`
                ).style.background =
                    `url(${poster})`;

                document.querySelector(
                    `#movie${i + 1} .movieposter`
                ).style.backgroundSize =
                    "cover";

                document.querySelector(
                    `#movie${i + 1} .movieposter`
                ).style.backgroundPosition =
                    "center";
            }
        }
        catch (error) {
            console.log(error);
        }
    }
    async function searchMovie() {
        try {
            const response = await fetch(urla);
            if (!response.ok) {
                throw new Error("Movie not found");
            }
            const data = await response.json();
            console.log(data);
            document.querySelector(".actornametext").textContent = data.Actors;
            document.querySelector(".writernametext").textContent = data.Writer;
            document.querySelector(".directornametext").textContent = data.Director;
            document.querySelector("#searchedmoviename").textContent = data.Title;
            if (
                likedMovies.includes(
                    data.Title
                )
            ) {
                document.querySelector(
                    ".favicon"
                ).classList.add(
                    "faviconon"
                );
            }
            else {
                document.querySelector(
                    ".favicon"
                ).classList.remove(
                    "faviconon"
                );
            }
            document.querySelector(".awardwon").textContent = data.Awards;
            document.querySelector("#searchedmovieyear").textContent = `${data.Year} . `;
            document.querySelector(".countrytext").textContent = data.Country;
            document.querySelector("#searchedmovieduration").textContent = data.Runtime;
            document.querySelector("#searchedmovieagerating").textContent = `${data.Rated} . `;
            document.querySelector(".languagetext").textContent = data.Language;
            document.querySelector(".plottext").textContent = data.Plot;
            document.querySelector(".releasedatetext").textContent = `Released ${data.Released}`;
            document.querySelector(".searchedmovieposter img").src = data.Poster;
            let genre = data.Genre.split(",");
            document.querySelector(".smipart3").innerHTML = "";
            for (let i = 0; i < genre.length; i++) {
                document.querySelector(".smipart3").innerHTML += `
                 <div class="genrecard">${genre[i].trim()}</div>
                `
            }
            let rate = data.imdbRating;
            document.querySelector(".smipart2").textContent = `${rate} / 10`;
            if (rate >= "7.5") {
                document.querySelector(".smipart2").classList.add('goodrating');
                document.querySelector(".smipart2").classList.remove('avgrating', 'badrating');
            } else if (rate < "7.5" && rate >= "4") {
                document.querySelector(".smipart2").classList.add('avgrating');
                document.querySelector(".smipart2").classList.remove('goodrating', 'badrating');
            } else {
                document.querySelector(".smipart2").classList.add('badrating');
                document.querySelector(".smipart2").classList.remove('goodrating', 'avgrating');
            }
        }
        catch (error) {
            showError();
            console.log(error);
        }
    }
    searchMovie();
    suggestedmovie();
})
let likedMovies = [];
document.querySelector(".favicon").addEventListener("click", function () {
    let moviename = document.querySelector("#searchedmoviename").textContent;
    if (!moviename) return;
    if (likedMovies.includes(moviename)) {
        likedMovies = likedMovies.filter(movie => movie !== moviename);
        this.classList.remove("faviconon");
        document.querySelector(`[data-movie="${moviename}"]`)?.remove();
    }
    else {
        likedMovies.push(moviename);
        this.classList.add("faviconon")
        document.querySelector(".recentmoviecard").innerHTML += `
         <div
        class="cardrecent"
        data-movie="${moviename}">
            <div
            class="textrecentcard">
                ${moviename}
            </div>
            <div
            class="crossrecentcard">
                <svg xmlns="http://www.w3.org/2000/svg"
                     width="12"
                     height="12"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="2.5"
                     stroke-linecap="round"
                     stroke-linejoin="round">
                    <line
                    x1="18"
                    y1="6"
                    x2="6"
                    y2="18"/>
                    <line
                    x1="6"
                    y1="6"
                    x2="18"
                    y2="18"/>
                </svg>
            </div>
        </div>
        `
    }
    console.log(likedMovies);
})
document.querySelector(".recentmoviecard").addEventListener("click",function(e){
    let card = e.target.closest(".cardrecent");
    if(!card) return;
    if(e.target.closest(".crossrecentcard")){
        let movie = card.dataset.movie;
        card.remove();
        likedMovies = likedMovies.filter(item => item !== movie);
        if(document.querySelector("#searchedmoviename").textContent === movie){
            document.querySelector(".favicon").classList.remove("faviconon");
        }
        return;
    }
    let movie = card.dataset.movie;
    moviesearch.value = movie;
    document.querySelector(".searchbutton").click();
});
let similarmovieclicks=document.querySelectorAll(".suggestioncard");
similarmovieclicks.forEach(e => {
    e.addEventListener("click",function(){
        let moviename=this.querySelector(".moviename").textContent;
        moviesearch.value = moviename;
        document.querySelector(".searchbutton").click();
    })
});