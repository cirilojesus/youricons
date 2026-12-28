declare module "clipper-lib" {
    type IntPoint = { X: number; Y: number };
    type Paths = IntPoint[][];
    const ClipperLib: {
        Clipper: new () => {
            AddPaths(paths: Paths, type: number, closed: boolean): boolean;
            Execute(operation: number, solution: Paths, subject: number, clip: number): boolean;
        };
        PolyType: { ptSubject: number; ptClip: number };
        ClipType: { ctUnion: number; ctDifference: number };
        PolyFillType: { pftNonZero: number };
    };
    export default ClipperLib;
}
