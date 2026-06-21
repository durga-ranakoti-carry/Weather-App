const container = document.querySelector('.container');
const search = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');

search.addEventListener('click', () => {
    const APIkey = '776a353c41d96d308df2bacd322e1772';
    const city = document.querySelector('.search-box input').value;

    if (city == '') return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIkey}`)
    .then(response => response.json())
    .then(json => {

        if (json.cod == '404') {
            container.style.height = '450px';
            weatherBox.classList.remove('active');
            weatherDetails.classList.remove('active');
            error404.classList.add('active');
            return;
        }

        error404.classList.remove('active');
        weatherBox.classList.remove('active');
        weatherDetails.classList.remove('active');
        container.style.height = '600px';

        setTimeout(() => {
            weatherBox.classList.add('active');
            weatherDetails.classList.add('active');

            const image = document.querySelector('.weather-box img');
            const temperature = document.querySelector('.weather-box .temperature');
            const description = document.querySelector('.weather-box .description');
            const humidity = document.querySelector('.weather-details .humidity span');
            const wind = document.querySelector('.weather-details .wind span');

           switch (json.weather[0].main) {
    case 'Clear':
        image.src = 'clear.png';
        break;
    case 'Rain':
        image.src = 'rainy.png';
        break;
    case 'Snow':
        image.src = 'snow.png';
        break;
    case 'Clouds':
        image.src = 'cloudy.png';
        break;
    case 'Mist':
        image.src = 'mist.png';
        break;
    case 'Haze':
        image.src = 'mist.png';
        break;
    case 'Squall':
        image.src = 'windy.png';
        break;
    case 'Tornado':
        image.src = 'windy.png';
        break;
    case 'Thunderstorm':
        image.src = 'windy.png';
        break;
    default:
        image.src = 'cloudy.png';
}

            temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
            description.innerHTML = `${json.weather[0].description}`;
            humidity.innerHTML = `${json.main.humidity}%`;
            wind.innerHTML = `${parseInt(json.wind.speed)}Km/h`;

        }, 300);
    });
});