const drawScatterplot = (data) => {
    const svg = d3
        .select("#scatterplot")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    innerChartS = svg
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const xExtent = d3.extent(data, d => d.star2);
    const yExtent = d3.extent(data, d => d.energyConsumption);

    xScaleS.domain([xExtent[0] - 0.5, xExtent[1] + 0.5]).range([0, innerWidth]);
    yScaleS.domain([0, yExtent[1]]).range([innerHeight, 0]).nice();

    const uniqueTechs = [...new Set(data.map(d => d.screenTech))];
    colorScaleS.domain(uniqueTechs).range(["#d46a1e", "#e8b243", "#8b4513"]);

    // Circles
    innerChartS
        .selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", d => xScaleS(d.star2))
        .attr("cy", d => yScaleS(d.energyConsumption))
        .attr("r", 4)
        .attr("fill", d => colorScaleS(d.screenTech))
        .attr("opacity", 0.6);

    // Axes
    const bottomAxis = d3.axisBottom(xScaleS);
    innerChartS
        .append("g")
        .attr("transform", `translate(0, ${innerHeight})`)
        .call(bottomAxis);
    svg
        .append("text")
        .text("Star Rating")
        .attr("x", width / 2)
        .attr("y", height - 5)
        .attr("class", "axis-label");

    const leftAxis = d3.axisLeft(yScaleS);
    innerChartS.append("g").call(leftAxis);
    svg
        .append("text")
        .text("Labelled Energy Consumption (kWh/year)")
        .attr("x", 10)
        .attr("y", 15)
        .attr("class", "axis-label");

    // Legend
    const legend = svg.append("g").attr("transform", `translate(${width - 140},${margin.top})`);
    uniqueTechs.forEach((tech, i) => {
        const g = legend.append("g").attr("transform", `translate(0,${i * 20})`);
        g.append("circle").attr("r", 6).attr("fill", colorScaleS(tech));
        g.append("text").text(tech).attr("x", 12).attr("y", 5).attr("class", "legend");
    });
};
