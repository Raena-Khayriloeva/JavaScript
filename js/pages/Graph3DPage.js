
class Graph3DPage {
    constructor() {
        const WIN = {
            LEFT: -10,
            BOTTOM: -10,
            WIDTH: 20,
            HEIGHT: 20,
            CAMERA: new Point(0, 0, 50),
            FOCUS: new Point(0, 0, 30)
        };
        this.WIN = WIN;
        this.LIGHT = {
            x: 50,
            y: -50,
            z: 100,
            lumen: 1.0
        };
        this.scene = new Cube();
        this.math3D = new Math3D(WIN);
        this.canvas = new Canvas({
            id: 'graph3D',
            WIN,
            callbacks: {
                wheel: this.wheel.bind(this),
                mouseup: this.mouseupHandler.bind(this),
                mousedown: this.mousedownHandler.bind(this),
                mousemove: this.mousemoveHandler.bind(this),
                mouseleave: this.mouseleaveHandler.bind(this)
            }
        });
        this.canMove = false;
        this.render();
    }

    wheel(event) {
        const delta = (event.deltaY > 0) ? 1.1 : 0.9;
        this.scene.points.forEach(point => this.math3D.zoom(delta, point));
        this.render();
    }

    mousedownHandler() {
        this.canMove = true;
    }

    mouseupHandler() {
        this.canMove = false;
    }

    mouseleaveHandler() {
        this.canMove = false;
    }

    mousemoveHandler(event) {
        if (this.canMove) {
            const dx = event.movementX * 0.01;
            const dy = event.movementY * 0.01;
            this.scene.points.forEach(point => {
                this.math3D.rotateOy(dx, point);
                this.math3D.rotateOx(dy, point);
            });
            this.render();
        }
    }

    render() {
        this.canvas.clear();

        this.math3D.sortByArtistAlgorithm(this.scene.polygons);

        this.scene.polygons.forEach(polygon => {
            this.math3D.calcCenter(polygon);
            this.math3D.calcDistance(polygon, this.WIN.CAMERA, 'distance');
            this.math3D.calcDistance(polygon, this.LIGHT, 'lumen');

            let { r, g, b } = polygon.color;
            const lumen = this.math3D.calcIllumination(polygon.lumen, this.LIGHT.lumen);
            r = Math.round(r * lumen);
            g = Math.round(g * lumen);
            b = Math.round(b * lumen);

            this.canvas.polygon(
                polygon.points.map(point => ({
                    x: this.math3D.xs(point),
                    y: this.math3D.ys(point)
                })),
                polygon.rgbToHex(r, g, b)
            );
        });

        this.scene.points.forEach(point => {
            this.canvas.point(
                this.math3D.xs(point),
                this.math3D.ys(point)
            );
        });

        this.scene.edges.forEach(edge => {
            const { p1, p2 } = edge;
            this.canvas.line(
                this.math3D.xs(p1),
                this.math3D.ys(p1),
                this.math3D.xs(p2),
                this.math3D.ys(p2)
            );
        });
    }
}
