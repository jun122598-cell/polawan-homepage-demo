/* Retired workbench bookmarks resolve to this hub in the shared router. */
(() => {
  'use strict';
  const directory=document.getElementById('pw-developer');
  window.pwOverview={
    route(visible){
      directory.hidden=!visible;
      if(visible)document.title='开发者中心 · PolaWan';
    }
  };
})();
