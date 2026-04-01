class Cube extends Figures {
    constructor(){
        super();
        this.points.push(new Point(10,10,10));
        this.points.push(new Point(10,10,10));
        this.points.push(new Point(10,-10,10));
        this.points.push(new Point(-10,10,-10));
        this.points.push(new Point(10,10,10));
        this.points.push(new Point(10,10,10));
        this.points.push(new Point(10,-10,-10));
        this.points.push(new Point(10,-10,-10));
    }
}