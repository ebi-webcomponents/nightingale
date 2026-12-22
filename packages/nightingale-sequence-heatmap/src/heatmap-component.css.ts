const heatmapStyles = `
/**
 * heatmap-component
 * @version 1.3.0
 * @link https://github.com/PDBeurope/heatmap-component
 * @license Apache-2.0
 */

:root {
    /** Position of bottom-left corner of tooltip box relative to the mouse position */
    --tooltip-offset-x: 5px;
    /** Position of bottom-left corner of tooltip box relative to the mouse position */
    --tooltip-offset-y: 8px;
}

.heatmap-main-div {
    font-family: sans-serif;
}

.heatmap-canvas-div {
    /** Set background-color here to change the background of the heatmap */
    background-color: none;

    position: absolute;
    /** Set top margin of the heatmap canvas within the main div, to make space for axis */
    top: 0;
    /** Set bottom margin of the heatmap canvas within the main div, to make space for axis */
    bottom: 0;
    /** Set left margin of the heatmap canvas within the main div, to make space for axis */
    left: 0;
    /** Set right margin of the heatmap canvas within the main div, to make space for axis */
    right: 0;
}

.heatmap-svg[pointing-data] {
    /** Show "pointer" cursor when hovering over a cell with data */
    cursor: pointer;
}


/* Axes extension */

.heatmap-axes {
    position: absolute;
    left: 0px;
    top: 0px;
    width: 100%;
    height: 100%;
    pointer-events: none;

    /* Hide D3-native domain indicator */
    .domain {
        display: none;
    }

    /* Style manually added domain indicators */
    .heatmap-domain {
        fill: none;
        stroke: currentColor;
    }
}


/* Marker extension */

.heatmap-marker {
    stroke: black;
    stroke-width: 4;
    fill: none;
    pointer-events: none;
}

.heatmap-marker-x,
.heatmap-marker-y {
    stroke: black;
    stroke-width: 2;
    fill: none;
    pointer-events: none;
}


/* Tooltip extension */

.heatmap-tooltip-box,
.heatmap-pinned-tooltip-box {
    z-index: 1;
    /* Avoid tooltip flickering */
    pointer-events: none;
}

.heatmap-tooltip-content,
.heatmap-pinned-tooltip-content {
    margin-inline: var(--tooltip-offset-x);
    margin-block: var(--tooltip-offset-y);
    border: solid black 1px;
    padding-block: 0.35em;
    padding-inline: 0.7em;
    background-color: white;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.75);
    pointer-events: initial;
    width: max-content;
}

.heatmap-pinned-tooltip-close {
    position: absolute;
    top: calc(var(--tooltip-offset-y) - 8px);
    right: calc(var(--tooltip-offset-x) - 8px);
    width: 16px;
    height: 16px;
    border-radius: 1000px;
    background-color: black;
    border: solid black 1px;
    pointer-events: initial;
    cursor: pointer;

    /** Move close button to top left, if the pin is in top right */
    .direction-bottom-left & {
        left: calc(var(--tooltip-offset-x) - 8px);
        right: unset;
    }
}

.heatmap-pinned-tooltip-close svg {
    position: absolute;
    width: 100%;
    height: 100%;
    fill: white;
    stroke: white;
}

.heatmap-pinned-tooltip-pin {
    position: absolute;
    left: 0px;
    bottom: 0px;
    width: calc(var(--tooltip-offset-x) / 0.6);
    height: calc(var(--tooltip-offset-y) / 0.6);
    z-index: -1;

    .direction-top-left & {
        transform: rotateY(180deg);
        left: unset;
        right: 0px;
    }

    .direction-bottom-right & {
        bottom: unset;
        top: 0px;
        transform: rotateX(180deg);
    }

    .direction-bottom-left & {
        left: unset;
        right: 0px;
        bottom: unset;
        top: 0px;
        transform: rotate(180deg);
    }
}

.heatmap-pinned-tooltip-pin svg {
    fill: black;
}


/* Overlay (Zoom extension) */

.heatmap-overlay {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 0;
}

.heatmap-overlay-shade {
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: black;
    opacity: 0.4;
    z-index: -1;
}

.heatmap-overlay-message {
    margin: 5px;
    padding-block: 1em;
    padding-inline: 1.6em;
    text-align: center;
    font-size: 150%;
    font-weight: bold;
    background-color: white;
    border: solid black 1px;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.75);
}


/* Brush extension */

.heatmap-brush-close {
    cursor: pointer;
}

.heatmap-brush-close .cross {
    fill: black;
    stroke: black;
}

.heatmap-brush-close .circle {
    fill: white;
    stroke: white;
}


/* Regions extension */

.heatmap-region-x,
.heatmap-region-y,
.heatmap-region-xy {
    fill: none;
    stroke: black;
    /** Visible stroke width will be half of \`stroke-width\` value, because of \`clip-path: content-box;\` */
    stroke-width: 2px;
    /** Override this to set border dash pattern */
    stroke-dasharray: none;
    /** Avoid region stroke overflowing to neighboring cells, avoid interference of strokes of neighboring regions */
    clip-path: content-box;
}
`;
export default heatmapStyles;
