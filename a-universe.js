/** A real-time particle surface resolves into the same hemisphere's live video. */
export function initUniverse({canvas,video,reduce,getPaused=()=>false,getVisible=()=>true}) {
 if(!canvas||!video)return {destroy(){}};
 const stage=canvas.parentElement,hero=stage.closest('.hero')||stage;
 const shell=document.createElement('div');shell.className='orb-film-shell';
 const glass=document.createElement('div');glass.className='orb-film-glass';glass.setAttribute('aria-hidden','true');
 const play=document.createElement('button');play.type='button';play.className='orb-video-retry';play.textContent='播放现场视频';play.hidden=true;
 stage.append(shell);shell.append(video,glass,play);stage.classList.add('particle-film');
 video.muted=true;video.defaultMuted=true;video.playsInline=true;video.loop=true;video.preload='auto';video.poster='assets/hero-poster.jpg';
 let disposed=false,lost=false,raf=0,width=1,height=1,dpr=1,cx=0,cy=0,radius=1;
 let elapsed=reduce?.matches?8:0,last=0,needsDraw=true,uploadedFrames=0,lastVideoTime=-1,ready=0,aspect=16/9;
 let pointerX=0,pointerY=0,targetX=0,targetY=0,hover=0,targetHover=0;
 const safePaused=()=>{try{return !!getPaused()}catch{return false}};
 const safeVisible=()=>{try{return getVisible()!==false}catch{return true}};
 const eligible=()=>!disposed&&!document.hidden&&safeVisible()&&!safePaused()&&!reduce?.matches;
 const startVideo=()=>{if(!eligible())return;video.play().then(()=>{play.hidden=true;stage.classList.remove('video-blocked')}).catch(()=>{if(eligible()){play.hidden=false;stage.classList.add('video-blocked')}})};
 const firstShot=()=>{if(video.duration&&video.currentTime<.2)video.currentTime=Math.min(4.25,video.duration*.35);needsDraw=true;startVideo()};
 const loaded=()=>{needsDraw=true;startVideo()};
 const playing=()=>{play.hidden=true;stage.classList.remove('video-blocked');needsDraw=true};
 const retry=()=>{video.play().then(playing).catch(()=>{play.hidden=false});needsDraw=true};
 video.addEventListener('loadedmetadata',firstShot);video.addEventListener('loadeddata',loaded);video.addEventListener('playing',playing);play.addEventListener('click',retry);
 if(video.readyState>=1)firstShot();if(video.readyState>=2)loaded();
 const replay=document.createElement('button');replay.className='orb-replay';replay.type='button';replay.textContent='重播开场';replay.setAttribute('aria-label','重播粒子球体开场');
 hero.querySelector('.hero-foot')?.insertBefore(replay,hero.querySelector('.motion-toggle'));
 const replayIntro=()=>{if(reduce?.matches)return;elapsed=0;needsDraw=true;if(safePaused())hero.querySelector('.motion-toggle')?.click();startVideo()};
 replay.addEventListener('click',replayIntro);replay.hidden=!!reduce?.matches;
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
 const resources={programs:[],shaders:[],buffers:[]};let filmProgram,particleProgram,quad,cloudBuffer,texture,filmUniforms={},particleUniforms={},count=0;
 const vertexSource=`attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;
 const fragmentSource=`precision highp float;
 uniform vec2 resolution,pointer;uniform vec3 sphere;uniform float time,intro,videoAspect,filmReady,hover;uniform sampler2D film;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 float cloud(vec2 p){float n=.54*noise(p);p=mat2(1.63,1.2,-1.2,1.63)*p;n+=.27*noise(p+7.2);p=mat2(1.63,1.2,-1.2,1.63)*p;return n+.135*noise(p-3.4);}
 void main(){vec2 uv=gl_FragCoord.xy/resolution;vec2 q=(gl_FragCoord.xy-sphere.xy)/sphere.z-pointer*vec2(.018,.012);float r=length(q),t=time*.04;
 float f=cloud(vec2(q.x*.58-t,q.y*.92+t*.35));vec2 sweep=mat2(.955,.298,-.298,.955)*q;float band=sweep.y+.29*sin(sweep.x*1.9+t)+.18*(f-.5);
 float reading=smoothstep(.25,.64,uv.x);vec3 col=vec3(.018,.036,.059)+vec3(.009,.023,.052)*f;
 col+=vec3(.012,.05,.16)*exp(-abs(band)*5.6)*exp(-abs(sweep.x)*.32)*(.4+f)*reading;
 col+=vec3(.025,.07,.21)*exp(-abs(band+.1*sin(sweep.x*3.-t*2.)+.17)*27.)*reading;
 col+=vec3(.016,.046,.14)*exp(-abs(r-1.1)*2.6)*(.42+.58*f);
 vec2 grid=gl_FragCoord.xy/resolution.y*86.;vec2 cell=floor(grid);float star=(1.-smoothstep(0.,.035,length(fract(grid)-.5)))*step(.991,hash(cell));col+=vec3(.28,.46,.8)*star*reading;
 float reveal=smoothstep(3.8,6.5,intro);float angle=atan(q.y,q.x);float edge=1.-smoothstep(.995,1.004,r);
 if(r<1.004){float z=sqrt(max(0.,1.-min(r*r,1.)));vec3 normal=normalize(vec3(q,z));vec3 light=normalize(vec3(-.63,.78,.85));float diffuse=max(dot(normal,light),0.);float fresnel=pow(1.-z,1.8);
 vec2 curved=vec2(atan(q.x,max(.035,z)),asin(clamp(q.y,-1.,1.)))/1.5707963;
 vec2 cover=vec2(min(1.,1./videoAspect),min(1.,videoAspect));vec2 filmUV=.5+curved*cover*.475+pointer*vec2(.009,.004);
 vec3 photo=texture2D(film,clamp(filmUV,vec2(.01),vec2(.99))).rgb;
 vec3 material=mix(vec3(.025,.08,.16),photo,filmReady);material*=.72+.38*diffuse;material*=mix(.66,1.,smoothstep(-1.,.45,q.y));
 material=mix(material,vec3(.012,.035,.08),fresnel*.64);
 float sheen=pow(max(0.,dot(normal,normalize(vec3(-.4,.9,.26)))),10.);float spec=pow(max(0.,dot(reflect(-light,normal),vec3(0.,0.,1.))),58.);
 material+=vec3(.15,.34,.58)*sheen*.54+vec3(.4,.7,1.)*spec*.15;
 material+=vec3(.025,.15,.34)*fresnel*(.16+.84*diffuse);
 float lip=exp(-abs(r-.994)*165.)*(.15+.85*max(0.,dot(normal.xy,normalize(vec2(-.5,.7)))));material+=vec3(.10,.38,.7)*lip*.7;
 float dissolve=cloud(q*3.2+vec2(time*.04,0.))*.28+(q.y+1.)*.11;float filmMask=smoothstep(dissolve,dissolve+.38,reveal);
 float wire=.012*pow(1.-z,1.2);col+=vec3(.2,.5,.85)*wire*(1.-reveal);col=mix(col,material,edge*filmMask);
 }
 float corona=exp(-max(0.,r-1.)*24.)*step(1.,r);col+=vec3(.025,.09,.29)*corona*(.18+.6*pow(max(0.,sin(angle+.6)),2.))*(.3+.7*reveal);
 col+=(hash(gl_FragCoord.xy)-.5)/350.;gl_FragColor=vec4(col,1.);}`;
 const particleVertex=`precision highp float;attribute vec4 seed;uniform vec2 resolution,pointer;uniform vec3 sphere;uniform float time,intro,dpr,hover;varying float alpha;varying vec3 tint;
 mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
 void main(){float gather=smoothstep(0.,2.35,intro);float reveal=smoothstep(3.8,6.5,intro);vec3 n=seed.xyz;float id=seed.w;
 float swirl=(1.-gather)*(2.5+id*3.);vec3 p=ry(time*.105+swirl+pointer.x*.11)*rx(.16+pointer.y*.07)*n;
 float wave=sin(p.y*11.-time*1.6+id*.9)*sin(p.x*7.+time*.6);float ripple=.018*wave*(1.-reveal);
 vec3 scattered=p*(1.+(1.-gather)*(.08+id*.24));scattered.y+=(1.-gather)*.22*sin(id*30.+time);
 float release=sin(clamp((intro-3.8)/3.,0.,1.)*3.1415926);p=scattered*(1.+ripple+release*.055*sin(p.y*5.+time));
 float nearPointer=exp(-length(p.xy-pointer*.75)*4.);p+=n*nearPointer*hover*.045*(1.-reveal*.7);
 float perspective=1.+p.z*.12*(1.-reveal);vec2 xy=sphere.xy+(p.xy*perspective+pointer*vec2(.018,.012))*sphere.z;
 gl_Position=vec4(xy/resolution*2.-1.,0.,1.);float front=smoothstep(-.65,.7,p.z);float rim=pow(1.-abs(p.z),7.);alpha=(.16+front*.7)*mix(1.,rim*.10,reveal);alpha*=mix(.25,1.,gather);
 tint=mix(vec3(.21,.52,.93),vec3(.70,.86,1.),front);tint=mix(tint,vec3(.74,.92,1.),.5+.5*sin(id*81.));
 gl_PointSize=(1.0+front*.65+id*.45)*dpr*(1.+nearPointer*hover*.3);}`;
 const particleFragment=`precision mediump float;varying float alpha;varying vec3 tint;void main(){float d=length(gl_PointCoord-.5);float a=(1.-smoothstep(.16,.5,d))*alpha;gl_FragColor=vec4(tint,a);}`;
 const fallback=()=>{lost=true;stage.classList.add('universe-fallback');stage.classList.remove('universe-ready');stage.dataset.phase='video';replay.hidden=true;startVideo()};
 if(gl){try{
  const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));resources.shaders.push(sh);return sh};
  const program=(vs,fs)=>{const p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vs));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));resources.programs.push(p);return p};
  filmProgram=program(vertexSource,fragmentSource);particleProgram=program(particleVertex,particleFragment);
  filmUniforms=Object.fromEntries(['resolution','sphere','pointer','time','intro','videoAspect','filmReady','film','hover'].map(n=>[n,gl.getUniformLocation(filmProgram,n)]));
  particleUniforms=Object.fromEntries(['resolution','sphere','pointer','time','intro','dpr','hover'].map(n=>[n,gl.getUniformLocation(particleProgram,n)]));
  quad=gl.createBuffer();resources.buffers.push(quad);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  count=innerWidth<700?7600:14500;const seeds=new Float32Array(count*4);const golden=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<count;i++){const y=1-2*(i+.5)/count,r=Math.sqrt(1-y*y),a=i*golden;seeds.set([Math.cos(a)*r,y,Math.sin(a)*r,((i*317)%1000)/1000],i*4)}
  cloudBuffer=gl.createBuffer();resources.buffers.push(cloudBuffer);gl.bindBuffer(gl.ARRAY_BUFFER,cloudBuffer);gl.bufferData(gl.ARRAY_BUFFER,seeds,gl.STATIC_DRAW);
  texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([7,24,43,255]));
 }catch(e){console.warn('PolaWan video fallback:',e.message);fallback()}}else fallback();
 const resize=()=>{const rect=stage.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2200000/(width*height)));
  if(width<600){cx=width*.55;cy=height*.72;radius=Math.min(width*.40,height*.235)}else if(width<900){cx=width*.73;cy=height*.62;radius=Math.min(width*.30,height*.31)}else{cx=width*.737;cy=height*.47;radius=Math.min(width*.222,height*.33,335)}
  stage.style.setProperty('--universe-x',`${cx}px`);stage.style.setProperty('--universe-y',`${cy}px`);stage.style.setProperty('--universe-size',`${radius*2}px`);
  if(gl&&!lost){canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);gl.viewport(0,0,canvas.width,canvas.height)}needsDraw=true;
 };
 const observer=new ResizeObserver(resize);observer.observe(stage);
 const poster=new Image();poster.onload=()=>{if(disposed||lost||uploadedFrames)return;try{gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,poster);aspect=poster.naturalWidth/poster.naturalHeight;ready=1;needsDraw=true}catch{}};poster.src=video.poster;
 const move=e=>{if(reduce?.matches||e.pointerType==='touch')return;const rect=stage.getBoundingClientRect();const x=(e.clientX-rect.left-cx)/radius,y=(cy-(e.clientY-rect.top))/radius;targetX=Math.max(-1,Math.min(1,x));targetY=Math.max(-1,Math.min(1,y));targetHover=Math.hypot(x,y)<1.18?1:0};
 const leave=()=>{targetX=0;targetY=0;targetHover=0};
 const invalidate=()=>{needsDraw=true;replay.hidden=!!reduce?.matches;if(reduce?.matches)elapsed=8;if(eligible())startVideo()};
 const seeked=()=>{needsDraw=true};hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',leave,{passive:true});document.addEventListener('visibilitychange',invalidate);reduce?.addEventListener('change',invalidate);video.addEventListener('seeked',seeked);
 const contextLost=e=>{e.preventDefault();fallback()};canvas.addEventListener('webglcontextlost',contextLost);
 function frame(now){if(disposed)return;raf=requestAnimationFrame(frame);const dt=last?Math.min((now-last)/1000,.1):0;const visible=!document.hidden&&safeVisible(),frozen=reduce?.matches||safePaused();
  if(!visible){last=now;return}if(frozen&&!needsDraw){last=now;return}if(!needsDraw&&now-last<30)return;last=now;if(!frozen)elapsed+=dt;
  if(!frozen){pointerX+=(targetX-pointerX)*.08;pointerY+=(targetY-pointerY)*.08;hover+=(targetHover-hover)*.06}
  if(gl&&!lost){
   if(video.readyState>=2&&video.videoWidth&&video.currentTime!==lastVideoTime){try{gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);aspect=video.videoWidth/video.videoHeight;ready=1;lastVideoTime=video.currentTime;uploadedFrames++}catch{fallback()}}
   const setUniforms=u=>{gl.uniform2f(u.resolution,canvas.width,canvas.height);gl.uniform3f(u.sphere,cx*dpr,(height-cy)*dpr,radius*dpr);gl.uniform2f(u.pointer,pointerX,pointerY);gl.uniform1f(u.time,elapsed);gl.uniform1f(u.intro,elapsed);gl.uniform1f(u.hover,hover)};
   gl.disable(gl.BLEND);gl.useProgram(filmProgram);setUniforms(filmUniforms);gl.uniform1f(filmUniforms.videoAspect,aspect);gl.uniform1f(filmUniforms.filmReady,ready);gl.uniform1i(filmUniforms.film,0);gl.bindBuffer(gl.ARRAY_BUFFER,quad);let loc=gl.getAttribLocation(filmProgram,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,6);gl.disableVertexAttribArray(loc);
   gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.useProgram(particleProgram);setUniforms(particleUniforms);gl.uniform1f(particleUniforms.dpr,dpr);gl.bindBuffer(gl.ARRAY_BUFFER,cloudBuffer);loc=gl.getAttribLocation(particleProgram,'seed');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,4,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,count);gl.disableVertexAttribArray(loc);stage.classList.add('universe-ready');
  }
  stage.dataset.phase=elapsed<2.35?'gather':elapsed<3.8?'sphere':elapsed<6.5?'reveal':'video';canvas.dataset.videoTime=String(video.currentTime);canvas.dataset.videoFrames=String(uploadedFrames);canvas.dataset.motionTime=elapsed.toFixed(3);canvas.dataset.particleCount=String(count);canvas.dataset.pointer=`${pointerX.toFixed(3)},${pointerY.toFixed(3)}`;needsDraw=false;
 }
 resize();startVideo();raf=requestAnimationFrame(frame);
 return {destroy(){disposed=true;cancelAnimationFrame(raf);observer.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);video.removeEventListener('loadedmetadata',firstShot);video.removeEventListener('loadeddata',loaded);video.removeEventListener('playing',playing);video.removeEventListener('seeked',seeked);play.removeEventListener('click',retry);replay.removeEventListener('click',replayIntro);document.removeEventListener('visibilitychange',invalidate);reduce?.removeEventListener('change',invalidate);canvas.removeEventListener('webglcontextlost',contextLost);if(gl){resources.programs.forEach(p=>gl.deleteProgram(p));resources.shaders.forEach(s=>gl.deleteShader(s));resources.buffers.forEach(b=>gl.deleteBuffer(b));gl.deleteTexture(texture)}}};
}
