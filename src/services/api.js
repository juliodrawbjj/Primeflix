//BASE URL:https://www.themoviedb.org/3/
//URL API: /movie/noew_playing?api_key=b2f041eb0494dac2fc2e2f445847bd9f=pt=BR

import axios from 'axios';


    const api = axios.create({
        baseURL:'https://api.themoviedb.org/3/'
    });

    export default api;