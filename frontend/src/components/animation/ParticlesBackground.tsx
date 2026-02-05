import React from "react";
import * as THREE from "three";
import { RollingCube } from "./RollingCube";

const FOV = 75;
const TOTAL_CUBES = 15;

export default function ParticlesBackground() {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!containerRef.current) return;

    // HTML size of canvas element
    const [width, height] = [
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    ];

    // ------ Scene ------
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f5f5f5");

    // ------ Camera ------
    const DISTANCE_TO_PLANE = 50;
    const aspectRatio = width / height;
    const camera = new THREE.PerspectiveCamera(FOV, aspectRatio, 0.1, 1000);
    camera.position.z = DISTANCE_TO_PLANE;

    // ------ Renderer ------
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Set cavnas to be the size of full window
    renderer.domElement.style.width = width + "px";
    renderer.domElement.style.height = height + "px";

    renderer.shadowMap.enabled = true;

    // ------ Plane ------
    const planeWidth =
      2 * 2 * DISTANCE_TO_PLANE * Math.tan((37.5 * Math.PI) / 180);
    const planeHeight = planeWidth / aspectRatio;
    const planeGeo = new THREE.PlaneGeometry(planeWidth, planeHeight);
    const planeMat = new THREE.MeshPhongMaterial({ color: "#f5f5f5" }); //f5f5f5
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.receiveShadow = true;

    // ------ Light ------
    const light = new THREE.DirectionalLight("white", 3.5);
    light.position.set(5, 5, DISTANCE_TO_PLANE / 3);
    light.castShadow = true;

    light.shadow.camera = new THREE.OrthographicCamera(
      -planeWidth / 2,
      planeWidth / 2,
      planeHeight / 2,
      -planeHeight / 2,
      0.1,
      2 * DISTANCE_TO_PLANE,
    );
    light.shadow.mapSize.width = 2 * 2048;
    light.shadow.mapSize.height = 2 * 2048;

    scene.add(plane, light);

    // ------ Canvas ------
    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(renderer.domElement);

    // ------ Cubes ------
    const loader = new THREE.TextureLoader();

    function loadColorTexture(path: string) {
      const texture = loader.load(path);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    }

    const side = new THREE.MeshBasicMaterial({
      map: loadColorTexture("../../src/assets/block/side.png"),
    });
    const materials = [
      side,
      side,
      new THREE.MeshBasicMaterial({
        map: loadColorTexture("../../src/assets/block/top.png"),
      }),
      new THREE.MeshBasicMaterial({
        map: loadColorTexture("../../src/assets/block/bottom.png"),
      }),
      side,
      side,
    ];

    const cubes: RollingCube[] = [];

    const intervalId = setInterval(createCubes, 2000);
    function createCubes() {
      if (cubes.length < TOTAL_CUBES) {
        cubes.push(
          new RollingCube(
            scene,
            {
              width: planeWidth,
              height: planeHeight,
            },
            materials,
          ),
        );
      } else {
        clearInterval(intervalId);
      }
    }

    // ------ Animation speed control ------
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();

      cubes.forEach((c) => {
        c.move(delta);
      });

      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(animate);

    return () => {
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-screen h-screen -z-1"
    />
  );
}
