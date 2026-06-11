// ---------------- THREE JS ----------------
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Hologram Cube
const geometry = new THREE.BoxGeometry();

const material = new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    wireframe: true
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

camera.position.z = 4;

// Animation
function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}
animate();

// ---------------- HAND TRACKING ----------------
const videoElement = document.getElementById("video");

const hands = new Hands({
    locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});

hands.onResults(onResults);

function onResults(results) {
    if (results.multiHandLandmarks?.length > 0) {
        const hand = results.multiHandLandmarks[0];

        const x = hand[8].x;
        const y = hand[8].y;

        cube.position.x = (x - 0.5) * 6;
        cube.position.y = -(y - 0.5) * 6;
    }
}

// Camera
const cameraUtils = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 640,
    height: 480
});

cameraUtils.start();
