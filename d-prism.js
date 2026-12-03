// Dichroic glass study. Rays intersect the front, bevels and sides of each
// moving pane. Its angle selects a different reflection from the studio lights.
(() => {
  const canvas = document.getElementById('d-prism');
  if (!canvas) return;
  const stage = canvas.closest('.art-glass');
  const hero = canvas.closest('.d-hero');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('webgl', {alpha:false, antialias:false, depth:false, powerPreference:'low-power'});
  if (!ctx) return;
  const vertex = 'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}';
  const fragment = `
precision highp float;
uniform vec2 size;
uniform float phase;
mat3 turnX(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 turnY(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 turnZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
float glow(float x,float spread){return exp(-x*x/spread);}
vec3 studio(vec3 d){
  float u=atan(d.x,d.z),v=d.y;
  vec3 col=mix(vec3(.29,.39,.72),vec3(.94,.97,1.),smoothstep(-.68,.76,v));
  col=mix(col,vec3(.16,.20,.46),glow(v+.30-.12*sin(u*1.9),.011));
  col+=vec3(.41,.53,.63)*glow(v-.19+.17*sin(u*2.2),.003);
  col+=vec3(.56,.32,.40)*glow(v+.42-.17*cos(u+phase),.004);
  return col;
}
// Half-space intersection returns the real outer edge and thickness in silhouette.
void clipPlane(vec3 o,vec3 d,vec3 n,float h,inout float nearD,inout float farD,inout vec3 normal){
  float slope=dot(d,n),offset=h-dot(o,n);
  if(abs(slope)<.00001){if(offset<0.) farD=-100.;return;}
  float at=offset/slope;
  if(slope<0.){if(at>nearD){nearD=at;normal=n;}}
  else farD=min(farD,at);
}
void pane(vec3 eye,vec3 ray,float i,inout vec3 colour){
  float s=i-1.5;
  float spread=.60+.40*sin(phase);
  vec3 center=vec3(s*(.28+.17*spread),s*(.19+.10*spread),s*.38);
  center.y+=.08*sin(phase+i*.48);
  float rz=.41+s*(.09+.075*spread)+.055*sin(phase+i*.9);
  float ry=-.34+s*.13+.16*sin(phase+.7);
  float rx=-.25+s*.071+.105*cos(phase-i*.52);
  mat3 object=turnZ(rz)*turnY(ry)*turnX(rx);
  mat3 inverted=turnX(-rx)*turnY(-ry)*turnZ(-rz);
  vec3 o=inverted*(eye-center),d=inverted*ray;
  float entry=-100.,exitD=100., t=.059;
  vec3 normal=vec3(0,0,1);
  clipPlane(o,d,vec3(1,0,0),1.42,entry,exitD,normal);
  clipPlane(o,d,vec3(-1,0,0),1.42,entry,exitD,normal);
  clipPlane(o,d,vec3(0,1,0),.82,entry,exitD,normal);
  clipPlane(o,d,vec3(0,-1,0),.82,entry,exitD,normal);
  clipPlane(o,d,vec3(0,0,1),t,entry,exitD,normal);
  clipPlane(o,d,vec3(0,0,-1),t,entry,exitD,normal);
  vec3 upper=normalize(vec3(-.18,1.,0.)),lower=normalize(vec3(.18,-1.,0.));
  clipPlane(o,d,upper,.66,entry,exitD,normal);
  clipPlane(o,d,lower,.66,entry,exitD,normal);
  // Polish a small chamfer into each corner rather than using a hard rectangle.
  vec3 n1=normalize(vec3(1,1,0)),n2=normalize(vec3(-1,-1,0));
  clipPlane(o,d,n1,1.53,entry,exitD,normal);
  clipPlane(o,d,n2,1.53,entry,exitD,normal);
  if(exitD<=entry || entry<=0.) return;
  vec3 hit=o+d*entry;
  float edge=min(min(1.42-abs(hit.x),.82-abs(hit.y)),
                 min(min(.66-dot(upper,hit),.66-dot(lower,hit)),
                     min(1.53-dot(n1,hit),1.53-dot(n2,hit))));
  float coat=clamp(abs(normal.z),0.,1.);
  vec3 n=normalize(object*normal);
  float u=hit.x/2.84+.5,v=hit.y/1.64+.5;
  float fold=v-(.16+.64*u);
  vec3 opticalNormal=normalize(n+object*vec3(-.08,.24,0.)*smoothstep(-.05,.035,fold)*coat);
  vec3 reflected=reflect(ray,opticalNormal);
  float sweep=.56*u+.85*v+.11*sin(u*4.3+sin(phase))+.18*sin(phase+i*.54);
  vec3 ice=vec3(.10,.73,1.),cobalt=vec3(.035,.16,.75),violet=vec3(.40,.20,.89),pearl=vec3(.91,.91,1.);
  vec3 tint=mix(cobalt,violet,smoothstep(.12,1.,sweep+.13*s));
  tint=mix(tint, ice, i*.19*smoothstep(.18,.86,sweep));
  tint=mix(tint,ice,glow(sweep-.49+.09*s,.031)*.98);
  tint=mix(tint,pearl,glow(sweep-.98,.018)*.79);
  tint=mix(tint,vec3(.78,.41,.98),glow(sweep-.83+.08*s,.004)*(.75-i*.14));
  tint=mix(tint,vec3(.31,.095,.79),(.65-.13*i)*smoothstep(.035,.36,-fold));
  tint=mix(tint,vec3(.14,.31,.85),(.17+.06*i)*smoothstep(.07,.48,fold));
  float frost=.52+.14*sin(i*2.+.4)+.20*glow(sweep-.5,.15);
  vec3 surface=mix(colour,tint,frost);
  vec3 env=studio(reflected);
  surface=mix(surface,env,.15+.10*(1.-abs(dot(n,-ray))));
  // A softbox reflected twice: the second reflection is displaced inside the pane.
  float band=sweep-.50-.19*sin(phase+.48*i);
  surface+=vec3(.18,.20,.23)*glow(band,.010);
  surface+=vec3(.09,.14,.22)*glow(band-.14,.0017);
  float foldLight=glow(fold-.012,.00026)*(.22+.78*glow(u-.58-.18*sin(phase+i),.055));
  surface+=vec3(.12,.18,.20)*foldLight;
  surface-=vec3(.14,.12,.04)*smoothstep(.04,.43,-fold);
  surface+=vec3(.16,.08,.17)*glow(fold+.064,.0013)*glow(u-.36,.09);
  surface-=vec3(.13,.12,.04)*glow(band+.18,.008);
  float innerRim=glow(edge-.08,.00048)*smoothstep(.25,.8,u);
  surface+=vec3(.08,.12,.15)*innerRim;
  float bevel=1.-smoothstep(.004,.053,max(edge,0.));
  float glint=glow((u*.71+v*.34)-(.52+.39*sin(phase+i*.4)),.016);
  vec3 rim=mix(vec3(.48,.69,1.),vec3(.97,1.,1.),.2+.8*glint);
  surface=mix(surface,rim,bevel*.86);
  vec3 side=mix(tint*.46+vec3(.02,.035,.08),studio(reflect(ray,n)),.36);
  side+=vec3(.27,.39,.58)*glow(abs(hit.z)-t,.000090);
  colour=mix(colour,mix(side,surface,coat),smoothstep(.0,.028,exitD-entry));
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  float aspect=size.x/size.y;
  vec2 xy=(uv-.5)*vec2(aspect,1.)*4.18;
  xy*=max(1.,1.44/aspect);
  xy.x-=.04;
  xy.y+=.20;
  vec3 eye=vec3(0,1.52,8.2);
  vec3 forward=normalize(vec3(0,-.10,0)-eye);
  vec3 right=vec3(1,0,0),up=normalize(cross(right,forward));
  vec3 ray=normalize(forward*8.+right*xy.x+up*xy.y);
  vec3 colour=mix(vec3(.93,.95,.995),vec3(.95,.98,1.),uv.y);
  vec2 q=vec2(xy.x+.05,xy.y+1.31);
  float shadow=exp(-q.x*q.x*.80-q.y*q.y*35.);
  float pool=exp(-q.x*q.x*.36-q.y*q.y*3.4);
  colour=mix(colour,vec3(.68,.70,.95),pool*.62);
  colour=mix(colour,vec3(.23,.35,.72),shadow*.43);
  float ripple=q.y+.035*sin(3.*q.x+phase)-.07*q.x;
  colour+=pool*vec3(.13,.19,.24)*glow(ripple+.12,.005);
  colour=mix(colour,vec3(.57,.84,1.),pool*.42*glow(ripple+.20,.0016));
  // The four sheets remain ordered along the camera axis at every phase.
  for(int layer=0;layer<4;layer++){pane(eye,ray,float(layer),colour);}
  gl_FragColor=vec4(clamp(colour,0.,1.),1.);
}`;
  function compile(type, source) {
    const shader = ctx.createShader(type);
    ctx.shaderSource(shader, source);
    ctx.compileShader(shader);
    return shader;
  }
  const program = ctx.createProgram();
  const vs = compile(ctx.VERTEX_SHADER, vertex);
  const fs = compile(ctx.FRAGMENT_SHADER, fragment);
  ctx.attachShader(program, vs);
  ctx.attachShader(program, fs);
  ctx.linkProgram(program);
  ctx.deleteShader(vs);
  ctx.deleteShader(fs);
  if (!ctx.getProgramParameter(program, ctx.LINK_STATUS)) return;
  ctx.useProgram(program);
  const buffer = ctx.createBuffer();
  ctx.bindBuffer(ctx.ARRAY_BUFFER, buffer);
  ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), ctx.STATIC_DRAW);
  const position = ctx.getAttribLocation(program,'pos');
  ctx.enableVertexAttribArray(position);
  ctx.vertexAttribPointer(position,2,ctx.FLOAT,false,0,0);
  const size = ctx.getUniformLocation(program,'size');
  const phase = ctx.getUniformLocation(program,'phase');
  let elapsed = 780, previous = null, raf = 0, onScreen = false;
  let contextLost = false;
  function render() {
    ctx.uniform2f(size,canvas.width,canvas.height);
    ctx.uniform1f(phase,(elapsed%12000)*Math.PI*2/12000);
    ctx.drawArrays(ctx.TRIANGLES,0,3);
    canvas.style.opacity = '1';
  }
  function resize() {
    if (contextLost) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const density = Math.min(devicePixelRatio || 1, 1.5, 1040/rect.width);
    canvas.width = Math.max(1, Math.round(rect.width*density));
    canvas.height = Math.max(1, Math.round(rect.height*density));
    ctx.viewport(0,0,canvas.width,canvas.height);
    render();
  }
  function frame(now) {
    if (previous === null) previous=now;
    if (now-previous>=33) {
      elapsed+=Math.min(now-previous,100);
      previous=now;
      render();
    }
    raf=requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(raf);
    previous=null;
    if (!contextLost && onScreen && !document.hidden && stage.classList.contains('is-shown') && hero.dataset.paused!=='true' && !reduced.matches) {
      raf=requestAnimationFrame(frame);
    }
  }
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none';
  resize();
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;sync()}).observe(stage);
  const observer = new MutationObserver(sync);
  observer.observe(stage,{attributes:true,attributeFilter:['class']});
  observer.observe(hero,{attributes:true,attributeFilter:['data-paused']});
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  canvas.addEventListener('webglcontextlost', () => {
    contextLost = true;
    cancelAnimationFrame(raf);
    canvas.style.opacity = '0';
  });
})();
