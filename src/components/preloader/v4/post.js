/**
 * @file 3D Preloader Post-Processing Passes
 * @module src/components/preloader/v4/post
 * @description NaN-scrubbing pre-pass and subtle architectural film finish shader passes.
 */

// Post-processing shaders: mandatory NAN_SCRUB before bloom + architectural FINISH film pass.
export const NAN_SCRUB = {
  name: "NanScrub",
  uniforms: { tDiffuse: { value: null } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (c.r != c.r || c.g != c.g || c.b != c.b || c.a != c.a) c = vec4(0.0, 0.0, 0.0, 1.0);
      gl_FragColor = clamp(c, vec4(0.0), vec4(100.0));
    }`,
};

export const FINISH = {
  name: "Finish",
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uGrain: { value: 0.012 },
    uVignette: { value: 0.08 },
    uFade: { value: 1 },
  },
  vertexShader: NAN_SCRUB.vertexShader,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uGrain, uVignette, uFade;
    varying vec2 vUv;
    float hash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      c *= 1.0 - uVignette * smoothstep(0.14, 0.58, r2);
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float n = hash(gl_FragCoord.xy + fract(uTime * 7.13) * 431.0) - 0.5;
      c += n * uGrain * (1.0 - lum * 0.6);
      gl_FragColor = vec4(c * (1.0 - uFade), 1.0);
    }`,
};
