function Graph2DPage() {
    var funcs = [
     { f: function (x) { return x * x; }, color: '#0f0', width: 3, range: [] },
      //  { f: function (x) { return x * x * x }, color: '#00f' },
       // { f:function  (x) {return Math.sin(x) * x}, color:'#0f0', width:3},
       // addCircle(0,0,3),
       // addCircle(-2,2,2,'#0ff'),
        //(4,-2,5,'#00f'),
        /*{
            x: function (t) { return -3 + Math.sin(t) * 8 },
            y: function (t) { return 1 + Math.cos(t)* 8 },
            range: [0, Math.PI * 2],
            color: '#00f',
            width:2,
        }*/
    ];
    var WIN = {
        LEFT: - 10,
        BOTTOM: -10,
        WIDTH: 20,
        HEIGHT: 20
    };
    var canvas;
    
     function addCircle(x0, y0, R, color = '#ff0', width = 1) {
        return {
            x: function (t) { return x0 + Math.sin(t) * R; },
            y: function (t) { return y0 + Math.cos(t) * R; },
            range: [0, Math.PI * 2],
            color,
            width,
            center: { x: x0, y: y0 },
        }
    }

    var canMove = false;

    function wheelHandler(event) {
        var delta = (event.wheelDelta > 0) ? -0.2 : 0.2;
        WIN.WIDTH += delta;
        WIN.HEIGHT += delta;
        WIN.LEFT -= delta / 2;
        WIN.BOTTOM -= delta / 2;
        render();
    }

    function mousedownHandler() {
        canMove = true
    }
    function mouseupHandler() {
        canMove = false;
    }
    function mouseleaveHandler() {
        canMove = false;
    }

    function mousemoveHandler(event) {
        if (canMove) {
            WIN.LEFT -= canvas.sx(event.movementX);
            WIN.BOTTOM += canvas.sy(event.movementY);
            render();
        }
    }

    function printOXY() {
        var RIGHT = WIN.HEIGHT + WIN.LEFT;
        var TOP = WIN.HEIGHT + WIN.BOTTOM;
        //НАРИСОВАТЬ КООРДИНАТНУЮ СЕТКУ
        var color = '#ddd';
        for (var i = 1; i < RIGHT; i++) {
            canvas.line(i, WIN.BOTTOM, i, TOP, color, 1);
            canvas.line(i, 0.1, i, -0.1);//рисочки
        }
        for (var i = -1; i > WIN.LEFT; i--) {
            canvas.line(i, WIN.BOTTOM, i, TOP, color, 1);
            canvas.line(i,0.1,i,-0,1);
        }
        for (var i = 1; i < TOP; i++) {
            canvas.line(WIN.LEFT, i, RIGHT, i, color, 1);
            canvas.line(0.1,i, -0.1,i);
        }
        for (var i = -1; i > WIN.BOTTOM; i--) {
            canvas.line(WIN.LEFT, i, RIGHT, i, color, 1);
            canvas.line(0.1,i, -0.1,i);
        }
        //НАРИСОВАТЬ ОСИ КООРДИНАТ
        canvas.line(WIN.LEFT, 0, RIGHT, 0);
        canvas.line(0, WIN.BOTTOM, 0, TOP);
        // НАРИСОВАТЬ КРАСИВЫЕ СТРЕЛОЧКИ
        canvas.line(RIGHT - 0.2, 0.1, RIGHT, 0);
        canvas.line(RIGHT - 0.2, -0.1, RIGHT, 0);

        canvas.line(0.1, TOP - 0.2, 0, TOP);
        canvas.line(-0.1, TOP - 0.2, 0, TOP);
        // нарисовать буквы
        canvas.line(RIGHT - 0.5, -0.3, RIGHT - 0.3, -0.5);
        canvas.line(RIGHT - 0.3, -0.3, RIGHT - 0.5, -0.5);

        canvas.line(0.3, TOP - 0.3, 0.4, TOP - 0.5);
        canvas.line(0.5, TOP - 0.3, 0.4, TOP - 0.5);
        canvas.line(0.4, TOP - 0.5, 0.4, TOP - 0.7);
    }

    function printFunction({ f, color, width }) {
        var x = WIN.LEFT;
        var dx = WIN.WIDTH / 100;
        while (x < WIN.WIDTH + WIN.LEFT) {
            canvas.line(x, f(x), x + dx, f(x + dx), color, width);
            x += dx;
        }
    }

    function printParamFunction({ x, y, range, color, width }) {
        var t = range[0];
        var dt = (range[1] - range[0]) / 100;
        while (t < range[1]) {
            canvas.line(x(t), y(t), x(t + dt), y(t + dt), color, width)
            t += dt;
        }
    }

    function printGraphic(func) {
        if (func?.f) {
            printFunction(func);
        }
        if (func?.x && func?.y) {
            printParamFunction(func);
        }
    }

    function render() {
        canvas.clear();
        printOXY();
        for (var i = 0; i < funcs.length; i++) {
            printGraphic(funcs[i]);
        }
    }

    function setWidthHandler(event) {
        var width = Number(event.target.value);
        funcs[0].width = width;
        render();
    }

    function setColorHandler(event) {
        var color = event.target.value;
        funcs[0].color = color;
        render();
    }

    function setMinRangeHandler(event) {
        var min = Number(event.target.value);
        funcs[0].range[0] = min;
        render();
    }

    function setMaxRangeHandler(event) {
        var max = Number(event.target.value);
        funcs[0].range[1] = max;
        render();
    }

    function setFunctionHandler(event) {
        try {
            var f;
            eval(`f = function(x) {return ${event.target.value};}`);
            funcs[0].f = f;
            render();
        } catch (e) { }
    }

    function setParamXHandler(event) {
        try {
            var x;
            eval(`x = function(t) {return ${event.target.value};}`);
            funcs[0].x = x;
            render();
        } catch (e) { }
    }

    function setParamYHandler(event) {
        try {
            var y;
            eval(`y = function(t) {return ${event.target.value};}`);
            funcs[0].y = y;
            render();
        } catch (e) { }
    }

    this.init = function () {
        document.getElementById('fx').addEventListener('keyup', setFunctionHandler);
        document.getElementById('xt').addEventListener('keyup', setParamXHandler);
        document.getElementById('yt').addEventListener('keyup', setParamYHandler);
        document.getElementById('minRange').addEventListener('keyup', setMinRangeHandler);
        document.getElementById('maxRange').addEventListener('keyup', setMaxRangeHandler);
        document.getElementById('color').addEventListener('keyup', setColorHandler);
        document.getElementById('width').addEventListener('keyup', setWidthHandler);
        canvas = new Canvas({
            id: 'graph2D', 
            WIN: WIN, 
            callbacks: {
                wheel: wheelHandler,
                mouseup: mouseupHandler,
                mousedown: mousedownHandler,
                mousemove: mousemoveHandler,
                mouseleave: mouseleaveHandler,
            }
        });
        render();
    }
}