function ShotPage() {
    var isManual = false;
    var score = 0;

    function shotMeHandler() {
        var target = new Target();
        if (isManual) {
            var x = Number(document.getElementById('x').value);
            var y = Number(document.getElementById('y').value);
            if (!isNaN(x) && !isNaN(y)) {
                score += target.shot(x, y);
            }
        } else {
            var count = Number(document.getElementById('count').value);
            if (count > 0) {
                for (var i = 0; i < count; i++) {
                    var x = Math.random() * 4 - 2;
                    var y = Math.random() * 4 - 2;
                    score += target.shot(x, y);
                }
            }
        }
    }

    this.init = function () {
        document.getElementById('shotMe').addEventListener('click', shotMeHandler);
        //document.getElementById('isManual').addEventListener('change', shotMeHandler);
    }
}