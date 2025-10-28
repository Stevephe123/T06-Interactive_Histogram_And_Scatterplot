d3.csv("data/Ex6_TVdata.csv").then(data => {
    data = data.map(d => ({
        brand: d.brand,
        model: d.model,
        screenTech: d.screenTech,
        star2: +d.star,
        screenSize: +d.screenSize,
        energyConsumption: +d.energyConsumption
    }));

    // 💡 Fix: Remove invalid or zero values completely
    data = data.filter(d =>
        !isNaN(d.star2) &&
        !isNaN(d.energyConsumption) &&
        d.energyConsumption > 0
    );

    console.log("Cleaned data sample:", data.slice(0, 5));

    drawHistogram(data);
    populateFilters(data);
    drawScatterplot(data);
    createTooltip();
    handleMouseEvents();
});
