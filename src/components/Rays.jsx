import { useEffect, useRef } from "react";
import { reducedMotion } from "../lib/scroll";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision highp float;
uniform vec2 res; uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
 float r=length(uv); vec2 d=uv/max(r,.001);
 float s=n(d*5.+t*.10)*.5+n(d*13.-t*.16+9.)*.35+n(d*30.+t*.2+31.)*.15;
 s=smoothstep(.24,.6,s);
 vec3 c=mix(vec3(.90,.42,.0),vec3(1.,.80,.0),s);
 c=mix(c,vec3(1.,.72,.02),smoothstep(.42,.12,r)*.55);
 float a=atan(uv.y,uv.x)*14.; float id=floor(a);
 float run=fract(h(vec2(id,3.))+t*.35);
 float streak=smoothstep(.06,.0,abs(fract(a)-.5))*smoothstep(.1,.0,abs(r-(.35+run*.9)))*step(.55,h(vec2(id,8.)));
 c+=vec3(1.,.95,.6)*streak*.55;
 c*=1.-smoothstep(.55,1.25,r)*.42;
 gl_FragColor=vec4(c,1.);
}`;

// Golden speed-line rays. Falls back to the CSS background without WebGL.
export default function Rays({ active }) {
  const ref = useRef(null);
  const state = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const res = gl.getUniformLocation(program, "res");
    const time = gl.getUniformLocation(program, "t");
    const draw = (now) => {
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      canvas.width = Math.max(1, canvas.clientWidth / 2);
      canvas.height = Math.max(1, canvas.clientHeight / 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(res, canvas.width, canvas.height);
      draw(1000);
    };
    resize();
    state.current = draw;
    window.addEventListener("resize", resize);
    return () => {
      state.current = null;
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (!active || reducedMotion()) return;
    let frame;
    const loop = (now) => {
      state.current?.(now);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return <canvas ref={ref} className="rays" aria-hidden="true" />;
}
