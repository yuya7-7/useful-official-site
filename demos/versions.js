for(const card of document.querySelectorAll('[data-sector]')){
  const demo=card.querySelector('.visit');
  const key=Object.keys(proposalStyles).find(k=>demo.dataset.preview.startsWith(proposalStyles[k].dir+'/'));
  const model=proposalStyles[key];
  const pair=card.querySelector('.pair');
  const bar=document.createElement('div');
  bar.className='versions';
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label',demo.dataset.title+'のデザイン');
  const heading=demo.dataset.title;
  model.names.forEach((name,i)=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.textContent='ABC'[i]+' '+name;
    btn.setAttribute('aria-pressed',String(i===0));
    btn.onclick=()=>{
      for(const item of bar.children)item.setAttribute('aria-pressed',String(item===btn));
      const path=proposalPath(key,i);
      demo.dataset.preview=path;
      demo.dataset.title=heading+' / '+name;
      pair.href=demo.href=path;
      pair.style.background=i?model.themes[i-1].wash:'';
      pair.querySelectorAll('img').forEach((img,j)=>{
        img.src=model.dir+'/preview'+['','-b','-c'][i]+'-'+[1366,375][j]+'.jpg';
        img.alt=heading+' '+name+(j?' スマホ':' PC');
      });
    };
    bar.append(btn);
  });
  demo.before(bar);
}
