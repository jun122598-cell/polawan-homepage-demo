(() => {
  'use strict';
  document.getElementById('home').innerHTML=String.raw`
<section id="top" class="hero" aria-label="产品全景"><article class="hero-scene active" data-scene="call" aria-hidden="false">
  <picture><source media="(max-width: 680px)" srcset="./assets/northstar-mobile-poster.jpg"><img class="sky" loading="lazy" src="./assets/northstar-poster.jpg" alt=""></picture>
  <video class="sky motion" muted playsinline loop preload="none" aria-hidden="true"><source media="(max-width: 680px)" src="./assets/northstar-mobile.mp4" type="video/mp4"><source src="./assets/northstar.mp4" type="video/mp4"></video>
  <div class="light-wash"></div>
  <div class="spotlight">
    <div class="spot-title"><h1>CallWan</h1><p><span>一站式AI营销工作台，</span><span>从内容创作到获客转化与复购</span></p></div>
    <button type="button" class="spot-media film-preview" data-film aria-label="播放 CallWan 完整品牌片">
  <img src="./assets/channels.jpg" alt=""><video src="./assets/channels.mp4" poster="./assets/channels.jpg" muted playsinline loop preload="none" aria-hidden="true"></video>
  <span class="film-stamp">CallWan <span>品牌影片</span></span><span class="film-watch"><span aria-hidden="true">▶</span> 00:51</span></button>
    <div class="spot-actions"><a href="#studio">探索 CallWan <span aria-hidden="true">↗</span></a><button data-film>观看完整影片 <span aria-hidden="true">▷</span></button></div>
  </div></article><article class="hero-scene" data-scene="maas" aria-hidden="true" inert>
  <picture><source media="(max-width: 680px)" srcset="./assets/maas-mobile-poster.jpg"><img class="sky" loading="lazy" src="./assets/maas-poster.jpg" alt=""></picture>
  <video class="sky motion" muted playsinline loop preload="none" aria-hidden="true"><source media="(max-width: 680px)" src="./assets/maas-mobile.mp4" type="video/mp4"><source src="./assets/maas.mp4" type="video/mp4"></video>
  <div class="light-wash"></div>
  <div class="spotlight">
    <div class="spot-title"><h2>MaaSWan</h2><p>一把 API Key，调度所有大模型</p></div>
    <div class="spot-media gateway" role="img" aria-label="MaaSWan 通过同一把 API Key 接入 DeepSeek、Qwen、GLM 和 Kimi">
  <div class="console-head"><span><i></i> MaaSWan</span><small>Model API</small></div>
  <div class="routing"><div class="origin"><span class="key-glyph" aria-hidden="true">⌘</span><b>API Key</b></div>
  <svg aria-hidden="true" viewBox="0 0 110 160" preserveAspectRatio="none"><g data-phase="0"><path class="wire" d="M0 80 H22 C52 80 43 17 76 17 H110"/><path class="packet" pathLength="100" d="M0 80 H22 C52 80 43 17 76 17 H110"/></g><g data-phase="1"><path class="wire" d="M0 80 H31 C59 80 47 59 80 59 H110"/><path class="packet" pathLength="100" d="M0 80 H31 C59 80 47 59 80 59 H110"/></g><g data-phase="2"><path class="wire" d="M0 80 H31 C59 80 47 101 80 101 H110"/><path class="packet" pathLength="100" d="M0 80 H31 C59 80 47 101 80 101 H110"/></g><g data-phase="3"><path class="wire" d="M0 80 H22 C52 80 43 143 76 143 H110"/><path class="packet" pathLength="100" d="M0 80 H22 C52 80 43 143 76 143 H110"/></g></svg>
  <div class="hero-logos"><span class="model-logo"><img src="./assets/deepseek.svg" alt=""><b>DeepSeek</b></span><span class="model-logo"><img src="./assets/qwen.svg" alt=""><b>Qwen</b></span><span class="model-logo"><img src="./assets/zhipu.svg" alt=""><b>GLM</b></span><span class="model-logo"><img src="./assets/kimi.svg" alt=""><b>Kimi</b></span></div></div></div>
    <div class="spot-actions"><a href="https://www.maaswan.cn/marketplace">浏览模型 <span aria-hidden="true">↗</span></a><a href="https://www.maaswan.cn/docs/api-integration">接入指南 <span aria-hidden="true">→</span></a></div>
  </div></article><div class="scene-switch" role="group" aria-label="切换产品"><button class="hero-tab active" data-slide="0" aria-label="显示 CallWan" aria-pressed="true"><i></i></button><button class="hero-tab" data-slide="1" aria-label="显示 MaaSWan" aria-pressed="false"><i></i></button><button class="pause" aria-label="暂停轮播">Ⅱ</button></div></section>
<div id="home-products"><section class="cw-studio" id="studio" aria-labelledby="cw-title">
  <span class="cw-crop cw-back" aria-hidden="true"><img src="./assets/fig-img5.png" alt="" loading="lazy"></span>
  <div class="cw-lead">
    <h2 id="cw-title">CallWan AI营销大师</h2>
    <p>让产品有流量，让生意有增量</p>
    <div class="cw-actions">
      <a href="https://app.callwan.cn/">下载客户端<img src="./assets/fig-img3.svg" width="15" height="15" alt=""></a>
      <a href="https://www.callwan.cn/#product">了解产品详情<img src="./assets/fig-img2.svg?rev=0f58f9a5c3ce" width="15" height="15" alt=""></a>
    </div>
    <figure class="cw-crop cw-cover">
      <button type="button" class="cw-workbench" aria-expanded="false" aria-label="查看场景短片" aria-controls="scene-strip">
        <img src="./assets/callwan-poster-studio.png" alt="CallWan AI营销大师，海报视觉工作台生成「逐雪而行」滑雪装备海报" loading="lazy" width="844" height="475">
      </button>
      <div class="gallery" id="scene-strip" aria-label="业务场景短片" inert><div class="reels"><div class="rail"><div class="rtrack"><div class="rgroup"><a class="rtile" href="https://www.callwan.cn/#product" data-cut="create"><img loading="lazy" src="./assets/cut-create.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>制作新品内容</span></a><a class="rtile" href="#tourism" data-cut="travel"><img loading="lazy" src="./assets/cut-travel.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>规划景区行程</span></a><a class="rtile" href="https://www.callwan.cn/#product" data-cut="reply"><img loading="lazy" src="./assets/cut-reply.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>接待产品咨询</span></a><a class="rtile" href="#diagnosis" data-cut="workflow"><img loading="lazy" src="./assets/cut-workflow.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>梳理业务流程</span></a></div><div class="rgroup" aria-hidden="true"><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="create"><img loading="lazy" src="./assets/cut-create.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>制作新品内容</span></a><a tabindex="-1" class="rtile" href="#tourism" data-cut="travel"><img loading="lazy" src="./assets/cut-travel.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>规划景区行程</span></a><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="reply"><img loading="lazy" src="./assets/cut-reply.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>接待产品咨询</span></a><a tabindex="-1" class="rtile" href="#diagnosis" data-cut="workflow"><img loading="lazy" src="./assets/cut-workflow.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>梳理业务流程</span></a></div><div class="rgroup" aria-hidden="true"><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="create"><img loading="lazy" src="./assets/cut-create.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>制作新品内容</span></a><a tabindex="-1" class="rtile" href="#tourism" data-cut="travel"><img loading="lazy" src="./assets/cut-travel.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>规划景区行程</span></a><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="reply"><img loading="lazy" src="./assets/cut-reply.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>接待产品咨询</span></a><a tabindex="-1" class="rtile" href="#diagnosis" data-cut="workflow"><img loading="lazy" src="./assets/cut-workflow.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>梳理业务流程</span></a></div></div></div><div class="rail reverse"><div class="rtrack"><div class="rgroup"><a class="rtile" href="https://www.callwan.cn/#product" data-cut="create"><img loading="lazy" src="./assets/cut-create.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>生成上新海报</span></a><a class="rtile" href="#export" data-cut="abroad"><img loading="lazy" src="./assets/cut-abroad.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>寻找海外买家</span></a><a class="rtile" href="https://www.callwan.cn/#product" data-cut="follow"><img loading="lazy" src="./assets/cut-follow.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>安排客户回访</span></a><a class="rtile" href="#model-platform" data-cut="meter"><img loading="lazy" src="./assets/cut-meter.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>核算模型费用</span></a></div><div class="rgroup" aria-hidden="true"><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="create"><img loading="lazy" src="./assets/cut-create.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>生成上新海报</span></a><a tabindex="-1" class="rtile" href="#export" data-cut="abroad"><img loading="lazy" src="./assets/cut-abroad.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>寻找海外买家</span></a><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="follow"><img loading="lazy" src="./assets/cut-follow.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>安排客户回访</span></a><a tabindex="-1" class="rtile" href="#model-platform" data-cut="meter"><img loading="lazy" src="./assets/cut-meter.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>核算模型费用</span></a></div><div class="rgroup" aria-hidden="true"><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="create"><img loading="lazy" src="./assets/cut-create.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>生成上新海报</span></a><a tabindex="-1" class="rtile" href="#export" data-cut="abroad"><img loading="lazy" src="./assets/cut-abroad.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>寻找海外买家</span></a><a tabindex="-1" class="rtile" href="https://www.callwan.cn/#product" data-cut="follow"><img loading="lazy" src="./assets/cut-follow.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>安排客户回访</span></a><a tabindex="-1" class="rtile" href="#model-platform" data-cut="meter"><img loading="lazy" src="./assets/cut-meter.jpg" alt=""><video muted playsinline loop preload="none" aria-hidden="true"></video><span>核算模型费用</span></a></div></div></div></div><div class="reelbuttons wrap"><button class="circle" id="reel-close" aria-label="返回海报工作台">×</button><button class="circle" id="reel-prev" aria-label="上一组场景">←</button><button class="circle" id="reel-next" aria-label="下一组场景">→</button><button class="circle" id="reel-pause" aria-label="暂停场景滚动">Ⅱ</button></div></div>
    </figure>
  </div>
  <div class="cw-features">
    <a href="https://www.callwan.cn/#product" data-studio-item="0">
      <span class="cw-crop cw-icon"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
      <span class="cw-heading"><strong>多平台内容生产与分发</strong><span>智能选题 · 内容创作 · 多账号排期</span></span>
      <span class="cw-description">用产品资料生成图文、海报和短视频脚本，统一排期并发布到已接入的平台</span>
      <span class="cw-crop cw-thumb" aria-hidden="true"><img src="./assets/cw-publish.png" data-movie="./assets/cw-publish.mp4" alt="为滑雪服上新生成多平台内容并排期" width="1440" height="810" loading="lazy"></span>
    </a>
    <a href="https://www.callwan.cn/#product" data-studio-item="1">
      <span class="cw-crop cw-icon"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
      <span class="cw-heading"><strong>多渠道 AI 获客</strong><span>评论找客 · 达人合作 · GEO · DSP</span></span>
      <span class="cw-description">从公开评论里发现问价、求链接的客户，也可通过达人合作、AI 搜索和广告触达潜在买家</span>
      <span class="cw-crop cw-thumb" aria-hidden="true"><img src="./assets/cw-leads.png" data-movie="./assets/cw-leads.mp4" alt="从公开评论中识别问价和团购意向" width="1440" height="810" loading="lazy"></span>
    </a>
    <a href="https://www.callwan.cn/#product" data-studio-item="2">
      <span class="cw-crop cw-icon"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
      <span class="cw-heading"><strong>咨询与线索承接</strong><span>知识库客服 · 销售交接</span></span>
      <span class="cw-description">AI 根据产品知识库接待咨询，将符合条件的线索连同原始对话和客户需求交给销售</span>
      <span class="cw-crop cw-thumb" aria-hidden="true"><img src="./assets/cw-consult.png" data-movie="./assets/cw-consult.mp4" alt="通过知识库接待团购咨询并整理销售线索" width="1440" height="810" loading="lazy"></span>
    </a>
    <a href="https://www.callwan.cn/#product" data-studio-item="3">
      <span class="cw-crop cw-icon"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
      <span class="cw-heading"><strong>客户持续经营</strong><span>私域跟进 · 分群触达</span></span>
      <span class="cw-description">记录商机阶段和下一步动作，按客户分群持续跟进，支持转化和复购</span>
      <span class="cw-crop cw-thumb" aria-hidden="true"><img src="./assets/cw-retain.png" data-movie="./assets/cw-retain.mp4" alt="为已报价的客户设置跟进提醒并起草消息" width="1440" height="810" loading="lazy"></span>
    </a>
  </div>
</section>
</div>
<section class="industry" id="solutions" aria-labelledby="industry-title">
  <h2 id="industry-title">各行业的 AI 营销获客方案</h2>
  <div class="industry-grid">
  <article class="industry-card industry-dali" data-cut="case-dali" data-film-src="./assets/industries/dali.mp4">
    <div class="industry-picture">
      <img loading="lazy" decoding="async" src="./assets/industries/dali.jpg" alt="骑行者穿过苍山脚下的金色稻田">
      <div class="industry-film"><video muted playsinline loop preload="none" aria-hidden="true"></video></div>
    </div>
    <a href="https://www.callwan.cn/wenlv" aria-label="文旅推广 · 了解方案">
      <div class="industry-heading"><small>文旅推广</small><h3>把大理的秋色<br>写进周末攻略</h3></div>
      <span>了解方案<img src="./assets/fig-imgActionIcon.svg" width="20" height="20" alt=""></span>
    </a>
  </article>
  <article class="industry-card industry-sea" data-cut="case-sea" data-film-src="./assets/industries/ocean.mp4">
    <div class="industry-picture">
      <img loading="lazy" decoding="async" src="./assets/industries/ocean.webp" alt="晨光中的远洋货轮驶向大海">
      <div class="industry-film"><video muted playsinline loop preload="none" aria-hidden="true"></video></div>
    </div>
    <a href="https://www.callwan.cn/chuhai" aria-label="品牌出海 · 了解方案">
      <div class="industry-heading"><small>品牌出海</small><h3>用当地人的语言<br>讲好产品故事</h3></div>
      <span>了解方案<img src="./assets/fig-imgActionIcon.svg" width="20" height="20" alt=""></span>
    </a>
  </article>
  <article class="industry-card industry-shop" data-cut="case-shop" data-film-src="./assets/industries/jacket-trail.mp4">
    <div class="industry-picture">
      <img loading="lazy" decoding="async" src="./assets/industries/jacket-path.jpg" alt="身穿白色冲锋衣的旅人走向雪山峡谷">
      <div class="industry-film"><video muted playsinline loop preload="none" aria-hidden="true"></video></div>
    </div>
    <a href="https://www.callwan.cn/#product" aria-label="电商 · 了解方案">
      <div class="industry-heading"><small>电商</small><h3>把产品卖点<br>拍成上新短片</h3></div>
      <span>了解方案<img src="./assets/fig-imgActionIcon.svg" width="20" height="20" alt=""></span>
    </a>
  </article>
  <article class="industry-card industry-food">
    <div class="industry-picture">
      <img loading="lazy" decoding="async" src="./assets/industries/hotpot.webp" alt="热气腾腾的重庆九宫格火锅">
    </div>
    <a href="https://www.callwan.cn/#product" aria-label="餐饮美食 · 了解方案">
      <div class="industry-heading"><small>餐饮美食</small><h3>用一锅烟火气<br>吸引附近的食客</h3></div>
      <span>了解方案<img src="./assets/fig-imgActionIcon.svg" width="20" height="20" alt=""></span>
    </a>
  </article>
  <article class="industry-card industry-car" data-cut="case-car" data-film-src="./assets/industries/car.mp4">
    <div class="industry-picture">
      <img loading="lazy" decoding="async" src="./assets/industries/car.jpg" alt="红色轿跑的前灯与车身细节">
      <div class="industry-film"><video muted playsinline loop preload="none" aria-hidden="true"></video></div>
    </div>
    <a href="https://www.callwan.cn/#product" aria-label="汽车服务 · 了解方案">
      <div class="industry-heading"><small>汽车服务</small><h3>从在线问价<br>到预约试驾</h3></div>
      <span>了解方案<img src="./assets/fig-imgActionIcon.svg" width="20" height="20" alt=""></span>
    </a>
  </article>
  <article class="industry-card industry-more">
    <div class="industry-picture">
      <img loading="lazy" decoding="async" src="./assets/industries/earbuds.jpg" alt="银色无线耳机产品创意图">
    </div>
    <a href="https://www.callwan.cn/demo" aria-label="更多行业 · 聊聊你的行业">
      <div class="industry-heading"><small>更多行业</small><h3>为你的行业<br>定制营销方案</h3></div>
      <span>聊聊你的行业<img src="./assets/fig-imgActionIcon.svg" width="20" height="20" alt=""></span>
    </a>
  </article>
  </div>
</section>
<section id="models" class="models pw-cloud" aria-labelledby="pw-cloud-title">
  <div class="pw-sprite pw-cloud-sky" aria-hidden="true"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></div>
  <div class="pw-cloud-in">
    <h2 id="pw-cloud-title">MaaSWan<span class="pw-cloud-comma">，</span><span>为企业级 Agent 提供算力底座</span></h2>
    <div class="pw-cloud-grid">
      <div class="pw-cloud-panel pw-cloud-models">
        <div class="pw-sprite pw-cloud-wave" aria-hidden="true"><img src="./assets/fig-img5.png" alt="" loading="lazy"></div>
        <div class="pw-cloud-heading">
          <h3>统一 Token 平台</h3>
          <p>多模型共享额度，低至 5 折</p>
          <a class="pw-cloud-cta" href="https://www.maaswan.cn/">前往 MaaSWan 平台<img src="./assets/fig-img4.svg" width="14" height="14" alt=""></a>
        </div>
        <div class="pw-cloud-list">
          <a class="mcard" href="https://www.maaswan.cn/marketplace" aria-label="在模型广场查看 DeepSeek">
            <span class="model-symbol"><img src="./assets/model-deepseek.svg" alt=""></span><h4>DeepSeek</h4><p>复杂推理与代码生成</p>
          </a>
          <a class="mcard" href="https://www.maaswan.cn/marketplace" aria-label="在模型广场查看 Qwen">
            <span class="model-symbol"><img src="./assets/model-qwen.svg" alt=""></span><h4>Qwen</h4><p>多语言对话与图文理解</p>
          </a>
          <a class="mcard" href="https://www.maaswan.cn/marketplace" aria-label="在模型广场查看 GLM">
            <span class="model-symbol"><img src="./assets/model-glm.svg" alt=""></span><h4>GLM</h4><p>工具调用与任务规划</p>
          </a>
          <a class="mcard" href="https://www.maaswan.cn/marketplace" aria-label="在模型广场查看 Kimi">
            <span class="model-symbol"><img src="./assets/model-kimi.svg" alt=""></span><h4>Kimi</h4><p>长文档阅读与信息提取</p>
          </a>
        </div>
      </div>
      <div class="pw-cloud-panel pw-cloud-tools">
        <div class="pw-sprite access-sky"><img src="./assets/model-access.png" alt="" loading="lazy"></div>
        <div class="pw-cloud-heading">
          <h3>一个账户，调度全部模型</h3>
          <p>按项目管理密钥、额度与用量</p>
          <a class="pw-cloud-guide" href="https://www.maaswan.cn/docs/api-integration">查看接入指南<img src="./assets/fig-img4.svg" width="14" height="14" alt=""></a>
        </div>
        <div class="pw-cloud-list">
          <a href="#model-access">
            <span class="pw-sprite pw-cloud-icon pw-api"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
            <h4>统一接入与结算</h4>
            <p>共用一个 API Key，集中充值和对账</p>
          </a>
          <a href="#model-platform">
            <span class="pw-sprite pw-cloud-icon pw-usage"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
            <h4>按需切换模型</h4>
            <p>修改模型参数即可切换，无需重复接入</p>
          </a>
        </div>
      </div>
      <div class="pw-cloud-features">
        <div class="pw-cloud-meter">
          <span class="pw-sprite pw-meter-art"><img src="./assets/token-orbit.png" alt="" loading="lazy"></span>
          <span>每一个 Token，都有账可查</span>
        </div>
        <div class="pw-cloud-migrate">
          <span class="pw-sprite pw-migrate-art"><img src="./assets/fig-img5.png" alt="" loading="lazy"></span>
          <span class="pw-sprite pw-cloud-icon pw-code"><img src="./assets/fig-imgAi.png" alt="" loading="lazy"></span>
          <span>改一行代码，完成迁移</span><small>额度与权限，尽在掌控</small>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="model-tech wrap" hidden id="model-platform"><div><h3>从第一行调用开始</h3><p>保留现有工具和开发习惯</p><a class="textlink" href="https://www.maaswan.cn/docs/api-integration">查看接入指南 ↗</a><div class="meter-player cut-player" data-cut="meter"><img loading="lazy" src="./assets/cut-meter.jpg" alt="从两次模型调用查看 Token 用量"><video muted playsinline loop preload="none" aria-hidden="true"></video><button class="cut-toggle" type="button" aria-label="播放模型用量短片">▷</button></div></div><div><details open><summary>一个账户，四个模型系列</summary><p>一把 API Key 统一接入。切换模型只改一个参数，充值和对账在同一平台完成。</p></details><details><summary>按 Token 用量计费</summary><p>逐次查看输入、输出 Token 和人民币费用，精确到小数点后四位。无月费和最低消费。</p></details><details><summary>兼容 OpenAI API</summary><p>在 SDK、LangChain、Dify 或 Cursor 中更换 base_url，即可沿用已有的调用方式。</p></details><details><summary>按项目分配密钥</summary><p>为项目、环境与成员设置独立的额度、模型和有效期，出现异常时可单独停用</p></details></div></div>
<section id="applications" class="applications pw-cloud" aria-labelledby="pw-app-title" aria-roledescription="轮播">
  <div class="pw-cloud-in">
    <h2 id="pw-app-title">更多企业 AI 应用<span>敬请期待</span></h2>
  </div>
  <div class="app-band">
    <div class="app-track">
      <div role="group" aria-roledescription="应用" class="app-slide" data-scene="hiring" data-pos="-1" aria-label="CallWan AI 招聘">
        <span class="app-visual" aria-hidden="true">
          <img src="./assets/applications/ribbon.svg" alt="" loading="lazy">
          <span class="app-word">AI 招聘</span>
        </span>
        <span class="app-caption">从简历中找到合适人选</span>
      </div>
      <div role="group" aria-roledescription="应用" class="app-slide" data-scene="work" data-pos="0" aria-label="CallWan 灵活用工平台">
        <span class="app-visual" aria-hidden="true">
          <span class="app-pane"></span>
          <span class="app-workflow">
            <span class="app-task">
              <span><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></svg>CallWan 灵活用工</span>
              <span class="app-schedule">周末门店排班<svg viewBox="0 0 24 24"><path d="m5 12 4 4 10-10"/><circle cx="12" cy="12" r="10"/></svg></span>
            </span>
            <span class="app-steps">
              <span><svg viewBox="0 0 24 24"><path d="M4 13v8l6-1 11-11-6-6L4 14zm9-8 6 6M14 21h7"/></svg>发布需求</span>
              <span><svg viewBox="0 0 24 24"><circle cx="10" cy="7" r="4"/><path d="M2 20v-1a7 7 0 0 1 11-6m1 4 3 3 5-7"/></svg>匹配人选</span>
              <span><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></svg>确认排班</span>
            </span>
          </span>
        </span>
        <span class="app-caption">灵活用工，快速匹配人选</span>
      </div>
      <div role="group" aria-roledescription="应用" class="app-slide" data-scene="tax" data-pos="1" aria-label="CallWan AI 记账报税">
        <span class="app-visual" aria-hidden="true">
          <span class="app-word"><svg viewBox="0 0 64 64" fill="currentColor"><path d="M7 16Q7 12 11 10L45 2Q49 1 49 5V10L14 19Q10 20 10 24V51Q7 50 7 46Z" opacity=".65"/><path d="M15 24Q15 21 18 20L52 12Q56 11 56 15V48Q56 52 52 53L20 61Q15 62 15 58Z"/><path d="m26 30 8 6 10-12m-18 15 17-4m-17 11 17-4m-8-6v14" fill="none" stroke="#2253d9" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/></svg>AI 记账报税</span>
        </span>
        <span class="app-caption">整理票据，轻松记账报税</span>
      </div>
      <div role="group" aria-roledescription="应用" class="app-slide" data-scene="contract" data-pos="2" aria-label="CallWan AI 智能合同">
        <span class="app-visual" aria-hidden="true"><img src="./assets/applications/contract.svg" alt="" loading="lazy"></span>
        <span class="app-caption">智能合同，审查条款与风险</span>
      </div>
      <div role="group" aria-roledescription="应用" class="app-slide" data-scene="law" data-pos="-2" aria-label="CallWan AI 法务工作台">
        <span class="app-visual" aria-hidden="true">
          <span class="app-word"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 5v48M9 18l46-6M17 54h30M4 38l9-20 10 20m18-5 10-20 9 20"/><path d="M3 38h21c-2 10-19 10-21 0Zm37-5h21c-2 10-19 10-21 0Z" fill="currentColor"/></svg>AI 法务工作台</span>
        </span>
        <span class="app-caption">从法律咨询到文书起草</span>
      </div>
    </div>
    <div class="app-controls">
      <button type="button" aria-label="上一个企业应用" data-shift="-1"></button>
      <button type="button" aria-label="下一个企业应用" data-shift="1"></button>
    </div>
    <span class="app-announcement" role="status"></span>
  </div>
</section>
<section class="faq section wrap" id="faq" hidden><h2>常见问题</h2><div><details><summary>如何购买标准产品？</summary><p>可前往 CallWan 了解试用、购买与下载方式。使用 MaaSWan 的开发团队可在模型平台查看接入与用量计费。</p></details><details><summary>什么时候需要定制方案？</summary><p>如果需要对接业务系统、调整内部流程或开发专属能力，可先梳理现有系统、业务目标与预期成果。</p></details><details><summary>项目如何交付和验收？</summary><p>项目启动前，双方确认交付物、业务场景和验收标准，按约定完成部署、使用指导与验收。</p></details></div></section>
<section id="closing" class="closing-sky">
  <div class="closing-copy">
    <h2>加速每一家企业的AI进化</h2>
    <p>从一个业务问题，找到 AI 转型切入点</p>
    <div class="cw-actions">
      <a href="https://www.callwan.cn/">免费试用AI产品<img src="./assets/fig-img3.svg" width="15" height="15" alt=""></a>
      <button type="button" aria-controls="pw-copilot" aria-expanded="false">问问Copilot<img src="./assets/fig-img2.svg?rev=0f58f9a5c3ce" width="15" height="15" alt=""></button>
    </div>
  </div>
  <div class="valley"><img src="./assets/polaris-valley.png" alt="" width="2172" height="724" loading="lazy"></div>
</section>
`;
  document.body.insertAdjacentHTML('beforeend',String.raw`
<dialog id="film"><button id="close" aria-label="关闭品牌片">×</button><video src="./assets/callwan.mp4" controls playsinline preload="none" aria-label="CallWan 官方品牌片"></video></dialog><template id="scene-assets"><span data-cut="create" data-movie="./assets/cut-create.mp4" data-cover="./assets/cut-create.jpg">一张产品照变成上新海报</span><span data-cut="prospect" data-movie="./assets/cut-prospect.mp4" data-cover="./assets/cut-prospect.jpg">从公开评论识别寄样需求</span><span data-cut="reply" data-movie="./assets/cut-reply.mp4" data-cover="./assets/cut-reply.jpg">从产品资料回答买家问题</span><span data-cut="follow" data-movie="./assets/cut-follow.mp4" data-cover="./assets/cut-follow.jpg">按签收时间安排回访</span><span data-cut="travel" data-movie="./assets/cut-travel.mp4" data-cover="./assets/cut-travel.jpg">根据三个停靠点生成半日行程</span><span data-cut="abroad" data-movie="./assets/cut-abroad.mp4" data-cover="./assets/cut-abroad.jpg">从英语询盘提取寄样事项</span><span data-cut="workflow" data-movie="./assets/cut-workflow.mp4" data-cover="./assets/cut-workflow.jpg">将门店要货清单拆为三个步骤</span><span data-cut="meter" data-movie="./assets/cut-meter.mp4" data-cover="./assets/cut-meter.jpg">从两次模型调用查看 Token 用量</span></template>
`);
  for (const movie of document.querySelectorAll('#home video')) {
    if (movie.querySelector('source[src]')) movie.dataset.pendingSources='1';
  }
  const {one,all,asset,reduce,pointer,play,enter,reveal,revealTitle,sequence}=window.PWUI;
  const home=one('#home');
  const scenes = all('.hero-scene'), switches = all('.hero-tab');
  const film = one('#film'), pause = one('.pause');
  const hero = one('.hero');
  const indicators = switches.map(btn => one('i', btn));
  let progressFrame;
  function paintProgress() {
    const left = timer ? due - performance.now() : remaining;
    indicators[selected].style.setProperty('--fill', Math.min(1, Math.max(0, 1 - left / 9000)));
    if (timer) progressFrame = requestAnimationFrame(paintProgress);
  }
  let selected = 0, stopped = reduce.matches, visible = true, timer, due = 0, remaining = 9000;
  function syncMotion() {
    if (timer) { clearTimeout(timer); timer = null; remaining = Math.max(50, due - performance.now()); }
    const running = visible && !stopped && !document.hidden && !home.hidden && !film.open;
    hero.classList.toggle('is-running', running);
    scenes.forEach((scene, i) => {
      for (const video of all('video', scene)) {
        if (running && i === selected) play(video);
        else video.pause();
      }
    });
    if (running) { due = performance.now() + remaining; timer = setTimeout(() => slide(1 - selected), remaining); }
    cancelAnimationFrame(progressFrame);
    paintProgress();
    pause.textContent = stopped ? '▶' : 'Ⅱ'; pause.setAttribute('aria-label', stopped ? '继续轮播' : '暂停轮播');
  }
  function slide(index) {
    clearTimeout(timer); timer = null; remaining = 9000; selected = index;
    scenes.forEach((scene, i) => {
      const active = i === index; scene.classList.toggle('active', active); scene.inert = !active;
      scene.setAttribute('aria-hidden',String(!active)); switches[i].classList.toggle('active',active);
      switches[i].setAttribute('aria-pressed',String(active));
    });
    syncMotion();
  }
  switches.forEach((btn, i) => {
    btn.onclick = () => slide(i);
    btn.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - i;
      slide(next);
      switches[next].focus();
    };
  });
  pause.onclick=()=>{stopped=!stopped;syncMotion();};
  // Re-select the art-directed movie after rotating a phone or resizing the window.
  matchMedia('(max-width: 680px)').addEventListener('change', () => {
    for (const movie of all('video.sky', hero)) movie.load();
    syncMotion();
  });
  let touchX, touchY;
  hero.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;},{passive:true});
  hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)slide(1-selected);},{passive:true});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncMotion();}).observe(hero);
  all('[data-film]').forEach(btn=>btn.onclick=()=>{film.showModal();syncMotion();play(one('video',film));});
  one('#close').onclick=()=>film.close(); film.onclick=e=>{if(e.target===film)film.close();};
  film.addEventListener('close',()=>{one('video',film).pause();syncMotion();});
  const gallery = one('.gallery'), tracks = all('.rtrack');
  let manualGroup=0;
  let reelsStopped=reduce.matches,reelsVisible=false,focusWithin=false;
  function updateReels(){
    const running=!reelsStopped&&reelsVisible&&!document.hidden&&!home.hidden&&!focusWithin&&!gallery.inert&&!film.open;
    for (const track of tracks) track.style.animationPlayState=running?'running':'paused';
    const btn=one('#reel-pause');btn.textContent=reelsStopped?'▶':'Ⅱ';btn.setAttribute('aria-label',reelsStopped?'继续场景滚动':'暂停场景滚动');
  }
  new IntersectionObserver(([e])=>{reelsVisible=e.isIntersecting;updateReels();}).observe(gallery);
  one('#reel-pause').onclick=()=>{reelsStopped=!reelsStopped;updateReels();};
  function seekGallery(dir){
    reelsStopped=true;updateReels();
    if(reduce.matches){
      manualGroup=(manualGroup+dir+4)%4;
      tracks.forEach((track,i)=>{const width=track.querySelector('.rgroup').getBoundingClientRect().width / 4;track.style.animation='none';track.style.transform='translateX('+(-width*((i?3-manualGroup:manualGroup)))+'px)';});
      return;
    }
    tracks.forEach((track,i)=>{const animation=track.getAnimations()[0];if(!animation)return;const duration=i?72000:68000;let time=Number(animation.currentTime)||0;animation.currentTime=(time+duration+(i?-1:1)*dir*duration/4)%duration;});
  }
  one('#reel-next').onclick=()=>seekGallery(1); one('#reel-prev').onclick=()=>seekGallery(-1);
  gallery.addEventListener('focusin',e=>{focusWithin=Boolean(e.target.closest('.rtile'));updateReels();});
  gallery.addEventListener('focusout',e=>{focusWithin=Boolean(e.relatedTarget?.closest('.rtile'));updateReels();});
  document.addEventListener('visibilitychange',()=>{syncMotion();updateReels();});
  reduce.addEventListener('change',e=>{stopped=e.matches;reelsStopped=e.matches;tracks.forEach(track=>{track.style.removeProperty("animation");track.style.removeProperty("transform");});syncMotion();updateReels();});
  const catalog = new Map(all('[data-cut]', one('#scene-assets').content).map(item => [item.dataset.cut, item]));
  const holders = all('#home [data-cut]');
  const inView = new Map();
  const preferences = new WeakMap();
  const focusTile = new Map();
  function syncCut(holder, running) {
    const video = one('video', holder);
    const item = catalog.get(holder.dataset.cut);
    const caseMovie = holder.dataset.filmSrc;
    if (!running) {
      if (!video.paused) video.pause();
    } else {
      if (!video.hasAttribute('src')) video.src = caseMovie || item.dataset.movie;
      if (video.paused) video.play().catch(() => {});
    }
    const btn = one('.cut-toggle', holder);
    if (btn) {
      btn.classList.toggle('is-active',running);
      btn.textContent = running ? 'Ⅱ' : '▷';
      const label = item.textContent;
      btn.setAttribute('aria-label', (running ? '暂停' : '播放') + label);
    }
  }
  function refreshCuts() {
    const onPage = !document.hidden && !home.hidden && !film.open;
    const best = new Map();
    for (const holder of holders) {
      const ratio = inView.get(holder) || 0, rail = holder.closest('.rail');
      if (!rail || ratio < .42) continue;
      const priority = ratio + (focusTile.get(rail) === holder ? 2 : 0);
      if (!best.has(rail) || priority > best.get(rail).priority) best.set(rail,{holder,priority});
    }
    for (const holder of holders) {
      const rail = holder.closest('.rail');
      const wanted = preferences.get(holder) ?? (rail ? !reelsStopped : !reduce.matches);
      const threshold = holder.dataset.filmSrc ? .08 : .3;
      const running = onPage && wanted && (inView.get(holder) || 0) >= threshold
        && (!rail || (best.get(rail)?.holder === holder && !reelsStopped && !gallery.inert));
      syncCut(holder, running);
    }
  }
  const watchCuts = new IntersectionObserver(entries => {
    for (const e of entries) inView.set(e.target, e.intersectionRatio);
    refreshCuts();
  }, {threshold:[0,.08,.3,.42,.6,.85,1]});
  holders.forEach(holder => {
    const video = one('video', holder);
    const rail = holder.closest('.rail');
    video.addEventListener('playing', () => holder.classList.add('playing'));
    video.addEventListener('error', () => holder.classList.remove('playing'));
    const btn = one('.cut-toggle', holder);
    if (btn) btn.onclick = () => {
      preferences.set(holder, video.paused);
      refreshCuts();
    };
    if (rail) {
      const select = () => { focusTile.set(rail, holder); refreshCuts(); };
      const clear = () => { if (focusTile.get(rail)===holder) focusTile.delete(rail); refreshCuts(); };
      holder.addEventListener('pointerenter',select);
      holder.addEventListener('focus',select);
      holder.addEventListener('pointerleave',clear);
      holder.addEventListener('blur',clear);
    }
    watchCuts.observe(holder);
  });
  // The wide scene strips share the same space as the workbench cover.
  const moreSections=all('#model-platform,#faq');
  // Reuse the three product questions and keep the original #faq bookmark.
  const footerFAQ=one('footer .foot-faq');
  for(const item of all('#faq details')) footerFAQ.append(item.cloneNode(true));
  const frame=one('.cw-cover'), workbench=one('.cw-workbench');
  const closeReels=one('#reel-close');
  function displayReels(open) {
    gallery.inert=!open;
    workbench.inert=open;
    workbench.setAttribute('aria-expanded',String(open));
    frame.classList.toggle('show-reels',open);
    refreshPreviews();
    updateReels();
    refreshCuts();
  }
  workbench.onclick=()=>{
    if(reduce.matches)reelsStopped=false;
    displayReels(true);
    closeReels.focus({preventScroll:true});
  };
  closeReels.onclick=()=>{
    displayReels(false);
    workbench.focus({preventScroll:true});
  };
  frame.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !gallery.inert)closeReels.click();
  });
  film.addEventListener('toggle',updateReels);
  reduce.addEventListener('change',()=>{
    holders.forEach(holder=>preferences.delete(holder));
    refreshCuts();
  });
  document.addEventListener('visibilitychange', refreshCuts);
  one('#reel-pause').addEventListener('click', refreshCuts);
  film.addEventListener('close',refreshCuts);
  film.addEventListener('toggle',refreshCuts);
  window.addEventListener('hashchange', () => requestAnimationFrame(refreshCuts));

  function installAppGallery() {
    const band=one('.app-band'), track=one('.app-track'), cards=all('.app-slide',track);
    const status=one('.app-announcement');
    const total=cards.length, middle=Math.floor(total/2);
    let current=cards.findIndex(card=>card.dataset.pos==='0'), gesture=null;
    const original=cards.slice().sort((a,b)=>Number(a.dataset.pos)-Number(b.dataset.pos));
    const ring=original.slice();
    function place(card,pos){
      card.dataset.pos=pos;
      card.style.setProperty('--side',Math.sign(pos));
      card.style.setProperty('--jump',Math.max(0,Math.abs(pos)-1));
      card.setAttribute('aria-current',String(pos===0));
      // Only one copy of each application belongs in the accessibility tree.
      if(Math.abs(pos)>middle)card.setAttribute('aria-hidden','true');
      else card.removeAttribute('aria-hidden');
    }
    function copyAt(pos) {
      const card=cards[((current+pos)%total+total)%total].cloneNode(true);
      place(card,pos);
      track.append(card);
      return card;
    }
    original.forEach((card,i)=>place(card,i-middle));
    function fillEdges(){
      // Keep a complete offscreen card ready for motion beyond either edge.
      const pitch=track.clientWidth>1199?388:Math.min(297,Math.max(1,track.clientWidth-64));
      const half=Math.max(middle+1,Math.ceil(track.clientWidth/(2*pitch))+1);
      while(ring.length<2*half+1){
        const distance=(ring.length+1)/2;
        ring.unshift(copyAt(-distance));ring.push(copyAt(distance));
      }
      while(ring.length>2*half+1){ring.pop().remove();ring.shift().remove()}
    }
    fillEdges();
    const watcher=new ResizeObserver(fillEdges);
    watcher.observe(track);
    function shift(dir){
      const half=(ring.length-1)/2;
      current=(current+dir+total)%total;
      if(dir===1){ring.shift().remove();ring.push(copyAt(half))}
      else {ring.pop().remove();ring.unshift(copyAt(-half))}
      ring.forEach((card,i)=>place(card,i-half));
      status.textContent=ring[half].getAttribute('aria-label')+'，第 '+(current+1)+' 个，共 '+total+' 个';
    }

    all('[data-shift]',band).forEach(button=>button.onclick=()=>shift(Number(button.dataset.shift)));
    band.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
      event.preventDefault();shift(event.key==='ArrowRight'?1:-1);
    });
    track.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      gesture={x:e.clientX,y:e.clientY,id:e.pointerId};
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointercancel',()=>{gesture=null});
    track.addEventListener('pointerup',e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
      gesture=null;
      if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.25){
        shift(dx>0?-1:1);
      }
    });
  }
  installAppGallery();

  function prepareHome() {
    revealTitle('#cw-title, #industry-title, #pw-cloud-title, #pw-app-title, .closing-copy h2');
    reveal('.cw-lead>p','focus',360);
    reveal('.cw-lead>.cw-actions','focus',700);
    reveal('.cw-cover','up',560);
    sequence('[data-studio-item]','up',400,400);
    sequence('.industry-grid>.industry-card','up',80,380);
    reveal('.pw-cloud-cta','focus',600);
    reveal('.pw-cloud-grid>.pw-cloud-panel, .pw-cloud-features>div','up',400);
    reveal('.app-band','up',220);
    reveal('.closing-copy p','focus',400);
    reveal('.closing-copy .cw-actions','focus',700);
    reveal('.closing-sky>.valley','up',600);
    reveal('.footgrid');
    revealTitle('#faq h2');
    reveal('#model-platform, #faq details');
  }
  // In a two-column view the workbench and the four feature films share one screen.
  function installPreviews() {
    const rows=all('[data-studio-item]');
    const inline=matchMedia('(max-width:1000px)');
    const previews=new Map(), ratios=new Map();
    let current=null, hovered=null, focused=null;

    function preview(trigger,src,poster) {
      const video=document.createElement('video');
      video.className='cw-preview';
      video.setAttribute('aria-hidden','true');
      video.preload='none';
      video.muted=video.defaultMuted=video.playsInline=video.loop=true;
      video.dataset.previewPoster=poster;
      video.src=src;
      video.addEventListener('error',refresh);
      previews.set(trigger,video);
    }
    function select(target) {
      if(current===target)return;
      if(current) {
        current.classList.remove('previewing');
        const old=previews.get(current);
        old.classList.remove('is-playing');
        old.pause();
      }
      current=target;
      if(!target)return;
      target.classList.add('previewing');
      const clip=previews.get(target);
      if(!clip.hasAttribute('poster'))clip.poster=clip.dataset.previewPoster;
      clip.classList.add('is-playing');
      // Return to the point where the poster was interrupted. Each feature starts fresh.
      if(target!==frame && clip.readyState>=1)clip.currentTime=0;
      if(!reduce.matches)play(clip);
    }
    function refresh() {
      if(document.hidden || home.hidden || film.open || !gallery.inert)return select(null);
      const explicit=hovered||focused;
      if(explicit && ratios.get(explicit)>0 && (inline.matches || ratios.get(frame)>0) && !previews.get(explicit).error)
        return select(explicit);
      if(reduce.matches)return select(null);
      if(ratios.get(frame)>=.2 && !previews.get(frame).error)return select(frame);
      // On touch phones, follow the nearest visible thumbnail once the big card leaves.
      let best=null;
      if(inline.matches && !pointer.matches) {
        let nearest=Infinity;
        for(const row of rows) {
          if(!(ratios.get(row)>=.6) || previews.get(row).error)continue;
          const rect=row.getBoundingClientRect();
          const distance=Math.abs(rect.top+rect.height/2-innerHeight/2);
          if(distance<nearest){best=row;nearest=distance}
        }
      }
      select(best);
    }
    preview(frame,asset('poster-hover.mp4'),one('.cw-workbench img',frame).src);
    rows.forEach(row=>{
      const poster=one('.cw-thumb img',row);
      preview(row,poster.dataset.movie,poster.src);
      row.addEventListener('pointerenter',event=>{
        if(!pointer.matches || event.pointerType==='touch')return;
        hovered=row;
        if(!inline.matches && !gallery.inert)displayReels(false);
        refresh();
      });
      row.addEventListener('pointerleave',()=>{
        if(hovered===row){hovered=null;refresh();}
      });
      row.addEventListener('focus',()=>{
        if(!row.matches(':focus-visible'))return;
        focused=row;
        if(!inline.matches && !gallery.inert)displayReels(false);
        refresh();
      });
      row.addEventListener('blur',()=>{
        if(focused===row){focused=null;refresh();}
      });
    });
    function place() {
      select(null);
      for(const [trigger,video] of previews) {
        if(inline.matches && trigger!==frame)one('.cw-thumb',trigger).append(video);
        else frame.insertBefore(video, gallery);
      }
      refresh();
    }
    place();
    inline.addEventListener('change',place);
    // Start fetching before the studio scrolls into view. Playback still follows visibility.
    const warmup=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      warmup.disconnect();
      if(reduce.matches || navigator.connection?.saveData)return;
      const poster=previews.get(frame);
      poster.preload='auto';
      const prepareFeatures=()=>{
        if(inline.matches || reduce.matches || navigator.connection?.saveData)return;
        for(const row of rows)previews.get(row).preload='auto';
      };
      if(poster.readyState>=2)prepareFeatures();
      else poster.addEventListener('loadeddata',prepareFeatures,{once:true});
    },{rootMargin:'100% 0px'});
    warmup.observe(frame);
    const visibility=new IntersectionObserver(changes=>{
      for(const entry of changes) {
        ratios.set(entry.target,entry.intersectionRatio);
        if(!entry.isIntersecting && hovered===entry.target)hovered=null;
      }
      refresh();
    },{threshold:[0,.2,.4,.6,.72,.85,.94,1]});
    for(const trigger of previews.keys())visibility.observe(trigger);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('pageshow',refresh);
    window.addEventListener('hashchange',()=>{hovered=null;refresh();});
    film.addEventListener('toggle',refresh);
    pointer.addEventListener('change',()=>{hovered=null;refresh();});
    reduce.addEventListener('change',()=>{select(null);refresh();});
    return refresh;
  }

  // Native disclosure semantics stay intact, including keyboard toggling.
  for(const box of all('#faq details, #model-platform details')){
    const label=one('summary',box);
    let run,expanding=false;
    label.addEventListener('click',event=>{
      if(reduce.matches||!box.animate)return;
      event.preventDefault();
      const h=box.getBoundingClientRect().height;
      expanding=run?!expanding:!box.open;
      if(run)run.cancel();
      box.open=false;
      const small=box.offsetHeight;
      box.open=true;
      const large=box.offsetHeight;
      box.style.overflow='hidden';
      run=box.animate([{height:h+'px'},{height:(expanding?large:small)+'px'}],{duration:300,easing:'ease'});
      if(expanding)enter(one('p',box),'focus');
      run.onfinish=()=>{
        box.open=expanding;box.style.removeProperty('overflow');run=null;
      };
    });
  }


  const refreshPreviews=installPreviews();
  prepareHome();


  function selectSection(id) {
    for (const section of moreSections) section.hidden = id !== section.id;
    footerFAQ.hidden=id==='faq';
  }
  function refresh() { refreshCuts(); syncMotion(); updateReels(); }
  window.PWHome={selectSection,refresh};
})();
