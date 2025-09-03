import * as THREE from 'three'
import Experience from './Experience.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export default class Camera {
    constructor() {
        this.experience = new Experience()
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.canvas = this.experience.canvas
        this.smoothCameraPosition = new THREE.Vector3(10, 10, 10)
        this.smoothCameraTarget = new THREE.Vector3()
        this.setInstance()
        this.setControls()
    }

    setInstance() {
        this.instance = new THREE.PerspectiveCamera(35, this.sizes.width / this.sizes.height, 0.1, 10000)
        this.instance.position.set(6, 4, 8)
        this.scene.add(this.instance)
    }

    setControls() {
        this.controls = new OrbitControls(this.instance, this.canvas)
        this.controls.enableDamping = true
    }

    resize() {
        this.instance.aspect = this.sizes.width / this.sizes.height
        this.instance.updateProjectionMatrix()
    }

    follow(target) {
        if (!target) return;

        const delta = this.experience.time.delta * 0.005;

        // Define camera offset (relative to car’s local space)
        const offset = new THREE.Vector3(0, 2.5, -10);

        // Transform offset into world space based on car orientation
        const cameraPosition = offset.clone().applyQuaternion(target.quaternion).add(target.position);

        // Target position (slightly above car center)
        const cameraTarget = target.position.clone().add(new THREE.Vector3(0, 0.65, 0));

        // Smooth lerp
        this.smoothCameraPosition.lerp(cameraPosition, delta * 5);
        this.smoothCameraTarget.lerp(cameraTarget, delta * 5);

        this.instance.position.copy(this.smoothCameraPosition);
        this.instance.lookAt(this.smoothCameraTarget);
    }

    update() {
        this.controls.update()
    }
}