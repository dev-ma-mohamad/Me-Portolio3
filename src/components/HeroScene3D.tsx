import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { ThemeMode } from '../types';

interface HeroScene3DProps {
  theme: ThemeMode;
  dragHint: string;
}

const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1c1c1c';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 26 + Math.floor((Math.sin(y * 0.45) * 0.5 + 0.5) * 26);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 1})`;
      ctx.fillRect(0, y, 256, 1);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const pos = (i + 1) * 36;
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(256, pos);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.34)');
    grad.addColorStop(0.45, 'rgba(10, 10, 10, 0.35)');
    grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function HeroScene3D({ theme, dragHint }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 320);

    renderer.setSize(width, height, false);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = false;
    renderer.domElement.className = 'block h-full w-full cursor-grab active:cursor-grabbing';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D RAHIM sculpture');

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgDark = new THREE.Color('#0A0A0A');
    const bgLight = new THREE.Color('#F2F2F2');
    scene.background = null;
    scene.fog = new THREE.FogExp2(themeRef.current === 'dark' ? '#0A0A0A' : '#F2F2F2', 0.032);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const fitCamera = (aspect: number) => {
      const safeAspect = Math.max(aspect, 0.5);
      const vHalfFov = THREE.MathUtils.degToRad(camera.fov * 0.5);
      const boundingRadius = 3.25;
      const distV = boundingRadius / Math.sin(vHalfFov);
      const hHalfFov = Math.atan(Math.tan(vHalfFov) * safeAspect);
      const distH = boundingRadius / Math.sin(hHalfFov);
      camera.position.set(0, 0.3, Math.max(distV, distH));
      camera.lookAt(0, -0.08, 0);
    };
    fitCamera(width / height);

    // Studio environment map on all devices for realistic metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced 3-point monochrome + emerald rim lighting rig
    const hemiLight = new THREE.HemisphereLight('#F5F5F5', '#171717', 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#10B981', 2.8);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight('#34D399', 3.4, 16, 1.5);
    accentPoint.position.set(2.5, -1.8, 3.2);
    scene.add(accentPoint);

    // Procedural brushed metal texture
    const maxAniso = renderer.capabilities.getMaxAnisotropy?.() ?? 1;
    const metalMap = createBrushedMetalTexture(maxAniso);
    const shadowMapTex = createContactShadowTexture();

    // Composite hero group (multi-part sculpture)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary core: faceted obsidian monolith icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: themeRef.current === 'dark' ? '#171717' : '#262626',
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: '#059669',
      emissiveIntensity: 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Inner precision bevel cage
    const innerCageGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.56, 0));
    const innerCageMat = new THREE.LineBasicMaterial({
      color: '#34D399',
      transparent: true,
      opacity: 0.72,
    });
    const innerCage = new THREE.LineSegments(innerCageGeo, innerCageMat);
    sculpture.add(innerCage);

    // 3. Three interlocking machined gimbal rings
    const ringOuterGeo = new THREE.TorusGeometry(2.32, 0.058, 16, 72);
    const ringOuterMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: metalMap,
      metalness: 0.88,
      roughness: 0.24,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.set(Math.PI * 0.28, Math.PI * 0.12, 0);
    sculpture.add(ringOuter);

    const ringMidGeo = new THREE.TorusGeometry(1.94, 0.044, 16, 64);
    const ringMidMat = new THREE.MeshStandardMaterial({
      color: '#10B981',
      metalness: 0.88,
      roughness: 0.22,
      emissive: '#059669',
      emissiveIntensity: 0.26,
    });
    const ringMid = new THREE.Mesh(ringMidGeo, ringMidMat);
    ringMid.rotation.set(-Math.PI * 0.32, Math.PI * 0.38, Math.PI * 0.1);
    sculpture.add(ringMid);

    const ringInnerGeo = new THREE.TorusGeometry(1.62, 0.032, 12, 56);
    const ringInnerMat = new THREE.MeshStandardMaterial({
      color: '#E5E5E5',
      metalness: 0.95,
      roughness: 0.3,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.set(Math.PI * 0.45, -Math.PI * 0.22, Math.PI * 0.2);
    sculpture.add(ringInner);

    // 4. Precision collar nodes mounted along outer orbit via InstancedMesh
    const nodeCount = 24;
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#F5F5F5',
      metalness: 0.86,
      roughness: 0.22,
      emissive: '#059669',
      emissiveIntensity: 0.22,
    });
    const orbitNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const tint = new THREE.Color();
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.66 + (i % 2 === 0 ? 0.08 : -0.08);
      const yOffset = Math.sin(angle * 3) * 0.38;
      _dummy.position.set(Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius);
      _dummy.rotation.set(angle * 0.5, angle, 0);
      const s = i % 3 === 0 ? 1.15 : 0.85;
      _dummy.scale.set(s, s, s);
      _dummy.updateMatrix();
      orbitNodes.setMatrixAt(i, _dummy.matrix);
      tint.set(i % 3 === 0 ? '#34D399' : '#FAFAFA');
      orbitNodes.setColorAt(i, tint);
    }
    orbitNodes.instanceMatrix.needsUpdate = true;
    if (orbitNodes.instanceColor) orbitNodes.instanceColor.needsUpdate = true;
    orbitNodes.computeBoundingSphere();
    sculpture.add(orbitNodes);

    // 5. Equatorial precision meridian arcs
    const arcGroup = new THREE.Group();
    const arcMat = new THREE.MeshStandardMaterial({
      color: '#D4D4D4',
      metalness: 0.9,
      roughness: 0.18,
    });
    const arcGeo = new THREE.TorusGeometry(2.68, 0.012, 8, 64, Math.PI * 0.6);
    for (let i = 0; i < 3; i++) {
      const arc = new THREE.Mesh(arcGeo, arcMat);
      arc.rotation.y = (i / 3) * Math.PI * 2;
      arc.rotation.x = Math.PI * 0.18 * (i % 2 === 0 ? 1 : -1);
      arcGroup.add(arc);
    }
    sculpture.add(arcGroup);

    // 6. Subtle floating star/node field
    const starCount = 120;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const r = 3.4 + ((i * 17) % 100) / 30;
      const y = (((i * 31) % 100) / 50 - 1) * 2.8;
      starPositions[i * 3] = Math.cos(theta) * r;
      starPositions[i * 3 + 1] = y;
      starPositions[i * 3 + 2] = Math.sin(theta) * r - 1.2;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: '#A3A3A3',
      size: 0.052,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // 7. Grounded soft radial contact shadow plane
    const shadowGeo = new THREE.CircleGeometry(2.6, 40);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowMapTex,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.65 : 0.28,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.45;
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interaction state (pointer parallax + drag rotation)
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotX = 0.12;
    let targetRotY = 0.35;
    let currentRotX = targetRotX;
    let currentRotY = targetRotY;
    let pointerNormX = 0;
    let pointerNormY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointerNormY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetRotY += dx * 0.008;
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.85, 0.85);
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };

    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      const nextW = Math.max(container.clientWidth, 1);
      const nextH = Math.max(container.clientHeight, 1);
      camera.aspect = nextW / nextH;
      fitCamera(camera.aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Theme update helper without tearing down renderer
    const syncThemeColors = () => {
      const isDark = themeRef.current === 'dark';
      const targetBg = isDark ? bgDark : bgLight;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(targetBg, 0.14);
      }
      shadowMat.opacity = isDark ? 0.6 : 0.2;
      coreMat.color.set(isDark ? '#171717' : '#262626');
      coreMat.emissiveIntensity = isDark ? 0.18 : 0.1;
      starsMat.color.set(isDark ? '#A3A3A3' : '#525252');
      starsMat.opacity = isDark ? 0.58 : 0.36;
      innerCageMat.color.set(isDark ? '#34D399' : '#059669');
    };

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      syncThemeColors();

      const motionScale = prefersReducedMotion ? 0 : 1;
      if (!isDragging) {
        targetRotY += dt * 0.22 * motionScale;
      }

      const desiredX = targetRotX + pointerNormY * 0.18 * motionScale;
      const desiredY = targetRotY + pointerNormX * 0.22 * motionScale;

      currentRotX = THREE.MathUtils.damp(currentRotX, desiredX, 6, dt);
      currentRotY = THREE.MathUtils.damp(currentRotY, desiredY, 6, dt);

      sculpture.rotation.x = currentRotX;
      sculpture.rotation.y = currentRotY;
      sculpture.position.y = Math.sin(now * 0.001) * 0.12 * motionScale;

      coreMesh.rotation.y -= dt * 0.28 * motionScale;
      coreMesh.rotation.x += dt * 0.16 * motionScale;
      innerCage.rotation.y += dt * 0.2 * motionScale;
      ringOuter.rotation.z += dt * 0.14 * motionScale;
      ringMid.rotation.x -= dt * 0.22 * motionScale;
      ringInner.rotation.y += dt * 0.34 * motionScale;
      arcGroup.rotation.y -= dt * 0.12 * motionScale;
      stars.rotation.y += dt * 0.04 * motionScale;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      innerCageGeo.dispose();
      innerCageMat.dispose();
      ringOuterGeo.dispose();
      ringOuterMat.dispose();
      ringMidGeo.dispose();
      ringMidMat.dispose();
      ringInnerGeo.dispose();
      ringInnerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      arcGeo.dispose();
      arcMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      metalMap.dispose();
      shadowMapTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        data-testid="hero-3d-fallback"
        className="relative flex h-full min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-[#F2F2F2] p-6 dark:border-white/10 dark:bg-[#0A0A0A]"
      >
        <img
          src="/src/assets/images/project_portfolio_novatrix_1797933183693.jpg"
          alt="RAHIM sculptural monolith visual"
          referrerPolicy="no-referrer"
          className="h-full w-full rounded-xl object-cover grayscale"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[360px] w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#F2F2F2] dark:border-white/10 dark:bg-[#0A0A0A]">
      <div ref={mountRef} data-testid="hero-3d-canvas" className="h-full min-h-[360px] w-full flex-1" />
      <p className="pointer-events-none absolute inset-x-4 bottom-3 text-center text-xs text-neutral-600 dark:text-neutral-400">
        {dragHint}
      </p>
    </div>
  );
}

export default HeroScene3D;
