import React, { useEffect } from "react";
import * as THREE from "three";

class CubeFull {
  rotation: {
    x: number;
    y: number;
  } = { x: 0, y: 0 };
  delayPassed: number = 0;

  constructor(
    public cube: THREE.Mesh,
    public delay: number
  ) {}

  rotate(step: number) {
    const axis = new THREE.Vector3(1, 1, 0).normalize();
    this.cube.rotateOnAxis(axis, step);

    this.rotation.x += step;
    this.rotation.y += step;
  }
}

export default function RectBg({ active }: { active: boolean }) {
  const FRONT_COLOR = "#2A9D8F";
  // const FRONT_COLOR = "#F5F5F5";
  const BACK_COLOR = "#F5F5F5";
  // const BACK_COLOR = "#2A9D8F";

  const CAMERA_DISTANCE = 100;
  const FOV = 75;
  const CUBE_SIZE = 20;

  const ROTATION_STEP = -((2 * Math.PI) / 180); // To change speed change first number: x * Math.PI / 180

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const cubesRef = React.useRef<CubeFull[]>([]);

  const getViewportDims = (camera: THREE.PerspectiveCamera) => {
    const target = new THREE.Vector2();
    camera.getViewSize(CAMERA_DISTANCE, target);
    return { width: target.width, height: target.height };
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // HTML size of canvas element
    const [width, height] = [
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    ];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(FRONT_COLOR);
    const camera = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(width, height);

    // Set cavnas to be the size of full window
    renderer.domElement.style.width = width + "px";
    renderer.domElement.style.height = height + "px";

    // CUBES CREATION

    const viewportDims = getViewportDims(camera);

    for (let i = 0; i < viewportDims.width / CUBE_SIZE; i++) {
      for (let j = 0; j < viewportDims.height / CUBE_SIZE; j++) {
        const geometry = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, 0);

        // Coloring of the cube
        const white = new THREE.MeshBasicMaterial({
          color: FRONT_COLOR,
        });
        const green = new THREE.MeshBasicMaterial({
          color: BACK_COLOR,
        });

        const materials = [
          white, // right
          white, // left
          white, // top
          white, // bottom
          white, // front
          green, // back
        ];

        const cube = new THREE.Mesh(geometry, materials);

        // Initial position and rotation assignment
        cube.position.set(
          -viewportDims.width / 2 + CUBE_SIZE / 2 + i * CUBE_SIZE,
          viewportDims.height / 2 - CUBE_SIZE / 2 - j * CUBE_SIZE,
          0
        );
        cube.rotation.set(0, 0, 0);

        scene.add(cube);
        cubesRef.current.push(new CubeFull(cube, 2 * (i + j)));
      }
    }

    //

    camera.position.z = CAMERA_DISTANCE;

    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(renderer.domElement);

    const animate = () => {
      cubesRef.current.forEach((c) => {
        if (active && Math.round(c.rotation.x * 100) / 100 > -3.14) {
          if (c.delayPassed < c.delay) {
            c.delayPassed++;
            return;
          }

          c.rotate(ROTATION_STEP);
        }
      });

      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(animate);

    return () => {
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 -z-1 overflow-x-hidden"
    />
  );
}
