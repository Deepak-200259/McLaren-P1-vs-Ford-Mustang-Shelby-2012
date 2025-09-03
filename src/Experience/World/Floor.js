import * as THREE from 'three'
import * as CANNON from 'cannon-es';
import Experience from '../Experience.js'

export default class Floor {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.world = this.experience.cannonWorld;
        this.setGeometry()
        this.setTextures()
        this.setMaterial()
        this.setMesh()
        // this.grid = new THREE.GridHelper(1000)
        // this.scene.add(this.grid)
        this.setBody()
    }

    setGeometry() {
        this.geometry = new THREE.PlaneGeometry(5000, 5000);
    }

    setTextures() {
        this.textures = {}

        this.textures.color = this.resources.items.grassColorTexture
        this.textures.color.colorSpace = THREE.SRGBColorSpace
        this.textures.color.repeat.set(1000, 1000)
        this.textures.color.wrapS = THREE.RepeatWrapping
        this.textures.color.wrapT = THREE.RepeatWrapping

        this.textures.normal = this.resources.items.grassNormalTexture
        this.textures.normal.repeat.set(1000, 1000)
        this.textures.normal.wrapS = THREE.RepeatWrapping
        this.textures.normal.wrapT = THREE.RepeatWrapping
    }

    setMaterial() {
        this.material = new THREE.MeshStandardMaterial({
            map: this.textures.color,
            normalMap: this.textures.normal
        })
    }

    setMesh() {
        this.mesh = new THREE.Mesh(this.geometry, this.material)
        this.mesh.rotation.x = - Math.PI * 0.5
        this.mesh.receiveShadow = true
        this.scene.add(this.mesh)
    }

    setBody() {
        const floorS = new CANNON.Plane();
        const floorB = new CANNON.Body();
        floorB.mass = 0;

        floorB.addShape(floorS);
        this.world.addBody(floorB);

        floorB.quaternion.setFromAxisAngle(
            new CANNON.Vec3(-1, 0, 0),
            Math.PI * 0.5
        );

    }
}