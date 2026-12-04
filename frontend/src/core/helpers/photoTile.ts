import { Vector2 } from 'three'

export const photoTileSelector = '[data-photo-tile]'

export const tileTiltDegrees = 10

export const photoTileVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

export const photoTileFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uCover;
  uniform vec2 uMouse;
  uniform vec3 uAccent;
  uniform float uHover;
  uniform float uDissolve;
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 point) {
    return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    vec2 blend = local * local * (3.0 - 2.0 * local);
    return mix(
      mix(hash(cell), hash(cell + vec2(1.0, 0.0)), blend.x),
      mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), blend.x),
      blend.y
    );
  }

  void main() {
    vec2 toMouse = vUv - uMouse;
    float distance = length(toMouse);
    vec2 direction = normalize(toMouse + 1e-5);

    vec2 uv = (vUv - 0.5) * uCover * (1.0 - 0.08 * uHover) + 0.5;
    uv += direction * sin(distance * 26.0 - uTime * 6.0) * exp(-distance * 4.5) * 0.014 * uHover;

    float shift = 0.006 * uHover + 0.04 * uDissolve;
    vec4 base = texture2D(uTexture, uv);
    vec3 color = vec3(
      texture2D(uTexture, uv + direction * shift).r,
      base.g,
      texture2D(uTexture, uv - direction * shift).b
    );
    color += uAccent * smoothstep(0.55, 0.0, distance) * 0.22 * uHover;

    float grain = noise(vUv * 8.0) * 0.75 + noise(vUv * 22.0) * 0.25;
    float threshold = uDissolve * 1.15;
    float isActive = step(0.001, uDissolve);
    float alpha = step(threshold, grain);
    float ember = (1.0 - smoothstep(threshold, threshold + 0.09, grain)) * alpha * isActive;
    color = mix(color, uAccent * 1.4 + vec3(0.25), ember);

    gl_FragColor = vec4(color, alpha);
  }
`

export const getCoverScale = (planeAspect: number, imageAspect: number): Vector2 =>
  imageAspect > planeAspect
    ? new Vector2(planeAspect / imageAspect, 1)
    : new Vector2(1, imageAspect / planeAspect)
