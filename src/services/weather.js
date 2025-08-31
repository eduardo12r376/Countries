import axios from 'axios';

const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q=';

const apiKey = 'db8e11d30fc3db8e77c57289cf842b55'


const getWeatherByCountry = ({name,code}) =>{
    return axios.get(`${apiUrl}${name},${code}&APPID=${apiKey}`)
}

export default {getWeatherByCountry};