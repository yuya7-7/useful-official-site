(()=>{
  const key=document.currentScript.dataset.industry;
  const index=['a','b','c'].indexOf(new URLSearchParams(location.search).get('design'));
  if(index<1)return;
  const model=proposalStyles[key];
  const t=model.themes[index-1];
  document.title=model.names[index]+' | '+document.title;
  const body=document.body;
  body.classList.add('styled',index===1?'editorial':'expressive',key);
  for(const [prop,value] of Object.entries({ink:t.primaryColor,trim:t.accentColor,paper:t.wash})){
    body.style.setProperty('--v-'+prop,value);
  }
  const block=document.querySelector('.showcase');
  block.style.setProperty('--brand',t.primaryColor);
  const caption=block.querySelector('.caption');
  const picture=block.querySelector('.cover img');
  picture.src='../'+t.image+'.webp';
  picture.alt='';
  caption.querySelector('h1').textContent=t.headline;
  caption.querySelector('p').textContent=t.subcopy;
  const label=document.createElement('b');
  label.textContent=t.label;
  caption.prepend(label);
  const mark=document.querySelector('.sample-mark');
  const layers=proposalMark(key,index);
  mark.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+
    (index===2?'<circle cx="32" cy="32" r="32" fill="'+t.wash+'"/><g transform="translate(7 7) scale(.78)">':'<g>')+
    layers.map((d,i)=>'<path fill-rule="evenodd" fill="'+(i?t.accentColor:t.primaryColor)+'" d="'+d+'"/>').join('')+'</g></svg>');
  if(index===2){
    const highlights=block.querySelector('.highlights');
    block.append(highlights);
  }
})();
