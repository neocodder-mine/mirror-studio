function lens(el, id) {
    const w = Math.max(1, Math.round(el.clientWidth)), h = Math.max(1, Math.round(el.clientHeight)), r = Math.min(parseFloat(getComputedStyle(el).borderRadius) || 20, h / 2, w / 2), edge = Math.min(15, h / 3), canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d'), img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
            const px = x + .5 - w / 2, py = y + .5 - h / 2, ax = Math.abs(px) - (w / 2 - r), ay = Math.abs(py) - (h / 2 - r), ox = Math.max(ax, 0), oy = Math.max(ay, 0), d = Math.hypot(ox, oy) + Math.min(Math.max(ax, ay), 0) - r;
            let nx = 0, ny = 0;
            if (ox || oy) {
                const n = Math.hypot(ox, oy);
                nx = Math.sign(px) * ox / n;
                ny = Math.sign(py) * oy / n;
            }
            else if (ax > ay) {
                nx = Math.sign(px);
            }
            else {
                ny = Math.sign(py);
            }
            const s = d < 0 && d > -edge ? Math.sin((1 + d / edge) * Math.PI / 2) * .46 : 0;
            const k = (y * w + x) * 4;
            img.data[k] = 128 - nx * s * 255;
            img.data[k + 1] = 128 - ny * s * 255;
            img.data[k + 2] = 128;
            img.data[k + 3] = 255;
        }
    ctx.putImageData(img, 0, 0);
    document.getElementById(id).setAttribute('href', canvas.toDataURL());
    el.classList.add('optical');
}
export { lens };
