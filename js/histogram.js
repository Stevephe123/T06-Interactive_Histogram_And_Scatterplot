const drawHistogram = (data) => {
    const svg = d3
        .select("#histogram")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    const innerChart = svg
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const bins = binGenerator(data);
    const minEng = bins[0].x0;
    const maxEng = bins[bins.length - 1].x1;
    const binsMaxLength = d3.max(bins, d => d.length);

    xScale.domain([minEng, maxEng]).range([0, innerWidth]);
    yScale.domain([0, binsMaxLength]).range([innerHeight, 0]).nice();

    innerChart
        .selectAll("rect")
        .data(bins)
        .join("rect")
        .attr("x", d => xScale(d.x0))
        .attr("y", d => yScale(d.length))
        .attr("width", d => xScale(d.x1) - xScale(d.x0))
        .attr("height", d => innerHeight - yScale(d.length))
        .attr("fill", barColor)
        .attr("stroke", bodyBackgroundColor)
        .attr("stroke-width", 2);

    // Axes
    const bottomAxis = d3.axisBottom(xScale);
    innerChart
        .append("g")
        .attr("transform", `translate(0, ${innerHeight})`)
        .call(bottomAxis);
    svg
        .append("text")
        .text("Labelled Energy Consumption (kWh/year)")
        .attr("x", width / 2)
        .attr("y", height - 5)
        .attr("text-anchor", "middle")
        .attr("class", "axis-label");

    const leftAxis = d3.axisLeft(yScale);
    innerChart.append("g").call(leftAxis);
    svg
        .append("text")
        .text("Frequency")
        .attr("x", margin.left / 2)
        .attr("y", 15)
        .attr("class", "axis-label");
};
