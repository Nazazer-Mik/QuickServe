import React, { useEffect } from "react";
import * as THREE from "three";

export default function RectBg({ active }: { active: boolean }) {
  const CAMERA_DISTANCE = 100;
  const FOV = 75;
  const CUBE_SIZE = 20;

  const containerRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const [width, height] = [
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    ];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#2A9D8F");
    const camera = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(width, height);

    renderer.domElement.style.width = width + "px";
    renderer.domElement.style.height = height + "px";

    //

    const target = new THREE.Vector2();
    camera.getViewSize(CAMERA_DISTANCE, target);
    const viewportDims = { width: target.width, height: target.height };

    for (let i = 0; i < viewportDims.width / CUBE_SIZE; i++) {
      for (let j = 0; j < viewportDims.height / CUBE_SIZE; j++) {
        const geometry = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, 0.1);
        const material = new THREE.MeshBasicMaterial({ color: "#000" });
        const cube = new THREE.Mesh(geometry, material);

        cube.position.setX(
          -viewportDims.width / 2 + CUBE_SIZE / 2 + i * CUBE_SIZE
        );
        cube.position.setY(
          viewportDims.height / 2 - CUBE_SIZE / 2 - j * CUBE_SIZE
        );

        scene.add(cube);
        setTimeout(
          () => {
            setInterval(() => {
              cube.rotateX(0.015);
              cube.rotateY(0.015);
            }, 10);
          },
          100 * j + 100 * i
        );
      }
    }

    //

    camera.position.z = CAMERA_DISTANCE;

    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(renderer.domElement);

    const animate = () => {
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
      className="absolute inset-0 -z-1 overflow-x-hidden"
    />
  );
}
