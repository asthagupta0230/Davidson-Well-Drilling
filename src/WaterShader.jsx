import { useEffect, useRef } from "react";

const vertexShader = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = (a_position + 1.0) * 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;

  void main() {
    float t = u_time * 0.32;
    float surface = 0.86
      + sin(v_uv.x * 7.5 + t) * 0.026
      + sin(v_uv.x * 15.0 - t * 0.72) * 0.011;
    float water = 1.0 - smoothstep(surface - 0.015, surface + 0.015, v_uv.y);

    float flowA = sin(v_uv.x * 25.0 + v_uv.y * 9.0 - t * 2.1);
    float flowB = cos(v_uv.x * 13.0 - v_uv.y * 15.0 + t * 1.4);
    float shimmer = pow(max(0.0, flowA * flowB), 3.0);
    float depth = smoothstep(0.0, 1.0, v_uv.y);
    vec3 deepWater = vec3(0.0, 0.5843, 0.8510);
    vec3 lightWater = vec3(0.0, 0.6588, 0.9255);
    vec3 color = mix(deepWater, lightWater, depth) + shimmer * 0.11;
    float alpha = water * (0.25 + shimmer * 0.28);

    gl_FragColor = vec4(color, alpha);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function WaterShader({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!canvas || !gl) return undefined;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return undefined;
    }

    const positions = gl.createBuffer();
    if (!positions) {
      gl.deleteProgram(program);
      return undefined;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, positions);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.useProgram(program);

    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "u_time");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (timestamp = 0) => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, reducedMotion ? 0 : timestamp * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(() => {
      if (!frame || reducedMotion) draw(0);
    });
    observer.observe(canvas);
    draw(0);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      gl.deleteBuffer(positions);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" tabIndex={-1} />;
}
