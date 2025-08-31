import axios from 'axios';

const apiUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all';
const apiUrlByName = 'https://studies.cs.helsinki.fi/restcountries/api/name/';

const getAll = () => {
    return axios.get(apiUrl)
}

const getByName = (name) => {
    return axios.get(`${apiUrlByName}/${name}`)
}
export default{getAll, getByName};