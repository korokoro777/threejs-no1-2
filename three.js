import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();

const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
renderer.setClearColor(0xffffff, 1.0);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(2, 2, 5)
//camera.lookAt(scene.position);
const controls = new OrbitControls(camera, renderer.domElement);
const helper = new THREE.CameraHelper(camera);
scene.add(helper);
const axes = new THREE.AxisHelper(5);
scene.add(axes);
const gridHelper = new THREE.GridHelper();
gridHelper.position.y = -1;
scene.add( gridHelper );

//cube
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshNormalMaterial();
const cube = new THREE.Mesh(geometry, material);
cube.position.y = 1;
scene.add(cube);

onResize();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", onResize);
function animate() {
  renderer.render(scene, camera);
}
function onResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
