const API_IP = 'http://localhost';
const API_PORT = 9000;

const headers = {
    // https://www.rfc-editor.org/rfc/rfc7231#section-5.3.2
    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept
    'Accept': '*/*',
    // https://www.rfc-editor.org/rfc/rfc7231#section-3.1.1.5
    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type
    'Content-Type': 'application/json'
}

const serverRoute = (route) => `${API_IP}:${API_PORT}/${route}`;

const alerts = {
    getSearchData: async () => {
        let response = await fetch(serverRoute("alerts"), {
            headers,
            method: 'GET'
        });
        let data = await response.json();
        return data;
    },
    //function to toogle the bookmark
    toggleBookmark: async(_id, _bool) =>{
        let response = await fetch(serverRoute(`alerts/${_id}/bookmark`), {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify({ bookmarked: _bool })
        });
        let data = await response.json();
        return data;
    },
    //function to get all bookmarked alerts
    getBookmarkedAlerts: async ()=>{
         let response = await fetch(serverRoute("alerts/bookmarked"), {
            headers,
            method: 'GET'
        });
        let data = await response.json();
        return data;
    }
}



const util = {
    refreshDatabase: async () => {
        let response = await fetch(serverRoute("db/refresh"), {
            headers,
            method: 'POST'
        });
        return response;
    }
}

export {
    util,
    alerts,
}