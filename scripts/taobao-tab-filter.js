// 淘宝首页顶栏只保留「推荐」
const KEEP = ["推荐"];
const DROP = ["关注","闪购","盒马","冬焕新","超级立减","国补","双12","飞猪","穿搭","居家","美食","数码","新品","运动","美妆","户外","母婴","汽车","原产地","奢品","潮玩","双旦礼遇","宠物","外卖"];
function titleOf(o){ if(!o||typeof o!=="object") return ""; return o.title||o.name||o.tabName||o.text||o.label||""; }
function walk(node){
  if(Array.isArray(node)){
    const titles=node.map(titleOf);
    const isTabList=titles.some(t=>KEEP.includes(t)) && titles.some(t=>DROP.includes(t));
    let arr=isTabList?node.filter(o=>KEEP.includes(titleOf(o))):node;
    return arr.map(walk);
  }
  if(node&&typeof node==="object"){
    for(const k of Object.keys(node)) node[k]=walk(node[k]);
  }
  return node;
}
try{
  let body=$response.body;
  let obj=JSON.parse(body);
  obj=walk(obj);
  $done({body:JSON.stringify(obj)});
}catch(e){ $done({}); }
