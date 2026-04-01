function MathMatrix() {
    this.getZeroMatrix = function (length) {
        var arr = [];
        for (var i = 0; i < length; i++) {
            arr.push([]);
            for (var j = 0; j < length; j++) {
                arr[i][j] = 0;
            }
        }
        return arr;
    };

    this.getOneMatrix = function (length) {
        var arr = this.getZeroMatrix(length);
        for (var i = 0; i < length; i++) {
            arr[i][i] = 1;
        }
        return arr;
    };
    
    this.getScreamerMatrix = function () {
        document.querySelector('.video').classList.remove('hideon');
        document.querySelector('.video').play();
        setTimeout(timeOut, 3000);
    };

    this.getOne1Matrix = function (length) {
        var arr = this.getZeroMatrix(length);
        for (var i = 0; i < length; i++) {
            arr[i][(length - 1) - i] = 1;
        }
        return arr;
    };

    this.getZeroneMatrix = function (length) {
        var arr = this.getZeroMatrix(length);
        var k = 0;
        for (var i = 0; i < length; i++) {
            for (var j = k; j < length; j++) {
                arr[i][j] = 1;
            }
            k++;
        }
        return arr;
    };

    this.getCrowMatrix = function (length) {
        var k;
        var arr = this.getZeroMatrix(length);
        for (var i = 0; i < (length / 2); i++) {
            k = length - i;
            for (var j = i; j < k; j++) {
                arr[i][j] = 1;
            }
        }
        return arr;
    };

    this.getCrow1234Matrix = function (length) {
        var k;
        var arr = this.getZeroMatrix(length);
        for (var i = 0; i < length; i++) {
            for (var j = 0; j < (length / 2); j++) {
                arr[i][j] = 4;
            }
        }
        for (var i = 0; i < length; i++) {
            for (var j = Math.floor(length / 2); j < length; j++) {
                arr[i][j] = 2;
            }
        }
        for (var i = 0; i < (length / 2); i++) {
            k = length - i;
            for (var j = i; j < k; j++) {
                arr[i][j] = 1;
            }
        }
        for (var i = (Math.floor(length / 2)); i < length; i++) {
            k = length - i;
            for (var j = k; j < i; j++) {
                arr[i][j] = 3;
            }
        }
        return arr;
    };

    this.getVertMatrix = function (length) {
        var arr = this.getZeroMatrix(length);
        for (var j = 0; j < length; j++) {
            for (var i = 0; i < length; i++) {
                arr[i][j] = j + 1;
            }
        }
        return arr;
    };

    this.getGorMatrix = function (length) {
        var arr = this.getZeroMatrix(length);
        for (var j = 0; j < length; j++) {
            for (var i = 0; i < length; i++) {
                arr[i][j] = i + 1;
            }
        }
        return arr;
    };

    this.getSpiralMatrix = function (length) {
        var arr = this.getZeroMatrix(length);
        var x = 0;
        var y = 0;
        var value = 1;
        direction = 'right';
        for (var i = 0; i < length ** 2; i++) {
            if (arr[y][x] === 0) {
                arr[y][x] = value;
                value++;
            }
            switch (direction) {
                case 'right':
                    if (arr[x + 1] && arr[y][x + 1] !== undefined && arr[y][x + 1] === 0) {
                        x++;
                    } else {
                        direction = 'down';
                        y++
                    }
                    break;
                case 'down':
                    if (arr[y + 1] && arr[y + 1][x] !== undefined && arr[y + 1][x] === 0) {
                        y++;
                    } else {
                        direction = 'left';
                        x--
                    }
                    break;
                case 'left':
                    if (x - 1 >= 0 && arr[y][x - 1] !== undefined && arr[y][x - 1] === 0) {
                        x--;
                    } else {
                        direction = 'up';
                        y--
                    }
                    break;
                case 'up':
                    if (y - 1 > 0 && arr[y - 1][x] !== undefined && arr[y - 1][x] === 0) {
                        y--;
                    } else {
                        direction = 'right';
                        x++
                    }
                    break;
            }
            console.log(x, y);
            console.log(direction);
        } return arr;
    };

    this.getLaripsMatrix = function (length) {
        var arr = this.getZeroMatrix(length);
        var x = 0;
        var y = 0;
        var value = length ** 2;
        direction = 'right';
        for (var i = 0; i < length ** 2; i++) {
            if (arr[y][x] === 0) {
                arr[y][x] = value;
                value--;
            }
            switch (direction) {
                case 'right':
                    if (arr[x + 1] && arr[y][x + 1] !== undefined && arr[y][x + 1] === 0) {
                        x++;
                    } else {
                        direction = 'down';
                        y++
                    }
                    break;
                case 'down':
                    if (arr[y + 1] && arr[y + 1][x] !== undefined && arr[y + 1][x] === 0) {
                        y++;
                    } else {
                        direction = 'left';
                        x--
                    }
                    break;
                case 'left':
                    if (x - 1 >= 0 && arr[y][x - 1] !== undefined && arr[y][x - 1] === 0) {
                        x--;
                    } else {
                        direction = 'up';
                        y--
                    }
                    break;
                case 'up':
                    if (y - 1 > 0 && arr[y - 1][x] !== undefined && arr[y - 1][x] === 0) {
                        y--;
                    } else {
                        direction = 'right';
                        x++
                    }
                    break;
            }
            console.log(x, y);
            console.log(direction);
        } return arr;
    };
}