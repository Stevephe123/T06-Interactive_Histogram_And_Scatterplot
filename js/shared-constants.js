// Global chart dimensions
const margin = { top: 40, right: 30, bottom: 50, left: 70 };
const width = 800;
const height = 400;
const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

// Tooltip dimensions
const tooltipWidth = 60;
const tooltipHeight = 32;

// Scales
const xScale = d3.scaleLinear();
const yScale = d3.scaleLinear();
const xScaleS = d3.scaleLinear();
const yScaleS = d3.scaleLinear();
const colorScaleS = d3.scaleOrdinal();

// Inner group placeholder
let innerChartS;

// Colors
const barColor = "#666464";
const bodyBackgroundColor = "#fff9f0";

// Filter buttons
const filters_screen = [
    { id: "ALL", label: "All", isActive: true },
    { id: "LED", label: "LED", isActive: false },
    { id: "LCD", label: "LCD", isActive: false },
    { id: "OLED", label: "OLED", isActive: false },
];

// Histogram bin generator
const binGenerator = d3.bin().value(d => d.energyConsumption);
