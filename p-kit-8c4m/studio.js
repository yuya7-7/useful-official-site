// Shared offline proposal controls. Store only the design fields, never payment links.
function createProposalStudio({presets, applyPreset, refresh, state, cover, toast, filename}) {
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

  function choose(value) {
    look=value;
    options.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.look===value)));
  }
  options.forEach(btn=>btn.onclick=()=>{choose(btn.dataset.look); refresh()});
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
  // Match the two layers of each demo's sample-logo.svg without loading files offline.
  const marks={
    seitai:[new Path2D('M4 23Q28 25 32 48Q43 31 60 32Q56 53 32 59Q6 53 4 23'),new Path2D('M23 13a9 9 0 1 0 18 0a9 9 0 1 0-18 0M35 37Q38 15 60 13Q57 27 35 37')],
    salon:[new Path2D('M32 3Q12 26 32 46Q52 26 32 3M3 35Q25 33 31 58Q9 57 3 35M61 35Q39 33 33 58Q55 57 61 35'),new Path2D('M8 15Q21 19 24 39Q8 30 8 15M56 15Q43 19 40 39Q56 30 56 15')],
    cafe:[new Path2D('M5 25H46V28H51C68 28 64 49 45 48L39 53H14Q5 46 5 25M46 34V42Q60 39 52 34ZM6 56H51L46 61H11Z'),new Path2D('M19 22C6 13 24 10 22 2C34 12 16 14 19 22M32 22C20 15 37 10 34 4C46 13 30 16 32 22')],
    gym:[new Path2D('M2 53L26 10H42L18 53ZM24 53L48 10H62L38 53Z'),new Path2D('M44 53L56 31L63 53Z')],
    home:[new Path2D('M2 29L32 4L62 29L56 36L32 16L8 36ZM12 36L21 29V51H43V29L52 36V60H12Z'),new Path2D('M26 30H38V44H26Z')],
    corp:[new Path2D('M4 18L30 4V18L17 25V41L30 48V62L4 48ZM34 62V48L47 41V25L60 18V48Z'),new Path2D('M34 4L57 16L44 23L34 18ZM22 28L34 21V35L22 42Z')],
  };
  function logo(ctx,x,y,side){
    if(!assets.logo){
      const {presetKey,primaryColor,accentColor}=state();
      const [base,accent]=marks[presetKey];
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(side/64,side/64);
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
    const classic=look==='classic',bold=look==='bold';
    const serif=classic||(!bold&&['seitai','salon','cafe'].includes(s.presetKey));
    ctx.fillStyle=bold?s.primaryColor:'#162636';
    ctx.fillRect(0,0,w,h);
    if(img)cover(ctx,img,0,0,w,h);
    const grad=ctx.createLinearGradient(0,desktop?0:h,desktop?w:0,0);
    grad.addColorStop(0,'#05101cf2');
    grad.addColorStop(.45,'#08142299');
    grad.addColorStop(1,'#00000009');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    if(bold){
      ctx.fillStyle=s.primaryColor;ctx.globalAlpha=.9;
      ctx.fillRect(0,h*.43,w,h*.57);ctx.globalAlpha=1;
      ctx.fillStyle=s.accentColor;ctx.fillRect(0,h*.43,w,8);
    }
    ctx.textAlign=classic?'center':'left';
    const left=classic?w/2:38;
    ctx.textBaseline='middle';
    ctx.fillStyle='#fff';
    ctx.shadowColor='#000a';ctx.shadowBlur=6;
    const lines=s.headline.split(/\n/).filter(Boolean);
    if(lines.length===1&&lines[0].length>14){
      const half=Math.ceil(lines[0].length/2);
      lines.push(lines[0].slice(half));lines[0]=lines[0].slice(0,half);
    }
    const last=h-(desktop?168:106);
    ctx.font=(bold?'900 ':'700 ')+(desktop?61:52)+'px '+(serif?'"Yu Mincho",serif':'sans-serif');
    const rows=[lines[0],lines.slice(1).join('')].filter(Boolean);
    rows.forEach((line,i)=>ctx.fillText(line,left,last-(rows.length-1-i)*69,w-76));
    ctx.font='500 26px sans-serif';ctx.fillText(s.subcopy,left,last+62,w-76);
    if(s.areaText){
      ctx.font='600 22px sans-serif';
      const width=Math.min(w-56,ctx.measureText(s.areaText).width+36);
      ctx.fillStyle='#102330bb';ctx.fillRect(classic?(w-width)/2:22,22,width,49);
      ctx.fillStyle='#fff';ctx.fillText(s.areaText,left,47,width-32);
    }
    if(desktop){
      ctx.shadowBlur=0;ctx.fillStyle=s.primaryColor;
      ctx.fillRect(classic?w/2-190:left,h-73,380,58);
      ctx.textAlign='center';ctx.fillStyle='white';
      ctx.font='700 24px sans-serif';ctx.fillText(s.ctaPrimary,classic?w/2:left+190,h-44,350);
    }
    ctx.restore();
  }
  function update(s,img){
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
  return {hero,logo,assets,update,get look(){return look},
    reset(){revision++;assets.logo=null;assets.photo=null;choose('photo')}};
}
