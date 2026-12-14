(function(){
  [].forEach.call(document.querySelectorAll('.acc-btn'),function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true';
      b.setAttribute('aria-expanded',open?'false':'true');
    });
  });
  var tabs=[].slice.call(document.querySelectorAll('.pil-tab'));
  function pick(t,focus){
    tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on;});
    if(focus)t.focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(t)});
    t.addEventListener('keydown',function(e){
      var d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:((e.key==='ArrowUp'||e.key==='ArrowLeft')?-1:0);
      if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],true);}
    });
  });
  if(tabs.length)pick(tabs[0]);
  var cards=[].slice.call(document.querySelectorAll('.fc-card')),fcn=document.getElementById('fc-n'),fcm=document.getElementById('fc-msg'),fcg=document.getElementById('fc-gap');
  var M=['Vink aan wat voor jouw bedrijf klopt.',
    'Weinig overlap. Dat zegt niets over de kwaliteit van het bedrijf; het zegt dat de groep er weinig aan toevoegt.',
    'Weinig overlap. Dat zegt niets over de kwaliteit van het bedrijf; het zegt dat de groep er weinig aan toevoegt.',
    'Beperkte overlap. Het blok dat leeg blijft, bepaalt of een gesprek zin heeft.',
    'Gedeeltelijke overlap. Het gesprek zit in de stellingen die niet zijn aangevinkt.',
    'Gedeeltelijke overlap. Het gesprek zit in de stellingen die niet zijn aangevinkt.',
    'Ruime overlap. Een verkennend gesprek is zinvol.',
    'Ruime overlap. Een verkennend gesprek is zinvol.',
    'Vrijwel volledige overlap. Wat overblijft, zijn praktische vragen.',
    'Volledige overlap. Leg dezelfde negen stellingen nu aan Envero voor.'];
  var G={fit:'Fit is leeg: zonder dat blok botst de samenwerking op verwachtingen, hoe goed het bedrijf ook is.',
    scale:'Scale is leeg: zonder dat blok heeft Envero weinig om op voort te bouwen.',
    synergy:'Synergy is leeg: zonder dat blok is Envero voor dit bedrijf alleen een aandeelhouder.'};
  function tally(){
    var n=0,per={fit:0,scale:0,synergy:0};
    cards.forEach(function(c){if(c.getAttribute('aria-pressed')==='true'){n++;per[c.getAttribute('data-g')]++;}});
    fcn.textContent=n;fcm.textContent=M[n];
    ['fit','scale','synergy'].forEach(function(g){var el=document.getElementById('fc-'+g);if(el)el.textContent=per[g]+'/3';});
    var empty=['fit','scale','synergy'].filter(function(g){return per[g]===0});
    fcg.textContent=(n>=3&&empty.length)?empty.map(function(g){return G[g]}).join(' '):'';
  }
  cards.forEach(function(c){c.addEventListener('click',function(){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true');tally();});});
})();
