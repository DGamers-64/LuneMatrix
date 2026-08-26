export interface LuneMatrixAdjCell<T> {
    x: number
    y: number
    dx: number
    dy: number
    value: T
}

export type LuneMatrixAdj<T> = {
    N: LuneMatrixAdjCell<T> | null
    S: LuneMatrixAdjCell<T> | null
    E: LuneMatrixAdjCell<T> | null
    W: LuneMatrixAdjCell<T> | null
    NE?: LuneMatrixAdjCell<T> | null
    NW?: LuneMatrixAdjCell<T> | null
    SE?: LuneMatrixAdjCell<T> | null
    SW?: LuneMatrixAdjCell<T> | null
}

export default class LuneMatrix<T = any> {
    constructor(width: number, height: number, defaultValue?: T | (() => T))

    width: number
    height: number
    matrix: T[]

    getWidth(): number
    getHeight(): number

    get(x: number, y: number): T
    set(x: number, y: number, elemento: T): void

    inBounds(x: number, y: number): boolean
    index(x: number, y: number): number

    getAdj(x: number, y: number, diagonals?: boolean): LuneMatrixAdj<T>

    forEach(callback: (value: T, x: number, y: number) => void): void
    map<U>(callback: (value: T, x: number, y: number) => U): LuneMatrix<U>

    isCenter(x: number, y: number): boolean
    getCenter(): T
    getCenterPos(): { x: number, y: number }
    
    getRelative(x: number, y: number, dx: number, dy: number): T
    getSize(): number
}