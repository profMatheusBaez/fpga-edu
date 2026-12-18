// Illustrated teaching layer for ages 11–14.
const originalLesson=lesson, originalSimulator=simulator;
const visualRules={
 on:{name:'Sinal direto',rule:'O LED recebe o mesmo valor da entrada.',example:'Imagine um interruptor ligado a uma lâmpada. Ligado representa 1. Desligado representa 0.',values:[[0,0],[1,1]],calc:(a,b)=>a,one:true},
 not:{name:'Porta NOT',rule:'A saída é o contrário da entrada.',example:'Imagine uma regra que sempre troca ligado por desligado e desligado por ligado.',values:[[0,1],[1,0]],calc:(a,b)=>1-a,one:true},
 and:{name:'Porta AND',rule:'O LED acende somente quando A e B valem 1.',example:'Para abrir uma porta, duas pessoas precisam apertar seus botões ao mesmo tempo.',values:[[0,0,0],[0,1,0],[1,0,0],[1,1,1]],calc:(a,b)=>a&b},
 or:{name:'Porta OR',rule:'O LED acende quando A ou B vale 1, inclusive quando ambos valem 1.',example:'Uma campainha toca se alguém apertar qualquer um dos dois botões.',values:[[0,0,0],[0,1,1],[1,0,1],[1,1,1]],calc:(a,b)=>a|b},
 xor:{name:'Porta XOR',rule:'O LED acende quando exatamente uma entrada vale 1.',example:'Imagine duas pessoas votando. A luz acende se apenas uma votar sim.',values:[[0,0,0],[0,1,1],[1,0,1],[1,1,0]],calc:(a,b)=>a^b}
};
function gatePicture(k,a,b,y){
 const high='#18b892',low='#77899e',line=v=>v?high:low;
 const one=visualRules[k].one, mid=one?100:100;
 const shape=k==='and'?'<path d="M240 53 H292 A47 47 0 0 1 292 147 H240 Z"/>':
 k==='or'||k==='xor'?'<path d="M239 53 Q300 48 350 100 Q300 152 239 147 Q266 100 239 53 Z"/>'+(k==='xor'?'<path d="M229 53 Q255 100 229 147" fill="none"/>':''):
 k==='not'?'<path d="M248 53 L335 100 L248 147 Z"/><circle cx="344" cy="100" r="8"/>':
 '<rect x="245" y="68" width="95" height="64" rx="12"/>';
 const wire=(x1,y1,x2,y2,v)=>'<path d="M'+x1+' '+y1+' H'+x2+'" fill="none" stroke="'+line(v)+'" stroke-width="5" stroke-linecap="round"/>';
 const node=(x,y,v,label)=>'<circle cx="'+x+'" cy="'+y+'" r="11" fill="'+line(v)+'"/><text x="'+(x-19)+'" y="'+(y+5)+'" text-anchor="end" class="v-label">'+label+'</text>';
 return '<svg class="gatepic" viewBox="0 0 530 200" role="img" aria-label="Circuito virtual com saída '+y+'">'+
 '<text x="18" y="22" class="v-caption">ENTRADAS</text><text x="245" y="22" class="v-caption">REGRA</text><text x="405" y="22" class="v-caption">SAÍDA</text>'+
 (one?wire(85,100,248,100,a)+node(85,100,a,'A '+a):wire(85,76,248,76,a)+wire(85,124,248,124,b)+node(85,76,a,'A '+a)+node(85,124,b,'B '+b))+
 '<g fill="var(--panel2)" stroke="var(--text)" stroke-width="2.5" stroke-linejoin="round">'+shape+'</g>'+
 '<text x="286" y="'+(k==='not'?105:106)+'" text-anchor="middle" class="v-gate">'+({on:'FIO',not:'NOT',and:'AND',or:'OR',xor:'XOR'}[k])+'</text>'+
 wire(k==='not'?352:350,100,425,100,y)+
 '<circle cx="452" cy="100" r="26" fill="'+(y?'#ffcb55':'#46576d')+'" stroke="'+(y?'#e9a72c':'#77899e')+'" stroke-width="3"/>'+
 (y?'<g stroke="#e9a72c" stroke-width="3" stroke-linecap="round"><path d="M452 63v-9 M452 137v9 M489 100h10 M480 72l7 -7 M480 128l7 7 M424 72l-7 -7 M424 128l-7 7"/></g>':'')+
 '<text x="452" y="105" text-anchor="middle" font-size="16" font-weight="800" fill="'+(y?'#3b2b00':'#e8f0fa')+'">'+y+'</text>'+
 '<text x="452" y="176" text-anchor="middle" class="v-label">'+(y?'Aceso':'Apagado')+'</text></svg>';
}
function visualSimulator(){
 const el=document.getElementById('simulator');if(!el)return;
 let k=selected.l[5],r=visualRules[k];if(!r){visualActivity(k,el);return}
 let a=sim.a,b=sim.b,y=r.calc(a,b);
 let stateText=k==='on'?'A vale '+a+'. O LED recebe '+y+'.':k==='not'?'A vale '+a+'. A porta troca esse valor para '+y+'.':k==='and'?(a&&b?'As duas entradas valem 1. O LED acende.':'Pelo menos uma entrada vale 0. O LED fica apagado.'):k==='or'?(a||b?'Pelo menos uma entrada vale 1. O LED acende.':'As duas entradas valem 0. O LED fica apagado.'):(a!==b?'As entradas são diferentes. O LED acende.':'As entradas são iguais. O LED fica apagado.');
 let rows=r.values.map(v=>{let current=r.one?v[0]===a:v[0]===a&&v[1]===b;return '<tr class="'+(current?'current':'')+'"><td>'+v[0]+'</td>'+(r.one?'':'<td>'+v[1]+'</td>')+'<td>'+v[v.length-1]+'</td><td><button class="tabletest" data-visual-state="'+v[0]+','+(r.one?0:v[1])+'">Testar</button></td></tr>'}).join('');
 el.innerHTML='<div class="visual-board">'+gatePicture(k,a,b,y)+'<div class="visual-controls"><button class="switchbtn '+(a?'high':'')+'" data-sim="a" aria-label="Alternar entrada A">Entrada A <b>'+a+'</b></button>'+(r.one?'':'<button class="switchbtn '+(b?'high':'')+'" data-sim="b" aria-label="Alternar entrada B">Entrada B <b>'+b+'</b></button>')+'<span class="outputtag">Saída <b>'+y+'</b></span></div><p class="stateexplain" aria-live="polite">'+stateText+'</p></div>'+
 '<div class="truthwrap"><div><h3>Tabela de verdade</h3><p class="muted">Cada linha mostra uma combinação. Clique em Testar para vê-la no desenho.</p></div><table class="truth"><thead><tr><th>A</th>'+(r.one?'':'<th>B</th>')+'<th>Saída</th><th>Experimente</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
simulator=visualSimulator;
lesson=function(){
 let original=originalLesson();
 if(selected.mi!==0){
  let guides=['','O circuito é descrito por texto. Cada comando liga sinais ou guarda um valor.','Imagine um relógio que dá passos. O contador guarda quantos passos aconteceram.','Imagine uma fila de caixas. O circuito lembra em qual caixa está.','Imagine uma luz que pisca tão rápido que parece variar de brilho.','Imagine enviar uma palavra letra por letra. Os bits viajam em sequência.','Imagine uma gaveta para cada endereço. Cada gaveta guarda bits.','Junte entrada, regra e saída. Teste uma parte de cada vez.'];
  let guide=guides[selected.mi]||'Observe a entrada e descubra como a saída muda.';
  return original.replace('<section class="panel"><div class="eyebrow">Experimente','<section class="learning-note"><div class="eyebrow">Entenda primeiro</div><p>'+esc(guide)+'</p><div class="learning-flow"><span>Entrada</span><i>→</i><span>Regra ou estado</span><i>→</i><span>Saída</span></div><p class="muted">Use a bancada virtual abaixo para explorar uma representação simplificada.</p></section><section class="panel"><div class="eyebrow">Experimente').replace('<section class="panel"><div class="sectionhead">','<details class="panel"><summary>Para explorar depois · Código Verilog</summary><div class="sectionhead">').replace('</section><section class="panel quiz">','</details><section class="panel quiz">');
 }
 let {m,mi,li,l,id}=selected,k=l[5],r=visualRules[k],source=drafts[id]??codeFor(k);
 let intro='<section class="learning-note"><div class="eyebrow">Comece pelo desenho</div><h2>O que é uma porta lógica?</h2><p>É uma pequena regra de um circuito digital. Ela recebe um ou mais valores, aplica uma regra e produz uma saída.</p><div class="learning-flow"><span><b>1</b> Entrada</span><i>→</i><span><b>2</b> Regra</span><i>→</i><span><b>3</b> Saída</span></div><div class="bitlegend"><span><i class="bit zero">0</i> nível baixo</span><span><i class="bit one">1</i> nível alto</span></div><p class="muted">Neste desenho, 1 acende o LED e 0 apaga. Um bit é uma unidade de informação que pode valer 0 ou 1.</p></section>';
 return '<div class="lessonlayout"><aside class="panel lessonlist"><div class="eyebrow">Módulo 1</div>'+m[4].map((x,i)=>'<button class="'+(i===li?'active':'')+'" data-lesson="0-'+i+'">'+(done.has('0-'+i)?'✓ ':'')+(i+1)+'. '+esc(x[0])+'</button>').join('')+'<button data-page="curso">Todos os módulos</button></aside><section class="lessonbody"><div class="pagehead"><div class="eyebrow">Módulo 1 · Missão '+(li+1)+'</div><h1>'+esc(l[0])+'</h1><p class="muted">Aprenda observando, clicando e explicando o resultado.</p></div>'+intro+
 '<section class="panel"><div class="eyebrow">Exemplo do dia a dia</div><h2>'+esc(r.name)+'</h2><p>'+esc(r.example)+'</p><p><b>A regra</b> · '+esc(r.rule)+'</p></section>'+
 '<section class="panel"><div class="eyebrow">Simulador interativo</div><h2>Altere as entradas</h2><p class="muted">Clique nas entradas. Observe a cor dos fios e o LED.</p><div id="simulator"></div></section>'+
 '<section class="panel quiz"><div class="eyebrow">Confira o que aprendeu</div><h3>'+esc(l[2])+'</h3>'+l[3].map((a,i)=>'<button data-answer="'+i+'">'+esc(a)+'</button>').join('')+'<div id="feedback"></div></section>'+
 '<details class="panel"><summary>Para explorar depois · Código Verilog</summary><p class="muted">Esta é a descrição do exemplo em Verilog. A bancada visual funciona independentemente do editor.</p><textarea class="editor" id="editor" spellcheck="false" aria-label="Código Verilog">'+esc(source)+'</textarea><div class="actions"><button id="restore">Restaurar exemplo</button><button id="checkcode">Verificar estrutura</button><button id="export" class="primary">Exportar projeto ZIP</button></div><div id="codeinfo" class="notice" hidden></div></details></section></div>';
};
function visualActivity(k,el){
 if(['clock','counter','blink','sync','fsm','button'].includes(k)){
  if(k==='button'||k==='sync'){
   el.innerHTML='<div class="visual-board"><div class="learning-flow"><span>Botão '+(sim.a?'pressionado':'solto')+'</span><i>→</i><span>'+(k==='sync'?'2 registros':'Entrada')+'</span><i>→</i><span>LED '+(sim.a?'aceso':'apagado')+'</span></div><div class="visual-controls"><button class="switchbtn" data-sim="a">Alternar botão</button></div><p class="stateexplain">O botão envia um valor ao circuito. O desenho mostra o resultado após a leitura.</p></div>';return;
  }
  let n=sim.n, state=k==='fsm'?['Verde','Amarelo','Vermelho'][n%3]:k==='blink'?(n%2?'Aceso':'Apagado'):(n%16).toString(2).padStart(4,'0');
  let ticks=Array.from({length:8},(_,i)=>'<rect x="'+(18+i*60)+'" y="36" width="49" height="42" rx="8" fill="'+(i===n%8?'#159879':'var(--panel2)')+'" stroke="var(--line)"/><text x="'+(42+i*60)+'" y="62" text-anchor="middle" fill="'+(i===n%8?'white':'var(--text)')+'" font-size="16">'+i+'</text>').join('');
  el.innerHTML='<div class="visual-board"><svg class="gatepic" viewBox="0 0 500 100" role="img" aria-label="Passos do clock"><text x="18" y="22" class="v-caption">PASSOS DO CLOCK</text>'+ticks+'</svg><div class="visual-controls"><button data-sim="step" class="primary">Dar um passo</button><button data-sim="reset">Recomeçar</button><span class="outputtag">Estado <b style="width:auto;padding:0 8px">'+state+'</b></span></div><p class="stateexplain">Cada passo avança o exemplo uma vez. No blink real, muitos ciclos de clock passam entre piscadas.</p></div>';return;
 }
 if(k==='pwm'){
  let d=sim.duty, x=20+4.6*d;
  el.innerHTML='<div class="visual-board"><svg class="gatepic" viewBox="0 0 500 110" role="img" aria-label="Sinal alto durante '+d+' por cento do período"><text x="20" y="18" class="v-caption">UM PERÍODO DO SINAL</text><path d="M20 78 V34 H'+x+' V78 H480" fill="none" stroke="#18b892" stroke-width="5" stroke-linejoin="round"/><text x="20" y="101" class="v-label">Início</text><text x="480" y="101" text-anchor="end" class="v-label">Fim</text></svg><label>Tempo ligado <b id="dutylabel">'+d+'%</b><input id="duty" type="range" min="0" max="100" value="'+d+'"></label><p class="stateexplain">Quanto maior o tempo ligado, maior o brilho médio.</p></div>';return;
 }
 originalSimulator();
}
function updateDutyVisual(){
 let el=document.getElementById('dutylabel');if(!el)return;
 el.textContent=sim.duty+'%';let path=document.querySelector('.visual-board svg path');
 if(path)path.setAttribute('d','M20 78 V34 H'+(20+4.6*sim.duty)+' V78 H480');
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-visual-state]');if(!b)return;
 let v=b.dataset.visualState.split(',').map(Number);sim.a=v[0];sim.b=v[1];simulator();
 let next=document.querySelector('[data-visual-state="'+b.dataset.visualState+'"]');if(next)next.focus();
});
render();

