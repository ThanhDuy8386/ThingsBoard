import express from 'express';
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.send('Hello from Express hello!');
});

// Example POST route
app.post('/api/data', (req, res) => {
  res.json({
    message: 'Data received!',
    data: req.body
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  startSimulator();
});

function generateTelemetry() {
    const tempBaseline = 25; 
    const humidBaseline = 60; 
    const co2Baseline = 450; 

    const temperature = (tempBaseline + (Math.random() * 4 - 2)).toFixed(2);
    const humidity = (humidBaseline + (Math.random() * 10 - 5)).toFixed(2);
    const co2 = (co2Baseline + (Math.random() * 50 - 25)).toFixed(0);

    return {
        temperature: parseFloat(temperature),
        humidity: parseFloat(humidity),
        co2: parseInt(co2)
    };
}

async function sendTelemetry() {
    const telemetryData = generateTelemetry();
    
    console.log(`[${new Date().toLocaleTimeString()}] Sending data:`, telemetryData);

    try {
        const response = await fetch("http://demo.thingsboard.io/api/v1/fassURgHmPinMq0ZwJpe/telemetry", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(telemetryData)
        });

        if (response.ok) {
            console.log("Telemetry sent successfully! Check your ThingsBoard dashboard.");
        } else {
            console.error(`Failed to send telemetry. Status: ${response.status}`);
            const errorText = await response.text();
            console.error("ThingsBoard response error:", errorText);
        }
    } catch (error) {
        console.error("An error occurred during API call:", error.message || error);
        console.log("Check if your ThingsBoard instance is running and reachable.");
    }
}

function startSimulator() {
    sendTelemetry(); 
    setInterval(sendTelemetry, 5000); 
}