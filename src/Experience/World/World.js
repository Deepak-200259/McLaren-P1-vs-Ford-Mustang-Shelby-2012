import Experience from '../Experience.js'
import Environment from './Environment.js'
import Floor from './Floor.js'
import Fox from './Fox.js'
import * as THREE from 'three'
import McLaren from './McLaren.js'
import Mustang from './Mustang.js'

export default class World {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        // Wait for resources
        this.resources.on('ready', () => {
            // Setup
            this.floor = new Floor()
            this.environment = new Environment()

            // Setup car selection listeners
            this.setCarSelection()
        })
    }

    setCarSelection() {
        const selectionScreen = document.querySelector('.car-selection-screen')
        const mcLarenBtn = document.querySelector('[data-car="mclaren"]')
        const mustangBtn = document.querySelector('[data-car="mustang"]')

        if (mcLarenBtn) {
            mcLarenBtn.addEventListener('click', () => {
                this.spawnCar('mclaren')
                selectionScreen.style.display = 'none'
            })
        }

        if (mustangBtn) {
            mustangBtn.addEventListener('click', () => {
                this.spawnCar('mustang')
                selectionScreen.style.display = 'none'
            })
        }
    }

    spawnCar(type) {
        // Remove previous car if exists
        if (this.mcLaren) {
            this.scene.remove(this.mcLaren.chassis)
            this.mcLaren = null
        }
        if (this.mustang) {
            this.scene.remove(this.mustang.chassis)
            this.mustang = null
        }

        // Spawn new car
        if (type === 'mclaren') {
            this.mcLaren = new McLaren()
        } else if (type === 'mustang') {
            this.mustang = new Mustang()
        }
    }

    update() {
        if (this.mcLaren) {
            this.mcLaren.update()
            this.experience.camera.follow(this.mcLaren.chassis)
        }
        if (this.mustang) {
            this.mustang.update()
            this.experience.camera.follow(this.mustang.chassis)
        }
    }
}
