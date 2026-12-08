(() => {
  let instance = 0;
  window.polaMarketVisual = function polaMarketVisual() {
    const id = 'prn-' + (++instance) + '-';
    const fill = key => 'url(#' + id + key + ')';
    const gradient = (key, coords, stops) =>
      '<linearGradient id="' + id + key + '" ' + coords + '>' +
      stops.map(([offset,color,opacity=1])=>'<stop offset="'+offset+'" stop-color="'+color+'" stop-opacity="'+opacity+'"/>').join('') + '</linearGradient>';
    const radial = (key, stops) => '<radialGradient id="'+id+key+'">'+stops.map(([offset,color,opacity])=>'<stop offset="'+offset+'" stop-color="'+color+'" stop-opacity="'+opacity+'"/>').join('')+'</radialGradient>';
    const across = 'x1="0" y1="0" x2="1" y2="0"';
    const down = 'x1=".15" y1="0" x2=".85" y2="1"';
    const defs = [
      gradient('cap',down,[[0,'#fefcff'],[.14,'#ebedff'],[.36,'#c7d4ff'],[.57,'#95a9ff'],[.76,'#a89df9'],[1,'#976de7']]),
      gradient('cap-gloss','x1=".1" y1="0" x2="1" y2=".85"',[[0,'#fff',.78],[.46,'#eaf8ff',.04],[.68,'#8b91ff',.06],[1,'#fff',.5]]),
      gradient('cap-wall',across,[[0,'#7399ff'],[.21,'#588df9'],[.45,'#4378f9'],[.53,'#6ebaff'],[.58,'#5877f5'],[.85,'#7043e9'],[1,'#8442dd']]),
      gradient('azure-wall',across,[[0,'#4680fc'],[.22,'#426df7'],[.46,'#3482f9'],[.5,'#72bbff'],[.58,'#2e72eb'],[.79,'#554be2'],[1,'#682bd0']]),
      gradient('blue-face',down,[[0,'#bddbff'],[.33,'#91b8ff'],[.62,'#659df2'],[1,'#8978df']]),
      gradient('silver',down,[[0,'#fff',.98],[.25,'#d8e9ff',.76],[.48,'#f5f7ff',.92],[.78,'#c6d0eb',.93],[1,'#eaedfb',.99]]),
      gradient('silver-wall',across,[[0,'#f2f6ff'],[.25,'#dce2f5'],[.49,'#e3e9f0'],[.56,'#b9c5db'],[.85,'#a9afc5'],[1,'#bcc3d1']]),
      gradient('window',down,[[0,'#ebedff',.81],[.52,'#becaf8',.62],[1,'#e1efff',.83]]),
      gradient('window-wall',across,[[0,'#c5d4f7',.73],[.25,'#e9efff',.76],[.52,'#c4d9f6',.78],[.7,'#b5bfdc',.82],[1,'#a6aad2',.8]]),
      gradient('edge',across,[[0,'#f6fbff',.94],[.22,'#d9ecff',.72],[.49,'#fff',1],[.7,'#cedeef',.81],[1,'#f6e9ff',.93]]),
      gradient('wire',across,[[0,'#a9d7ff'],[.22,'#e3f8ff'],[.5,'#faf9ff'],[.8,'#cbd4ff'],[1,'#daafff']]),
      gradient('nodeBlue',down,[[0,'#e9f6ff'],[.15,'#b6dbff'],[.48,'#79adff'],[.84,'#688ef0'],[1,'#7ca9ff']]),
      gradient('nodeLilac',down,[[0,'#f0ebff'],[.15,'#d9caff'],[.48,'#ac9af4'],[.85,'#8e76e4'],[1,'#c3abff']]),
      radial('ambient',[[0,'#cad9fe',.64],[.55,'#e2eaff',.29],[1,'#e2eaff',0]]),
      radial('floor',[[0,'#6d7695',.4],[.45,'#7b87a4',.32],[.75,'#9da7c3',.16],[1,'#b5bfda',0]]),
      radial('contact',[[0,'#737f9d',.53],[.5,'#8e99b0',.23],[1,'#a8b4ca',0]]),
      radial('glow',[[0,'#fff',1],[.25,'#fff',.84],[1,'#fff',0]]),
      '<filter id="'+id+'soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.2"/></filter>'
    ].join('');
    const p=(d,c,extra='')=>'<path d="'+d+'" fill="'+c+'" '+extra+'/>';
    const ell=(cx,cy,rx,ry,c,extra='')=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" '+extra+'/>';
    const g=(x,y,inside,extra='')=>'<g transform="translate('+x+' '+y+')" '+extra+'>'+inside+'</g>';

    // Rounded corners are projected along both axes, including on the side walls.
    const u=.92, v=.54;
    const point=(x,y,z=0)=>((x-y)*u).toFixed(2)+' '+((x+y)*v+z).toFixed(2);
    function plate(h,r,depth,top,side) {
      const a=h-r, b=h-r/4;
      const outline='M'+point(-a,-h)+'L'+point(a,-h)+'Q'+point(h,-h)+' '+point(h,-a)+
        'L'+point(h,a)+'Q'+point(h,h)+' '+point(a,h)+'L'+point(-a,h)+'Q'+point(-h,h)+' '+point(-h,a)+
        'L'+point(-h,-a)+'Q'+point(-h,-h)+' '+point(-a,-h)+'Z';
      const near=z=>'M'+point(b,-b,z)+'Q'+point(h,-h+r/2,z)+' '+point(h,-a,z)+
        'L'+point(h,a,z)+'Q'+point(h,h,z)+' '+point(a,h,z)+
        'L'+point(-a,h,z)+'Q'+point(-h+r/2,h,z)+' '+point(-b,b,z);
      // The leftmost and rightmost points lie halfway around their rounded corners.
      const leftEnd=point(-b,b,depth), rightEnd=point(b,-b,depth);
      const wall='M'+rightEnd+'L'+point(b,-b)+near(0).slice(1+point(b,-b).length)+
        'L'+leftEnd+'Q'+point(-h+r/2,h,depth)+' '+point(-a,h,depth)+
        'L'+point(a,h,depth)+'Q'+point(h,h,depth)+' '+point(h,a,depth)+
        'L'+point(h,-a,depth)+'Q'+point(h,-h+r/2,depth)+' '+rightEnd+'Z';
      return p(wall,side)+p(outline,top,'stroke="'+fill('edge')+'" stroke-width="1.2" stroke-linejoin="round"');
    }
    const wirePaths=[
      'M258 202l-29 -17q-7 -4 -15 0l-13 8q-8 5 -17 0l-33 -20q-6 -3 -13 0l-37 21',
      'M257 242l-21 13q-7 5 -15 0l-13 -8q-7 -4 -15 0l-75 43',
      'M321 256l34 20q6 4 0 8l-23 14q-7 4 -1 8l9 6q6 4 0 9l-36 20',
      'M369 213l31 -19q6 -4 13 0l42 25q6 4 13 0l37 -22',
      'M349 171l19 -10q6 -4 0 -9l-12 -7q-8 -4 0 -8l88 -51'
    ];
    function wire(d,i) {
      return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+
        '<path d="'+d+'" stroke="#bccbe0" opacity=".41" stroke-width="8" transform="translate(1 3)"/>'+
        '<path d="'+d+'" stroke="white" stroke-width="6"/><path d="'+d+'" stroke="'+fill('wire')+'" stroke-width="3.6"/>'+
        '<path d="'+d+'" pathLength="100" class="prn-signal" style="--prn-delay:-'+(i*1.61)+'s" stroke="#8cc9ff" stroke-width="2.4"/></g>';
    }
    const icons={
      workers:'<rect x="-9" y="-7" width="18" height="14" rx="4"/><path d="M0-7v-3m-3 11h6"/><circle cx="-3.6" cy="-2" r=".8"/><circle cx="3.6" cy="-2" r=".8"/>',
      tools:'<path d="m-9 1 5 5m4-4 7-7M2-7a5 5 0 0 1 6-4L5-8l2 2 4-3a5 5 0 0 1-6 6L-3 5l-5 5-3-3 6-5"/>',
      experts:'<path d="M-7 7 0-7 7 7H-7Z"/><circle cx="0" cy="-8" r="3"/><circle cx="-8" cy="7" r="3"/><circle cx="8" cy="7" r="3"/>',
      teams:'<circle cx="-3" cy="-5" r="4"/><path d="M-11 8a8 8 0 0 1 16 0m0-16a4 4 0 0 1 0 7m3 3a6 6 0 0 1 4 6"/>',
      packages:'<path d="m0-10 10 5v11L0 11l-10-5V-5L0-10Zm-10 5L0 0l10-5M0 0v11M-5-8l10 6"/>'
    };
    function node(x,y,label,kind,index) {
      const top=index%2?'nodeLilac':'nodeBlue';
      const edgeColor=index%2?'#9a89dd':'#80a8dc';
      const glyph='<g transform="matrix(1 .24 -.38 .88 0 -.5)" fill="none" stroke="#fff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">'+icons[kind]+'</g>';
      return g(x,y,ell(9,15,35,12,fill('floor'),'opacity=".46"')+plate(22,5,3.4,fill(top),edgeColor)+glyph+
        '<text text-anchor="middle" y="47" class="prn-node-label">'+label+'</text>');
    }
    const nodes = [[100,191,'数字员工','workers'],[115,288,'工具','tools'],[304,337,'AI专家团','experts'],[506,193,'团队','teams'],[446,84,'服务包','packages']];
    const focusX=299;
    const base=g(focusX,239,plate(68,11,8,fill('silver'),fill('silver-wall')));
    const innerLayer=g(focusX,219,plate(67,11,15,fill('window'),fill('window-wall')));
    const core=g(focusX,204,plate(65,10,7,fill('silver'),fill('window-wall')));
    const pins=[];
    for (let j=0;j<17;j++) {
      const k=-51+j*6.3;
      pins.push(ell((k-64)*u,(k+64)*v+221,1.45,1.68,'#fff','opacity=".85"'),
        ell((64-k)*u,(64+k)*v+221,1.15,1.45,'#effbff','opacity=".8"'));
    }
    const seam=g(focusX,0,pins.join(''));
    const power=g(focusX,187,plate(67,11,10,fill('blue-face'),fill('azure-wall')));
    const top=g(focusX,176,plate(68,11,12,fill('cap'),fill('cap-wall')));
    const glints=[];
    for (let i=0;i<23;i++) {
      const x=((i*23)%99)-49, y=((i*37)%83)-42;
      glints.push(ell((x-y)*u,(x+y)*v,.5+(i%3)*.32,.5+(i%3)*.32,'white','opacity="'+(.24+(i%4)*.12)+'"'));
    }
    const etching=g(focusX,176,'<g transform="matrix(.96 .30 -.31 .87 0 0)">'+
      '<text class="prn-wordmark" text-anchor="middle" x="0" y="5">PolaWan 资源</text></g>'+glints.join(''));
    const shadow=g(320,285,'<g transform="rotate(-12)">'+ell(15,-5,115,48,fill('floor'))+ell(4,0,78,25,fill('contact'))+'</g>');
    return '<svg class="prn-network" xmlns="http://www.w3.org/2000/svg" viewBox="24 31 556 367" aria-hidden="true" focusable="false"><defs>'+defs+'</defs>'+
      ell(303,232,250,144,fill('ambient'))+wirePaths.map(wire).join('')+shadow+
      nodes.map((args,i)=>node(...args,i)).join('')+base+innerLayer+seam+core+
      '<g class="prn-cap">'+power+top+etching+'</g></svg>';
  };
})();
