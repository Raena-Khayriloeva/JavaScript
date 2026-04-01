function MatrixPage() {
  function getMatrixHandler(event) {
    var length = Number(document.getElementById('matrix-length').value);
    if (length > 0) {
      var name = event.target.dataset.functionName;
      var arr = (new MathMatrix())[name](length);
      var str = '';
      for (var i = 0; i < arr.length; i++) {
        str += `[${arr[i].join(', ')}]<br>`;
      }
      var matrixOutput = document.getElementById('matrix-result');
      matrixOutput.innerHTML = str;
    }
  }

  this.init = function () {
    var buttons = document.querySelectorAll('.get-matrix');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', getMatrixHandler);
    }
  }
}
