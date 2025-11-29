// Import existing functionality
import { initScene, initRenderer, initCamera } from './scene.js';
import { initControls } from './controls.js';
import { addObjects, animate } from './objects.js';
import { addEventListeners } from './events.js';
import { setupPlayButton } from './menu.js';
import { setupAudio } from './music.js';
import { setupEventListeners } from './button_func.js';
import * as THREE from 'three';

// Initialize scene, renderer, and camera
const scene = initScene();
const renderer = initRenderer();
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Optional: softer shadows
const camera = initCamera();

// Setup audio
setupAudio(camera);

// Initialize controls
const controls = initControls(camera, renderer.domElement);

// Add objects to the scene
const { cube, sphere, sphere2, sphereMaterial, sphereMaterial2 } = addObjects(scene);

// Add event listeners
addEventListeners(camera, renderer, controls);

// Start animation loop
animate(
    renderer,
    scene,
    camera,
    controls,
    cube,
    sphere,
    sphere2,
    sphereMaterial,
    sphereMaterial2
);

// Setup play button
setupPlayButton(controls);

