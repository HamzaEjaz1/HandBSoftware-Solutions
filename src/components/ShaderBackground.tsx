import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './ShaderBackground.css'

const VERT = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const FRAG = `
precision highp float;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;

  vec2 m = u_mouse * 2.0 - 1.0;
  m.x *= u_resolution.x / u_resolution.y;
  float dist = length(p - m * 0.35);

  float n = noise(p * 1.8 + u_time * 0.04);
  float n2 = noise(p * 3.5 - u_time * 0.03 + m * 0.5);

  vec3 voidCol = vec3(0.012, 0.012, 0.02);
  vec3 blue = vec3(0.23, 0.51, 0.96);
  vec3 purple = vec3(0.545, 0.361, 0.965);

  float glow = exp(-dist * 1.8) * 0.45;
  float aurora = smoothstep(0.2, 0.95, n) * smoothstep(0.1, 0.8, n2);

  vec3 col = voidCol;
  col += blue * glow * 0.55;
  col += purple * aurora * 0.18;
  col += blue * aurora * 0.08 * (0.5 + 0.5 * sin(u_time * 0.5 + p.x * 2.0));

  float vignette = 1.0 - length(uv - 0.5) * 0.85;
  col *= vignette;

  float grain = (hash(uv * u_resolution + u_time) - 0.5) * 0.035;
  col += grain;

  gl_FragColor = vec4(col, 1.0);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0.5, y: 0.5 })
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (reduced) return
    const start = () => setActive(true)
    window.addEventListener('pointerdown', start, { once: true, passive: true })
    return () => window.removeEventListener('pointerdown', start)
  }, [reduced])

  useEffect(() => {
    if (reduced || !active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    const resLoc = gl.getUniformLocation(program, 'u_resolution')
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse')
    const timeLoc = gl.getUniformLocation(program, 'u_time')

    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let started = false
    const start = performance.now()

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w
      canvas.height = h
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX / w, y: 1 - e.clientY / h }
    }

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (document.hidden || now - last < 32) return
      last = now
      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.enableVertexAttribArray(posLoc)
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)
      gl.uniform2f(resLoc, canvas.width, canvas.height)
      gl.uniform2f(mouseLoc, mouse.current.x, mouse.current.y)
      gl.uniform1f(timeLoc, (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const begin = () => {
      if (started) return
      started = true
      resize()
      window.addEventListener('resize', resize)
      window.addEventListener('mousemove', onMove, { passive: true })
      raf = requestAnimationFrame(draw)
    }

    begin()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [reduced, active])

  if (reduced || !active) {
    return <div className="shader-fallback" aria-hidden="true" />
  }

  return (
    <canvas
      ref={canvasRef}
      className="shader-canvas"
      aria-hidden="true"
    />
  )
}
