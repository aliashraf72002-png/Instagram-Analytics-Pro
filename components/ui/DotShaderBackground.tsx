
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const ShaderContent: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse, viewport } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uResolution: { value: new THREE.Vector2(0, 0) },
    uColor: { value: new THREE.Color('#22C55E') }
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.getElapsedTime();
      material.uniforms.uMouse.value.lerp(new THREE.Vector2(mouse.x, mouse.y), 0.1);
      material.uniforms.uResolution.value.set(viewport.width, viewport.height);
    }
  });

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    uniform vec3 uColor;
    varying vec2 vUv;

    void main() {
      vec2 st = vUv * 50.0;
      vec2 ipos = floor(st);
      vec2 fpos = fract(st);

      float dist = distance(vUv, (uMouse + 1.0) / 2.0);
      float circle = 1.0 - smoothstep(0.1, 0.4, length(fpos - 0.5));
      
      // Ripple effect
      float ripple = sin(dist * 20.0 - uTime * 2.0) * 0.5 + 0.5;
      circle *= mix(0.1, 1.0, ripple);

      vec3 color = mix(vec3(1.0), uColor, circle * 0.4);
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
};

export const DotShaderBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none opacity-20">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ShaderContent />
      </Canvas>
    </div>
  );
};
