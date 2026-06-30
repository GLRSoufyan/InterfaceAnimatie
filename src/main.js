import * as THREE from 'three';
import gsap from 'gsap';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(3, 3, 3);
scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambient);

// Opdracht 1.1: een kubus met een kleur
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x4f9dff });
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
scene.add(cube);

// Opdracht 1.2 (optioneel): een bol erbij
const sphereGeometry = new THREE.SphereGeometry(0.6, 32, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0xff6b6b });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.x = 2.5;
scene.add(sphere);

/* =========================================================
   WEEK 2 - Beweging toevoegen
   ========================================================= */

// Opdracht 2.2 (optioneel): de bol laten zweven met GSAP
gsap.to(sphere.position, {
  y: 0.8,
  duration: 1.5,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});


const kleuren = [0x4f9dff, 0xffd93d, 0x6bff8e, 0xff6b6b, 0xc56bff];

window.addEventListener('click', () => {
  const random = kleuren[Math.floor(Math.random() * kleuren.length)];
  cube.material.color.set(random);
});


function animate() {
  requestAnimationFrame(animate);

  // Opdracht 2.1: de kubus laten draaien
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
