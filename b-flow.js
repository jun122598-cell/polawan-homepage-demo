/* A single blue light field, drawn locally with no external runtime. */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const toggle = document.querySelector('#motion-toggle');
  const canvas = document.querySelector('#flow-field');
  const hero = document.querySelector('.hero');
  let paused = reduced.matches, visible = true, tick = 0, last = 0, frame = 0;
  function setPaused(value) {
    paused = value || reduced.matches;
    root.dataset.motion = paused ? 'paused' : 'live';
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.innerHTML = `<svg class="icon"><use href="#b-${paused ? 'play' : 'pause'}"/></svg><span>${paused ? '开启动效' : '暂停动效'}</span>`;
    toggle.disabled = reduced.matches;
    if (reduced.matches) toggle.querySelector('span').textContent = '已减少动态效果';
    document.dispatchEvent(new CustomEvent('polawan-motion', {detail:{paused}}));
  }
  toggle.addEventListener('click', () => setPaused(!paused));
  reduced.addEventListener('change', () => { setPaused(reduced.matches); renderStill(); });
  root.dataset.pageVisible = String(!document.hidden);
  document.addEventListener('visibilitychange', () => { root.dataset.pageVisible=String(!document.hidden); last=0; });
  const visibility = new IntersectionObserver(entries => entries.forEach(entry => {
    entry.target.dataset.motionVisible = String(entry.isIntersecting);
    if(entry.target===hero) {visible=entry.isIntersecting;last=0;}
  }), {threshold:0.02});
  document.querySelectorAll('main>section,.closing,.nav').forEach(el=>visibility.observe(el));
  setPaused(paused);

  let gl;
  try { gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'}); } catch {}
  if(gl){
    const vertex=`attribute vec2 a_position;void main(){gl_Position=vec4(a_position,0.,1.);}`;
    const fragment=`precision highp float;
      uniform vec2 u_resolution;uniform float u_time;
      float ribbon(vec2 p,float phase,float shift){
        float wave=.18*sin(p.x*2.5+u_time*.45+phase)+.07*sin(p.x*5.2-u_time*.32+phase);
        float ridge=p.y-wave-shift;
        return exp(-ridge*ridge*43.0);
      }
      void main(){
        vec2 uv=gl_FragCoord.xy/u_resolution;
        vec2 p=(uv-.5)*vec2(u_resolution.x/u_resolution.y,1.7);
        float a=-.48+.08*sin(u_time*.19);mat2 rot=mat2(cos(a),-sin(a),sin(a),cos(a));p=rot*p;
        vec3 col=vec3(.962,.981,1.);
        float band1=ribbon(p,0.,-.43+.10*sin(u_time*.27));
        float band2=ribbon(p,1.9,.54+.10*cos(u_time*.31));
        float band3=ribbon(p,3.,-.9+.12*sin(u_time*.29));
        float edge=pow(abs(uv.x-.5)*2.,.85);
        float protect=.34+.66*edge;
        col=mix(col,vec3(.20,.58,.96),band1*.48*protect);
        col=mix(col,vec3(.30,.79,.94),band2*.53*protect);
        col=mix(col,vec3(.06,.39,.94),band3*.55);
        for(int i=0;i<9;i++){
          float f=float(i);float path=p.y+.43-.18*sin(p.x*2.5+u_time*.45)-.07*sin(p.x*5.2-u_time*.32);
          path+=.022*f+.035*sin(p.x*2.8+u_time*.36+f*.35);
          float line=exp(-path*path*11000.);
          col=mix(col,vec3(.51,.80,1.),line*.22*protect);
          float top=p.y-.54-.18*sin(p.x*2.5+u_time*.45+1.9)-.07*sin(p.x*5.2-u_time*.32+1.9);
          top+=.022*f+.025*sin(p.x*3.7-u_time*.31+f*.22);
          col=mix(col,vec3(.66,.94,1.),exp(-top*top*14000.)*.55*protect);
        }
        float light=.035*sin(p.x*2.8+p.y*3.4-u_time*.52);
        col+=vec3(light*.5,light*.7,light);
        float vignette=smoothstep(.55,.1,length((uv-.5)*vec2(.8,1.)));
        col=mix(col,vec3(.978,.988,1.),vignette*.3);
        gl_FragColor=vec4(col,1.);
      }`;
    const shader=(kind,source)=>{const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
    try{
      const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Flow field program failed');gl.useProgram(program);
      const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
      const pos=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      const time=gl.getUniformLocation(program,'u_time'),resolution=gl.getUniformLocation(program,'u_resolution');
      let lastPaint=0;
      window.__polawanFlow={frames:0,ready:true,elapsed:0};
      function draw(){gl.uniform1f(time,tick);gl.uniform2f(resolution,canvas.width,canvas.height);gl.drawArrays(gl.TRIANGLES,0,6);window.__polawanFlow.frames++;window.__polawanFlow.elapsed=tick;}
      function resize(){const r=hero.getBoundingClientRect();const scale=Math.min(devicePixelRatio,1);canvas.width=Math.round(r.width*scale);canvas.height=Math.round(r.height*scale);gl.viewport(0,0,canvas.width,canvas.height);draw();}
      new ResizeObserver(resize).observe(hero);resize();
      renderStill=draw;
      function loop(now){
        frame=requestAnimationFrame(loop);
        if(paused||document.hidden||!visible){last=0;return;}
        if(!last)last=now;
        const delta=Math.min((now-last)/1000,.1);last=now;tick+=delta;
        if(now-lastPaint<32)return;lastPaint=now;draw();
      }
      frame=requestAnimationFrame(loop);
      canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);canvas.style.opacity='0';});
    }catch(error){canvas.style.display='none';window.__polawanFlow={ready:false,error:String(error)};}
  }
  function renderStill(){}

  // A small perspective response is reserved for a precise pointer. Editing keeps the form flat.
  document.querySelectorAll('.prompt-box,.scene-panel,.workflow-stage,.assurance-item').forEach(card=>{
    const reset=()=>{card.style.transform='';};
    card.addEventListener('pointermove',event=>{
      if(!fine.matches||paused||document.hidden||card.contains(document.activeElement))return reset();
      const r=card.getBoundingClientRect();const x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(1200px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave',reset);card.addEventListener('focusin',reset);document.addEventListener('polawan-motion',reset);
  });
})();
