import { degToRad } from "@/utils";
import * as THREE from "three";

const START_ANGLE = 90;
const FINISH_ANGLE = 0;

const SPEED = -2.5;

export class RollingCube {
  private size = 2;
  private angle = START_ANGLE;

  private pivot: THREE.Object3D;
  private geometry: THREE.BoxGeometry;
  private material: THREE.MeshPhongMaterial;
  private cube: THREE.Mesh;

  private scene: THREE.Scene;

  constructor(scene: THREE.Scene) {
    this.pivot = new THREE.Object3D();

    this.geometry = new THREE.BoxGeometry(this.size, this.size, this.size);
    this.material = new THREE.MeshPhongMaterial({ color: "#ffcc00" });
    this.cube = new THREE.Mesh(this.geometry, this.material);

    this.cube.position.z = 1;
    this.cube.receiveShadow = true;
    this.cube.castShadow = true;

    this.scene = scene;

    this.startRoll();
  }

  startRoll() {
    this.angle = START_ANGLE;
    this.pivot.rotation.x = degToRad(this.angle);

    this.pivot.position.copy(this.cube.position);
    this.pivot.position.y += this.size / 2;
    this.pivot.position.z -= this.size / 2;

    this.scene.add(this.pivot);
    this.pivot.attach(this.cube);
  }

  resetRoll() {
    this.pivot.updateMatrixWorld();
    this.cube.applyMatrix4(this.pivot.matrixWorld);

    this.scene.add(this.cube);
    this.pivot.clear();
  }

  move() {
    this.pivot.rotation.x = degToRad(this.angle);
    this.angle += SPEED;

    if (this.angle <= FINISH_ANGLE) {
      this.pivot.rotation.x = degToRad(FINISH_ANGLE);
      this.resetRoll();
      this.startRoll();
    }
  }
}
