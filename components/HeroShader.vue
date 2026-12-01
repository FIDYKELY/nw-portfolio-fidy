<template>
  <canvas ref="canvas" class="shader" aria-hidden="true" />
</template>

<script setup lang="ts">
/**
 * Champ latent du hero : un bruit déformé sur lui-même (domain warping) qui coule lentement,
 * une grille de points qui s'allume là où le flux passe, et le pointeur qui agit comme une lentille.
 * WebGL brut (pas de bibliothèque), rendu en basse résolution puis agrandi, en pause hors écran.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
let stop: (() => void) | undefined

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const FRAG = `
precision highp float;
uniform vec2 r;      // résolution
uniform float t;     // temps
uniform vec2 m;      // pointeur lissé, 0..1
uniform float a;     // apparition 0..1

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,s=.5;mat2 R=mat2(.8,.6,-.6,.8);
  for(int k=0;k<4;k++){v+=s*n(p);p=R*p*2.02;s*=.5;}return v;}

void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 mp=(m-.5)*vec2(r.x/r.y,1.);
  float md=length(p-mp);

  // le pointeur creuse et tord le champ
  p+= (p-mp)*.18*exp(-md*3.);

  float T=t*.045;
  vec2 q=vec2(fbm(p*1.6+T),fbm(p*1.6+vec2(5.2,1.3)-T));
  vec2 w=vec2(fbm(p*1.4+3.*q+vec2(1.7,9.2)+T*1.6),fbm(p*1.4+3.*q+vec2(8.3,2.8)-T));
  float f=fbm(p*1.2+3.2*w);

  // filaments : là où le champ franchit un seuil
  float fil=smoothstep(.015,0.,abs(f-.56))*.9+smoothstep(.05,0.,abs(f-.62))*.25;

  vec3 col=vec3(.031,.035,.043);
  col+=vec3(.06,.07,.09)*f*f*1.4;
  vec3 signal=vec3(.83,1.,.25);
  vec3 ember=vec3(1.,.42,.24);
  col+=mix(signal,ember,smoothstep(.3,.8,w.y))*fil*(.35+.65*q.x);

  // courbes de niveau : une topographie de l'espace latent
  float k=fract(f*9.);
  float iso=smoothstep(.07,0.,min(k,1.-k));
  col+=mix(vec3(.55,.7,1.),signal,q.y)*iso*.13*smoothstep(.3,.75,f);

  // grille de points : des neurones qui s'allument au passage du flux
  vec2 g=gl_FragCoord.xy/ (r.y/46.);
  vec2 gc=fract(g)-.5;
  float dotm=smoothstep(.11,.03,length(gc));
  float act=smoothstep(.55,.75,f)+exp(-md*5.)*.8;
  col+=signal*dotm*act*.55;
  col+=vec3(.9)*dotm*.035;

  // halo du pointeur
  col+=signal*.05*exp(-md*6.);

  // vignette, et le bas fond vers la page
  col*=1.-.55*pow(length(uv-vec2(.55,.5))*1.15,2.2);
  col=mix(col,vec3(.031,.035,.043),smoothstep(.35,0.,uv.y));
  gl_FragColor=vec4(col*a,1.);
}`

onMounted(() => {
  const el = canvas.value
  if (!el) return
  const gl = el.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl) return

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const uR = gl.getUniformLocation(prog, 'r')
  const uT = gl.getUniformLocation(prog, 't')
  const uM = gl.getUniformLocation(prog, 'm')
  const uA = gl.getUniformLocation(prog, 'a')

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const mobile = window.matchMedia('(max-width: 768px)').matches
  // basse résolution : le champ est flou par nature, l'agrandissement ne se voit pas
  const ratio = Math.min(window.devicePixelRatio, 2) * (mobile ? 0.45 : 0.55)

  const resize = () => {
    // plafond à ~1000 px de large : au-delà le gain est invisible et le GPU paie
    const scale = Math.min(ratio, 1000 / Math.max(1, el.clientWidth))
    const w = Math.max(1, Math.round(el.clientWidth * scale))
    const hh = Math.max(1, Math.round(el.clientHeight * scale))
    if (el.width !== w || el.height !== hh) {
      el.width = w
      el.height = hh
      gl.viewport(0, 0, w, hh)
    }
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  const target = { x: 0.62, y: 0.55 }
  const mouse = { x: 0.62, y: 0.55 }
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    target.x = (e.clientX - r.left) / r.width
    target.y = 1 - (e.clientY - r.top) / r.height
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  const start = performance.now()
  let raf = 0
  let visible = true
  let last = 0

  const draw = (now: number) => {
    const time = (now - start) / 1000
    mouse.x += (target.x - mouse.x) * 0.06
    mouse.y += (target.y - mouse.y) * 0.06
    gl.uniform2f(uR, el.width, el.height)
    gl.uniform1f(uT, time + 20)
    gl.uniform2f(uM, mouse.x, mouse.y)
    gl.uniform1f(uA, reduced ? 1 : Math.min(1, time / 1.6))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop)
    // ~45 i/s suffisent pour un champ lent et laissent de la marge au reste de la page
    if (now - last < 21) return
    last = now
    draw(now)
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    cancelAnimationFrame(raf)
    if (visible && !reduced && !document.hidden) raf = requestAnimationFrame(loop)
  })
  io.observe(el)

  const onVis = () => {
    cancelAnimationFrame(raf)
    if (!document.hidden && visible && !reduced) raf = requestAnimationFrame(loop)
  }
  document.addEventListener('visibilitychange', onVis)

  if (reduced) draw(performance.now())

  stop = () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('visibilitychange', onVis)
  }
})

onUnmounted(() => stop?.())
</script>

<style scoped>
.shader {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: var(--paper);
}
</style>
