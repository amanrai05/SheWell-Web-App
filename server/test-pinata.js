const axios = require('axios');
const apiKey = '3fe5f206153740bbe2f8';
const apiSecret = '6e94a28572f57a2d61fa9eda81b83e299409babbd0e0ce4cec962740b6acc7a1';

axios.get('https://api.pinata.cloud/data/testAuthentication', {
  headers: {
    'pinata_api_key': apiKey,
    'pinata_secret_api_key': apiSecret
  }
}).then(res => {
  console.log("Pinata Auth Successful:", res.data);
}).catch(err => {
  console.log("Pinata Auth Failed:", err.response ? err.response.data : err.message);
});
