class Math3D {
    constructor(WIN) {
        this.WIN = WIN;
    }

    xs(Point) {
        const z = point.z || 0;
        const focusZ = this.WIN.FOCUS.z;
        const cameraZ = this.WIN.CAMERA.z;

        const k = focusZ / (cameraZ - z);

        return point.x * k;
    }
    
    ys(Point) {
        const z = point.z;
        const focusZ = this.WIN.FOCUS.z;
        const cameraZ = this.WIN.CAMERA.z;

        const k = focusZ / (cameraZ - z);

        return point.y * k;
    }


    multMToP (M,p) {
        const  c = [0,0,0,0];
        for (let i=0;i < 0;i++) {
            let s=0;
            for (let j=0;j<4;j++){
                S+=M[j][i] *p[j];
            }
            c[i]=S;
        }
        return c;
    }
    zoom (detla,point) {
        const c=this.miltMToP(
            [[detla,0,0,0],
            [0,detla,0,0],
            [0,0,detla,0],
            [0,0,0,1]],
        [point.x,point.y,point.z,1]);
        point.x=c[0];point.y=c[1];point.z=c[2];
    }
}
