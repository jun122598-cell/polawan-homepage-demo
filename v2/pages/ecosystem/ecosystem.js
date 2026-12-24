(() => {
  'use strict';
  document.getElementById('ecosystem').innerHTML=String.raw`
<header class="ep-hero framed">
    <div class="ep-hero-inner">
      <div class="ep-film" aria-hidden="true">
        <div class="ep-scene">
          <img fetchpriority="high" decoding="async" src="./assets/callwan-intro.jpg" width="1280" height="532" alt="">
          <video muted playsinline loop preload="none" data-ep-film="./assets/callwan-workbench-1216.mp4" poster="./assets/callwan-intro.jpg"></video>
        </div>
      </div>
      <div class="ep-wrap ep-intro">
        <h1><strong>CallWan</strong> 开发者生态</h1>
        <p>开发者提交 AI 插件，按调用获得分成。分销伙伴推荐客户，成交后获得佣金。<br class="ep-wide">平台负责审核、产品封装、售前和交付，个人与企业均可加入</p>
        <div class="ep-actions">
          <a class="ep-primary" href="https://dev-developer.callwan.cn/login" target="_blank" rel="noopener">查看合作方式<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg></a>
          <a class="ep-secondary" href="https://dev-developer.callwan.cn/my/plugins" target="_blank" rel="noopener">提交插件</a>
        </div>
      </div>
      <div class="ep-chapters" role="group" aria-label="切换影片片段">
        <button aria-label="片段一，短剧创作" data-start="0" aria-current="true"></button>
        <button aria-label="片段二，拍卖现场" data-start="26.36"></button>
        <button aria-label="片段三，赛道" data-start="61.52"></button>
        <button aria-label="片段四，尾声" data-start="78.48"></button>
      </div>
    </div>
    <section class="ep-advantages" id="ep-advantages" aria-label="核心优势">
      <div class="ep-wrap ep-gallery">
        <a class="ep-shot" href="#ep-partner-dis">
          <div class="ep-feature"><span class="ep-symbol" aria-hidden="true"><svg
  class="lucide lucide-globe"
  xmlns="http://www.w3.org/2000/svg"
  width="32"
  height="32"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#15181d"
  stroke-width="1.65"
  stroke-linecap="round"
  stroke-linejoin="round"
><circle cx="12" cy="12" r="10" />  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" stroke="var(--pw-brand)" />  <path d="M2 12h20" stroke="var(--pw-brand)" /></svg></span><h3>2000+ 区域销售网络</h3></div>
          <p><span>通过万联易达</span>对接本地企业客户</p>
        </a>
        <a class="ep-shot" href="#ep-partner-dev">
          <div class="ep-feature"><span class="ep-symbol" aria-hidden="true"><svg
  class="lucide lucide-server"
  xmlns="http://www.w3.org/2000/svg"
  width="32"
  height="32"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#15181d"
  stroke-width="1.65"
  stroke-linecap="round"
  stroke-linejoin="round"
><rect width="20" height="8" x="2" y="2" rx="2" ry="2" />  <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />  <line x1="6" x2="6.01" y1="6" y2="6" stroke="var(--pw-brand)" />  <line x1="6" x2="6.01" y1="18" y2="18" stroke="var(--pw-brand)" /></svg></span><h3>技术平台支持</h3></div>
          <p><span>直接调用</span>模型、知识库和工作流</p>
        </a>
        <a class="ep-shot" href="#ep-rights">
          <div class="ep-feature"><span class="ep-symbol" aria-hidden="true"><svg
  class="lucide lucide-chart-no-axes-combined"
  xmlns="http://www.w3.org/2000/svg"
  width="32"
  height="32"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#15181d"
  stroke-width="1.65"
  stroke-linecap="round"
  stroke-linejoin="round"
><path d="M12 16v5" />  <path d="M16 14v7" />  <path d="M20 10v11" />  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" stroke="var(--pw-brand)" />  <path d="M4 18v3" />  <path d="M8 14v7" /></svg></span><h3>多种收益方式</h3></div>
          <p>按<span>成功</span>调用分成，按成交计佣</p>
        </a>
        <a class="ep-shot" href="#community">
          <div class="ep-feature"><span class="ep-symbol" aria-hidden="true"><svg
  class="lucide lucide-megaphone"
  xmlns="http://www.w3.org/2000/svg"
  width="32"
  height="32"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#15181d"
  stroke-width="1.65"
  stroke-linecap="round"
  stroke-linejoin="round"
><path d="m3 11 18-5v12L3 14v-3z" stroke="var(--pw-brand)" />  <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg></span><h3>市场推广资源</h3></div>
          <p>联合区域渠道和社区推广</p>
        </a>
      </div>
    </section>
  </header>

  <section class="ep-wrap ep-types" id="ep-types" aria-labelledby="ep-partner">
    <div class="ep-center">
      <h2 id="ep-partner">合作伙伴模式</h2>
      <p>你可以提供 AI 插件，也可以为有需求的企业推荐 CallWan。</p>
    </div>
    <div class="ep-roles">
      <article id="ep-partner-dev" data-ep-row="dev" aria-labelledby="ep-role-dev">
        <div class="ep-role-head"><h3 id="ep-role-dev">开发者伙伴</h3><small>插件提供方</small></div>
        <p>独立开发者、软件服务商和 AI 团队可以提交代码、Skill、Agent、连接器或 API。平台审核后将插件封装成产品，负责定价、签约与交付。</p>
        <div class="ep-role-links">
          <a href="https://dev-developer.callwan.cn/my/plugins" target="_blank" rel="noopener" class="ep-primary">提交插件</a>
          <a href="#ep-dev" data-ep-rule="dev">查看分成规则<span aria-hidden="true">↗</span></a>
        </div>
        <div class="ep-role-art"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNDIgMTkyIiB3aWR0aD0iNjg0IiBoZWlnaHQ9IjM4NCI+PHRpdGxlPuW8gOWPkeiAhSDCtyDmj5Lku7bmj5DkuqQ8L3RpdGxlPjwhLS0gQGxpY2Vuc2UgbHVjaWRlLXN0YXRpYyB2MC40NjguMCAtIElTQyAtLT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBhcGVyIiB4MT0iMTUlIiB4Mj0iODUlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkZGRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGN0ZBRkYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idG9wYmFyIiB4MT0iMTUlIiB4Mj0iODUlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGOEZBRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNFQ0YzRkYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ic3ltYm9sIiB4MT0iMTUlIiB4Mj0iODUlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0N0FCRkYiLz48c3RvcCBvZmZzZXQ9IjAuNSIgc3RvcC1jb2xvcj0iIzMwNjhGQiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcxNThGNSIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iYmFjayIgeD0iLTQwJSIgeT0iLTEwMCUiIHdpZHRoPSIxODAlIiBoZWlnaHQ9IjMwMCUiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjgiIHN0ZERldmlhdGlvbj0iMTAiIGZsb29kLWNvbG9yPSIjMzA1OUFDIiBmbG9vZC1vcGFjaXR5PSIwLjE1Ii8+PC9maWx0ZXI+PGZpbHRlciBpZD0iZnJvbnQiIHg9Ii00MCUiIHk9Ii0xMDAlIiB3aWR0aD0iMTgwJSIgaGVpZ2h0PSIzMDAlIiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSI1IiBzdGREZXZpYXRpb249IjciIGZsb29kLWNvbG9yPSIjMzA1OUFDIiBmbG9vZC1vcGFjaXR5PSIwLjE5Ii8+PC9maWx0ZXI+PC9kZWZzPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMzIDE2KSI+PGNsaXBQYXRoIGlkPSJtYXNrLWJhY2siPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMTI4IiByeD0iMTMiLz48L2NsaXBQYXRoPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMTI4IiByeD0iMTMiIGZpbGw9InVybCgjcGFwZXIpIiBmaWx0ZXI9InVybCgjYmFjaykiLz48ZyBjbGlwLXBhdGg9InVybCgjbWFzay1iYWNrKSI+PHJlY3Qgd2lkdGg9IjI0NCIgaGVpZ2h0PSIzNCIgcng9IjAiIHg9IjAiIHk9IjAiIGZpbGw9InVybCgjdG9wYmFyKSIvPjxzdmcgeD0iMTUiIHk9IjkiCiAgY2xhc3M9Imx1Y2lkZSBsdWNpZGUtZmlsZS1jb2RlLTIiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIxNiIKICBoZWlnaHQ9IjE2IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzM1NkRGNSIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCAyMmgxNGEyIDIgMCAwIDAgMi0yVjdsLTUtNUg2YTIgMiAwIDAgMC0yIDJ2NCIgLz4KICA8cGF0aCBkPSJNMTQgMnY0YTIgMiAwIDAgMCAyIDJoNCIgLz4KICA8cGF0aCBkPSJtNSAxMi0zIDMgMyAzIiAvPgogIDxwYXRoIGQ9Im05IDE4IDMtMy0zLTMiIC8+Cjwvc3ZnPjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzgiIHk9IjIxLjYwMiIgZm9udC1mYW1pbHk9IlBpbmdGYW5nIFNDLCBNaWNyb3NvZnQgWWFIZWksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEzIiBmb250LXdlaWdodD0iNjAwIiBmaWxsPSIjMjgzOTU0Ij5za2lsbC50czwvdGV4dD48cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiByeD0iMi41IiB4PSIyMDEiIHk9IjE0LjUiIGZpbGw9IiM5M0FFRkMiLz48cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiByeD0iMi41IiB4PSIyMTEiIHk9IjE0LjUiIGZpbGw9IiNBREJDRkEiLz48cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiByeD0iMi41IiB4PSIyMjEiIHk9IjE0LjUiIGZpbGw9IiNDM0QxRkUiLz48cmVjdCB3aWR0aD0iMjQ0IiBoZWlnaHQ9IjEiIHJ4PSIwIiB4PSIwIiB5PSIzMyIgZmlsbD0iI0UyRUFGQiIvPjx0ZXh0IHRleHQtYW5jaG9yPSJlbmQiIHg9IjIzIiB5PSI1NC4xNTIiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIENvdXJpZXIgTmV3LCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiM5MUEyQkQiPjE8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIzOSIgeT0iNTQuODE2IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBDb3VyaWVyIE5ldywgbW9ub3NwYWNlIiBmb250LXNpemU9IjEzIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjNzY1MURCIj5leHBvcnQ8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI5My45IiB5PSI1NC44MTYiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIENvdXJpZXIgTmV3LCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiM3NjUxREIiPmNvbnN0PC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTQwLjk1IiB5PSI1NC44MTYiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIENvdXJpZXIgTmV3LCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiMyNDYwRDUiPnNraWxsPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMTg4IiB5PSI1NC44MTYiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIENvdXJpZXIgTmV3LCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiMzNDQxNUYiPj0gezwvdGV4dD48dGV4dCB0ZXh0LWFuY2hvcj0iZW5kIiB4PSIyMyIgeT0iNzQuMTUyIiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBDb3VyaWVyIE5ldywgbW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjOTFBMkJEIj4yPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTUiIHk9Ijc0LjgxNiIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgQ291cmllciBOZXcsIG1vbm9zcGFjZSIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjUwMCIgZmlsbD0iIzM0NDE1RiI+bmFtZTo8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSIxMDIuMDUiIHk9Ijc0LjgxNiIgZm9udC1mYW1pbHk9Ik1lbmxvLCBDb25zb2xhcywgQ291cmllciBOZXcsIG1vbm9zcGFjZSIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjUwMCIgZmlsbD0iIzAwODM2RCI+IuaWh+ahiOeUn+aIkCIsPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJlbmQiIHg9IjIzIiB5PSI5NC4xNTIiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIENvdXJpZXIgTmV3LCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiM5MUEyQkQiPjM8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1NSIgeT0iOTQuODE2IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBDb3VyaWVyIE5ldywgbW9ub3NwYWNlIiBmb250LXNpemU9IjEzIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjMzQ0MTVGIj52ZXJzaW9uOjwvdGV4dD48dGV4dCB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjEyNS42MDAwMDAwMDAwMDAwMSIgeT0iOTQuODE2IiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBDb3VyaWVyIE5ldywgbW9ub3NwYWNlIiBmb250LXNpemU9IjEzIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjMDA4MzZEIj4iMS4wLjAiPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJlbmQiIHg9IjIzIiB5PSIxMTQuMTUyIiBmb250LWZhbWlseT0iTWVubG8sIENvbnNvbGFzLCBDb3VyaWVyIE5ldywgbW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjOTFBMkJEIj40PC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iMzkiIHk9IjExNC44MTYiIGZvbnQtZmFtaWx5PSJNZW5sbywgQ29uc29sYXMsIENvdXJpZXIgTmV3LCBtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiMzNDQxNUYiPn08L3RleHQ+PC9nPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMTI4IiByeD0iMTMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjQiIHN0cm9rZS1vcGFjaXR5PSIuOTIiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTE0IDEyMSkiPjxjbGlwUGF0aCBpZD0ibWFzay1mcm9udCI+PHJlY3Qgd2lkdGg9IjE5NCIgaGVpZ2h0PSI1NSIgcng9IjEyIi8+PC9jbGlwUGF0aD48cmVjdCB3aWR0aD0iMTk0IiBoZWlnaHQ9IjU1IiByeD0iMTIiIGZpbGw9IiNGRkZGRkYiIGZpbHRlcj0idXJsKCNmcm9udCkiLz48ZyBjbGlwLXBhdGg9InVybCgjbWFzay1mcm9udCkiPjxyZWN0IHdpZHRoPSIzNSIgaGVpZ2h0PSIzNSIgcng9IjEwIiB4PSIxMSIgeT0iMTAiIGZpbGw9InVybCgjc3ltYm9sKSIvPjxzdmcgeD0iMTcuNSIgeT0iMTYuNSIKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1wYWNrYWdlIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjIiCiAgaGVpZ2h0PSIyMiIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9IiNGRkZGRkYiCiAgc3Ryb2tlLXdpZHRoPSIxLjg1IgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTExIDIxLjczYTIgMiAwIDAgMCAyIDBsNy00QTIgMiAwIDAgMCAyMSAxNlY4YTIgMiAwIDAgMC0xLTEuNzNsLTctNGEyIDIgMCAwIDAtMiAwbC03IDRBMiAyIDAgMCAwIDMgOHY4YTIgMiAwIDAgMCAxIDEuNzN6IiAvPgogIDxwYXRoIGQ9Ik0xMiAyMlYxMiIgLz4KICA8cGF0aCBkPSJtMy4zIDcgNy43MDMgNC43MzRhMiAyIDAgMCAwIDEuOTk0IDBMMjAuNyA3IiAvPgogIDxwYXRoIGQ9Im03LjUgNC4yNyA5IDUuMTUiIC8+Cjwvc3ZnPjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTYiIHk9IjIyLjk1NiIgZm9udC1mYW1pbHk9IlBpbmdGYW5nIFNDLCBNaWNyb3NvZnQgWWFIZWksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmaWxsPSIjMTUyNTQwIj7mj5Lku7blt7Lmj5DkuqQ8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9InN0YXJ0IiB4PSI1NiIgeT0iNDEuNTcxIiBmb250LWZhbWlseT0iUGluZ0ZhbmcgU0MsIE1pY3Jvc29mdCBZYUhlaSwgQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTEuNSIgZm9udC13ZWlnaHQ9IjQwMCIgZmlsbD0iIzVCNkQ4QiI+Y29weXdyaXRlci56aXA8L3RleHQ+PHJlY3Qgd2lkdGg9IjE5IiBoZWlnaHQ9IjE5IiByeD0iOS41IiB4PSIxNjIiIHk9IjE4IiBmaWxsPSIjMTVCQThCIi8+PHN2ZyB4PSIxNjUiIHk9IjIxIgogIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZWNrIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMTMiCiAgaGVpZ2h0PSIxMyIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9IiNGRkZGRkYiCiAgc3Ryb2tlLXdpZHRoPSIzIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTIwIDYgOSAxN2wtNS01IiAvPgo8L3N2Zz48L2c+PHJlY3Qgd2lkdGg9IjE5NCIgaGVpZ2h0PSI1NSIgcng9IjEyIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMS40IiBzdHJva2Utb3BhY2l0eT0iLjkyIi8+PC9nPjwvc3ZnPg==" alt="开发者提交文案生成 Skill 的代码和插件，已收到提交回执" width="684" height="384"></div>
      </article>
      <article id="ep-partner-dis" data-ep-row="dis" aria-labelledby="ep-role-dis">
        <div class="ep-role-head"><h3 id="ep-role-dis">分销伙伴</h3><small>渠道资源方</small></div>
        <p>渠道商、园区服务商、行业顾问和个人可通过邀请码推荐企业客户。平台负责演示、方案和实施，你可以查询客户归属，按实际成交获得佣金。</p>
        <div class="ep-role-links">
          <button type="button" class="ep-primary" data-ep-invite>生成专属邀请码</button>
          <a href="#ep-dis" data-ep-rule="dis">查看佣金规则<span aria-hidden="true">↗</span></a>
        </div>
        <div class="ep-role-art"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNDIgMTkyIiB3aWR0aD0iNjg0IiBoZWlnaHQ9IjM4NCI+PHRpdGxlPuWIhumUgOS8meS8tCDCtyDlrqLmiLfmjqjojZDkuI7kvaPph5E8L3RpdGxlPjwhLS0gQGxpY2Vuc2UgbHVjaWRlLXN0YXRpYyB2MC40NjguMCAtIElTQyAtLT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBhcGVyIiB4MT0iMTUlIiB4Mj0iODUlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkZGRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGN0ZBRkYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idG9wYmFyIiB4MT0iMTUlIiB4Mj0iODUlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGOEZBRkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNFQ0YzRkYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ic3ltYm9sIiB4MT0iMTUlIiB4Mj0iODUlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0N0FCRkYiLz48c3RvcCBvZmZzZXQ9IjAuNSIgc3RvcC1jb2xvcj0iIzMwNjhGQiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcxNThGNSIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iYmFjayIgeD0iLTQwJSIgeT0iLTEwMCUiIHdpZHRoPSIxODAlIiBoZWlnaHQ9IjMwMCUiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjgiIHN0ZERldmlhdGlvbj0iMTAiIGZsb29kLWNvbG9yPSIjMzA1OUFDIiBmbG9vZC1vcGFjaXR5PSIwLjE1Ii8+PC9maWx0ZXI+PGZpbHRlciBpZD0iZnJvbnQiIHg9Ii00MCUiIHk9Ii0xMDAlIiB3aWR0aD0iMTgwJSIgaGVpZ2h0PSIzMDAlIiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSI1IiBzdGREZXZpYXRpb249IjciIGZsb29kLWNvbG9yPSIjMzA1OUFDIiBmbG9vZC1vcGFjaXR5PSIwLjE5Ii8+PC9maWx0ZXI+PC9kZWZzPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMzIDE2KSI+PGNsaXBQYXRoIGlkPSJtYXNrLWJhY2siPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMTI4IiByeD0iMTMiLz48L2NsaXBQYXRoPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMTI4IiByeD0iMTMiIGZpbGw9InVybCgjcGFwZXIpIiBmaWx0ZXI9InVybCgjYmFjaykiLz48ZyBjbGlwLXBhdGg9InVybCgjbWFzay1iYWNrKSI+PHJlY3Qgd2lkdGg9IjI0NCIgaGVpZ2h0PSIzNCIgcng9IjAiIHg9IjAiIHk9IjAiIGZpbGw9InVybCgjdG9wYmFyKSIvPjxzdmcgeD0iMTUiIHk9IjkiCiAgY2xhc3M9Imx1Y2lkZSBsdWNpZGUtdXNlcnMtcm91bmQiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIxNiIKICBoZWlnaHQ9IjE2IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzM1NkRGNSIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTggMjFhOCA4IDAgMCAwLTE2IDAiIC8+CiAgPGNpcmNsZSBjeD0iMTAiIGN5PSI4IiByPSI1IiAvPgogIDxwYXRoIGQ9Ik0yMiAyMGMwLTMuMzctMi02LjUtNC04YTUgNSAwIDAgMC0uNDUtOC4zIiAvPgo8L3N2Zz48dGV4dCB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjM4IiB5PSIyMS42MDIiIGZvbnQtZmFtaWx5PSJQaW5nRmFuZyBTQywgTWljcm9zb2Z0IFlhSGVpLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjYwMCIgZmlsbD0iIzI4Mzk1NCI+5YiG6ZSA5bel5L2c5Y+wPC90ZXh0PjxyZWN0IHdpZHRoPSI1IiBoZWlnaHQ9IjUiIHJ4PSIyLjUiIHg9IjIwMSIgeT0iMTQuNSIgZmlsbD0iIzkzQUVGQyIvPjxyZWN0IHdpZHRoPSI1IiBoZWlnaHQ9IjUiIHJ4PSIyLjUiIHg9IjIxMSIgeT0iMTQuNSIgZmlsbD0iI0FEQkNGQSIvPjxyZWN0IHdpZHRoPSI1IiBoZWlnaHQ9IjUiIHJ4PSIyLjUiIHg9IjIyMSIgeT0iMTQuNSIgZmlsbD0iI0MzRDFGRSIvPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMSIgcng9IjAiIHg9IjAiIHk9IjMzIiBmaWxsPSIjRTJFQUZCIi8+PHJlY3Qgd2lkdGg9IjM0IiBoZWlnaHQ9IjM0IiByeD0iMTAiIHg9IjMwIiB5PSI0NCIgZmlsbD0iI0UyRUVGRiIvPjxzdmcgeD0iMzciIHk9IjUxIgogIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXNoYXJlLTIiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyMCIKICBoZWlnaHQ9IjIwIgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzMwNkJFRSIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxOCIgY3k9IjUiIHI9IjMiIC8+CiAgPGNpcmNsZSBjeD0iNiIgY3k9IjEyIiByPSIzIiAvPgogIDxjaXJjbGUgY3g9IjE4IiBjeT0iMTkiIHI9IjMiIC8+CiAgPGxpbmUgeDE9IjguNTkiIHgyPSIxNS40MiIgeTE9IjEzLjUxIiB5Mj0iMTcuNDkiIC8+CiAgPGxpbmUgeDE9IjE1LjQxIiB4Mj0iOC41OSIgeTE9IjYuNTEiIHkyPSIxMC40OSIgLz4KPC9zdmc+PHRleHQgdGV4dC1hbmNob3I9Im1pZGRsZSIgeD0iNDciIHk9Ijk1LjI0OCIgZm9udC1mYW1pbHk9IlBpbmdGYW5nIFNDLCBNaWNyb3NvZnQgWWFIZWksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjMzE0NDYyIj7pgoDor7fkvIHkuJo8L3RleHQ+PHN2ZyB4PSI3NiIgeT0iNTIiCiAgY2xhc3M9Imx1Y2lkZSBsdWNpZGUtYXJyb3ctcmlnaHQiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIxOCIKICBoZWlnaHQ9IjE4IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzg2QTdGNCIKICBzdHJva2Utd2lkdGg9IjEuOCIKICBzdHJva2UtbGluZWNhcD0icm91bmQiCiAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKPgogIDxwYXRoIGQ9Ik01IDEyaDE0IiAvPgogIDxwYXRoIGQ9Im0xMiA1IDcgNy03IDciIC8+Cjwvc3ZnPjxyZWN0IHdpZHRoPSIzNCIgaGVpZ2h0PSIzNCIgcng9IjEwIiB4PSIxMDUiIHk9IjQ0IiBmaWxsPSIjRURFOUZGIi8+PHN2ZyB4PSIxMTIiIHk9IjUxIgogIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWJ1aWxkaW5nLTIiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyMCIKICBoZWlnaHQ9IjIwIgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzY0NTJERSIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNiAyMlY0YTIgMiAwIDAgMSAyLTJoOGEyIDIgMCAwIDEgMiAydjE4WiIgLz4KICA8cGF0aCBkPSJNNiAxMkg0YTIgMiAwIDAgMC0yIDJ2NmEyIDIgMCAwIDAgMiAyaDIiIC8+CiAgPHBhdGggZD0iTTE4IDloMmEyIDIgMCAwIDEgMiAydjlhMiAyIDAgMCAxLTIgMmgtMiIgLz4KICA8cGF0aCBkPSJNMTAgNmg0IiAvPgogIDxwYXRoIGQ9Ik0xMCAxMGg0IiAvPgogIDxwYXRoIGQ9Ik0xMCAxNGg0IiAvPgogIDxwYXRoIGQ9Ik0xMCAxOGg0IiAvPgo8L3N2Zz48dGV4dCB0ZXh0LWFuY2hvcj0ibWlkZGxlIiB4PSIxMjIiIHk9Ijk1LjI0OCIgZm9udC1mYW1pbHk9IlBpbmdGYW5nIFNDLCBNaWNyb3NvZnQgWWFIZWksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjMzE0NDYyIj7lrqLmiLfnu5Hlrpo8L3RleHQ+PHN2ZyB4PSIxNTEiIHk9IjUyIgogIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWFycm93LXJpZ2h0IgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMTgiCiAgaGVpZ2h0PSIxOCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9IiM4NkE3RjQiCiAgc3Ryb2tlLXdpZHRoPSIxLjgiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNSAxMmgxNCIgLz4KICA8cGF0aCBkPSJtMTIgNSA3IDctNyA3IiAvPgo8L3N2Zz48cmVjdCB3aWR0aD0iMzQiIGhlaWdodD0iMzQiIHJ4PSIxMCIgeD0iMTgwIiB5PSI0NCIgZmlsbD0iI0RDRjZGRiIvPjxzdmcgeD0iMTg3IiB5PSI1MSIKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1yZWNlaXB0LXRleHQiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyMCIKICBoZWlnaHQ9IjIwIgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwN0U5RCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCAydjIwbDItMSAyIDEgMi0xIDIgMSAyLTEgMiAxIDItMSAyIDFWMmwtMiAxLTItMS0yIDEtMi0xLTIgMS0yLTEtMiAxWiIgLz4KICA8cGF0aCBkPSJNMTQgOEg4IiAvPgogIDxwYXRoIGQ9Ik0xNiAxMkg4IiAvPgogIDxwYXRoIGQ9Ik0xMyAxNkg4IiAvPgo8L3N2Zz48dGV4dCB0ZXh0LWFuY2hvcj0ibWlkZGxlIiB4PSIxOTciIHk9Ijk1LjI0OCIgZm9udC1mYW1pbHk9IlBpbmdGYW5nIFNDLCBNaWNyb3NvZnQgWWFIZWksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iNTAwIiBmaWxsPSIjMzE0NDYyIj7orqLljZXmiJDkuqQ8L3RleHQ+PC9nPjxyZWN0IHdpZHRoPSIyNDQiIGhlaWdodD0iMTI4IiByeD0iMTMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjQiIHN0cm9rZS1vcGFjaXR5PSIuOTIiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTE0IDEyMSkiPjxjbGlwUGF0aCBpZD0ibWFzay1mcm9udCI+PHJlY3Qgd2lkdGg9IjE5NCIgaGVpZ2h0PSI1NSIgcng9IjEyIi8+PC9jbGlwUGF0aD48cmVjdCB3aWR0aD0iMTk0IiBoZWlnaHQ9IjU1IiByeD0iMTIiIGZpbGw9IiNGRkZGRkYiIGZpbHRlcj0idXJsKCNmcm9udCkiLz48ZyBjbGlwLXBhdGg9InVybCgjbWFzay1mcm9udCkiPjxyZWN0IHdpZHRoPSIzNSIgaGVpZ2h0PSIzNSIgcng9IjEwIiB4PSIxMSIgeT0iMTAiIGZpbGw9InVybCgjc3ltYm9sKSIvPjxzdmcgeD0iMTcuNSIgeT0iMTYuNSIKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS13YWxsZXQiCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyMiIKICBoZWlnaHQ9IjIyIgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iI0ZGRkZGRiIKICBzdHJva2Utd2lkdGg9IjEuODUiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTkgN1Y0YTEgMSAwIDAgMC0xLTFINWEyIDIgMCAwIDAgMCA0aDE1YTEgMSAwIDAgMSAxIDF2NGgtM2EyIDIgMCAwIDAgMCA0aDNhMSAxIDAgMCAwIDEtMXYtMmExIDEgMCAwIDAtMS0xIiAvPgogIDxwYXRoIGQ9Ik0zIDV2MTRhMiAyIDAgMCAwIDIgMmgxNWExIDEgMCAwIDAgMS0xdi00IiAvPgo8L3N2Zz48dGV4dCB0ZXh0LWFuY2hvcj0ic3RhcnQiIHg9IjU2IiB5PSIyMi45NTYiIGZvbnQtZmFtaWx5PSJQaW5nRmFuZyBTQywgTWljcm9zb2Z0IFlhSGVpLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZmlsbD0iIzE1MjU0MCI+5L2j6YeR5bey57uT566XPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJzdGFydCIgeD0iNTYiIHk9IjQxLjU3MSIgZm9udC1mYW1pbHk9IlBpbmdGYW5nIFNDLCBNaWNyb3NvZnQgWWFIZWksIEFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjExLjUiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiM1QjZEOEIiPuadpeiHquS8geS4muaOqOiNkOiuouWNlTwvdGV4dD48cmVjdCB3aWR0aD0iMTkiIGhlaWdodD0iMTkiIHJ4PSI5LjUiIHg9IjE2MiIgeT0iMTgiIGZpbGw9IiMxNUJBOEIiLz48c3ZnIHg9IjE2NSIgeT0iMjEiCiAgY2xhc3M9Imx1Y2lkZSBsdWNpZGUtY2hlY2siCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIxMyIKICBoZWlnaHQ9IjEzIgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iI0ZGRkZGRiIKICBzdHJva2Utd2lkdGg9IjMiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAgNiA5IDE3bC01LTUiIC8+Cjwvc3ZnPjwvZz48cmVjdCB3aWR0aD0iMTk0IiBoZWlnaHQ9IjU1IiByeD0iMTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjQiIHN0cm9rZS1vcGFjaXR5PSIuOTIiLz48L2c+PC9zdmc+" alt="分销伙伴邀请企业、绑定客户，订单成交后结算佣金" width="684" height="384"></div>
        <div class="ep-code" hidden role="status"><output></output><button type="button" data-ep-copy>复制</button></div>
      </article>
    </div>
  </section>

  <section class="ep-billing ep-wrap" id="ep-rights" aria-labelledby="ep-settle">
    <div class="ep-center"><h2 id="ep-settle">权益与结算</h2><p>结算规则透明，按月出账；分成与佣金比例随伙伴等级递增</p></div>
    <div class="ep-partner-tabs" role="tablist" aria-label="伙伴类型" data-active="dev">
      <button type="button" role="tab" data-partner="dev" id="ep-tab-dev" aria-controls="ep-dev" aria-selected="true">开发者伙伴</button>
      <button type="button" role="tab" data-partner="dis" id="ep-tab-dis" aria-controls="ep-dis" aria-selected="false" tabindex="-1">分销伙伴</button>
    </div>
    <div class="ep-plans">
      <section class="ep-plan" id="ep-dev" role="tabpanel" aria-labelledby="ep-tab-dev" aria-hidden="false">
        <article class="ep-rule" data-palette="0">
          <img loading="lazy" class="ep-art" src="./assets/settlement-1.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-activity" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-0">按量分成</button></h4>
            <p id="ep-summary-0">仅成功调用计费，失败或超时不计费。</p>
            <div class="ep-rule-meta"><b>开发者伙伴</b><span>成功调用</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-calculator" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" /> </svg></span><strong>计算方式</strong></dt><dd>分成金额 = 成功调用金额 × 分成比例</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-wallet" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /> </svg></span><strong>分成比例</strong></dt><dd>伙伴等级越高，分成比例越高。</dd></div>
            </dl>
          </div>
        </article>
        <article class="ep-rule" data-palette="1">
          <img loading="lazy" class="ep-art" src="./assets/settlement-2.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-shield-check" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-1">分成结算</button></h4>
            <p id="ep-summary-1">在工作台查看全部调用记录，核对月度账单。</p>
            <div class="ep-rule-meta"><b>开发者伙伴</b><span>按月出账</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-calculator" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" /> </svg></span><strong>资金托管</strong></dt><dd>双方签订电子合同，由第三方托管资金。</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-wallet" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /> </svg></span><strong>打款时间</strong></dt><dd>确认账单后，平台按月打款。</dd></div>
            </dl>
          </div>
        </article>
        <article class="ep-rule" data-palette="2">
          <img loading="lazy" class="ep-art" src="./assets/settlement-3.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-file-key-2" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v6" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <circle cx="4" cy="16" r="2" /> <path d="m10 10-4.5 4.5" /> <path d="m9 11 1 1" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-2">买断授权</button></h4>
            <p id="ep-summary-2">企业可按项目需求与开发者协商买断。</p>
            <div class="ep-rule-meta"><b>开发者伙伴</b><span>按项目议价</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-scale" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="M7 21h10" /> <path d="M12 3v18" /> <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /> </svg></span><strong>授权范围</strong></dt><dd>可约定私有化部署权或改编权。</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-wallet" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /> </svg></span><strong>结算方式</strong></dt><dd>按合同约定的金额和验收条件付款。</dd></div>
            </dl>
          </div>
        </article>
      </section>
      <section class="ep-plan" id="ep-dis" role="tabpanel" aria-labelledby="ep-tab-dis" aria-hidden="true" inert>
        <article class="ep-rule" data-palette="3">
          <img loading="lazy" class="ep-art" src="./assets/settlement-4.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-user-round-check" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 21a8 8 0 0 1 13.292-6" /> <circle cx="10" cy="8" r="5" /> <path d="m16 19 2 2 4-4" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-3">客户归属</button></h4>
            <p id="ep-summary-3">客户通过专属邀请码注册后，推荐关系生效。</p>
            <div class="ep-rule-meta"><b>分销伙伴</b><span>注册绑定</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-link-2" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 17H7A5 5 0 0 1 7 7h2" /> <path d="M15 7h2a5 5 0 1 1 0 10h-2" /> <line x1="8" x2="16" y1="12" y2="12" /> </svg></span><strong>归属查询</strong></dt><dd>在工作台查看客户归属和绑定记录。</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-notebook-tabs" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 6h4" /> <path d="M2 10h4" /> <path d="M2 14h4" /> <path d="M2 18h4" /> <rect width="16" height="20" x="4" y="2" rx="2" /> <path d="M15 2v20" /> <path d="M15 7h5" /> <path d="M15 12h5" /> <path d="M15 17h5" /> </svg></span><strong>平台交付</strong></dt><dd>你负责推荐客户，平台负责售前方案和交付。</dd></div>
            </dl>
          </div>
        </article>
        <article class="ep-rule" data-palette="4">
          <img loading="lazy" class="ep-art" src="./assets/settlement-5.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-shopping-bag" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /> <path d="M3 6h18" /> <path d="M16 10a4 4 0 0 1-8 0" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-4">推广佣金</button></h4>
            <p id="ep-summary-4">你可以在工作台查看推荐客户的成交订单。</p>
            <div class="ep-rule-meta"><b>分销伙伴</b><span>成交计佣</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-badge-percent" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /> <path d="m15 9-6 6" /> <path d="M9 9h.01" /> <path d="M15 15h.01" /> </svg></span><strong>计算方式</strong></dt><dd>佣金 = 客户实际成交金额 × 佣金比例</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-chart-spline" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" /> </svg></span><strong>佣金比例</strong></dt><dd>伙伴等级越高，佣金比例越高。</dd></div>
            </dl>
          </div>
        </article>
        <article class="ep-rule" data-palette="5">
          <img loading="lazy" class="ep-art" src="./assets/settlement-6.jpg" alt="" draggable="false">
          <div class="ep-paper">
            <span aria-hidden="true" class="ep-rule-logo"><svg class="lucide lucide-receipt-text" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /> <path d="M14 8H8" /> <path d="M16 12H8" /> <path d="M13 16H8" /> </svg></span>
            <h4><button class="ep-activate" type="button" aria-pressed="false" aria-describedby="ep-summary-5">佣金结算</button></h4>
            <p id="ep-summary-5">推广佣金与插件分成的结算周期相同。</p>
            <div class="ep-rule-meta"><b>分销伙伴</b><span>按月结算</span></div>
            <dl>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-file-check-2" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="m3 15 2 2 4-4" /> </svg></span><strong>账单核对</strong></dt><dd>在工作台按客户和订单核对佣金明细。</dd></div>
              <div><dt><span aria-hidden="true"><svg class="lucide lucide-repeat-2" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" > <path d="m2 9 3-3 3 3" /> <path d="M13 18H7a2 2 0 0 1-2-2V6" /> <path d="m22 15-3 3-3-3" /> <path d="M11 6h6a2 2 0 0 1 2 2v10" /> </svg></span><strong>退款处理</strong></dt><dd>客户退款后，按规则扣减对应佣金。</dd></div>
            </dl>
          </div>
        </article>
      </section>
    </div>
  </section>

  <section class="ep-wrap ep-process" id="ep-process" aria-labelledby="ep-join">
    <div class="ep-center"><h2 id="ep-join">如何加入我们</h2><p>注册并完成身份认证后，选择适合你的合作方式</p></div>
    <div class="ep-road">
      <article><div class="ep-index">/ 01</div><h3>注册与认证</h3><p>注册 PolaWan 账号，选择个人或企业身份，完善认证资料。</p><div class="ep-art"><img class="ep-art-brand" src="./assets/fig-imgPolaWan.svg" alt=""><div class="ep-id"><span></span><i></i><i></i><b>✓</b></div></div><a class="ep-primary" href="#account/identity">身份认证 ↗</a></article>
      <article><div class="ep-index">/ 02</div><h3>提交插件或推荐客户</h3><p>开发者提交插件，由平台审核并封装。分销伙伴邀请客户注册，由平台跟进。</p><div class="ep-art"><div class="ep-file-icon"><span>&lt;/&gt;</span></div><div class="ep-check">✓</div></div><div class="ep-actions"><a class="ep-primary" href="https://dev-developer.callwan.cn/my/plugins" target="_blank" rel="noopener">提交插件</a><button type="button" data-ep-invite>生成专属邀请码</button></div><div class="ep-code" role="status" hidden><output></output><button type="button" data-ep-copy>复制</button></div></article>
      <article><div class="ep-index">/ 03</div><h3>核对收益</h3><p>产品上架后查看成功调用记录，或在客户成交后核对佣金。账单按月结算。</p><div class="ep-art"><div class="ep-report"><i></i><i></i><i></i><i></i><i></i></div><b class="ep-yuan">¥</b></div><a class="ep-primary" href="https://dev-developer.callwan.cn/" target="_blank" rel="noopener">进入工作台 ↗</a></article>
    </div>
  </section>

  <section id="ep-help" class="ep-wrap ep-help">
  <div class="ep-help-services">
    <h2 id="ep-help-lookup">伙伴查询</h2>
    <p>按伙伴名称或服务内容，查找适合你的合作伙伴</p>
    <form role="search" aria-labelledby="ep-help-lookup">
      <label class="ep-help-field">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/></svg>
        <input type="search" id="epQ" aria-label="伙伴名称或服务内容" placeholder="输入伙伴名称或服务内容" maxlength="80" enterkeyhint="search" autocomplete="off">
      </label>
      <button class="ep-primary" id="epQBtn" type="submit" aria-controls="epQOut">查询</button>
    </form>
    <div class="ep-help-quick" role="group" aria-label="快速查询伙伴">
      <button type="button" data-ep-q="知行智能">知行智能</button>
      <button type="button" data-ep-q="声智">声智</button>
      <button type="button" data-ep-q="法务精灵">法务精灵</button>
      <button type="button" data-ep-q="林一">林一</button>
    </div>
    <div id="epQOut" class="ep-help-results" role="status" aria-live="polite" aria-atomic="true"></div>
    <div class="ep-help-community">
      <h2>社区反馈</h2>
      <p>在插件接入、产品推广或使用平台时遇到问题？到社区发帖，和其他开发者一起讨论</p>
      <a href="#community">前往社区<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg></a>
    </div>
  </div>
  <div class="ep-help-faq">
    <h2>常见问题</h2>
    <details name="ep-help-faq">
      <summary>哪些插件可以售卖？</summary>
      <p>Skill、Agent、API 服务、连接器和应用都可以独立上架，也可以组合成完整产品出售。</p>
    </details>
    <details name="ep-help-faq">
      <summary>分成与结算规则是怎样的？</summary>
      <p>仅成功调用计入分成，比例随伙伴等级提高。插件纳入标准产品后，可获得更多调用机会。你可以在<a href="https://dev-developer.callwan.cn/dashboard" target="_blank" rel="noopener">工作台</a>核对月度账单。买断授权按合同约定结算。</p>
    </details>
    <details name="ep-help-faq">
      <summary>插件上传后的处理周期是多久？</summary>
      <p>平台会对插件进行自动扫描、沙箱试运行和人工审核，再将通过审核的插件接入相应场景。处理时间因插件而异，可在<a href="https://dev-developer.callwan.cn/my/plugins" target="_blank" rel="noopener">工作台</a>查看进度。</p>
    </details>
    <details name="ep-help-faq">
      <summary>企业客户来自哪些渠道？</summary>
      <p>企业客户可以通过平台产品、搜索、榜单、Copilot 推荐、园区服务目录和社区发现并使用你的服务。</p>
    </details>
    <details name="ep-help-faq">
      <summary>分销佣金如何计算？</summary>
      <p>客户通过你的专属邀请码注册后，平台按客户的实际成交金额计算佣金。佣金比例随伙伴等级提高，退款部分按规则扣减。</p>
    </details>
    <details name="ep-help-faq">
      <summary>数据安全如何保障？</summary>
      <p>平台通过沙箱隔离处理企业客户的业务数据。开发者可在工作台查看调用记录，客户的原始业务数据不随记录返回。</p>
    </details>
  </div>
</section>
`;
  const {one,all,reduce,play,revealTitle,reveal,sequence}=window.PWUI;
  // Developer ecosystem. Hash aliases keep prototype links and browser history usable.
  const ecosystem=one('#ecosystem');
  const epHero=one('.ep-film video',ecosystem);
  let heroVisible=false;
  function epMotion(){
    if(!ecosystem.hidden && !document.hidden && !reduce.matches && heroVisible){
      if(!epHero.hasAttribute('src'))epHero.src=epHero.dataset.epFilm;
      play(epHero);
    }else if(!epHero.paused)epHero.pause();
  }
  epHero.addEventListener('playing',()=>epHero.classList.add('ep-playing'));
  epHero.addEventListener('error',()=>epHero.classList.remove('ep-playing'));
  const epObserver=new IntersectionObserver(entries=>{
    heroVisible=entries[entries.length-1].isIntersecting;
    epMotion();
  },{threshold:.01});
  epObserver.observe(one('.ep-film',ecosystem));
  document.addEventListener('visibilitychange',epMotion);
  reduce.addEventListener('change',epMotion);
  const panorama=one('.ep-hero',ecosystem);
  panorama.classList.toggle('cinema',new URLSearchParams(location.search).get('style')==='cinema'||location.pathname.endsWith('/cinema.html'));
  // Echo only the colours behind the product sequence, so its own type can stay legible.
  const ambient=document.createElement('canvas');
  ambient.width=72;ambient.height=30;
  const paint=ambient.getContext('2d');
  const wideHero=matchMedia('(min-width:731px)');
  one('.ep-film',ecosystem).prepend(ambient);
  function frameFilm(){
    const t=epHero.currentTime;
    const ui=t<20.04;
    panorama.classList.toggle('framed',ui);
    if(ui&&wideHero.matches&&paint&&epHero.readyState>=2){
      paint.drawImage(epHero,0,0,ambient.width,ambient.height);
    }
  }
  // Match the soft background to the cover while the video buffers.
  const epPoster=one('.ep-scene img',ecosystem);
  function paintCover(){
    if(paint && epPoster.naturalWidth && epHero.readyState<2)
      paint.drawImage(epPoster,0,0,ambient.width,ambient.height);
  }
  if(epPoster.complete)paintCover();
  else epPoster.addEventListener('load',paintCover,{once:true});
  epHero.addEventListener('loadeddata',frameFilm);
  epHero.addEventListener('timeupdate',frameFilm);
  epHero.addEventListener('seeked',frameFilm);
  wideHero.addEventListener('change',frameFilm);
  // One continuous film, with the four cue points just above the feature strip.
  const epChapters=all('.ep-chapters button',ecosystem);
  const epCuts=epChapters.map(button=>Number(button.dataset.start));
  let currentCut=0;
  function markChapter(index){
    if(currentCut===index)return;
    currentCut=index;
    epChapters.forEach((btn,i)=>{
      if(i===index)btn.setAttribute('aria-current','true');
      else btn.removeAttribute('aria-current');
    });
  }
  epHero.addEventListener('timeupdate',()=>{
    const next=epCuts.reduce((active,when,i)=>epHero.currentTime+.03>=when?i:active,0);
    markChapter(next);
  });
  epChapters.forEach((btn,i)=>btn.addEventListener('click',()=>{
    if(reduce.matches)return;
    if(!epHero.hasAttribute('src'))epHero.src=epHero.dataset.epFilm;
    markChapter(i);
    epHero.currentTime=epCuts[i];
    epMotion();
  }));
  epHero.addEventListener('error',()=>{one('.ep-chapters',ecosystem).hidden=true});

  let inviteCode='';
  window.addEventListener('pw:authchange',()=>{
    if(window.PWA?.hasRole('dis'))return;
    inviteCode='';
    all('.ep-code').forEach(box=>{box.hidden=true;one('output',box).textContent=''});
  });
  all('[data-ep-invite]').forEach(button=>button.onclick=()=>{
    if(!window.PWA?.hasRole('dis'))return;
    if(!inviteCode)inviteCode='CW-'+Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
    const box=one('.ep-code',button.closest('article'));
    box.hidden=false;one('output',box).textContent=inviteCode;
    box.scrollIntoView({block:'nearest'});
  });
  all('[data-ep-copy]').forEach(btn=>btn.onclick=async()=>{
    const range=document.createRange(),sel=getSelection();
    range.selectNodeContents(one('output',btn.parentElement));
    sel.removeAllRanges();sel.addRange(range);
    try{
      if(navigator.clipboard)await navigator.clipboard.writeText(inviteCode);
      else if(!document.execCommand('copy'))throw Error('manual copy');
      btn.textContent='已复制';sel.removeAllRanges();
    }catch{btn.textContent='已选中，请复制'}
    setTimeout(()=>{btn.textContent='复制'},2500);
  });
  revealTitle('.ep-center h2');
  reveal('.ep-intro h1','focus');
  reveal('.ep-intro p','up',100);
  reveal('.ep-intro .ep-actions','up',200);
  sequence('.ep-shot','up',100);
  reveal('[data-ep-row]','up');
  reveal('.ep-plans, .ep-road, .ep-help','up');
  let clearRule;
  {
    const cards=all('.ep-rule',ecosystem);
    let selected=null;
    const show=active=>cards.forEach(card=>{
      card.classList.toggle('on',card===active);
      one('.ep-activate',card).setAttribute('aria-pressed', String(card===selected));
    });
    const reset=()=>{selected=null;show(null)};
    clearRule=reset;
    cards.forEach(card=>{
      const trigger=one('.ep-activate',card);
      card.addEventListener('pointerenter',e=>{
        if(e.pointerType!=='mouse')return;
        if(selected!==card)selected=null;
        show(card);
      });
      card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')reset()});
      trigger.addEventListener('focus',()=>{if(trigger.matches(':focus-visible'))show(card)});
      trigger.addEventListener('blur',()=>{if(!card.matches(':hover'))reset()});
      card.addEventListener('click',()=>{
        selected=selected===card?null:card;
        show(selected);
      });
    });
    document.addEventListener('pointerdown',e=>{if(selected&&!e.target.closest('.ep-rule'))reset()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
    window.addEventListener('hashchange',reset);
  }

  // Let the two rule links open the correct group, including direct bookmarks.
  const partnerTabs=one('.ep-partner-tabs',ecosystem);
  const partnerChoices=all('[role="tab"]',partnerTabs);
  const partnerPanels=partnerChoices.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
  const billing=one('#ep-rights',ecosystem);
  function selectPartner(role,fromTab=false){
    if(partnerTabs.dataset.active===role)return;
    clearRule();
    partnerTabs.dataset.active=role;
    partnerChoices.forEach((tab,i)=>{
      const active=tab.dataset.partner===role;
      tab.setAttribute('aria-selected',String(active));
      tab.tabIndex=active?0:-1;
      const panel=partnerPanels[i];
      panel.setAttribute('aria-hidden',String(!active));
      panel.toggleAttribute('inert',!active);
    });
    if(fromTab&&/^#ep-(dev|dis|rights)$/.test(location.hash)){
      history.replaceState(history.state,'','#ep-'+role);
    }
  }
  partnerChoices.forEach((tab,i)=>{
    tab.addEventListener('click',()=>selectPartner(tab.dataset.partner,true));
    tab.addEventListener('keydown',e=>{
      if(e.altKey||e.metaKey||e.ctrlKey)return;
      const j={ArrowLeft:(i+partnerChoices.length-1)%partnerChoices.length,ArrowRight:(i+1)%partnerChoices.length,Home:0,End:partnerChoices.length-1}[e.key];
      if(j===undefined)return;
      e.preventDefault();
      selectPartner(partnerChoices[j].dataset.partner,true);
      partnerChoices[j].focus({preventScroll:true});
    });
  });
  function scrollToBilling(id){
    selectPartner(id==='ep-dis'?'dis':'dev');
    billing.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
  }
  all('[data-ep-rule],.ep-shot[href="#ep-rights"]',ecosystem).forEach(link=>{
    link.addEventListener('click',e=>{
      if(e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.defaultPrevented)return;
      if(link.hash===location.hash){
        e.preventDefault();
        scrollToBilling(link.hash.slice(1));
      }
    });
  });

;(() => {
  const help = document.querySelector('#ecosystem #ep-help');
  if (!help) return;
  const field = help.querySelector('#epQ');
  const output = help.querySelector('#epQOut');
  const directory = [
    ['@知行智能', '开发者伙伴', '智能客服', '私有化部署 AI 接待 Agent AI 互动游戏工坊 园区企业服务台'],
    ['@声智', '开发者伙伴', '语音转写 · 会议纪要', '方言 AI 漫剧工场 门店营销工作台'],
    ['@法务精灵', '开发者伙伴', '合同审查', '合同风险审查 园区企业服务台 AI 漫剧工场'],
    ['林一', '开发者伙伴', '独立开发者 · 文案生成', '卖点提炼 海报文案 门店营销工作台'],
    ['周衡', '开发者伙伴', '软件服务商 · 门店接待', '门店预约接待 AI 接待 Agent'],
    ['阿哲', '开发者伙伴', 'AI 产品团队 · 票据识别', '发票识别 报销录入 企业直连 API 调用'],
    ['林蔚', '开发者伙伴', '行业顾问 · 资质初审', '企业资质初审 园区企业服务台'],
    ['某产业园区运营方', '分销伙伴', '园区服务商', '园区服务台 CallWan 服务入口 推荐企业客户'],
    ['李雯', '分销伙伴', '营销顾问', 'CallWan AI 营销需求 企业'],
    ['某企业服务渠道商', '分销伙伴', '渠道商', '企业客户 CallWan 新购 续费']
  ];
  const normalize = str => str.normalize('NFKC').toLowerCase().replace(/[@\s·]/g, '');
  function lookup() {
    const query = normalize(field.value);
    if (!query) {
      output.innerHTML = '<span class="pw-field-error" role="alert">请输入伙伴名称或服务内容。</span>';
      field.setAttribute('aria-invalid','true');
      field.focus();
      return;
    }
    const matches = directory.filter(row => row.some(value => normalize(value).includes(query)));
    field.removeAttribute('aria-invalid');
    if(!matches.length){
      output.innerHTML=window.PWState.block('search',{size:'inline',title:'没有找到相关伙伴',description:'换个名称或服务关键词试试。',action:'<button type="button" data-reset-query>重新搜索</button>'});
      output.querySelector('[data-reset-query]').onclick=()=>{field.value='';output.replaceChildren();field.focus()};
      return;
    }
    output.textContent='找到 '+matches.length+' 位合作伙伴';
    if (matches.length) {
      const list = document.createElement('ul');
      for (const [name, type, service] of matches) {
        const item = document.createElement('li');
        const title = document.createElement('strong');
        title.textContent = name;
        item.append(title, type + ' · ' + service);
        list.append(item);
      }
      output.append(list);
    }
    const note = document.createElement('small');
    note.textContent = '伙伴信息及在售服务以平台正式发布为准。';
    output.append(note);
  }
  help.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    lookup();
  });
  field.addEventListener('input', () => {field.removeAttribute('aria-invalid');output.replaceChildren()});
  help.querySelectorAll('[data-ep-q]').forEach(button => {
    button.addEventListener('click', () => {
      field.value = button.dataset.epQ;
      lookup();
    });
  });
})();

  function leave() {
      epMotion();
      // Keep the opening frame ready when returning from another page.
      if(epHero.currentTime>0){
        epHero.classList.remove('ep-playing');
        epHero.currentTime=0;
        markChapter(0);
        panorama.classList.add('framed');
        if(paint && epPoster.naturalWidth)paint.drawImage(epPoster,0,0,ambient.width,ambient.height);
      }
  }
  function open(id) {
      document.title='开发者生态 · PolaWan';
      if(id==='ecosystem')window.scrollTo(0,0);
      else if(id==='ep-dev'||id==='ep-dis'||id==='ep-rights')scrollToBilling(id);
      else document.getElementById(id).scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
      epMotion();
  }
  window.PWEcosystem={open,leave};
})();
