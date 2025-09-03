import * as THREE from 'three'
import Experience from '../Experience.js'

export default class Environment {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.debug = this.experience.debug

        // Debug
        if (this.debug.active) {
            this.debugFolder = this.debug.ui.addFolder('environment')
        }

        this.setSunLight()
        this.setEnvironmentMap()
    }

    setSunLight() {
        this.ambient = new THREE.AmbientLight('#ffffff', 0)
        this.scene.add(this.ambient)
        // In setSunLight()
        this.sunLight = new THREE.DirectionalLight('#ffffff', 0);
        this.sunLight.castShadow = true;

        // Resolution (higher = sharper but slower)
        this.sunLight.shadow.mapSize.set(2048, 2048);

        // Cover a 500x500 plane centered at (0,0,0)
        const d = 300; // >= 250; extra margin helps
        this.sunLight.shadow.camera.left = -d;
        this.sunLight.shadow.camera.right = d;
        this.sunLight.shadow.camera.top = d;
        this.sunLight.shadow.camera.bottom = -d;
        this.sunLight.shadow.camera.near = 0.5;
        this.sunLight.shadow.camera.far = 400;

        this.sunLight.shadow.bias = -0.0005;       // reduce acne
        this.sunLight.shadow.normalBias = 0.04;    // tweak if needed

        // Put the sun high and at an angle to cover more ground
        this.sunLight.position.set(150, 200, -150);
        this.sunLight.target.position.set(0, 0, 0);
        this.scene.add(this.sunLight.target);

        this.scene.add(this.sunLight);

        // Debug
        if (this.debug.active) {
            this.debugFolder
                .add(this.sunLight, 'intensity')
                .name('sunLightIntensity')
                .min(0)
                .max(10)
                .step(0.001)

            this.debugFolder
                .add(this.sunLight.position, 'x')
                .name('sunLightX')
                .min(- 5)
                .max(5)
                .step(0.001)

            this.debugFolder
                .add(this.sunLight.position, 'y')
                .name('sunLightY')
                .min(- 5)
                .max(5)
                .step(0.001)

            this.debugFolder
                .add(this.sunLight.position, 'z')
                .name('sunLightZ')
                .min(- 5)
                .max(5)
                .step(0.001)
        }
    }

    setEnvironmentMap() {
        this.environmentMap = {}
        this.environmentMap.intensity = 0.3
        this.environmentMap.texture = this.resources.items.environmentMapTexture
        this.environmentMap.texture.colorSpace = THREE.SRGBColorSpace
        // this.environmentMap.texture.encoding = THREE.LinearEncoding;

        this.scene.environment = this.environmentMap.texture
        this.scene.background = this.environmentMap.texture

        // this.environmentMap.updateMaterials = () => {
        //     this.scene.traverse((child) => {
        //         if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        //             child.material.envMap = this.environmentMap.texture
        //             child.material.envMapIntensity = this.environmentMap.intensity
        //             child.material.needsUpdate = true
        //         }
        //     })
        // }
        // this.environmentMap.updateMaterials()

        // Debug
        if (this.debug.active) {
            this.debugFolder
                .add(this.environmentMap, 'intensity')
                .name('envMapIntensity')
                .min(0)
                .max(4)
                .step(0.001)
                .onChange(this.environmentMap.updateMaterials)
        }
    }
}