/* Standalone product illustrations used by the resource carousel. All geometry is local. */
(() => {
  const palettes = {
    workers: ['#bcdcff','#8da0ff','#6454df','#4c37b4','#f8eaff'],
    tools: ['#c7fcff','#73cbf4','#427cd7','#304d9e','#d0eaff'],
    experts: ['#dbd5ff','#9d9cf9','#7874de','#504697','#f2ecff'],
    teams: ['#cbe9ff','#87bff0','#667fda','#4953a0','#e8dbff'],
    packages: ['#b9f0f1','#7ad2d4','#478eb2','#316794','#d6ddfa']
  };
  let nextId=0;

  function illustration(kind) {
    if (!palettes[kind]) return '';
    const [ice,light,mid,dark,opal]=palettes[kind];
    const prefix='pmv-'+kind+'-'+(++nextId)+'-';
    const paint=name=>'url(#'+prefix+name+')';
    const grad=(name,stops,coords='x1="0" y1="0" x2="1" y2="1"')=>
      '<linearGradient id="'+prefix+name+'" '+coords+'>'+stops.map(([at,color,alpha=1])=>'<stop offset="'+at+'" stop-color="'+color+'" stop-opacity="'+alpha+'"/>').join('')+'</linearGradient>';
    const glass=paint('glass'),edge=paint('edge'),pearl=paint('pearl'),acrylic=paint('acrylic');
    const steel=paint('steel'),metal=paint('metal'),shine=paint('shine');
    const defs=[
      grad('glass',[[0,'#fff',.98],[.24,ice,.84],[.56,light,.61],[.83,opal,.93],[1,'#fff',.98]]),
      grad('acrylic',[[0,'#fff',.95],[.25,ice,.96],[.49,light,.94],[.74,mid,.96],[1,dark]]),
      grad('edge',[[0,light],[.13,'#fff'],[.35,mid],[.68,ice],[.87,dark],[1,light]],'x1="0" y1="1" x2="1" y2="0"'),
      grad('pearl',[[0,'#fff'],[.25,'#fff'],[.55,'#edf3ff'],[.82,opal],[1,light]]),
      grad('metal',[[0,ice],[.24,light],[.46,mid],[.65,dark],[.82,mid],[1,ice]]),
      grad('steel',[[0,'#fff'],[.19,ice],[.41,light],[.65,'#fff'],[.84,light],[1,mid]]),
      grad('worker-face',[[0,'#ffffff',.99],[.18,'#e8f8ff',.95],[.39,'#e3ddff',.96],[.64,'#c1c4ff',.94],[.8,'#b6e1ff',.93],[.93,'#ded4ff',.96],[1,'#e4e7ff']]),
      grad('worker-back',[[0,'#d9ffff'],[.14,'#9deafa'],[.36,'#aab0ff'],[.59,'#6f7df7'],[.79,'#a28bf4'],[1,'#5a5bd5']]),
      grad('shine',[[0,'#fff',0],[.40,'#fff',.05],[.52,'#fff',.75],[.58,'#fff',.08],[1,'#fff',0]]),
      '<radialGradient id="'+prefix+'shade"><stop stop-color="'+dark+'" stop-opacity=".26"/><stop offset=".58" stop-color="'+mid+'" stop-opacity=".16"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="'+prefix+'halo"><stop stop-color="'+ice+'" stop-opacity=".85"/><stop offset="1" stop-color="'+opal+'" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="'+prefix+'refract" cx=".9" cy=".25" r=".9"><stop stop-color="#9dffff" stop-opacity=".86"/><stop offset=".53" stop-color="#b9cbff" stop-opacity=".28"/><stop offset="1" stop-color="#b4a8ff" stop-opacity="0"/></radialGradient>'
    ].join('');

    function rect(x,y,w,h,r,fill,attrs='') {
      return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+attrs+'/>';
    }
    function path(d,fill,attrs='') {return '<path d="'+d+'" fill="'+fill+'" '+attrs+'/>';}
    function ellipse(x,y,rx,ry,fill,attrs='') {return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+attrs+'/>';}
    function group(transform,contents,cls='') {return '<g transform="'+transform+'" class="'+cls+'">'+contents+'</g>';}
    function stroke(d,color,width,attrs='') {
      return path(d,'none','stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+attrs);
    }
    function die(x,y,w,h,r,depth,face,lip,details='') {
      const shell=rect(x,y+depth,w,h,r,lip);
      const facet=rect(x+1,y+depth*.48,w-2,h-1,r,edge,'opacity=".75"');
      return shell+facet+rect(x,y,w,h,r,face,'stroke="white" stroke-opacity=".92" stroke-width="1.65"')+
        rect(x+3.5,y+3.5,w-7,h-7,Math.max(1,r-3), 'none','stroke="white" stroke-opacity=".45"')+details;
    }
    function floor(cx=283,cy=315) {
      return group('rotate(-4 '+cx+' '+cy+')',ellipse(cx+20,cy,186,41,paint('shade'))+
        ellipse(cx+22,cy-5,132,17,paint('shade'),'opacity=".77"'));
    }
    function chip(x,y,s) {
      return group('translate('+x+' '+y+') scale('+s+')',
        path('M0 -13 6 -3 14 0 5 5 0 14 -4 5 -13 0 -5 -4Z',metal)+
        path('M0 -13 1 0 -13 0 -5 -4Z',ice)+path('M1 0 14 0 5 5 0 14Z',mid));
    }
    function flake(x,y,s) {
      return group('translate('+x+' '+y+') scale('+s+')',path('M0 -10Q2 -2 10 0Q2 2 0 10Q-2 2 -10 0Q-2 -2 0 -10Z','#fff','stroke="'+light+'" stroke-width="1"'));
    }
    function star() {
      const mark='M0-61C9-27 26-10 62 0C27 9 10 27 0 61C-10 26-27 10-62 0C-27-10-10-27 0-61Z';
      return group('translate(0 5)',path(mark,dark))+path(mark,steel,'stroke="white" stroke-width="1.5"')+
        path('M0-61Q-13-15-62 0L-1-4Z','white','opacity=".89"')+
        path('M0-61Q12-16 62 0L-1-4Z',metal)+
        path('M62 0Q15 14 0 61L-1-4Z',pearl)+
        path('M0 61Q-10 17-62 0L-1-4Z',mid)+stroke('M0 -59 -1 -4 60 0','#fff',1.4);
    }
    // Basis vectors orient components on a common isometric floor.
    function plane(x,y,details) {
      return group('matrix(.95 .34 -.72 .47 '+x+' '+y+')',details);
    }
    function deck(x,y,w,h,depth,details='',face=glass) {
      const layer=offset=>plane(x,y+offset,rect(-w/2,-h/2,w,h,17,offset===depth?metal:edge));
      return layer(depth)+layer(depth*.4)+plane(x,y,rect(-w/2,-h/2,w,h,17,face,'stroke="white" stroke-width="2"')+details);
    }
    function trace(w,h) {
      return rect(-w/2+10,-h/2+10,w-20,h-20,10,'none','stroke="white" stroke-opacity=".8" stroke-width="2"');
    }

    function workers() {
      const back=stroke('M26 35h80m-80 11h43','white',3.5,'opacity=".67"')+
        rect(22,96,143,29,8,'white','opacity=".22"')+rect(22,134,87,5,2,'white','opacity=".6"');
      const backPane=group('matrix(.87 -.23 .12 .9 216 70)',die(0,0,211,170,19,6,paint('worker-back'),mid,back));
      const middlePane=group('matrix(.91 -.21 .14 .9 183 99)',die(0,0,211,170,19,7,glass,light,
        rect(16,16,178,138,11,'none','stroke="white" stroke-width="2"')+stroke('M27 34h32m-32 8h18',steel,3)));
      const face=group('matrix(.96 -.17 .15 .9 140 127)',die(0,0,212,168,23,9,paint('worker-face'),metal,
        rect(1,1,210,165,22,paint('refract'))+rect(1,1,210,165,22,shine,'opacity=".45"')+rect(10,9,192,150,18,'none','stroke="'+ice+'" stroke-width="2"')+
        group('translate(105 81)',star())+stroke('M26 139h25m5 0h9',light,3)+
        ellipse(180,26,3,3,mid)+ellipse(190,26,3,3,ice)
      ));
      const ground=deck(285,292,210,107,6,trace(210,107),'#e8edff');
      return floor()+ground+group('',backPane+middlePane+face,'pmv-float')+
        group('',chip(118,175,.78)+flake(394,67,.75),'pmv-glint');
    }

    function tools() {
      function cap(x,y,height,glyph,front,parts) {
        const top=y-height;
        return deck(x,y,71,65,4)+
          Array.from({length:Math.ceil(height/3)},(_,i)=>plane(x,y-i*3,rect(-35,-32,70,64,13,front))).join('')+
          plane(x,top,rect(-35,-32,70,64,13,pearl,'stroke="white" stroke-width="2"')+stroke(glyph,parts,5));
      }
      const base=deck(289,230,210,177,18,trace(210,177)+stroke('M-90 0h180M0 -75v150',ice,2.5),glass);
      const back=cap(281,192,51,'M-14 -3-3 8 15-13',light,mid);
      const right=cap(353,216,18,'M-14 -7h26m-18 11h17M-7 -12v10m12 0v10',mid,dark);
      const left=cap(219,222,24,'M-6 -11l-10 11 10 10M7 -11 17 0 7 10',mid,dark);
      const front=cap(291,250,16,'M-14 -8h14v14h-14zM6 -3h9v11H6z',light,mid);
      return floor(286,302)+deck(285,284,214,170,6,trace(214,170),'#e9f0ff')+
        group('',base+back+left+right+front,'pmv-float')+group('',chip(366,139,.68)+flake(190,174,.75),'pmv-glint');
    }

    function jewel(cx,cy,s) {
      return group('translate('+cx+' '+cy+') scale('+s+')',
        path('M0-68 53-13 46 22 0 54 -47 21 -54 -12Z',acrylic,'stroke="white" stroke-width="2"')+
        path('M0-68 10-7 -54-12Z',pearl)+path('M0-68 53-13 10-7Z',light)+
        path('M-54-12 10-7 0 54 -47 21Z',metal)+path('M10-7 53-13 46 22 0 54Z',glass)+
        stroke('M0-68 10-7 0 54M-53-12 10-7 53-13','white',1.7));
    }
    function experts() {
      const network=stroke('M154 235 282 284 419 219 303 180 154 235M303 180 282 284',light,2.5)+
        stroke('M154 234 282 192 419 219M282 192v92M282 192l21-12',mid,1.5,'stroke-dasharray="4 5"');
      function stand(x,y,s) {
        return ellipse(x,y+8,24*s,10*s,paint('shade'))+ellipse(x,y,24*s,11*s,metal)+
          ellipse(x,y-4,24*s,10*s,pearl,'stroke="white"')+jewel(x,y-23*s,.34*s);
      }
      const hub=deck(282,224,112,97,12,trace(112,97))+deck(282,207,93,83,4,trace(93,83),pearl);
      return floor(281,297)+network+stand(303,180,.8)+stand(154,235,1)+stand(419,219,.9)+hub+
        group('',jewel(281,149,1.22),'pmv-float')+stand(282,284,1.05)+group('',flake(336,88,1)+chip(217,145,.65),'pmv-glint');
    }

    function teams() {
      function portrait(x,y,s,front,turn) {
        const content=ellipse(62,48,22,23,steel,'stroke="white" stroke-width="1.6"')+
          path('M18 103Q20 77 44 69Q63 62 80 68Q103 78 105 103Q64 112 18 103Z',acrylic,'stroke="white" stroke-width="1.5"')+
          rect(29,121,65,4,2,mid,'opacity=".59"');
        return group('translate('+x+' '+y+') scale('+s+')',group('matrix(1 '+turn+' .08 1 0 0)',die(0,0,125,148,17,6,front,edge,content)));
      }
      const groupBase=deck(289,274,231,152,9,trace(231,152),'#e2eaff');
      return floor()+groupBase+portrait(141,147,.78,glass,.13)+portrait(338,147,.71,glass,-.19)+
        group('',portrait(211,78,1.1,pearl,-.12),'pmv-float')+group('',flake(366,108,.8)+chip(128,210,.7),'pmv-glint');
    }

    function packages() {
      const outer=deck(284,255,182,139,20,trace(182,139),acrylic);
      const body=path('M148 212 293 261 293 307 150 254Z',glass,'stroke="white" stroke-width="2"')+
        path('M293 261 421 196 420 238 293 307Z',acrylic,'stroke="white" stroke-width="2"');
      const detail=plane(284,218,rect(-64,-38,128,75,9,pearl,'stroke="white" stroke-width="2"')+
        stroke('M-45 -17h50m-50 14h80m-80 14h58',light,4));
      const lid=deck(284,150,184,140,12,trace(184,140),glass)+plane(284,150,group('scale(.53)',star()));
      const ribbon=group('matrix(.93 .32 .01 1 168 230)',rect(0,0,48,20,4,pearl,'stroke="white"')+
        stroke('M8 10l4 4 10-9',mid,3)+stroke('M29 9h11m-11 5h7',light,2));
      return floor()+outer+detail+body+ribbon+group('',lid,'pmv-float')+group('',chip(411,147,.67)+flake(160,166,.9),'pmv-glint');
    }

    const scenes={workers,tools,experts,teams,packages};
    return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" class="pmv-art pmv-art-'+kind+'" viewBox="54 20 455 327" preserveAspectRatio="xMidYMid meet"><defs>'+defs+'</defs>'+
      ellipse(288,220,210,124,paint('halo'),'opacity=".48"')+scenes[kind]()+'</svg>';
  }

  window.polaMarketVisual=illustration;
})();
