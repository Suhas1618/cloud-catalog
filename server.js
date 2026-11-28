
const express = require('express');

const app = express();
const PORT = process.env.PORT || 8080;

// Serve the HTML page
app.use(express.static('public'));

// Cloud services endpoint
app.get('/api/services', (req, res) => {
    res.json([
        {
            serviceId: 1,
            serviceName: "Amazon EC2",
            category: "IaaS",
            pricingModel: "Pay as you go"
        },
        {
            serviceId: 2,
            serviceName: "AWS Lambda",
            category: "PaaS",
            pricingModel: "Pay per request"
        },
        {
            serviceId: 3,
            serviceName: "Amazon S3",
            category: "IaaS",
            pricingModel: "Pay per storage usage"
        },
        {
            serviceId: 4,
            serviceName: "Google Cloud Run",
            category: "PaaS",
            pricingModel: "Pay per resource usage"
        }
    ]);
});

// System status endpoint
app.get('/api/status', (req, res) => {
    res.json({
        status: "Operational",
        developer: "Suhas",
        environment: "Cloud PaaS"
    });
});
// Start the local server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// Export for Vercel deployment
module.exports = app;
