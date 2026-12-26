import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/contexts/motion-context";
import { useTheme } from "@/components/theme-provider";

const VERTEX_SHADER = `
attribute vec2 a_position;
void main(){gl_Position=vec4(a_position,0.0,1.0);}
`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_resolution;
uniform vec3 u_c0,u_c1,u_c2;
uniform float u_radius,u_dark;
vec3 center(int i){if(i==0)return u_c0;if(i==1)return u_c1;return u_c2;}
vec3 dye(int i){if(i==0)return vec3(0.075,1.85,1.65);if(i==1)return vec3(0.035,0.43,2.5);return vec3(2.05,0.12,0.08);}
vec3 tint(int i){if(i==0)return vec3(0.93,0.427,0.431);if(i==1)return vec3(0.984,0.863,0.447);return vec3(0.529,0.80,0.82);}
float hitSphere(vec3 ro,vec3 rd,vec3 c,float r){
  vec3 oc=ro-c;float b=dot(oc,rd);float h=b*b-dot(oc,oc)+r*r;
  if(h<0.0)return 1e4;
  float s=sqrt(h);float t=-b-s;
  if(t>0.001)return t;
  t=-b+s;return t>0.001?t:1e4;
}
float softbox(vec3 d,vec3 n,float spread){
  return pow(max(dot(d,normalize(n)),0.0),spread);
}
float rectPanel(vec3 d,vec3 aim,float wide,float tall,float softness){
  vec3 a=normalize(aim);
  vec3 right=normalize(cross(vec3(0.0,1.0,0.0),a));
  vec3 up=cross(a,right);
  float z=dot(d,a);if(z<=0.0)return 0.0;
  vec2 q=abs(vec2(dot(d,right),dot(d,up))/z);
  return (1.0-smoothstep(wide-softness,wide+softness,q.x))*(1.0-smoothstep(tall-softness,tall+softness,q.y));
}
vec3 studio(vec3 d){
  vec3 base=mix(vec3(.96,.965,.98),vec3(.30,.33,.38),u_dark);
  float wall=.78+.22*smoothstep(-.45,.65,d.y);
  vec3 col=base*wall;
  col+=vec3(1.5)*rectPanel(d,vec3(-.62,.64,.72),.30,.55,.025);
  col+=vec3(1.15)*rectPanel(d,vec3(.94,.24,.20),.11,.58,.015);
  col+=vec3(.82)*rectPanel(d,vec3(-.12,-.58,-.8),.28,.37,.04);
  col+=vec3(.26)*softbox(d,vec3(.05,1.0,-.2),7.0);
  float darkCard=rectPanel(d,vec3(.35,.0,-1.0),.45,.75,.20);
  col*=1.0-darkCard*.17;
  return col;
}
vec3 transmittedScene(vec3 ro,vec3 rd,int skip){
  vec3 col=studio(rd);float nearT=1e4;int found=-1;
  for(int i=0;i<3;i++){
    if(i!=skip){
      float t=hitSphere(ro,rd,center(i),u_radius);
      if(t<nearT){nearT=t;found=i;}
    }
  }
  if(found>=0){
    vec3 nn=normalize(ro+rd*nearT-center(found));
    float edge=1.0-max(dot(nn,-rd),0.0);
    col=mix(col*exp(-dye(found)*0.95),studio(reflect(rd,nn)),0.12+0.55*pow(edge,3.0));
  }
  return col;
}
vec3 background(vec3 ro,vec3 rd,vec2 uv){
  vec3 pale=mix(vec3(0.965,0.965,0.969),vec3(0.133,0.137,0.149),u_dark);
  vec3 col=pale+mix(0.024,-0.013,u_dark)*exp(-dot(uv,uv)*4.0);
  if(rd.y<-.005){
    float t=(-1.82-ro.y)/rd.y;
    if(t>0.0&&t<80.0){
      vec3 p=ro+rd*t;
      for(int i=0;i<3;i++){
        vec3 c=center(i);
        vec2 delta=p.xz-c.xz;
        float h=max(0.1,c.y+1.82-u_radius);
        float w=.42+h*.35;
        float shadow=exp(-dot(delta,delta)/(w*w*1.8))*0.18/(1.0+h*.7);
        col*=1.0-shadow*(1.0-u_dark*.65);
        float caustic=exp(-dot(delta-vec2(.12,-.13),delta-vec2(.12,-.13))/(w*w*.72))*0.15/(1.0+h*.8);
        col=mix(col,tint(i),caustic);
      }
    }
  }
  return col;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-u_resolution*.5)/u_resolution.y;
  vec3 ro=vec3(0.0,0.10,7.6);
  vec3 rd=normalize(vec3(uv.x,uv.y-0.012,-1.75));
  float nearest=1e4;int idx=-1;
  for(int i=0;i<3;i++){
    float t=hitSphere(ro,rd,center(i),u_radius);
    if(t<nearest){nearest=t;idx=i;}
  }
  if(idx<0){gl_FragColor=vec4(clamp(background(ro,rd,uv),0.0,1.0),1.0);return;}
  vec3 c=center(idx);vec3 p=ro+rd*nearest;vec3 n=normalize(p-c);
  vec3 refl=reflect(rd,n);
  float facing=clamp(dot(-rd,n),0.0,1.0);
  float fresnel=0.075+0.925*pow(1.0-facing,3.0);
  vec3 inside=refract(rd,n,1.0/1.46);
  float thickness=max(0.005,-2.0*dot(p-c,inside));
  vec3 exitP=p+inside*thickness;
  vec3 exitN=normalize(exitP-c);
  vec3 outRay=refract(inside,-exitN,1.46);
  if(length(outRay)<0.01)outRay=reflect(inside,-exitN);
  vec3 trans=transmittedScene(exitP+outRay*.004,outRay,idx);
  vec3 absorb=exp(-dye(idx)*thickness*0.48);
  vec3 glass=trans*absorb;
  glass+=tint(idx)*(.045+.055*pow(facing,.8));
  vec3 reflected=transmittedScene(p+refl*.005,refl,idx);
  vec3 col=mix(glass,reflected,fresnel);
  float rim=pow(1.0-facing,10.0);
  col+=tint(idx)*rim*.16;
  col=mix(col,col*tint(idx)*.55+col*.35,pow(1.0-facing,6.0)*.4);
  col+=vec3(.68)*rectPanel(refl,vec3(-.62,.64,.72),.30,.55,.022);
  col+=vec3(.46)*rectPanel(refl,vec3(.94,.24,.20),.11,.58,.015);
  col=max(col,vec3(0.0));
  col=col/(vec3(1.0)+max(col-vec3(.82),vec3(0.0))*.55);
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(shader) || "Shader compilation failed";
    gl.deleteShader(shader);
    throw new Error(error);
  }
  return shader;
}

const easeSmooth = (t: number) => {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
};

/**
 * 6-second Expand -> 120° Clockwise Exchange -> Contract -> Hold choreography.
 * After 3 cycles (18s), each sphere returns to its original slot with zero jump.
 */
export function computeSpherePose(t: number, staticView = false) {
  const step = staticView ? 0 : Math.floor(t / 6) % 3;
  const p = staticView ? 0 : t % 6;
  let spread = 0;
  let advance = 0;

  if (p < 0.4) {
    spread = 0;
    advance = 0;
  } else if (p < 1.6) {
    spread = easeSmooth((p - 0.4) / 1.2);
    advance = 0;
  } else if (p < 3.6) {
    spread = 1;
    advance = easeSmooth((p - 1.6) / 2.0);
  } else if (p < 4.8) {
    spread = 1 - easeSmooth((p - 3.6) / 1.2);
    advance = 1;
  } else {
    spread = 0;
    advance = 1;
  }

  const angle = ((step + advance) * Math.PI * 2) / 3;
  const orbit = 0.84 + 0.37 * spread;
  const radius = 0.75 + 0.03 * spread;
  const tilt = 0.57;

  const centers = [(Math.PI * 5) / 6, Math.PI / 6, -Math.PI / 2].map((a) => {
    const th = a - angle;
    return [
      orbit * Math.cos(th),
      orbit * Math.sin(th) * Math.cos(tilt),
      -orbit * Math.sin(th) * Math.sin(tilt) + 0.08 * Math.sin(th * 2),
    ];
  });

  return { centers, radius };
}

export function CrystalSpheres3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionDisabled } = useMotionPreference();
  const { theme } = useTheme();

  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [localPause, setLocalPause] = useState(false);
  const [manualOverride, setManualOverride] = useState(false);

  const stateRef = useRef({
    elapsed: 0,
    frameTime: 0,
    active: false,
    inView: true,
    raf: 0,
    localPause: false,
    manualOverride: false,
    motionDisabled: false,
  });

  useEffect(() => {
    stateRef.current.motionDisabled = motionDisabled;
    if (motionDisabled) {
      setManualOverride(false);
      stateRef.current.manualOverride = false;
    }
  }, [motionDisabled]);

  useEffect(() => {
    stateRef.current.localPause = localPause;
    stateRef.current.manualOverride = manualOverride;
  }, [localPause, manualOverride]);

  const drawFnRef = useRef<((staticView?: boolean) => void) | null>(null);
  const syncFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let vs: WebGLShader | null = null;
    let fs: WebGLShader | null = null;
    let buf: WebGLBuffer | null = null;
    let destroyed = false;

    try {
      gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: "low-power",
      });
      if (!gl) throw new Error("WebGL not available");

      vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      program = gl.createProgram();
      if (!program) throw new Error("Unable to create WebGL program");

      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || "Program link failed");
      }

      gl.useProgram(program);
      buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );
      const posLoc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    } catch {
      setStatus("failed");
      return;
    }

    const uniforms = {
      u_resolution: gl.getUniformLocation(program, "u_resolution"),
      u_c0: gl.getUniformLocation(program, "u_c0"),
      u_c1: gl.getUniformLocation(program, "u_c1"),
      u_c2: gl.getUniformLocation(program, "u_c2"),
      u_radius: gl.getUniformLocation(program, "u_radius"),
      u_dark: gl.getUniformLocation(program, "u_dark"),
    };

    const draw = (staticView = false) => {
      if (destroyed || !gl || gl.isContextLost() || !program) return;
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const cap = Math.min(dpr, 800 / Math.max(1, rect.width, rect.height));
      const w = Math.max(1, Math.round(rect.width * cap));
      const h = Math.max(1, Math.round(rect.height * cap));

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }

      const pose = computeSpherePose(stateRef.current.elapsed, staticView);
      const isDark = document.documentElement.classList.contains("dark");

      gl.useProgram(program);
      gl.uniform2f(uniforms.u_resolution, w, h);
      gl.uniform1f(uniforms.u_radius, pose.radius);
      gl.uniform1f(uniforms.u_dark, isDark ? 1 : 0);
      gl.uniform3fv(uniforms.u_c0, pose.centers[0]);
      gl.uniform3fv(uniforms.u_c1, pose.centers[1]);
      gl.uniform3fv(uniforms.u_c2, pose.centers[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    drawFnRef.current = draw;

    const isPopupOpen = () =>
      document.body.getAttribute("data-promo-open") === "true";

    const shouldRun = () => {
      const s = stateRef.current;
      return (
        s.inView &&
        !document.hidden &&
        !isPopupOpen() &&
        !s.localPause &&
        (!s.motionDisabled || s.manualOverride)
      );
    };

    const tick = (now: number) => {
      const s = stateRef.current;
      if (!s.active || destroyed) return;
      if (s.frameTime) {
        s.elapsed += Math.min(0.05, (now - s.frameTime) / 1000);
      }
      s.frameTime = now;
      draw(false);
      s.raf = requestAnimationFrame(tick);
    };

    const sync = () => {
      if (destroyed) return;
      const s = stateRef.current;
      const go = shouldRun();
      if (go && !s.active) {
        s.active = true;
        s.frameTime = 0;
        s.raf = requestAnimationFrame(tick);
      } else if (!go && s.active) {
        s.active = false;
        cancelAnimationFrame(s.raf);
        s.frameTime = 0;
      }
      if (!go) {
        draw(s.motionDisabled && !s.manualOverride);
      }
    };

    syncFnRef.current = sync;

    const bodyObserver = new MutationObserver(() => sync());
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "data-promo-open"],
    });

    const rootObserver = new MutationObserver(() => {
      draw(stateRef.current.motionDisabled && !stateRef.current.manualOverride);
    });
    rootObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onVisChange = () => sync();
    document.addEventListener("visibilitychange", onVisChange);

    const onResize = () =>
      draw(stateRef.current.motionDisabled && !stateRef.current.manualOverride);
    window.addEventListener("resize", onResize);

    const robs =
      "ResizeObserver" in window ? new ResizeObserver(onResize) : null;
    robs?.observe(stage);

    const iobs =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              stateRef.current.inView = entries[0]?.isIntersecting ?? true;
              sync();
            },
            { threshold: 0.03 }
          )
        : null;
    iobs?.observe(stage);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      stateRef.current.active = false;
      cancelAnimationFrame(stateRef.current.raf);
      setStatus("failed");
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    setStatus("ready");
    draw(stateRef.current.motionDisabled);
    sync();

    return () => {
      destroyed = true;
      stateRef.current.active = false;
      cancelAnimationFrame(stateRef.current.raf);
      bodyObserver.disconnect();
      rootObserver.disconnect();
      robs?.disconnect();
      iobs?.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (gl) {
        if (buf) gl.deleteBuffer(buf);
        if (program) gl.deleteProgram(program);
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
      }
      drawFnRef.current = null;
      syncFnRef.current = null;
    };
  }, []);

  useEffect(() => {
    syncFnRef.current?.();
  }, [motionDisabled, localPause, manualOverride, theme]);

  const isPaused = localPause || (motionDisabled && !manualOverride);

  const handlePlayToggle = () => {
    if (isPaused) {
      setLocalPause(false);
      setManualOverride(true);
      stateRef.current.localPause = false;
      stateRef.current.manualOverride = true;
    } else {
      setLocalPause(true);
      stateRef.current.localPause = true;
    }
    syncFnRef.current?.();
  };

  const handleReplay = () => {
    stateRef.current.elapsed = 0;
    setLocalPause(false);
    setManualOverride(true);
    stateRef.current.localPause = false;
    stateRef.current.manualOverride = true;
    syncFnRef.current?.();
    drawFnRef.current?.(false);
  };

  return (
    <div
      ref={stageRef}
      className={`crystal-stage ${status === "ready" ? "ready" : ""} ${
        status === "failed" ? "failed" : ""
      }`}
      aria-label="Three 3D glass crystal spheres in red, yellow, and cyan exchanging positions"
      data-testid="crystal-stage-3d"
    >
      <canvas ref={canvasRef} className="crystal-canvas" aria-hidden="true" />
      <div className="crystal-fallback" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="crystal-controls">
        <button
          type="button"
          onClick={handlePlayToggle}
          aria-label={isPaused ? "Play 3D animation" : "Pause 3D animation"}
          data-testid="button-crystal-play"
        >
          {isPaused ? "▶ Play" : "Ⅱ Pause"}
        </button>
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay 3D animation"
          data-testid="button-crystal-replay"
        >
          ↻ Replay
        </button>
      </div>
      {status === "failed" && (
        <p className="crystal-notice">
          3D rendering unavailable on this device. Showing static spheres.
        </p>
      )}
    </div>
  );
}
