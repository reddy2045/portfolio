"use client";

import React, { CSSProperties, useEffect, useMemo, useRef } from "react";

type PatternShape = "Checks" | "Stripes" | "Edge";

interface PresetParams {
  color1: string;
  color2: string;
  color3: string;
  rotation: number;
  proportion: number;
  scale: number;
  speed: number;
  distortion: number;
  swirl: number;
  swirlIterations: number;
  softness: number;
  offset: number;
  shape: PatternShape;
  shapeSize: number;
}

type GradientConfig =
  | {
      preset: "custom";
      color1: string;
      color2: string;
      color3: string;
      rotation?: number;
      proportion?: number;
      scale?: number;
      speed?: number;
      distortion?: number;
      swirl?: number;
      swirlIterations?: number;
      softness?: number;
      offset?: number;
      shape?: PatternShape;
      shapeSize?: number;
    }
  | { preset: "Prism" | "Lava" | "Plasma" | "Pulse" | "Vortex" | "Mist"; speed?: number };

interface AnimatedGradientProps {
  config?: GradientConfig;
  noise?: { opacity: number; scale?: number };
  radius?: string;
  style?: CSSProperties;
  className?: string;
  children?: React.ReactNode;
}

const presetParams: Record<Exclude<GradientConfig["preset"], "custom">, PresetParams> = {
  Prism: { color1: "#050505", color2: "#66B3FF", color3: "#FFFFFF", rotation: -50, proportion: 1, scale: 0.01, speed: 30, distortion: 0, swirl: 50, swirlIterations: 16, softness: 47, offset: -299, shape: "Checks", shapeSize: 45 },
  Lava: { color1: "#FF9F21", color2: "#FF0303", color3: "#000000", rotation: 114, proportion: 100, scale: 0.52, speed: 30, distortion: 7, swirl: 18, swirlIterations: 20, softness: 100, offset: 717, shape: "Edge", shapeSize: 12 },
  Plasma: { color1: "#B566FF", color2: "#000000", color3: "#000000", rotation: 0, proportion: 63, scale: 0.75, speed: 30, distortion: 5, swirl: 61, swirlIterations: 5, softness: 100, offset: -168, shape: "Checks", shapeSize: 28 },
  Pulse: { color1: "#66FF85", color2: "#000000", color3: "#000000", rotation: -167, proportion: 92, scale: 0, speed: 20, distortion: 54, swirl: 75, swirlIterations: 3, softness: 28, offset: -813, shape: "Checks", shapeSize: 79 },
  Vortex: { color1: "#000000", color2: "#FFFFFF", color3: "#000000", rotation: 50, proportion: 41, scale: 0.4, speed: 20, distortion: 0, swirl: 100, swirlIterations: 3, softness: 5, offset: -744, shape: "Stripes", shapeSize: 80 },
  Mist: { color1: "#050505", color2: "#FF66B8", color3: "#050505", rotation: 0, proportion: 33, scale: 0.48, speed: 39, distortion: 4, swirl: 65, swirlIterations: 5, softness: 100, offset: -235, shape: "Edge", shapeSize: 48 },
};

const shapeMap: Record<PatternShape, number> = { Checks: 0, Stripes: 1, Edge: 2 };

function hexToRgb(hex: string): [number, number, number, number] {
  const value = hex.replace("#", "");
  if (value.length === 3) {
    return [parseInt(value[0] + value[0], 16) / 255, parseInt(value[1] + value[1], 16) / 255, parseInt(value[2] + value[2], 16) / 255, 1];
  }
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const a = value.length === 8 ? parseInt(value.slice(6, 8), 16) / 255 : 1;
  return [r, g, b, a];
}

export default function AnimatedGradient({
  config = { preset: "Prism" },
  noise,
  radius = "0px",
  style,
  className,
  children,
}: AnimatedGradientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  const params = useMemo<PresetParams>(() => {
    if (config.preset === "custom") {
      return {
        color1: config.color1,
        color2: config.color2,
        color3: config.color3,
        rotation: config.rotation ?? 0,
        proportion: config.proportion ?? 35,
        scale: config.scale ?? 1,
        speed: config.speed ?? 25,
        distortion: config.distortion ?? 12,
        swirl: config.swirl ?? 80,
        swirlIterations: config.swirlIterations ?? 10,
        softness: config.softness ?? 100,
        offset: config.offset ?? 0,
        shape: config.shape ?? "Checks",
        shapeSize: config.shapeSize ?? 10,
      };
    }

    return { ...presetParams[config.preset], speed: config.speed ?? presetParams[config.preset].speed };
  }, [config]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: true });
    if (!gl) return;

    const vertexSource = `#version 300 es
      in vec2 a_position;
      void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
    `;

    const fragmentSource = `#version 300 es
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_rotation;
      uniform vec4 u_color1;
      uniform vec4 u_color2;
      uniform vec4 u_color3;
      uniform float u_proportion;
      uniform float u_softness;
      uniform float u_shape;
      uniform float u_shapeScale;
      uniform float u_distortion;
      uniform float u_swirl;
      out vec4 fragColor;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453);
      }

      float noise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(random(i), random(i + vec2(1.0, 0.0)), u.x),
          mix(random(i + vec2(0.0, 1.0)), random(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      mat2 rotate2d(float angle) {
        float s = sin(angle);
        float c = cos(angle);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        uv -= 0.5;
        uv *= rotate2d(u_rotation);
        uv += 0.5;

        float t = u_time * 0.32;
        float n1 = noise(uv * 2.2 + t);
        float n2 = noise(uv * 3.4 - t * 0.7);
        uv += vec2(cos(n1 * 6.28318), sin(n1 * 6.28318)) * u_distortion * n2 * 0.08;

        uv.x += u_swirl * 0.012 * sin(t + uv.y * 5.0);
        uv.y += u_swirl * 0.012 * cos(t + uv.x * 4.0);

        float shapeValue = 0.0;
        if (u_shape < 0.5) {
          vec2 checks = uv * (4.0 + u_shapeScale * 7.0);
          shapeValue = 0.5 + 0.5 * sin(checks.x) * cos(checks.y);
        } else if (u_shape < 1.5) {
          shapeValue = 0.5 + 0.5 * sin((uv.y * (4.0 + u_shapeScale * 7.0)) + t);
        } else {
          shapeValue = smoothstep(0.32, 0.68, uv.y + 0.18 * sin(uv.x * 5.0 + t));
        }

        float mixer = clamp(shapeValue + (u_proportion - 0.5) * 0.72, 0.0, 1.0);
        float softness = clamp(u_softness, 0.0, 1.0);
        float edge = mix(0.42, 0.08, softness);
        vec4 first = mix(u_color1, u_color2, smoothstep(0.0, edge, mixer));
        vec4 result = mix(first, u_color3, smoothstep(1.0 - edge, 1.0, mixer));
        fragColor = vec4(result.rgb * result.a, result.a);
      }
    `;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };

    const vertexShader = compile(gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      time: gl.getUniformLocation(program, "u_time"),
      resolution: gl.getUniformLocation(program, "u_resolution"),
      rotation: gl.getUniformLocation(program, "u_rotation"),
      color1: gl.getUniformLocation(program, "u_color1"),
      color2: gl.getUniformLocation(program, "u_color2"),
      color3: gl.getUniformLocation(program, "u_color3"),
      proportion: gl.getUniformLocation(program, "u_proportion"),
      softness: gl.getUniformLocation(program, "u_softness"),
      shape: gl.getUniformLocation(program, "u_shape"),
      shapeScale: gl.getUniformLocation(program, "u_shapeScale"),
      distortion: gl.getUniformLocation(program, "u_distortion"),
      swirl: gl.getUniformLocation(program, "u_swirl"),
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - start) / 1000;
      gl.uniform1f(uniforms.time, elapsed * (params.speed / 100) * 5 + params.offset * 0.01);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.rotation, (params.rotation * Math.PI) / 180);
      const c1 = hexToRgb(params.color1);
      const c2 = hexToRgb(params.color2);
      const c3 = hexToRgb(params.color3);
      gl.uniform4f(uniforms.color1, c1[0], c1[1], c1[2], c1[3]);
      gl.uniform4f(uniforms.color2, c2[0], c2[1], c2[2], c2[3]);
      gl.uniform4f(uniforms.color3, c3[0], c3[1], c3[2], c3[3]);
      gl.uniform1f(uniforms.proportion, params.proportion / 100);
      gl.uniform1f(uniforms.softness, params.softness / 100);
      gl.uniform1f(uniforms.shape, shapeMap[params.shape]);
      gl.uniform1f(uniforms.shapeScale, params.shapeSize / 100);
      gl.uniform1f(uniforms.distortion, params.distortion / 50);
      gl.uniform1f(uniforms.swirl, params.swirl / 100);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      resizeObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [params]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "absolute", inset: 0, zIndex: 0, borderRadius: radius, overflow: "hidden", pointerEvents: "none", ...style }}
    >
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
      {noise && noise.opacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgba(255,255,255,.5) 0.5px, transparent 0.5px)",
            backgroundSize: `${(noise.scale ?? 1) * 4}px ${(noise.scale ?? 1) * 4}px`,
            opacity: noise.opacity,
            pointerEvents: "none",
          }}
        />
      )}
      {children}
    </div>
  );
}
