const rest = require('rest');
const mime = require('rest/interceptor/mime');

const request = rest.wrap(mime);

const BASE_URL = 'https://www.anapioficeandfire.com/api';

const getListOfRestEndPoint = () => request(BASE_URL)
const getBooks = () => request(`${BASE_URL}/books`)
const getBook = (id) => request(`${BASE_URL}/books/${id}`)
const getHouses = () => request(`${BASE_URL}/houses`)
const getHouseByName = (name) => request(`${BASE_URL}/houses?name=${encodeURIComponent(name)}`)

export {getListOfRestEndPoint, getBooks, getBook, getHouses, getHouseByName}
