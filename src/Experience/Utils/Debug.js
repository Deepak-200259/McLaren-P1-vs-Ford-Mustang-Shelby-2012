import CannonDebugger from 'cannon-es-debugger';
import * as dat from 'lil-gui'

export default class Debug {
    constructor(scene, cannonWorld) {
        this.scene = scene
        this.cannonWorld = cannonWorld
        this.active = window.location.hash === '#debug'

        if (this.active) {
            this.ui = new dat.GUI()
            this.cannonDebugger = new CannonDebugger(this.scene, this.cannonWorld);
        }
    }

    update() {
        if (this.active) {
            this.cannonDebugger.update()
        }
    }
}