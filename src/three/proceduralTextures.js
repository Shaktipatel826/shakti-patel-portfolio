import * as THREE from 'three';

/**
 * Generates a soft radial glow texture for point sprites and nebula billboards.
 */
export function createGlowSpriteTexture(size = 64, inner = 'rgba(255,255,255,1)', mid = 'rgba(0,229,255,0.45)') {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.28, mid);
    grad.addColorStop(0.65, 'rgba(37, 99, 235, 0.12)');
    grad.addColorStop(1, 'rgba(5, 11, 31, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates clustered cyber-network nodes on a sphere with fine micro-constellation edges,
 * avoiding uniform geodesic triangles so it feels like a luminous digital globe.
 */
export function createPlanetNetworkData(nodeCount = 420, radius = 1.705, maxEdgeDistance = 0.34, maxConnectionsPerNode = 3) {
  const nodes = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < nodeCount; i += 1) {
    const baseY = 1 - (i / Math.max(1, nodeCount - 1)) * 2;
    const baseTheta = goldenAngle * i;

    // Organic angular jitter so nodes cluster like data hubs rather than a rigid lattice
    const j1 = Math.sin(i * 19.13) * 0.24;
    const j2 = Math.cos(i * 41.71) * 0.16;
    const y = THREE.MathUtils.clamp(baseY + j2 * 0.35, -0.98, 0.98);
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = baseTheta + j1;

    nodes.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }

  const pointPositions = new Float32Array(nodeCount * 3);
  const pointColors = new Float32Array(nodeCount * 3);
  const cCyan = new THREE.Color('#00E5FF');
  const cBlue = new THREE.Color('#38BDF8');
  const cWhite = new THREE.Color('#F0F9FF');

  nodes.forEach((v, idx) => {
    pointPositions[idx * 3] = v.x;
    pointPositions[idx * 3 + 1] = v.y;
    pointPositions[idx * 3 + 2] = v.z;

    const mixColor = idx % 6 === 0 ? cWhite : idx % 3 === 0 ? cBlue : cCyan;
    pointColors[idx * 3] = mixColor.r;
    pointColors[idx * 3 + 1] = mixColor.g;
    pointColors[idx * 3 + 2] = mixColor.b;
  });

  const lineCoords = [];
  for (let i = 0; i < nodeCount; i += 1) {
    let links = 0;
    for (let j = i + 1; j < nodeCount; j += 1) {
      if (links >= maxConnectionsPerNode) break;
      const dist = nodes[i].distanceTo(nodes[j]);
      if (dist <= maxEdgeDistance && dist >= 0.06) {
        lineCoords.push(
          nodes[i].x,
          nodes[i].y,
          nodes[i].z,
          nodes[j].x,
          nodes[j].y,
          nodes[j].z
        );
        links += 1;
      }
    }
  }

  return {
    pointPositions,
    pointColors,
    linePositions: new Float32Array(lineCoords),
  };
}
