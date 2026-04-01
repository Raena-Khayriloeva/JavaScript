class Sphere extends Figare {
    constructor(R =10,count = 20) {
        super();
        for (let teta=0; teta <Math.PI; teta+= Math.PI/count){
            for (let phi=0; phi<Math.PI*2; phi+=Math.PI*2/count) {
                const x=R*sin(phi)*sin(teta);
                const z=R*cos(phi)*sin(teta);
                const y=R+sin(teta);
                this.points.push(new Point(x,y,z));
            
            }
        }
    }
}