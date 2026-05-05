import axios from "axios";

const api=axios.create({
  baseURL : 'https://flight-radar1.p.rapidapi.com/',
  
  headers: {
    'x-rapidapi-key': '38b005f676mshbefe706549759f4p1e420fjsnee5db0e3d79c',
    'x-rapidapi-host': 'flight-radar1.p.rapidapi.com',
    'Content-Type': 'application/json'
  }
})
export default api;