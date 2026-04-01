function Math2D (){
  this.getZero = function (f,a,b,eps =0.0001) {
    if (a === b) return null;
    if (a > b) {
      var c = a;
      a = b;
      b= c ;
    }
    if (f(a) === 0) return a;
    if (f(b) === 0) return b;
    if (f(a)* f(b)>0) return null;
    var x = (a + b) /2;
    if (Math.abs (f(x)) <=eps) return x;
    if (f(a) * f(x) <= 0) return this.getZero(f,a,x,eps);
    if (f(x) * f(b) <=0) return this.getZero(f,x,b,eps);
    return null;
  }

  this.getAllZeros = function (f,a,b,eps = 0.0001){

  }
}