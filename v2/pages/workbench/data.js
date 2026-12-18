/* 极光雪境 · 所有金额均为演示数据。区间统计和自然月结算互相独立。 */
(() => {
  'use strict';
  const packs = [
    {key:'cs', name:'AI 助手 · 智能客服', short:'智能客服', ver:'v2.3', icon:'cs',
      color:'#3768ed', bg:'#ebf3ff', flow:11880, counts:{30:[0,2640,7860,540,1020],7:[0,650,1960,140,250]}, failed:{30:36,7:6}},
    {key:'contract', name:'合同风险审查', short:'合同风险审查', ver:'v1.3', icon:'contract',
      color:'#078e91', bg:'#e1f8f3', flow:12090, counts:{30:[14320,5680,0,1420,0],7:[3580,1420,0,350,0]}, failed:{30:173,7:32}}
  ];
  const sources = ['AI 漫剧工场','园区企业服务台','AI 接待 Agent','企业直连 API','AI 互动游戏工坊'];
  const colors = ['#345aff','#8162fa','#37b8eb','#26c6ad','#ffb461'];
  const sum = a => a.reduce((x,y)=>x+y,0);
  const share = n => Math.round(n*.8);
  const amount = n => '¥'+n.toLocaleString('en-US');
  function stats(days=30, key='all'){
    const list = packs.filter(p=>key==='all'||p.key===key);
    const counts = sources.map((_,i)=>sum(list.map(p=>p.counts[days][i])));
    const success = sum(counts), failed = sum(list.map(p=>p.failed[days]));
    return {counts,success,failed,rate:(100*success/(success+failed)).toFixed(1)+'%',flow:days===30?sum(list.map(p=>p.flow)):null};
  }
  // 先按最近 7 天与其余 23 天分别分摊，尾差归入末日，两种区间共享同一组日数据。
  const dates = Array.from({length:30},(_,i)=>new Date(Date.UTC(2026,10,8+i)).toISOString().slice(5,10));
  function split(total,weights){
    let prev=0, acc=0;
    return weights.map(n=>{acc+=n; const end=Math.round(acc*total/sum(weights)), value=end-prev;prev=end;return value});
  }
  const weights=[
    [21,25,24,29,32,28,17,16,26,32,31,28,35,24,21,33,36,30,36,42,30,23,26,31,40,36,35,29,28,44],
    [34,38,50,44,47,39,29,34,50,48,57,61,50,33,36,48,55,63,48,60,53,38,41,56,50,56,68,53,45,72]
  ];
  const daily=packs.map((p,i)=>{
    const last=sum(p.counts[7]);
    return [...split(sum(p.counts[30])-last,weights[i].slice(0,23)),...split(last,weights[i].slice(23))];
  });
  // 时间、能力包、来源、调用方、失败原因。只显示最近十条，不按样本反推全量。
  const logs=[
    ['16:21',1,0,'企业 A**'],['16:19',0,2,'园区 B**'],['16:12',1,3,'个人 C**','超时'],
    ['15:58',0,1,'企业 A**'],['15:41',1,1,'园区 B**'],['15:36',0,4,'电商 D**'],
    ['15:20',1,0,'内容团队 E**'],['14:57',0,3,'企业 A**'],['14:44',1,3,'企业 A**','参数缺失'],['14:30',0,2,'园区 B**']
  ];
  const bills=[[11,29450,19700],[10,24340,16040],[9,21080,14660],[8,19020,12880],[7,17640,12600],
    [6,17320,12420],[5,15100,10800],[4,13580,9700],[3,9800,7100],[2,8700,6300],[1,7600,5650]]
    .map(([month,calls,flow])=>({month,calls,flow,net:share(flow)}));
  const splitBill=[[9850,7840],[19600,11860]];
  window.PWBoardData={packs,sources,colors,stats,sum,amount,share,dates,daily,logs,bills,splitBill};
})();
