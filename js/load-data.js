d3.csv("data/Ex6_TVdata.csv").then(data => {
    data.forEach(d => {
        d.energyConsumption = +d.energyConsumption;
    });
    console.log("Data loaded:", data);
    drawHistogram(data);
    populateFilters(data);
}).catch(error => {
    console.error("Error loading data:", error);
});
