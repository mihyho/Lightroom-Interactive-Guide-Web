// Common utilities for color/effect pages
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// Helper to bind ranges to display span (expects element ids)
function bindRangeDisplay(rangeEl, displayEl, formatFunc) {
    if(!rangeEl || !displayEl) return;
    const update = ()=> displayEl.innerText = formatFunc ? formatFunc(rangeEl.value) : rangeEl.value;
    rangeEl.addEventListener('input', update);
    update();
}
