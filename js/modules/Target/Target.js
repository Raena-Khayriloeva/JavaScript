function Target (){
    function shotToCenter(x, y, n) {
        return (x === 0 && y === 0 && n > 0) ? 10 : 0;
    }

    function shotToStar(x, y, n) {
        return (x > 0 && y > 0 && y < (1 / (x/n + (-1 + Math.sqrt(5)) / 2) + (1 - Math.sqrt(5)) / 2)*n)?4:0 ||
        (x > 0 && y < 0 && y < (-1 / (x/n - (1 - Math.sqrt(5)) / 2) - (1 - Math.sqrt(5)) / 2)*n)?4:0 ||
        (x < 0 && y > 0 && y < (-1 / (x/n - (-1 + Math.sqrt(5)) / 2) + (1 - Math.sqrt(5)) / 2)*n)?4:0 ||
        (x < 0 && y < 0 && y > (1 / (x/n + (1 - Math.sqrt(5)) / 2) - (1 - Math.sqrt(5)) / 2)*n)?4:0; 
    }

    function shotToRomb(x, y, n) {
        return ((Math.abs(x) + Math.abs(y)) < n) ? 3 : 0;
    }

    function shotToCircle(x, y, n) {
        return (Math.sqrt(x ** 2 + y ** 2) < n) ? 2 : 0;
    }

    function shotToRectangle(x, y, n) {
        return (Math.abs(x) <= n && Math.abs(y) <= n) ? 1 : 0;
    }

    this.shot = function(x, y, n) {
        return shotToCenter(x, y, n)||
            shotToStar(x, y, n) ||
            shotToRomb(x, y, n) ||
            shotToCircle(x, y, n) ||
            shotToRectangle(x, y, n)
    }
}