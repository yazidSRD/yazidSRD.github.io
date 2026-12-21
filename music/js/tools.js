export const Delay = ms => new Promise(res => setTimeout(res, ms));

export function FormatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    return [h, m, s]
        .map(v => String(v).padStart(2, "0"))
        .join(":");
}

export function Render(callback) {
    function loop(timestamp) {
        callback(timestamp);
        requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
}