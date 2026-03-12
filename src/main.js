import * as THREE from 'three'
import {OrbitControls} from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000)
const canvas = document.querySelector("#c")
const renderer = new THREE.WebGLRenderer({canvas})

const controls = new OrbitControls(camera, renderer.domElement)

const sunGeometry = new THREE.SphereGeometry(2, 32, 32)
const earthGeometry = new THREE.SphereGeometry(1, 32, 32)
const sunMaterial = new THREE.MeshBasicMaterial({color: 0xffff00 })
const earthMaterial = new THREE.MeshStandardMaterial({color: 0x2266ff })

const loader = new THREE.TextureLoader()
const textureEarth = loader.load('src/assets/resources/models/earth/textures/earth.jpeg')
textureEarth.colorSpace = THREE.SRGBColorSpace
const earthMap = new THREE.MeshStandardMaterial({map: textureEarth})
const sunMap = new THREE.MeshBasicMaterial({
    map: loader.load('src/assets/resources/models/sun/textures/sun.jpeg')
})

const sunMesh = new THREE.Mesh(sunGeometry, sunMap)
const earthMesh = new THREE.Mesh(earthGeometry, earthMap)

const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.1)
scene.add(ambientLight)

const sunlight = new THREE.PointLight(0xFFFFFF, 150)
sunMesh.add(sunlight)

scene.add(sunMesh)
scene.add(earthMesh)
scene.background = new THREE.Color(0x132038)

const earthOrbit = new THREE.Object3D()
earthOrbit.position.set(0, 0, 0)
scene.add(earthOrbit)

earthOrbit.add(earthMesh)

earthMesh.position.x = 7

renderer.setAnimationLoop(animate)
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

camera.position.set(0, 5, 10)

function animate(time) {
    // rotates the earth around the earthOrbit pivot at (x0,y0,z0)
    earthOrbit.rotation.y += .005
    // rotates the earth around its own axis
    earthMesh.rotation.y += 0.005

    sunMesh.rotation.y += 0.001

    controls.update()
    renderer.render(scene, camera)
}
