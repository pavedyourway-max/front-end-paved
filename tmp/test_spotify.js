const axios = require('axios');
require('dotenv').config({ path: 'd:/projek web/paved/backend/.env' });

const testSpotify = async () => {
    const client_id = process.env.SPOTIFY_CLIENT_ID;
    const client_secret = process.env.SPOTIFY_CLIENT_SECRET;

    console.log("Client ID:", client_id);
    console.log("Client Secret:", client_secret ? "Exists" : "Missing");

    const authString = Buffer.from(`${client_id}:${client_secret}`).toString('base64');
    
    try {
        console.log("Requesting token...");
        const response = await axios.post('https://accounts.spotify.com/api/token', 
            'grant_type=client_credentials', 
            {
                headers: {
                    'Authorization': `Basic ${authString}`,
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        console.log("Token response status:", response.status);
        if (response.data && response.data.access_token) {
            console.log("SUCCESS: Token obtained");
            
            // Try a search
            console.log("Testing search for 'bruno'...");
            const searchRes = await axios.get(`https://api.spotify.com/v1/search`, {
                params: {
                    q: 'bruno',
                    type: 'track',
                    limit: 1
                },
                headers: {
                    'Authorization': `Bearer ${response.data.access_token}`
                }
            });
            console.log("Search result status:", searchRes.status);
            console.log("Found:", searchRes.data.tracks.items.length, "tracks");
        }
    } catch (error) {
        console.error("ERROR:", error.response?.data || error.message);
    }
};

testSpotify();
