const populateFilters = (data) => {
    d3.select("#filters_screen")
        .selectAll("button")
        .data(filters_screen)
        .join("button")
        .attr("class", d => (d.isActive ? "active" : ""))
        .text(d => d.label)
        .on("click", (e, d) => {
            filters_screen.forEach(f => (f.isActive = f.id === d.id));
            d3.selectAll("#filters_screen button")
                .classed("active", f => f.id === d.id);

            const filteredData =
                d.id === "ALL" ? data : data.filter(tv => tv.screenTech === d.id);
            const updatedBins = binGenerator(filteredData);

            d3.select("#histogram svg")
                .selectAll("rect")
                .data(updatedBins)
                .join("rect")
                .attr("x", d => xScale(d.x0))
                .attr("y", d => yScale(d.length))
                .attr("width", d => xScale(d.x1) - xScale(d.x0))
                .attr("height", d => innerHeight - yScale(d.length))
                .attr("fill", barColor)
                .attr("stroke", bodyBackgroundColor)
                .attr("stroke-width", 2);
        });
};

// Tooltip
const createTooltip = () => {
    const tooltip = innerChartS
        .append("g")
        .attr("class", "tooltip")
        .style("opacity", 0);

    tooltip.append("rect")
        .attr("width", tooltipWidth)
        .attr("height", tooltipHeight);

    tooltip.append("text")
        .attr("x", tooltipWidth / 2)
        .attr("y", tooltipHeight / 2 + 4)
        .attr("text-anchor", "middle");
};

const handleMouseEvents = () => {
    const tooltip = d3.select(".tooltip");

    innerChartS.selectAll("circle")
        .on("mouseenter", (e, d) => {
            tooltip.select("text").text(`${d.screenSize}"`);
            const cx = +e.target.getAttribute("cx");
            const cy = +e.target.getAttribute("cy");

            tooltip
                .attr("transform", `translate(${cx + 10},${cy - 20})`)
                .transition()
                .duration(150)
                .style("opacity", 1);
        })
        .on("mouseleave", () => {
            tooltip.transition().duration(300).style("opacity", 0);
        });
};
