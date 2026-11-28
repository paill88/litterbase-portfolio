const studioScenes = [
  { id: 'rover', name: 'Rover', title: 'Hannibal chassis', image: 'hannibal', alt: 'Hannibal on the test floor with a raised arm and cardboard tray', time: 0, loop: 2*Math.PI/1.35, description: 'Four wheels on articulated legs, a front camera and a collection tray.' },
  { id: 'gripper', name: 'Gripper', title: 'SO-101 pickup', image: 'grasp', alt: 'The SO-101 arm reaching down to grasp a plastic bottle', time: 28.6, loop: 8, description: 'Follow the arm as it grips a bottle, lifts it and swings over the collection tray.' },
  { id: 'vision', name: 'Vision', title: 'Camera and target', image: 'vision', alt: 'Onboard camera footage with detection boxes and a highlighted drive corridor', time: 10, loop: 1/.65, description: 'A visual reconstruction of the camera field, drive corridor and highlighted litter target.' }
];

function studioSection() {
  return `<section class="section section-alt prototype-demo" id="prototype-demo" aria-labelledby="prototype-demo-title">
    <div class="container">
      <div class="section-head"><div><p class="eyebrow">PROTOTYPE DEMO</p><h2 id="prototype-demo-title" tabindex="-1">Explore Hannibal in 3D.</h2></div><p class="side-copy">Three interactive models reconstructed from the hackathon footage.</p></div>
      <div class="studio-grid">
        <div class="model-panel glass-card">
          <div class="model-switch topic-tabs" role="group" aria-label="Choose a 3D scene">${studioScenes.map((scene, index) => `<button class="tab" type="button" data-scene="${index}" aria-pressed="${index === 0}">${scene.name}</button>`).join('')}</div>
          <canvas width="840" height="500" tabindex="0" aria-label="Interactive 3D model" aria-describedby="model-help">Interactive model unavailable. See the reference frame alongside it.</canvas>
          <div class="model-controls"><span id="model-help">Drag or use arrow keys to orbit</span><button class="outline-button" type="button" data-motion>Pause</button><button class="outline-button" type="button" data-reset>Reset view</button></div>
          <label class="model-timeline">Animation progress<input type="range" min="0" max="100" value="0" data-timeline></label>
        </div>
        <aside class="model-reference glass-card">
          <img width="1100" height="618" loading="lazy" alt="">
          <div class="card-pad"><p class="eyebrow">REFERENCE FRAME</p><h3 aria-live="polite"></h3><p class="note" data-description></p><button class="btn-ghost" type="button" data-watch>Watch in the footage ↓</button></div>
        </aside>
      </div>
      <details class="studio-film">
        <summary>Prototype footage</summary>
        <video controls playsinline preload="none" poster="assets/hannibal.jpg" src="assets/hannibal-demo.mp4" aria-label="Hannibal prototype demonstration"><a href="assets/hannibal-demo.mp4">Watch the prototype footage</a></video>
      </details>
    </div>
  </section>`;
}

// Each mesh stores real XYZ positions. Faces are lit and depth-sorted in camera space.
function buildScene(scene, time) {
  const faces = [];
  const shell = '#c4bdb0', trim = '#a49d90', rubber = '#30383a', arm = '#404b50';
  const blue = '#549cff', copper = '#ce795a', card = '#aa7c54', glass = '#9dbab6';
  const face = (points, color, doubleSided = false) => faces.push({points, color, doubleSided});
  function box(x, y, z, w, h, d, color, angle = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const points = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,e]) => {
      const u = a*w/2, v = b*h/2, q = e*d/2;
      return [x+u*c-v*s,y+u*s+v*c,z+q];
    });
    for (const indices of [[3,2,1,0],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,4,7,3],[1,2,6,5]]) {
      face(indices.map(i => points[i]), color);
    }
  }
  function cylinder(center, radius, thickness, color, axis = 0, segments = 20) {
    const [x,y,z] = center;
    const ring = side => Array.from({length: segments}, (_, i) => {
      const a = i*2*Math.PI/segments, u = radius*Math.cos(a), v = radius*Math.sin(a);
      return axis === 0 ? [x+side,y+u,z+v] : axis === 1 ? [x+v,y+side,z+u] : [x+u,y+v,z+side];
    });
    const back = ring(-thickness/2), front = ring(thickness/2);
    face([...back].reverse(),color);
    face(front,color);
    for (let i=0; i<segments; i++) {
      const next = (i+1)%segments;
      face([back[i],back[next],front[next],front[i]],color);
    }
  }
  function link(a, b, height, depth, color) {
    box((a[0]+b[0])/2,(a[1]+b[1])/2,a[2],Math.hypot(b[0]-a[0],b[1]-a[1]),height,depth,color,Math.atan2(b[1]-a[1],b[0]-a[0]));
  }
  function bottle(x,y,z) {
    cylinder([x,y,z],.13,.45,glass);
    for (const offset of [-.15,-.08,.07,.15]) cylinder([x+offset,y,z],.138,.026,'#b6c9c0');
    cylinder([x,y,z],.136,.095,'#d0d9cc');
    cylinder([x+.23,y,z],.087,.075,glass);
    cylinder([x+.28,y,z],.075,.055,blue);
  }
  if (scene !== 1) {
    const phase = time*2*Math.PI/studioScenes[scene].loop;
    const drive = scene === 0 ? Math.sin(phase)*.38 : 0;
    const bounce = scene === 0 ? .045*Math.sin(phase*2) : 0;
    box(drive,1.48+bounce,0,2.42,.47,.99,shell);
    box(drive,1.23+bounce,0,2.20,.10,.90,trim);
    box(drive,1.74+bounce,0,2.33,.10,1.08,'#dedbd1');
    box(drive+1.18,1.51+bounce,0,.24,.30,.58,trim);
    box(drive+1.31,1.58+bounce,0,.04,.12,.31,rubber);
    for (const z of [-.17,.17]) box(drive+1.34,1.61+bounce,z,.025,.12,.046,blue);
    for (const x of [-.92,.92]) for (const side of [-1,1]) {
      const z = side*.64, kneeX = x+.37, wheelX = drive+x+(scene === 0 ? Math.sin(phase*2+x+side)*.055 : 0);
      const hip = [drive+x,1.44+bounce,z], knee = [drive+kneeX,.83,z], axle = [wheelX,.37,z];
      link(hip,knee,.31,.23,shell);
      link(knee,axle,.18,.18,trim);
      for (const p of [hip,knee]) cylinder(p,.125,.28,trim,2);
      cylinder(axle,.36,.27,rubber,2);
      cylinder([wheelX,.37,z+side*.15],.29,.048,trim,2);
      const roll = -drive/.36;
      for (let i=0;i<18;i++) {
        const angle = i*Math.PI/9+roll;
        box(wheelX+Math.cos(angle)*.35,.37+Math.sin(angle)*.35,z,.062,.085,.28,rubber,angle);
      }
    }
    box(drive+.05,1.85,.24,.34,.14,.32,blue);
    for (const z of [-.35,.35]) box(drive-.70,1.98,z,.82,.37,.04,card);
    for (const x of [-1.13,-.27]) box(drive+x,1.98,0,.042,.37,.74,card);
    box(drive-.70,1.81,0,.85,.05,.73,card);
    if (scene === 2) {
      const start = 1.36, end = 3.04, width = .32+Math.sin(phase)*.07;
      for (const side of [-1,1]) {
        face([[start,.025,side*.15],[end,.025,side*.72],[end,.025,side*.75],[start,.025,side*.17]],blue,true);
        face([[start,1.57,0],[end,.025,side*.72],[end,.055,side*.72]],'#659a86',true);
      }
      const sweep = start+(end-start)*((time*.65)%1);
      box(sweep,.022,0,.027,.014,(sweep-start)*.82+.28,'#88b69c');
      bottle(2.79,.16,0);
      for (const z of [-width,width]) {
        box(2.79,.28,z,.65,.02,.023,blue);
        for (const x of [2.47,3.11]) box(x,.15,z,.023,.27,.023,blue);
      }
      return faces;
    }
    makeArm(drive+.77,1.80+bounce,0,0);
    return faces;
  }

  box(.70,.12,0,.66,.24,.61,shell);
  for (const z of [-.34,.34]) box(-.75,.25,z,.95,.43,.045,card);
  for (const x of [-1.24,-.26]) box(x,.25,0,.045,.43,.71,card);
  box(-.75,.06,0,.95,.09,.69,card);
  makeArm(.70,.24,0,time);

  function makeArm(x,y,z,elapsed) {
    const cycle = (elapsed%8)/8;
    const poses = [
      [0,.89,.03,1], [.13,1.22,.22,1], [.24,1.22,.22,0],
      [.44,1.23,1.35,0], [.67,-1.42,1.05,0], [.76,-1.42,1.05,1],
      [.87,-.55,1.40,1], [1,.89,.03,1]
    ];
    const index = poses.findIndex(pose => pose[0]>cycle);
    const a = poses[index-1], b = poses[index];
    const t = (cycle-a[0])/(b[0]-a[0]), ease = t*t*(3-2*t);
    const [reach, height, open] = scene === 0 ? [.31,1.72,1] : [1,2,3].map(i => a[i]+(b[i]-a[i])*ease);
    const shoulder = [x,y+.30,z], wrist = [x+reach,y+height,z];
    const dx = wrist[0]-x, dy = wrist[1]-shoulder[1];
    const length = Math.hypot(dx,dy);
    const bend = Math.sqrt(Math.max(0,.94**2-length**2/4));
    const elbow = [x+dx/2-dy/length*bend,shoulder[1]+dy/2+dx/length*bend,z];
    cylinder([x,y+.09,z],.22,.18,arm,1);
    box(x,y+.22,z,.29,.24,.28,rubber);
    for (const [from,to] of [[shoulder,elbow],[elbow,wrist]]) {
      link(from,to,.16,.24,arm);
      link([from[0],from[1]+.05,z+.137],[to[0],to[1]+.05,z+.137],.022,.024,copper);
      cylinder(from,.12,.30,rubber,2);
      cylinder([from[0],from[1],z+.16],.062,.025,trim,2);
    }
    box(wrist[0],wrist[1],z,.20,.21,.26,arm);
    for (const side of [-1,1]) box(wrist[0],wrist[1]-.17,z+side*(.14+.08*open),.20,.19,.07,rubber);
    if (scene === 1) {
      if (cycle < .24) bottle(x+1.22,.16,z);
      else if (cycle < .72) bottle(wrist[0],wrist[1]-.28,z);
      else bottle(x-1.42,.16+Math.max(0,1-(cycle-.72)/.055)*.85,z);
    }
  }
  return faces;
}

function mountStudio(root, initialScene) {
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) {
    canvas.hidden = true;
    root.querySelector('.model-controls').hidden = true;
    root.querySelector('.model-timeline').hidden = true;
  }
  const video = root.querySelector('video');
  const motion = root.querySelector('[data-motion]');
  const timeline = root.querySelector('[data-timeline]');
  const reference = root.querySelector('.model-reference img');
  const film = root.querySelector('.studio-film');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = [...root.querySelectorAll('[data-scene]')];
  let selected = 0, playing = !preference.matches, visible = false, frame = 0;
  let yaw = .75, pitch = .36, time = 0, last = 0, pointer;

  function draw() {
    if (!context) return;
    const {width, height} = canvas;
    context.clearRect(0,0,width,height);
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
    const scale = Math.min(height*(selected === 1 ? .29 : .245),width/(selected === 2 ? 5.9 : 4.9));
    const targetX = selected === 2 ? .60 : 0, targetY = selected === 1 ? .83 : 1.32;
    function camera([x,y,z]) {
      x -= targetX;
      y -= targetY;
      const horizontal = x*cy-z*sy, depth = x*sy+z*cy;
      return [horizontal,y*cx-depth*sx,y*sx+depth*cx];
    }
    function screen([x,y,z]) {
      const perspective = 8/(8-z);
      return [width/2+x*scale*perspective,height*.52-y*scale*perspective];
    }
    function path(points) {
      context.beginPath();
      points.forEach((point,i) => {
        const [x,y] = screen(point);
        if (i===0) context.moveTo(x,y);
        else context.lineTo(x,y);
      });
    }
    context.strokeStyle = '#7089b444';
    context.lineWidth = 1;
    for (let i=-8;i<=8;i++) {
      const k = i/2;
      path([camera([k,0,-3]),camera([k,0,3])]);
      context.stroke();
      if (Math.abs(i)>6) continue;
      path([camera([-4,0,k]),camera([4,0,k])]);
      context.stroke();
    }
    const faces = buildScene(selected,time).flatMap(({points,color,doubleSided}) => {
      const vertices = points.map(camera);
      const [a,b,c] = vertices;
      const u = b.map((n,i) => n-a[i]), v = c.map((n,i) => n-a[i]);
      const normal = [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const facing = -normal[0]*a[0]-normal[1]*a[1]+normal[2]*(8-a[2]);
      if (facing <= 0 && !doubleSided) return [];
      const light = (normal[0]*-.32+normal[1]*.76+normal[2]*.56)/(Math.hypot(...normal)||1);
      const shade = .59+.41*Math.max(0, facing < 0 ? -light : light);
      const rgb = color.slice(1).match(/../g).map(component => Math.round(parseInt(component,16)*shade));
      const depth = vertices.reduce((sum,p) => sum+p[2],0)/vertices.length;
      return [{vertices,fill:`rgb(${rgb.join(',')})`,depth}];
    }).sort((a,b) => a.depth-b.depth);
    for (const {vertices,fill} of faces) {
      path(vertices);
      context.closePath();
      context.fillStyle = context.strokeStyle = fill;
      context.fill();
      context.stroke();
    }
  }
  function syncMotion() {
    motion.textContent = playing ? 'Pause' : 'Play';
    if (context && playing && visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  }
  function tick(now) {
    if (last) time += Math.min((now-last)/1000,.05);
    last = now;
    timeline.value = 100*(time%studioScenes[selected].loop)/studioScenes[selected].loop;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function select(index) {
    selected = index;
    time = 0;
    const scene = studioScenes[index];
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', i===index));
    reference.src = `assets/${scene.image}.jpg`;
    reference.alt = scene.alt;
    timeline.value = 0;
    root.querySelector('.model-reference h3').textContent = scene.title;
    root.querySelector('[data-description]').textContent = scene.description;
    draw();
  }
  function orbit(dx,dy) {
    yaw += dx;
    pitch = Math.max(-.22,Math.min(1.2,pitch+dy));
    draw();
  }
  canvas.onpointerdown = event => {
    if (pointer || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    pointer = event;
  };
  canvas.onpointermove = event => {
    if (pointer?.pointerId !== event.pointerId) return;
    orbit((event.clientX-pointer.clientX)*.012,(event.clientY-pointer.clientY)*.009);
    pointer = event;
  };
  canvas.onlostpointercapture = () => { pointer = null; };
  canvas.onkeydown = event => {
    const delta = {ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[event.key];
    if (!delta) return;
    event.preventDefault();
    orbit(...delta);
  };
  buttons.forEach((button,i) => button.onclick = () => select(i));
  motion.onclick = () => { playing = !playing; syncMotion(); };
  timeline.oninput = () => {
    playing = false;
    syncMotion();
    time = Number(timeline.value)/100*studioScenes[selected].loop;
    draw();
  };
  film.ontoggle = () => { if (!film.open) video.pause(); };
  root.querySelector('[data-reset]').onclick = () => { yaw = .75; pitch = .36; draw(); };
  root.querySelector('[data-watch]').onclick = () => {
    film.open = true;
    video.currentTime = studioScenes[selected].time;
    video.scrollIntoView({block:'center',behavior: preference.matches ? 'instant' : 'smooth'});
    video.focus({preventScroll:true});
    video.play().catch(() => {});
  };
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncMotion(); });
  function resize() {
    const ratio = Math.min(devicePixelRatio,1.5);
    canvas.width = Math.max(1,Math.round(canvas.clientWidth*ratio));
    canvas.height = Math.max(1,Math.round(canvas.clientHeight*ratio));
    draw();
  }
  const size = new ResizeObserver(resize);
  const onPreference = () => { playing = !preference.matches; syncMotion(); };
  preference.addEventListener('change',onPreference);
  document.addEventListener('visibilitychange',syncMotion);
  intersection.observe(canvas);
  size.observe(canvas);
  select(studioScenes[initialScene] ? initialScene : 0);
  syncMotion();
  return () => {
    intersection.disconnect();
    size.disconnect();
    preference.removeEventListener('change',onPreference);
    document.removeEventListener('visibilitychange',syncMotion);
    cancelAnimationFrame(frame);
    video.pause();
  };
}
