import { intro, mq } from "@/config/tokens";
import { fragment, vertex } from "./shader";

function link(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return {
    program,
    time: gl.getUniformLocation(program, "time"),
    mobile: gl.getUniformLocation(program, "mobile"),
    aspect: gl.getUniformLocation(program, "aspect"),
    touch: gl.getUniformLocation(program, "touch"),
  };
}

/** Render directly into one triangle so the hero doesn't boot the architectural 3D engine. */
export function mountLiquid(canvas: HTMLCanvasElement) {
  const motion = matchMedia(mq.reduce);
  const phone = matchMedia(mq.mobile);
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  let gl: WebGL2RenderingContext | null = null;
  let uniforms: ReturnType<typeof link> = null;
  let frame = 0, previous = 0, elapsed = 0, slowFrames = 0;
  let visible = false, dirty = true, scale = 1;
  let opening = document.documentElement.dataset.intro === "play";
  let x = 0, y = 0, targetX = 0, targetY = 0, impulse = 0, age = 10;

  function draw(now: number) {
    frame = 0;
    if (!gl || !uniforms) return;
    const interval = previous ? now - previous : 0;
    const dt = Math.min(interval, 80) / 1000;
    previous = now;
    // Downsample proactively when sustained frames slip below ~48fps so mobile & laptops stay smooth.
    slowFrames = interval > 21 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 6 && scale > 0.5) {
      scale *= 0.8;
      slowFrames = 0;
      dirty = true;
    }
    if (dirty) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const ratio = scale * Math.min(devicePixelRatio, 1.5, Math.sqrt((phone.matches ? 290000 : 620000) / (w * h)));
      canvas.width = Math.max(1, Math.round(w * ratio));
      canvas.height = Math.max(1, Math.round(h * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uniforms.mobile, Number(phone.matches));
      gl.uniform1f(uniforms.aspect, w / h);
      dirty = false;
    }

    elapsed += dt;
    age += dt;
    const follow = 1 - Math.exp(-dt * 16);
    x += (targetX - x) * follow;
    y += (targetY - y) * follow;
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform4f(uniforms.touch, x, y, age, impulse);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!canvas.hasAttribute("data-ready")) {
      canvas.dataset.ready = "";
    }
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    if (frame) cancelAnimationFrame(frame);
    previous = frame = 0;
    if (motion.matches) {
      delete canvas.dataset.ready;
      return;
    }
    if (opening || !visible || document.hidden) return;
    if (!gl) {
      gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
      if (gl) {
        uniforms = link(gl);
        // Start conservatively on software rasterizers where every pixel competes with main-thread work.
        const info = gl.getExtension("WEBGL_debug_renderer_info");
        if (info && /SwiftShader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) {
          scale = .64;
        }
      }
    }
    if (uniforms) frame = requestAnimationFrame(draw);
  }

  function interact(e: PointerEvent) {
    if (!e.isPrimary || !frame) return;
    const rect = canvas.getBoundingClientRect();
    targetX = (e.clientX - rect.left) / rect.width;
    targetY = (e.clientY - rect.top) / rect.height;
    const tap = e.type === "pointerdown";
    if (tap || age > 1) {
      x = targetX;
      y = targetY;
    }
    impulse = tap ? 1 : Math.min(.9, .4 + Math.hypot(e.movementX, e.movementY) * .024);
    age = 0;
  }

  // No pointer capture or held state. On release, exit or cancellation the wave decays unaided.
  const hero = canvas.closest<HTMLElement>(".home-hero")!;
  hero.addEventListener("pointerdown", interact, options);
  hero.addEventListener("pointermove", interact, options);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    uniforms = null;
    delete canvas.dataset.ready;
  }, { signal: events.signal });
  canvas.addEventListener("webglcontextrestored", () => {
    gl = null;
    dirty = true;
    sync();
  }, options);
  // The still is the first frame of the shader. Keep GPU compilation out of the opening.
  const start = () => {
    opening = false;
    sync();
  };
  const timeout = opening ? window.setTimeout(start, intro.hardTimeoutMs) : undefined;
  window.addEventListener(intro.doneEvent, () => {
    clearTimeout(timeout);
    start();
  }, { once: true, signal: events.signal });
  motion.addEventListener("change", sync, options);
  phone.addEventListener("change", () => { dirty = true; sync(); }, options);
  document.addEventListener("visibilitychange", sync, options);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  intersection.observe(canvas);
  const resize = new ResizeObserver(() => {
    dirty = true;
    sync();
  });
  resize.observe(canvas);
  return () => {
    clearTimeout(timeout);
    events.abort();
    resize.disconnect();
    intersection.disconnect();
    if (frame) cancelAnimationFrame(frame);
    if (uniforms) gl?.deleteProgram(uniforms.program);
  };
}
