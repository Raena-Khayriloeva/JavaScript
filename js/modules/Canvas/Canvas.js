class Canvas {
    constructor(options) {
        this.id = options.id;
        this.width = options.width || 500;
        this.height = options.height || 500;
        this.WIN = options.WIN;
        this.callbacks = options.callbacks;
        
        this.canvas = document.getElementById(this.id);
        this.canvas.addEventListener('wheel', this.callbacks.wheel);
        this.canvas.addEventListener('mouseup', this.callbacks.mouseup);
        this.canvas.addEventListener('mousedown', this.callbacks.mousedown);
        this.canvas.addEventListener('mousemove', this.callbacks.mousemove);
        this.canvas.addEventListener('mouseleave', this.callbacks.mouseleave);
        
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.context = this.canvas.getContext('2d');
    }

    xs(x) {
        return (x - this.WIN.LEFT) / this.WIN.WIDTH * this.canvas.width;
    }

    ys(y) {
        return this.canvas.height - (y - this.WIN.BOTTOM) / this.WIN.HEIGHT * this.canvas.height;
    }

    sx(x) {
        return x * this.WIN.WIDTH / this.canvas.width;
    }

    sy(y) {
        return y * this.WIN.HEIGHT / this.canvas.height;
    }

    point(x, y, color = '#f00', size = 2) {
        this.context.beginPath();
        this.context.strokeStyle = color;
        this.context.fillStyle = color;
        this.context.arc(this.xs(x), this.ys(y), size, 0, Math.PI * 2);
        this.context.closePath();
        this.context.stroke();
        this.context.fill();
    }

    clear() {
        this.context.fillStyle = '#c388ba';
        this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    line(x1, y1, x2, y2, color, width) {
        this.context.beginPath();
        this.context.strokeStyle = color || 'black';
        this.context.lineWidth = width || 2;
        this.context.moveTo(this.xs(x1), this.ys(y1));
        this.context.lineTo(this.xs(x2), this.ys(y2));
        this.context.closePath();
        this.context.stroke();
    }

    text(x, y, text, color = 'rgb(86, 79, 151)', font = '12px arial') {
        this.context.font = font;
        this.context.fillStyle = color;
        this.context.fillText(text, this.xs(x), this.ys(y));
    }

    polygon(points = [], color = '#ff03') {
        if (points.length < 3) return;
        
        this.context.beginPath();
        this.context.fillStyle = color;
        this.context.strokeStyle = color;
        this.context.moveTo(points[0].x, points[0].y);
        
        for (let i = 1; i < points.length; i++) {
            this.context.lineTo(points[i].x, points[i].y);
        }
        
        this.context.closePath();
        this.context.fill();
        this.context.stroke();
    }
}