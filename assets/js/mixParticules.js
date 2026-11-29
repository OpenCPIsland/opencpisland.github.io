/* ===== PARTICLES: colored squares like the login screen ===== */
var canvas = document.getElementById('mixParticles');
var ctx = canvas.getContext('2d');

// settings
var PER_SECOND = 12;                                // new squares per second
var LIFETIME   = 2;                                 // seconds a square lives
var SIZE       = 24;                                // biggest square size in pixels
var COLORS     = ['#1c99d6', '#dce11e', '#e62380']; // blue, yellow, pink

// the square picture
var square = new Image();
square.src = '../../assets/img/mix_particle.png';

// make a colored copy of the white square
function colorSquare(color) {
    var c = document.createElement('canvas');
    c.width = square.width;
    c.height = square.height;
    var g = c.getContext('2d');
    g.drawImage(square, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    return c;
}

var coloredSquares = [];
square.onload = function () {
    coloredSquares = COLORS.map(colorSquare);
};

// list of squares on screen
var particles = [];

function addParticle() {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: SIZE * (0.6 + Math.random() * 0.4),
        // color changes every 5 seconds: blue, then yellow, then pink
        color: Math.floor((Date.now() / 1000 % 5) / 5 * 3),
        age: 0
    });
}

var last = Date.now();

function loop() {
    var now = Date.now();
    var dt = Math.min((now - last) / 1000, 0.1); // seconds since last frame
    last = now;

    // keep canvas the same size as the banner (this also clears it)
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    // add new squares
    if (Math.random() < PER_SECOND * dt) addParticle();

    // move, grow, fade, draw
    particles.forEach(function (p) {
        p.age += dt;
        p.y += 10 * dt;                               // drift down slowly

        var life  = p.age / LIFETIME;                 // 0 = new, 1 = gone
        var grow  = Math.min(life / 0.4, 1);          // grows in the first 40%
        var alpha = Math.max(1 - life / 0.75, 0);     // gone by 75%
        var s     = p.size * grow;

        if (coloredSquares.length) {
            ctx.globalAlpha = alpha;
            ctx.drawImage(coloredSquares[p.color], p.x - s / 2, p.y - s / 2, s, s);
        }
    });

    // remove old squares
    particles = particles.filter(function (p) { return p.age < LIFETIME; });

    requestAnimationFrame(loop);
}

loop();
