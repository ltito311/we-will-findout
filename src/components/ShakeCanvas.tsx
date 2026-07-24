import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Shake } from "../lib/types";

/**
 * Procedural milkshake cup — no external .glb.
 * LatheGeometry tapered cup, clipped-sphere dome lid, cylinder straw,
 * separate liquid mesh tinted per flavour, garnish as orbiting sprites.
 * Flavour changes lerp colours each frame for a smooth transition.
 */

const CUP_PROFILE = [
  new THREE.Vector2(0.0, 0.02),
  new THREE.Vector2(0.55, 0.02),
  new THREE.Vector2(0.6, 0.08),
  new THREE.Vector2(0.74, 1.1),
  new THREE.Vector2(0.85, 2.0),
  new THREE.Vector2(0.9, 2.04),
  new THREE.Vector2(0.9, 2.14),
  new THREE.Vector2(0.86, 2.14),
];

const LIQUID_PROFILE = [
  new THREE.Vector2(0.0, 0.06),
  new THREE.Vector2(0.52, 0.06),
  new THREE.Vector2(0.7, 1.1),
  new THREE.Vector2(0.8, 1.98),
  new THREE.Vector2(0.0, 1.98),
];

const GARNISH_COUNT = 9;

/** Soft radial dot texture drawn in-code so sprites need no image assets. */
function makeDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2, size / 2, size * 0.1,
    size / 2, size / 2, size * 0.5,
  );
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.7, "rgba(255,255,255,0.9)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function ShakeModel({ shake }: { shake: Shake }) {
  const group = useRef<THREE.Group>(null);
  const liquidMat = useRef<THREE.MeshStandardMaterial>(null);
  const strawMat = useRef<THREE.MeshStandardMaterial>(null);
  const creamMat = useRef<THREE.MeshStandardMaterial>(null);
  const sprites = useRef<(THREE.Sprite | null)[]>([]);
  const garnishSize = useRef(shake.garnish.size);

  const dotTexture = useMemo(makeDotTexture, []);
  const targets = useMemo(
    () => ({
      liquid: new THREE.Color(shake.liquid),
      straw: new THREE.Color(shake.straw),
      cream: new THREE.Color(shake.cream),
      garnish: new THREE.Color(shake.garnish.color),
    }),
    [shake],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Slow idle rotation with a gentle bob.
    if (group.current) {
      group.current.rotation.y += delta * 0.25;
      group.current.position.y = Math.sin(t * 0.8) * 0.05 - 1.5;
    }
    // Smooth colour transitions on flavour change.
    const k = 1 - Math.exp(-4 * delta);
    liquidMat.current?.color.lerp(targets.liquid, k);
    strawMat.current?.color.lerp(targets.straw, k);
    creamMat.current?.color.lerp(targets.cream, k);
    garnishSize.current += (shake.garnish.size - garnishSize.current) * k;

    // Garnish sprites orbit the cup, tinting toward the flavour colour.
    sprites.current.forEach((sprite, i) => {
      if (!sprite) return;
      const phase = (i / GARNISH_COUNT) * Math.PI * 2;
      const angle = t * 0.45 + phase;
      const radius = 1.45 + Math.sin(phase * 3) * 0.25;
      sprite.position.set(
        Math.cos(angle) * radius,
        1.1 + Math.sin(t * 0.9 + phase * 2) * 0.55,
        Math.sin(angle) * radius,
      );
      const s = garnishSize.current * (0.8 + 0.4 * Math.sin(phase * 5));
      sprite.scale.setScalar(Math.max(s, 0.02));
      (sprite.material as THREE.SpriteMaterial).color.lerp(targets.garnish, k);
    });
  });

  return (
    // R3F aims the default camera at the origin, so the model is scaled and
    // seated low enough that the straw tip stays inside the square frame.
    <group ref={group} position={[0, -1.5, 0]} scale={0.9}>
      {/* Liquid inside the cup */}
      <mesh>
        <latheGeometry args={[LIQUID_PROFILE, 48]} />
        <meshStandardMaterial
          ref={liquidMat}
          color={shake.liquid}
          roughness={0.35}
        />
      </mesh>

      {/* Transparent plastic cup */}
      <mesh>
        <latheGeometry args={[CUP_PROFILE, 48]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.16}
          roughness={0.08}
          metalness={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Whipped cream swirl under the dome */}
      <group>
        <mesh position={[0, 2.2, 0]}>
          <sphereGeometry args={[0.62, 24, 16]} />
          <meshStandardMaterial ref={creamMat} color={shake.cream} roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.55, 0]}>
          <sphereGeometry args={[0.42, 20, 14]} />
          <meshStandardMaterial color={shake.cream} roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.82, 0]}>
          <sphereGeometry args={[0.24, 16, 12]} />
          <meshStandardMaterial color={shake.cream} roughness={0.85} />
        </mesh>
      </group>

      {/* Domed lid: clipped sphere + rim */}
      <mesh position={[0, 2.14, 0]} scale={[1, 0.92, 1]}>
        <sphereGeometry args={[0.92, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.14}
          roughness={0.05}
          metalness={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 2.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.91, 0.045, 12, 48]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.35}
          roughness={0.15}
        />
      </mesh>

      {/* Straw through the dome */}
      <mesh position={[0.3, 2.6, 0]} rotation={[0, 0, -0.16]}>
        <cylinderGeometry args={[0.095, 0.095, 1.9, 16]} />
        <meshStandardMaterial ref={strawMat} color={shake.straw} roughness={0.4} />
      </mesh>

      {/* Garnish sprites orbiting the cup */}
      {Array.from({ length: GARNISH_COUNT }, (_, i) => (
        <sprite
          key={i}
          ref={(el) => {
            sprites.current[i] = el;
          }}
          scale={shake.garnish.size}
        >
          <spriteMaterial
            map={dotTexture}
            color={shake.garnish.color}
            transparent
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}

export default function ShakeCanvas({ shake }: { shake: Shake }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.75, 5.7], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ touchAction: "pan-y" }}
      aria-label={`3D model of ${shake.name}`}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-5, 3, -4]} intensity={0.5} color="#f3ecdb" />
      <ShakeModel shake={shake} />
    </Canvas>
  );
}
