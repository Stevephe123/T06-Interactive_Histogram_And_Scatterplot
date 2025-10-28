const populateFilters = (data) => {
    const filterDiv = d3.select("#filter_screen");

    filterDiv.selectAll("button")
        .data(filters_screen)
        .join("button")
        .attr("class", d => d.isActive ? "active" : "")
        .text(d => d.label)
        .on("click", (event, d) => {
            filters_screen.forEach(f => f.isActive = f.id === d.id);
            d3.selectAll("#filter_screen button").classed("active", f => f.isActive);
            updateHistogram(d.id, data);
        });
};

const updateHistogram = (filterId, data) => {
    const filteredData = filterId === "all"
        ? data
        : data.filter(d => d.screenTech === filterId);

    const updatedBins = binGenerator(filteredData);
    const binsMaxLength = d3.max(updatedBins, d => d.length);
    yScale.domain([0, binsMaxLength]).nice();

    d3.select("#histogram").selectAll("rect")
        .data(updatedBins)
        .transition().duration(800)
        .attr("y", d => yScale(d.length))
        .attr("height", d => innerHeight - yScale(d.length));
};
