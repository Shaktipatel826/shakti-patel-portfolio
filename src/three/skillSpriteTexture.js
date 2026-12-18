import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as THREE from 'three';
import { getSkillIconMeta } from '../utils/skillIcons';

function drawDiscBase(ctx, size, accentHex, shortLabel) {
  const half = size / 2;
  ctx.clearRect(0, 0, size, size);

  // Soft outer category glow
  const glow = ctx.createRadialGradient(half, half, half * 0.42, half, half, half);
  glow.addColorStop(0, `${accentHex}55`);
  glow.addColorStop(0.68, `${accentHex}22`);
  glow.addColorStop(1, 'rgba(5, 11, 31, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(half, half, half, 0, Math.PI * 2);
  ctx.fill();

  // Dark glass circular disc
  const discR = half * 0.72;
  const bg = ctx.createLinearGradient(half - discR, half - discR, half + discR, half + discR);
  bg.addColorStop(0, 'rgba(13, 27, 68, 0.96)');
  bg.addColorStop(1, 'rgba(4, 10, 28, 0.98)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(half, half, discR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp glowing rim
  ctx.lineWidth = 3;
  ctx.strokeStyle = accentHex;
  ctx.beginPath();
  ctx.arc(half, half, discR - 1.5, 0, Math.PI * 2);
  ctx.stroke();

  if (shortLabel) {
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 34px "Orbitron", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(shortLabel, half, half + 2);
  }
}

/**
 * Creates a crisp 160x160 CanvasTexture containing the dark-glass disc, category glow ring,
 * and the authentic SVG vector icon (from react-icons / lucide-react) centered inside.
 */
export function createSkillSpriteTexture(skillName, accentHex) {
  const size = 160;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const meta = getSkillIconMeta(skillName);

  if (ctx) {
    drawDiscBase(ctx, size, accentHex, meta.short);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  if (typeof window !== 'undefined' && ctx) {
    try {
      const Icon = meta.Icon;
      let svgString = renderToStaticMarkup(
        React.createElement(Icon, { width: 74, height: 74, color: meta.color })
      );
      if (!svgString.includes('xmlns=')) {
        svgString = svgString.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }

      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        drawDiscBase(ctx, size, accentHex, null);
        const iconSize = size * 0.44;
        const offset = (size - iconSize) / 2;
        ctx.drawImage(img, offset, offset, iconSize, iconSize);
        texture.needsUpdate = true;
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
      };
      img.src = url;
    } catch {
      // Keep clean monogram base if SVG serialization fails
    }
  }

  return texture;
}
