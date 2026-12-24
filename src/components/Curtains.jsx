import { useEffect, useRef } from "react";
import { reducedMotion, useScrollProgress } from "../lib/scroll";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision highp float;
uniform vec2 res; uniform float t; uniform float shut; uniform float spot;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
// One drape hanging from x=0. Returns premultiplied colour, or its shadow.
vec4 drape(float x,float y,float reach,float seed){
 float aspect=res.x/res.y;
 float c=clamp(shut*1.5-.5*pow(y,1.4),0.,1.); c=c*c*(3.-2.*c);
 float moving=c*(1.-c)*4.;
 float edge=c*reach+moving*.012*sin(y*7.-t*1.6+seed);
 if(c<=.001) return vec4(0.);
 if(x>edge) return vec4(0.,0.,0.,.5*exp(-(x-edge)*aspect*16.)*(1.-smoothstep(.98,1.,shut))*smoothstep(0.,.12,c));
 float u=x/edge;
 float phase=u*(4.+4.6*aspect)*6.283+3.4*n(vec2(u*6.+seed,y*1.3))+moving*2.5*y*sin(u*4.+seed)
  +sin(t*.8+u*9.+seed)*.22*(.3+y);
 float fold=.5+.5*sin(phase);
 fold=fold*.72+.28*(.5+.5*sin(phase*.47+seed*2.));
 vec3 col=mix(vec3(.13,.0,.035),vec3(.80,.015,.17),smoothstep(.08,.95,fold));
 col+=vec3(.30,.05,.10)*pow(fold,7.);
 col*=mix(.55,1.,smoothstep(0.,.22,y));
 col*=.93+.07*n(vec2(x*res.x*.5,y*9.));
 col*=mix(.55,1.,smoothstep(0.,.03*aspect,(edge-x)*aspect)*.6+.4);
 float r=length((vec2(x-.5,y-.47))*res)/min(res.x,res.y);
 float beam=1.-smoothstep(.27,.33,r);
 col*=mix(1.,.55+beam*.6,spot);
 col+=vec3(.55,.20,.30)*beam*spot*(.35+.65*fold);
 col=mix(col,vec3(.612,0.,.251),smoothstep(.6,1.,y));
 return vec4(col,1.);
}
void main(){
 vec2 uv=gl_FragCoord.xy/res; float y=1.-uv.y;
 vec4 a=drape(uv.x,y,.515,1.7), b=drape(1.-uv.x,y,.51,5.3);
 gl_FragColor=a.a==1.?a:a+b*(1.-a.a);
}`;

const clamp = (v) => Math.min(1, Math.max(0, v));

// Velvet curtains close over whatever is pinned behind them, a spotlight
// comes on, and the title is written in neon.
export default function Curtains({ lines }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const show = useRef({ shut: 0, spot: 0, draw: null });

  useScrollProgress(root, (progress) => {
    const shut = clamp(progress / 0.5);
    const spot = clamp((progress - 0.5) / 0.1);
    Object.assign(show.current, { shut, spot });
    const { style } = root.current;
    style.setProperty("--shut", shut);
    style.setProperty("--spot", spot);
    lines.forEach((_, i) => style.setProperty(`--write-${i}`, reducedMotion() ? spot : clamp((progress - 0.54 - i * 0.12) / 0.2)));
    show.current.draw?.();
  });

  useEffect(() => {
    const el = canvas.current;
    const gl = reducedMotion() ? null : el.getContext("webgl", { antialias: false });
    const program = gl?.createProgram();
    if (gl) {
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, source]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      });
      gl.linkProgram(program);
    }
    // Without WebGL or with reduced motion, a still curtain fades in instead.
    if (!gl || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
      el.classList.add("still");
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name) => gl.getUniformLocation(program, name);
    const [res, time, shutAt, spotAt] = ["res", "t", "shut", "spot"].map(uniform);

    const state = show.current;
    const draw = () => {
      gl.uniform1f(time, (performance.now() / 1000) % 1000);
      gl.uniform1f(shutAt, state.shut);
      gl.uniform1f(spotAt, state.spot);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      el.width = Math.max(1, el.clientWidth);
      el.height = Math.max(1, el.clientHeight);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(res, el.width, el.height);
      draw();
    };
    resize();
    state.draw = draw;

    // The cloth only sways while it is on screen.
    let frame = 0;
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) loop();
    });
    watcher.observe(el);
    window.addEventListener("resize", resize);
    return () => {
      state.draw = null;
      watcher.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={root} className="curtains">
      <div className="pin">
        <canvas ref={canvas} aria-hidden="true" />
        <h2 className="sr-only">{lines.join(" ")}</h2>
        <svg className="neon" viewBox="0 0 900 480" aria-hidden="true">
          {lines.map((line, i) => (
            <g key={line} style={{ "--write": `var(--write-${i}, 0)` }}>
              <text className="tube-glow" x="450" y={210 + i * 200}>{line}</text>
              <text className="tube-core" x="450" y={210 + i * 200}>{line}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
