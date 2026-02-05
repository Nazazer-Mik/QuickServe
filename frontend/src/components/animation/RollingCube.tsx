import * as THREE from "three";

// Angles for turning the cube
const START_ANGLE = 90;
const FINISH_ANGLE = 0;

// Speed of turning the cube
const SPEED = 250;

// Max threshold of spawning cube beyond the map
const SPAWN_OFFSET = 8;

// Padding for vertices of cube inside the map
const SPAWN_PADDING = 30;

export interface IMapSize {
  width: number;
  height: number;
}

type Direction = "left" | "right" | "up" | "down";
type EulerAxis = Pick<THREE.Euler, "x" | "y">;

export class RollingCube {
  private size = 2;
  private angle = START_ANGLE;

  private pivot: THREE.Object3D;
  private geometry: THREE.BoxGeometry;
  //   private material: THREE.MeshPhongMaterial;
  private cube: THREE.Mesh;

  private scene: THREE.Scene;

  private mapSize: IMapSize;

  // Movement config
  private direction!: Direction;
  private speedSign: number = 1;
  private directionSign: number = 1;
  private rotationAxis: keyof EulerAxis = "x";
  private pivotAxis: keyof EulerAxis = "y";

  constructor(
    scene: THREE.Scene,
    mapSize: IMapSize,
    materials: THREE.MeshBasicMaterial[],
  ) {
    this.pivot = new THREE.Object3D();

    this.geometry = new THREE.BoxGeometry(this.size, this.size, this.size);
    // this.material = new THREE.MeshPhongMaterial({ map: texture });
    // this.material = new THREE.MeshPhongMaterial({ color: "#ffcc00" });
    this.cube = new THREE.Mesh(this.geometry, materials);

    this.cube.position.z = 1 - 0.001;
    this.cube.receiveShadow = true;
    this.cube.castShadow = true;

    this.scene = scene;
    this.mapSize = mapSize;

    this.setupTrajectory();
    this.startRoll();
  }

  // Interval here is [-value/2 + SPAWN_PADDING, value/2 - SPAWN_PADDING]
  private generatePosInsideInterval(value: number): number {
    const randomPos = Math.random() * value - value / 2;
    const padding = -1 * Math.sign(randomPos) * SPAWN_PADDING;
    return randomPos + padding;
  }

  private getStartAngle() {
    return this.speedSign * -1 * START_ANGLE;
  }

  private getFinishAngle() {
    return FINISH_ANGLE;
  }

  private setupTrajectory() {
    // Choose direction
    const directions: Direction[] = ["left", "right", "up", "down"];
    const randomIndex = Math.floor(Math.random() * 4);
    this.direction = directions[randomIndex];

    // Set starting position depending on direction
    switch (this.direction) {
      case "left":
        this.cube.position.x =
          this.mapSize.width / 2 +
          SPAWN_OFFSET / 3 +
          Math.random() * SPAWN_OFFSET;
        this.cube.position.y = this.generatePosInsideInterval(
          this.mapSize.height,
        );

        this.rotationAxis = "y";
        this.pivotAxis = "x";
        this.speedSign = -1;
        this.directionSign = 1;
        this.cube.rotation.z = Math.PI / 2;
        break;
      case "right":
        this.cube.position.x =
          -this.mapSize.width / 2 - SPAWN_OFFSET - Math.random() * SPAWN_OFFSET;
        this.cube.position.y = this.generatePosInsideInterval(
          this.mapSize.height,
        );

        this.rotationAxis = "y";
        this.pivotAxis = "x";
        this.speedSign = 1;
        this.directionSign = 1;
        this.cube.rotation.z = Math.PI / 2;
        break;
      case "up":
        this.cube.position.y =
          -this.mapSize.height / 2 -
          SPAWN_OFFSET -
          Math.random() * SPAWN_OFFSET;
        this.cube.position.x = this.generatePosInsideInterval(
          this.mapSize.width,
        );

        this.rotationAxis = "x";
        this.pivotAxis = "y";
        this.speedSign = -1;
        this.directionSign = -1;
        this.cube.rotation.z = 0;
        break;
      case "down":
        this.cube.position.y =
          this.mapSize.height / 2 + SPAWN_OFFSET + Math.random() * SPAWN_OFFSET;
        this.cube.position.x = this.generatePosInsideInterval(
          this.mapSize.width,
        );

        this.rotationAxis = "x";
        this.pivotAxis = "y";
        this.speedSign = 1;
        this.directionSign = -1;
        this.cube.rotation.z = 0;
        break;
    }
  }

  startRoll() {
    this.angle = this.getStartAngle();
    this.pivot.rotation[this.rotationAxis] = THREE.MathUtils.degToRad(
      this.angle,
    );

    this.pivot.position.copy(this.cube.position);
    this.pivot.position[this.pivotAxis] +=
      (this.directionSign * (this.speedSign * this.size)) / 2;
    this.pivot.position.z -= this.size / 2;

    this.scene.add(this.pivot);
    this.pivot.attach(this.cube);
  }

  resetRoll() {
    this.pivot.updateMatrixWorld();
    this.cube.applyMatrix4(this.pivot.matrixWorld);

    this.scene.add(this.cube);
    this.pivot.clear();

    if (
      (this.direction === "down" &&
        this.pivot.position.y < -this.mapSize.height / 2 - SPAWN_OFFSET / 2) ||
      (this.direction === "up" &&
        this.pivot.position.y > this.mapSize.height / 2 + SPAWN_OFFSET / 2) ||
      (this.direction === "left" &&
        this.pivot.position.x < -this.mapSize.width / 2 - SPAWN_OFFSET / 2) ||
      (this.direction === "right" &&
        this.pivot.position.x > this.mapSize.width / 2 + SPAWN_OFFSET / 2)
    ) {
      this.setupTrajectory();
    }
  }

  move(delta: number) {
    this.pivot.rotation[this.rotationAxis] = THREE.MathUtils.degToRad(
      this.angle,
    );
    this.angle += this.speedSign * SPEED * delta;

    if (this.speedSign * -1 * this.angle <= this.getFinishAngle()) {
      this.pivot.rotation[this.rotationAxis] = THREE.MathUtils.degToRad(
        this.getFinishAngle(),
      );
      this.resetRoll();
      this.startRoll();
    }
  }

  getPosition() {
    return {
      x: this.pivot.position.x,
      y: this.pivot.position.y,
    };
  }
}
