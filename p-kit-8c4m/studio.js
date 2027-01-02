// Shared offline proposal controls. Store only the design fields, never payment links.
function createProposalStudio({presets, applyPreset, refresh, localDemos, defaultDm, state, cover, toast, filename}) {
  const byId = id => document.getElementById(id);
  const phone = byId('mockupCanvas');
  const panel = document.createElement('div');
  panel.className = 'proposal-tools';
  panel.innerHTML = `
    <div class="design-row" role="group" aria-label="デザイン案">
      <button data-look="photo" aria-pressed="true">写真重視</button>
      <button data-look="classic" aria-pressed="false">上品</button>
      <button data-look="bold" aria-pressed="false">力強い</button>
    </div>
    <div class="design-row">
      <label>ロゴ<input type="file" id="brandImage" accept="image/png,image/jpeg,image/webp"></label>
      <button id="removeLogo">仮ロゴに戻す</button>
      <label>店舗写真<input type="file" id="shopImage" accept="image/png,image/jpeg,image/webp"></label>
      <button id="removePhoto">写真を戻す</button>
    </div>
    <div class="design-row">
      <button id="saveDesign">編集用に保存</button>
      <label>保存データを開く<input type="file" id="openDesign" accept=".json"></label>
    </div>
    <div class="design-row"><button id="saveThree">3案を一括生成・比較PNG保存</button>
      <a id="designLink" target="_blank" rel="noopener">デモを開く ↗</a></div>
    <div class="design-row" id="separate"></div>
    <button id="pairToggle" aria-expanded="false">PC・スマホを並べて見る</button>
    <div id="pairView" hidden><canvas id="pairCanvas" width="1720" height="1100"></canvas>
    <button id="pairSave">並列画像を保存</button></div>`;
  phone.parentElement.prepend(panel);
  const pair=byId('pairCanvas');
  const options=[...panel.querySelectorAll('[data-look]')];
  const fields=['shopName','areaText','headline','subcopy','badges','menus','ctaPrimary','ctaSecondary',
    'primaryColor','accentColor','dmCompliment','optLineGreenCta','optShowHeaderBand','optShowAiBubble','pricePlan'];
  const assets={logo:null,photo:null};
  let look='photo', revision=0;

  const index=()=>options.findIndex(btn=>btn.dataset.look===look);
  const catalog=()=>proposalStyles[state().presetKey];
  function syncOptions(){
    const model=catalog();
    options.forEach((btn,i)=>{
      btn.textContent='ABC'[i]+' '+model.names[i];
      btn.setAttribute('aria-pressed',String(i===index()));
    });
    const path=proposalPath(state().presetKey,index());
    byId('designLink').href=location.protocol==='file:'?localDemos+path:'https://useful-studio57.com/demos/'+path;
  }
  function choose(value){
    look=value;
    syncOptions();
  }
  const defaults=i=>i===0?presets[state().presetKey]:catalog().themes[i-1];
  const autoFields=['primaryColor','accentColor','headline','subcopy'];
  function setValue(id,v){
    byId(id).value=v;
    if(id.endsWith('Color'))byId(id+'Hex').value=v;
  }
  function switchTo(i){
    const old=defaults(index()),next=defaults(i);
    for(const id of autoFields){
      if(byId(id).value===old[id])setValue(id,next[id]);
    }
    choose(options[i].dataset.look);
    refresh();
  }
  options.forEach((btn,i)=>btn.onclick=()=>{
    const dm=byId('dmOutput'),before=dm.value;
    const edited=before!==defaultDm().replace(/\r\n/g,'\n');
    switchTo(i);
    if(edited)dm.value=before;
  });
  byId('saveThree').onclick=()=>{
    const original=look,dm=byId('dmOutput').value;
    const snapshot=autoFields.map(id=>[id,byId(id).value]);
    const canvas=document.createElement('canvas');
    canvas.width=phone.width*3;canvas.height=phone.height+100;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.font='bold 42px sans-serif';ctx.textAlign='center';
    const files=byId('separate');
    files.replaceChildren();
    try{
      options.forEach((btn,i)=>{
        choose(original);
        snapshot.forEach(([id,v])=>setValue(id,v));
        switchTo(i);
        ctx.fillStyle=state().primaryColor;
        ctx.fillText(btn.textContent,(i+.5)*phone.width,67);
        ctx.drawImage(phone,i*phone.width,100);
        const a=document.createElement('a');
        a.download=filename(state().shopName)+'_'+state().presetKey+'_'+'ABC'[i]+'.png';
        a.href=phone.toDataURL();
        a.textContent='ABC'[i]+'案を保存';
        files.append(a);
      });
    }finally{
      snapshot.forEach(([id,v])=>setValue(id,v));
      choose(original);
      refresh();
      byId('dmOutput').value=dm;
    }
    canvas.toBlob(blob=>save(blob,'_3案比較.png'));
  };
  function save(blob,name){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download=filename(state().shopName)+'_'+look+name;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  async function decode(uri) {
    if(!uri) return null;
    if(typeof uri!=='string'||!/^data:image\/(png|jpeg|webp);base64,/.test(uri)) throw Error();
    const img=new Image();
    img.src=uri;
    await img.decode();
    return img;
  }
  function read(id,action) {
    byId(id).onchange=async e=>{
      const file=e.target.files[0];
      e.target.value='';
      if(!file)return;
      const token=++revision;
      try {
        if(file.size>16000000) throw Error();
        await action(file,token);
      }catch{toast('ファイルを確認してください（16MB以内）')}
    };
  }
  for(const [id,key,remove] of [['shopImage','photo','removePhoto'],['brandImage','logo','removeLogo']]){
    read(id,async(file,token)=>{
      const uri=await new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(reader.result);
        reader.onerror=reject;
        reader.readAsDataURL(file);
      });
      const img=await decode(uri);
      const scale=Math.min(1,(key==='logo'?520:1600)/Math.max(img.width,img.height));
      const c=document.createElement('canvas');
      c.width=Math.max(1,Math.round(img.width*scale));
      c.height=Math.max(1,Math.round(img.height*scale));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      const resized=await decode(c.toDataURL(key==='logo'?'image/png':'image/jpeg',.9));
      if(token!==revision)return;
      assets[key]=resized;
      refresh();
      toast('画像を反映しました');
    });
    byId(remove).onclick=()=>{revision++;assets[key]=null;refresh()};
  }
  byId('saveDesign').onclick=()=>{
    const values={};
    fields.forEach(id=>{const el=byId(id);values[id]=el.type==='checkbox'?el.checked:el.value});
    const data={format:'useful-design-1',preset:state().presetKey,look,values,
      logo:assets.logo?.src,photo:assets.photo?.src};
    save(new Blob([JSON.stringify(data)],{type:'application/json'}),'.json');
  };
  read('openDesign',async(file,token)=>{
    const data=JSON.parse(await file.text());
    if(data.format!=='useful-design-1'||!Object.hasOwn(presets,data.preset)||
       !options.some(btn=>btn.dataset.look===data.look))throw Error();
    for(const id of fields){
      const value=data.values[id];
      if(byId(id).type==='checkbox'?typeof value!=='boolean':typeof value!=='string'||value.length>20000)throw Error();
    }
    const [logo,photo]=await Promise.all([decode(data.logo),decode(data.photo)]);
    if(token!==revision)return;
    applyPreset(data.preset);
    for(const id of fields){
      const el=byId(id),value=data.values[id];
      if(el.type==='checkbox')el.checked=value;
      else if(el.tagName!=='SELECT'||Array.from(el.options).some(o=>o.value===value))el.value=value;
    }
    for(const id of ['primaryColor','accentColor'])byId(id+'Hex').value=byId(id).value;
    choose(data.look);
    Object.assign(assets,{logo,photo});
    refresh();
    toast('デザインを復元しました');
  });
  function logo(ctx,x,y,side){
    if(!assets.logo){
      const {presetKey,primaryColor,accentColor}=state();
      const [base,accent]=proposalMark(presetKey,index()).map(path=>new Path2D(path));
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(side/64,side/64);
      if(index()===2){
        ctx.fillStyle=defaults(2).wash;
        ctx.beginPath();ctx.arc(32,32,32,0,2*Math.PI);ctx.fill();
        ctx.translate(7,7);ctx.scale(.78,.78);
      }
      ctx.fillStyle=primaryColor;
      ctx.fill(base,'evenodd');
      ctx.fillStyle=accentColor;
      ctx.fill(accent);
      ctx.restore();
      return;
    }
    const img=assets.logo,s=side/Math.max(img.width,img.height);
    ctx.drawImage(img,x+(side-img.width*s)/2,y+(side-img.height*s)/2,img.width*s,img.height*s);
  }
  function hero(ctx,s,img,x,y,w,h,desktop=false){
    ctx.save();
    ctx.translate(x,y);
    ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
    if(look!=='photo'){
      const t=defaults(index()),center=look==='bold';
      const dark=(center?['gym','home']:['corp','cafe']).includes(s.presetKey);
      const ink=dark?'#fff':s.primaryColor;
      ctx.fillStyle=dark?s.primaryColor:t.wash;
      ctx.fillRect(0,0,w,h);
      const photoW=desktop?w*.46:center?w-64:w;
      const photoH=desktop?h:226;
      const px=desktop?(center?0:w-photoW):(w-photoW)/2;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px,0,photoW,photoH,center?[0,0,58,58]:0);
      ctx.clip();
      if(img)cover(ctx,img,px,0,photoW,photoH);
      ctx.restore();
      const left=desktop?(center?864:54):center?w/2:36;
      const max=desktop?(center?536:590):w-74;
      ctx.textAlign=center?'center':'left';
      ctx.textBaseline='middle';
      ctx.fillStyle=ink;
      ctx.font='bold 22px sans-serif';
      ctx.fillText([t.label,s.areaText].filter(Boolean).join('  /  '),left,desktop?78:256,max);
      const lines=s.headline.split(/\n/).filter(Boolean);
      if(lines.length===1&&lines[0].length>13){
        const i=Math.ceil(lines[0].length/2);
        lines.push(lines[0].slice(i));lines[0]=lines[0].slice(0,i);
      }
      const serif=!center&&['seitai','home'].includes(s.presetKey);
      ctx.font=(serif?'600 50px "Yu Mincho",serif':'900 50px sans-serif');
      const rows=[lines[0],lines.slice(1).join('')].filter(Boolean);
      rows.forEach((line,i)=>ctx.fillText(line,left,(desktop?182:316)+i*60,max));
      ctx.font='500 25px sans-serif';ctx.fillText(s.subcopy,left,desktop?321:439,max);
      if(desktop){
        ctx.beginPath();ctx.roundRect(center?left-190:left,390,380,68,center?34:0);ctx.fill();
        ctx.fillStyle=dark?s.primaryColor:'white';ctx.textAlign='center';
        ctx.font='bold 24px sans-serif';ctx.fillText(s.ctaPrimary,center?left:left+190,424,350);
      }
      ctx.restore();
      return;
    }
    const serif=['seitai','salon','cafe'].includes(s.presetKey);
    ctx.fillStyle='#162636';
    ctx.fillRect(0,0,w,h);
    if(img)cover(ctx,img,0,0,w,h);
    const grad=ctx.createLinearGradient(0,desktop?0:h,desktop?w:0,0);
    grad.addColorStop(0,'#05101cf2');
    grad.addColorStop(.45,'#08142299');
    grad.addColorStop(1,'#00000009');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    ctx.textAlign='left';
    const left=38;
    ctx.textBaseline='middle';
    ctx.fillStyle='#fff';
    ctx.shadowColor='#000a';ctx.shadowBlur=6;
    const lines=s.headline.split(/\n/).filter(Boolean);
    if(lines.length===1&&lines[0].length>14){
      const half=Math.ceil(lines[0].length/2);
      lines.push(lines[0].slice(half));lines[0]=lines[0].slice(0,half);
    }
    const last=h-(desktop?168:106);
    ctx.font='700 '+(desktop?61:52)+'px '+(serif?'"Yu Mincho",serif':'sans-serif');
    const rows=[lines[0],lines.slice(1).join('')].filter(Boolean);
    rows.forEach((line,i)=>ctx.fillText(line,left,last-(rows.length-1-i)*69,w-76));
    ctx.font='500 26px sans-serif';ctx.fillText(s.subcopy,left,last+62,w-76);
    if(s.areaText){
      ctx.font='600 22px sans-serif';
      const width=Math.min(w-56,ctx.measureText(s.areaText).width+36);
      ctx.fillStyle='#102330bb';ctx.fillRect(22,22,width,49);
      ctx.fillStyle='#fff';ctx.fillText(s.areaText,left,47,width-32);
    }
    if(desktop){
      ctx.shadowBlur=0;ctx.fillStyle=s.primaryColor;
      ctx.fillRect(left,h-73,380,58);
      ctx.textAlign='center';ctx.fillStyle='white';
      ctx.font='700 24px sans-serif';ctx.fillText(s.ctaPrimary,left+190,h-44,350);
    }
    ctx.restore();
  }
  function update(s,img){
    syncOptions();
    if(byId('pairView').hidden)return;
    const c=pair.getContext('2d');
    c.fillStyle=s.preset.bgOuterBottom;c.fillRect(0,0,pair.width,pair.height);
    c.fillStyle='#17232f';c.fillRect(62,119,1300,842);
    c.fillStyle='white';c.fillRect(76,133,1272,814);
    logo(c,111,151,58);
    c.fillStyle=s.primaryColor;c.font='bold 38px sans-serif';
    c.fillText(s.shopName,182,194,690);
    c.font='bold 23px sans-serif';c.fillText(s.ctaSecondary,950,187,240);
    hero(c,s,img,76,228,1272,550,true);
    c.fillStyle=s.primaryColor;c.font='bold 29px sans-serif';
    s.badges.forEach((v,i)=>c.fillText(v,135+i*345,868,310));
    c.drawImage(phone,88,s.showHeaderBand?170:64,784,s.showHeaderBand?1476:1580,1180,117,467,882);
    c.font='24px sans-serif';c.fillText('ご提案イメージ ／ 写真・内容は仮のものです',70,1040);
  }
  byId('pairToggle').onclick=()=>{
    const box=byId('pairView');box.hidden=!box.hidden;
    byId('pairToggle').setAttribute('aria-expanded',String(!box.hidden));
    refresh();
  };
  byId('pairSave').onclick=()=>{refresh();pair.toBlob(blob=>save(blob,'_PC_SP.png'))};
  panel.closest('body').addEventListener('input',()=>byId('separate').replaceChildren());
  return {hero,logo,assets,update,
    imageKey:()=>index()?defaults(index()).image:state().presetKey,
    path:()=>proposalPath(state().presetKey,index()),
    get name(){return catalog().names[index()]},
    get look(){return look},
    reset(){byId('separate').replaceChildren();revision++;assets.logo=null;assets.photo=null;choose('photo')}};
}
