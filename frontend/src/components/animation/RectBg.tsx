import React, { useEffect } from "react";
import * as THREE from "three";

export default function RectBg({ active }: { active: boolean }) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const [width, height] = [
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    ];

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(width, height);

    renderer.domElement.style.width = width + "px";
    renderer.domElement.style.height = height + "px";

    const geometry = new THREE.BoxGeometry(10, 10, 10);
    const material = new THREE.MeshBasicMaterial({ color: "#2A9D8F" });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    camera.position.z = 15;

    console.log(
      "Viewport sizes: " +
        camera.viewport?.width +
        ":" +
        camera.viewport?.height
    );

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
