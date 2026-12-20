"use client";

import * as T from "three";
import { buildWheel } from "./wheel";
import type { ParaisoSceneApi, SceneStage } from "./contract";
export type { ParaisoSceneApi, SceneStage } from "./contract";

const particleCount = 72;

// A câmera percorre um arco em torno do eixo da roda. O progresso aproxima
// o enquadramento sem mover a pinça em relação ao disco.
const poses = {
  hero: [-.55, .16, 6.55],
  foam: [.25, .28, 6.65],
  finish: [-.13, -.09, 6.3],
  tire: [-.86, .32, 6.45],
} as const;

function bubbles() {
  const geometry = new T.BufferGeometry();
  const positions = new T.BufferAttribute(new Float32Array(particleCount * 3), 3);
  geometry.setAttribute("position", positions);
  // Um ponto por bolha. O fragment shader cria o aro sem carregar uma textura.
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { opacity: { value: 0 }, scale: { value: 1 } },
    vertexShader: `
      uniform float scale;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * p;
        gl_PointSize = scale * (5. + 9. * abs(sin(position.x * 12.))) / -p.z;
      }`,
    fragmentShader: `
      uniform float opacity;
      void main() {
        vec2 p = gl_PointCoord - .5;
        float r = length(p);
        float rim = smoothstep(.31,.44,r) * (1. - smoothstep(.44,.5,r));
        float spot = 1. - smoothstep(.03,.13,length(p + .23));
        gl_FragColor = vec4(.91,.96,1., opacity * (.55 * rim + spot + .08 * (1. - smoothstep(.4,.5,r))));
      }`,
  });
  const cloud = new T.Points(geometry, material);
  cloud.frustumCulled = false;
  function update(time: number, opacity: number) {
    cloud.visible = opacity > .005;
    if (!cloud.visible) return;
    material.uniforms.opacity.value = opacity;
    for (let i = 0; i < particleCount; i++) {
      const y = (i * 1.79 + time * (.31 + (i % 5) * .07)) % 5 - 2.5;
      positions.setXYZ(i, 1.94 * Math.sin(34 * i) + .08 * Math.cos(i + time), y, 1.2 + .45 * Math.cos(i));
    }
    positions.needsUpdate = true;
  }
  return { cloud, update };
}

/** Uma instância por montagem. A cena é dona dos recursos GPU e dos observadores.
 * O canvas é descartável e nunca é reutilizado após a perda do contexto. */
export class ParaisoScene implements ParaisoSceneApi {
  private renderer?: T.WebGLRenderer;
  private world = new T.Scene();
  private camera = new T.PerspectiveCamera(42, 1, .1, 24);
  private foam = bubbles();
  private rotor = new T.Group();
  private rotation = 0;
  private scrollRotation = 0;
  private studio = new T.DirectionalLight(0xfff6ed, 3.1);
  private target = new T.Vector3(...poses.hero);
  private pose = this.target.clone();
  private stage: SceneStage = "hero";
  private opacity = 0;
  private time = 0;
  private previous = 0;
  private frame = 0;
  private visible = false;
  private paused = false;
  private intersection?: IntersectionObserver;
  private bounds?: ResizeObserver;

  init(canvas: HTMLCanvasElement) {
    if (this.renderer) return;
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context || context.isContextLost()) {
      canvas.remove();
      return;
    }
    this.renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    const wheel = new T.Group();
    this.world.add(wheel, this.foam.cloud, this.studio, new T.HemisphereLight(0xe4eeff, 0x716572, 1.25));
    wheel.add(this.rotor);
    buildWheel(this.rotor, wheel);
    const rim = new T.DirectionalLight(0xff1822, 3.8);
    rim.position.set(-4, 1, -2);
    const fill = new T.DirectionalLight(0xc4dbff, 1.5);
    fill.position.set(4, -2, 2);
    this.world.add(rim, fill);
    this.intersection = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.sync();
    });
    this.intersection.observe(canvas);
    this.bounds = new ResizeObserver(this.resize);
    this.bounds.observe(canvas);
    document.addEventListener("visibilitychange", this.sync);
    window.addEventListener("resize", this.resize);
    this.resize();
  }

  setStage(stage: SceneStage, progress: number) {
    const p = Number.isFinite(progress) ? T.MathUtils.clamp(progress, 0, 1) : 0;
    this.stage = stage;
    const [angle, elevation, distance] = poses[stage];
    this.rotation = stage === "hero" ? -4.6 * p : stage === "tire" ? -1.4 * p : 0;
    // No início da descida, a câmera passa da lateral à face do aro.
    this.target.set(angle + (stage === "hero" ? .84 : .18) * p, elevation, distance - .52 * p);
  }

  pause() { this.paused = true; this.sync(); }
  resume() { this.paused = false; this.sync(); }

  // A resolução cresce ao quadrado do DPR, especialmente cara em celulares.
  resize = () => {
    const renderer = this.renderer;
    if (!renderer) return;
    const { clientWidth: width, clientHeight: height } = renderer.domElement;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2);
    renderer.setDrawingBufferSize(width, height, dpr);
    this.foam.cloud.material.uniforms.scale.value = height * dpr / 370;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  // A pausa manual permanece ativa mesmo se a aba ou a interseção mudar.
  private sync = () => {
    if (!this.renderer || !this.visible || document.hidden || this.paused) {
      cancelAnimationFrame(this.frame);
      this.frame = this.previous = 0;
    } else if (!this.frame) {
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  private tick = (now: number) => {
    const renderer = this.renderer;
    if (!renderer) return;
    // O reflexo é lento. Evita renderizar a 90/120 Hz em telas de alta frequência.
    if (now - this.previous < 1000 / 30 - 1) {
      this.frame = requestAnimationFrame(this.tick);
      return;
    }
    const dt = Math.min(.1, (now - this.previous) / 1000);
    this.previous = now;
    this.time += dt;
    // Amortecimento independente da taxa de quadros evita saltos ao inverter o scroll.
    const blend = 1 - Math.exp(-6 * dt);
    // Uma volta com desaceleração, somada ao scroll para não travar a interação.
    this.scrollRotation += (this.rotation - this.scrollRotation) * blend;
    const intro = Math.max(0, 1 - this.time / 1.55);
    this.rotor.rotation.z = this.scrollRotation + Math.PI * 2 * intro ** 2;
    this.pose.lerp(this.target, blend);
    const { x, y, z } = this.pose;
    this.camera.position.setFromSphericalCoords(z / Math.min(1, this.camera.aspect), Math.PI/2 - y, x);
    this.camera.lookAt(0, 0, 0);
    this.opacity += (Number(this.stage === "foam") - this.opacity) * blend;
    this.foam.update(this.time, this.opacity);
    this.studio.position.set(1 + 3 * Math.sin(this.time * .55 + this.rotor.rotation.z), 4, 3);
    renderer.render(this.world, this.camera);
    const canvas = renderer.domElement;
    if (!canvas.dataset.triangles) {
      canvas.dataset.triangles = String(renderer.info.render.triangles);
      canvas.style.opacity = "1";
    }
    const points = String(renderer.info.render.points);
    if (canvas.dataset.points !== points) canvas.dataset.points = points;
    this.frame = requestAnimationFrame(this.tick);
  };

  dispose() {
    this.pause();
    this.intersection?.disconnect();
    this.bounds?.disconnect();
    document.removeEventListener("visibilitychange", this.sync);
    window.removeEventListener("resize", this.resize);
    const geometries = new Set<T.BufferGeometry>();
    const materials = new Set<T.Material>();
    this.world.traverse((node) => {
      if (node instanceof T.InstancedMesh) node.dispose();
      if (node instanceof T.Mesh || node instanceof T.Points) {
        geometries.add(node.geometry);
        for (const material of [node.material].flat()) materials.add(material);
      }
    });
    geometries.forEach((geometry) => geometry.dispose());
    // Os shaders procedurais não alocam mapas de textura.
    materials.forEach((material) => material.dispose());
    this.world.clear();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer = undefined;
  }
}
