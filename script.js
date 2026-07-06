document.addEventListener('DOMContentLoaded', () => {
    getVisitorCount();
});

// Update this URL with your actual API Gateway URL once you've deployed Step 3
const apiGatewayUrl = 'https://your-api-gateway-url.execute-api.us-east-1.amazonaws.com/Prod/counter';

async function getVisitorCount() {
    try {
        // We simulate the fetch if the URL is not yet configured.
        if (apiGatewayUrl.includes('your-api-gateway-url')) {
            console.warn("API URL not configured snippet. Simulating a visitor count.");
            setTimeout(() => {
                document.getElementById('counter').innerText = '42 (Mock)';
            }, 1000);
            return;
        }

        const response = await fetch(apiGatewayUrl, {
            method: 'POST', // or GET depending on how your API is set up. Typically Cloud Resume Challenge uses a POST/GET to increment and read.
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // Assuming your API returns something like { "count": 123 }
        document.getElementById('counter').innerText = data.count || "Error";

    } catch (error) {
        console.error('Error fetching visitor count:', error);
        document.getElementById('counter').innerText = 'Unavailable';
    }
}
