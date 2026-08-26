export default class LuneMatrix {
    width
    height
    matrix = []

    constructor(width, height, defaultValue = null) {
        this.width = width
        this.height = height
        this.matrix = Array.from({ length: width * height }, () =>
            typeof defaultValue === "function" ? defaultValue() : defaultValue
        )
    }

    getWidth() {
        return this.width
    }

    getHeight() {
        return this.height
    }

    get(x, y) {
        if (!this.inBounds(x, y)) throw new Error(`Index out of bounds: (${x}, ${y})`)
        return this.matrix[this.index(x,y)]
    }

    set(x, y, elemento) {
        if (!this.inBounds(x, y)) throw new Error(`Index out of bounds: (${x}, ${y})`)
        this.matrix[this.index(x,y)] = elemento
    }

    inBounds(x, y) {
        return x >= 0 && x < this.width && y >= 0 && y < this.height
    }

    index(x, y) {
        return y * this.width + x
    }

    getAdj(x, y, diagonals = false) {
        const dirs = diagonals
            ? {
                N:  [0,-1],
                S:  [0,1],
                E:  [1,0],
                W:  [-1,0],
                NE: [1,-1],
                NW: [-1,-1],
                SE: [1,1],
                SW: [-1,1]
            }
            : {
                N: [0,-1],
                S: [0,1],
                E: [1,0],
                W: [-1,0]
            }

        const resultado = {}

        for (const dir in dirs) {
            const [dx, dy] = dirs[dir]
            const nx = x + dx
            const ny = y + dy

            resultado[dir] = this.inBounds(nx, ny)
                ? { x: nx, y: ny, dx, dy, value: this.get(nx, ny) }
                : null
        }

        return resultado
    }

    forEach(callback) {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                callback(this.get(x, y), x, y)
            }
        }
    }
    
    map(callback) {
        let newMatrix = new LuneMatrix(this.width, this.height)
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                newMatrix.set(x, y, callback(this.get(x,y),x,y))
            }
        }
        return newMatrix
    }

    isCenter(x, y) {
        const { x: cx, y: cy } = this.getCenterPos()
        return x === cx && y === cy
    }

    getCenter() {
        const { x, y } = this.getCenterPos()
        return this.get(x, y)
    }

    getCenterPos() {
        const centroX = Math.floor((this.width - 1) / 2)
        const centroY = Math.floor((this.height - 1) / 2)
        return { x: centroX, y: centroY }
    }

    getRelative(x, y, dx, dy) {
        return this.get(x+dx, y+dy)
    }

    getSize() {
        return this.width * this.height
    }
}