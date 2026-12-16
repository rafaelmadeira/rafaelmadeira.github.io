const seed = [
  {id:'p1',parent:null,author:'Marina Alves',points:1240,votes:38,pins:7,date:'08/12/2026 09:10',body:'Na frase **“Não fui à prova porque estava doente”**, o “porque” pode ser trocado por “pois”. Entendi que, por isso, fica junto e sem acento.\n\nMas na pergunta **“Por que você faltou?”** ele aparece separado. A regra é só olhar se a frase pergunta ou responde?',mine:false},
  {id:'p2',parent:'p1',author:'Pedro Luís',points:6548,votes:24,pins:5,date:'08/12/2026 09:24',body:'É um bom começo. **Porque** junto introduz a explicação: “não fui à prova, pois estava doente”. **Por que** separado equivale a “por qual razão”, inclusive em pergunta indireta.',mine:false},
  {id:'p3',parent:'p2',author:'Lívia Nascimento',points:1076,votes:17,pins:3,date:'08/12/2026 09:39',body:'Então “Quero saber por que você faltou” também fica separado, mesmo sem ponto de interrogação? A pergunta está embutida na frase.',mine:false},
  {id:'p4',parent:'p3',author:'Pedro Luís',points:6548,votes:31,pins:4,date:'08/12/2026 09:53',body:'Exatamente. Dá para trocar por “por qual motivo”: “Quero saber por qual motivo você faltou”. A ausência de “?” não transforma a expressão em resposta.',mine:false},
  {id:'p5',parent:'p1',author:'Mestre Oliva',points:3302,votes:42,pins:9,date:'08/12/2026 10:06',body:'Falta o caso de **por quê** separado e com acento: usamos quando a expressão vem no fim, antes de uma pausa. Compare: “Você faltou por quê?” e “Por que você faltou?”',mine:false},
  {id:'p6',parent:'p5',author:'Tiago02',points:16380,votes:12,pins:2,date:'08/12/2026 10:20',body:'E **o porquê** com artigo é substantivo: “Não entendi o porquê da ausência”. Nesse caso, aceita plural: “os porquês”. Isso ajuda a não confundir com o “porque” explicativo.',mine:false},
  {id:'p7',parent:'p2',author:'Gustavo Lima',points:890,votes:8,pins:1,date:'08/12/2026 10:42',body:'Tenho outra dúvida: “Estudei porque queria passar” seria explicação, certo? Se eu inverter para “Por que você estudou?”, volto à pergunta sobre a razão.',mine:false},
  {id:'p8',parent:'p4',author:'Lívia Nascimento',points:1076,votes:15,pins:2,date:'08/12/2026 11:03',body:'Agora ficou claro. O teste “por qual motivo” funciona tanto na pergunta direta quanto na indireta. Eu estava usando só a pontuação para decidir.',mine:false},
  {id:'p9',parent:'p6',author:'Marina Alves',points:1240,votes:19,pins:3,date:'08/12/2026 11:21',body:'Juntando os exemplos da conversa: **por que** pergunta a razão; **porque** dá a razão; **por quê** fecha a pergunta; **o porquê** nomeia o motivo. É isso?',mine:false},
  {id:'p10',parent:'p9',author:'Mestre Oliva',points:3302,votes:27,pins:6,date:'08/12/2026 11:36',body:'É isso. Só guardaria a ressalva de que “por que” também pode equivaler a “pelo qual”: “a razão por que faltei”. No contexto da questão, o seu resumo está perfeito.',mine:false},
  {id:'p11',parent:null,author:'Renata Dias',points:412,votes:6,pins:0,date:'08/12/2026 11:48',body:'Achei essa questão muito difícil. Sabia a regra, mas na hora da prova fiquei em dúvida entre duas alternativas.',mine:false},
  {id:'p12',parent:null,author:'Caio Freitas',points:268,votes:4,pins:0,date:'08/12/2026 11:55',body:'Essa banca tá maluca com os porquês! Pelo menos essa discussão ajudou a entender onde eu errei.',mine:false},
  {id:'p13',parent:'p8',author:'Gustavo Lima',points:890,votes:7,pins:1,date:'08/12/2026 12:04',body:'Esse teste também serve para “Não sei por que a banca escolheu esse exemplo”? Posso dizer “não sei por qual motivo a banca escolheu esse exemplo”.',mine:false},
  {id:'p14',parent:'p13',author:'Lívia Nascimento',points:1076,votes:9,pins:2,date:'08/12/2026 12:12',body:'Serve sim. Ainda é uma pergunta indireta. Eu estava achando que, sem interrogação, teria de escrever “porque”.',mine:false},
  {id:'p15',parent:'p4',author:'Helena Costa',points:703,votes:5,pins:0,date:'08/12/2026 12:17',body:'A dica da substituição por “por qual motivo” resolveu minha dúvida nessa alternativa. Obrigada!',mine:false},
  {id:'p16',parent:'p14',author:'Pedro Luís',points:6548,votes:11,pins:2,date:'08/12/2026 12:20',body:'Exato. Repare que “Não sei por que...” pede o motivo, enquanto “Não sei porque...” introduziria uma explicação para não saber algo. O contexto decide.',mine:false},
  {id:'p17',parent:'p16',author:'Gustavo Lima',points:890,votes:3,pins:0,date:'08/12/2026 12:30',body:'Agora entendi a diferença no contexto. Vou reler as alternativas com essa substituição em mente.',mine:false}
];
const posts = seed.map((p,i)=>({...p,order:i}));
let nextPostId=Math.max(...posts.map(p=>Number(p.id.slice(1))))+1;
let savedMode='Encadeada';try{savedMode=localStorage.getItem('tec-forum-mode')||savedMode}catch{}
const state = {filter:'Todos os posts',sort:'Mais recentes',menu:null,follow:false,forumOpen:true,forumY:0,summaryVote:null,pinned:new Set(),reported:new Set(),votes:{},composer:null,preview:null,modal:false,page:false,selected:'p9',mode:savedMode,originals:new Set(),parentPreviews:new Set(),collapsed:new Set(),segments:[],jumpStack:[],flash:null,flashOnly:false,report:null,toast:''};
const MAX_DEPTH=3;
const filters=['Todos os posts','Apenas posts raiz','Posts não negativados','Posts mais fixados','Posts que fixei','Meus posts e respostas'];
const sorts=['Mais recentes','Mais antigos','Mais fixados','Mais pontos','Mais respostas'];
const app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const marked=s=>esc(s).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>');
const body=s=>String(s).split(/\n\n+/).map(p=>`<p>${marked(p).replace(/\n/g,'<br>')}</p>`).join('');
const get=id=>posts.find(p=>p.id===id);
const rootOf=id=>{let p=get(id);while(p?.parent)p=get(p.parent);return p?.id};
const descendants=root=>posts.filter(p=>rootOf(p.id)===root);
const countReplies=id=>posts.filter(p=>p.parent===id).length;
const currentVotes=p=>p.votes+(state.votes[p.id]||0);
const currentPins=p=>p.pins+(state.pinned.has(p.id)?1:0);
function forumPosts(){
  let list=posts.filter(p=>p.id!==state.preview?.id);
  if(state.filter==='Apenas posts raiz')list=list.filter(p=>!p.parent);
  if(state.filter==='Posts não negativados')list=list.filter(p=>currentVotes(p)>=0);
  if(state.filter==='Posts mais fixados')list=list.filter(p=>currentPins(p)>=3);
  if(state.filter==='Posts que fixei')list=list.filter(p=>state.pinned.has(p.id));
  if(state.filter==='Meus posts e respostas')list=list.filter(p=>p.mine);
  return list.sort((a,b)=>{
    if(state.sort==='Mais antigos')return a.order-b.order;
    if(state.sort==='Mais fixados')return currentPins(b)-currentPins(a)||b.order-a.order;
    if(state.sort==='Mais pontos')return currentVotes(b)-currentVotes(a)||b.order-a.order;
    if(state.sort==='Mais respostas')return countReplies(b.id)-countReplies(a.id)||b.order-a.order;
    return b.order-a.order;
  });
}
function btn(action,label,id,cls='link',extra=''){return `<button type="button" class="${cls}" data-action="${action}" ${id?`data-id="${esc(id)}"`:''} ${extra}>${label}</button>`}
function dropdown(kind,current,items){return `<span class="dropdown">${btn('menu-'+kind,esc(current),'','link')} ${state.menu===kind?`<span class="dropdown-menu" role="listbox" aria-label="${kind==='filter'?'Exibir':'Ordenar por'}">${items.map(x=>btn('set-'+kind,esc(x),'','',`data-value="${esc(x)}" role="option" aria-selected="${x===current}"`)).join('')}</span>`:''}</span>`}
function editor(place,parentId=null,initial=''){
  const editing=state.composer?.editId;
  return `<div class="composer ${place==='reply'||place==='discussion'?'reply-composer':''}" data-composer="${place}" ${parentId?`data-parent="${esc(parentId)}"`:''}>
    <div class="editor-tools" role="toolbar" aria-label="Formatação">${['↶','↷','B','I','U','≡','•','❝','🔗'].map((x,i)=>btn('format',x,'','',`data-format="${['undo','redo','bold','italic','underline','insertOrderedList','insertUnorderedList','formatBlock','createLink'][i]}" aria-label="${['Desfazer','Refazer','Negrito','Itálico','Sublinhado','Lista numerada','Lista','Citação','Link'][i]}"`)).join('')}</div>
    <div class="editor" contenteditable="true" role="textbox" aria-multiline="true" data-placeholder="Escreva aqui seu comentário">${esc(initial)}</div>
    <div class="editor-foot">Palavras: ${initial.trim()?initial.trim().split(/\s+/).length:0} &nbsp; Caracteres: ${initial.length}</div>
    <div class="composer-actions">${btn('publish',editing?'Salvar edição':'Publicar post','', 'btn btn-green')} ${btn('cancel-composer','Cancelar','', 'link muted')}</div>
  </div>`;
}
function referencedPost(p,closeAction){const parent=get(p.parent);return parent?`<div class="original"><div class="original-head">${btn('go-comment','↖ Ir para comentário',parent.id,'link',`data-from="${esc(p.id)}"`)}${btn(closeAction,'×',p.id,'close-x')}</div>${postCard(parent,'original')}</div>`:''}
function renderOriginal(p){return state.originals.has(p.id)?referencedPost(p,'original'):''}
function renderParentPreview(p){return state.parentPreviews.has(p.id)?referencedPost(p,'parent-preview'):''}
function postCard(p,context='forum',options={}){
  const isDiscussion=context==='discussion';
  const isOriginal=context==='original';
  const isPreview=context==='preview';
  const replying=!state.composer?.editId&&state.composer?.parentId===p.id&&state.composer?.place===(isDiscussion?'discussion':'reply');
  const showReplyReference=p.parent&&!isOriginal&&(!isDiscussion||state.mode==='Cronológica'||state.segments.length);
  const jumpTarget=(context==='forum'||isDiscussion)&&state.jumpStack.at(-1)?.targetId===p.id&&state.jumpStack.at(-1)?.view===context;
  const cardView=isPreview?options.previewView||'forum':context;
  const composerPlace=cardView==='discussion'?'discussion':'reply';
  const flashTarget=!isOriginal&&state.flash?.id===p.id&&state.flash?.view===cardView;
  const vote=state.votes[p.id]||0;
  const actions=[];
  if(!isOriginal){
    if(!isDiscussion&&(p.parent!==null||countReplies(p.id)>0))actions.push(btn('discussion','Ver discussão',p.id));
    if(isDiscussion&&state.mode==='Encadeada'&&p.parent&&!state.segments.length)actions.push(btn('original',state.originals.has(p.id)?'Ocultar original':'Ver original',p.id));
    if(!isPreview)actions.push(replying?btn('cancel-composer','Cancelar resposta',p.id,'link danger'):btn('reply','Responder',p.id));
    if(!isPreview)actions.push(btn('pin',state.pinned.has(p.id)?'Desafixar':'Fixar',p.id));
    if(p.mine)actions.push(btn('edit','Editar',p.id),btn('delete','Apagar',p.id));
  }
  const end=state.reported.has(p.id)?'<span class="muted">Você denunciou este comentário</span>':btn('report','Denunciar',p.id,'link danger');
  const cardId=isOriginal?'':`${isPreview?`${options.previewView||'forum'}-preview`:context==='forum'?'forum':'discussion'}-${p.id}`;
  return `<article class="post ${state.selected===p.id&&isDiscussion&&!state.flashOnly?'highlight':''} ${flashTarget?'jump-target':''} ${jumpTarget?'has-jump-pill':''}" ${cardId?`id="${esc(cardId)}"`:''} data-post="${esc(p.id)}">
    <div class="post-head"><div class="vote">${btn('vote-up','⌃',p.id,`link ${vote===1?'active':''}`,`aria-label="Votar positivamente em ${esc(p.author)}"`)}<span>${currentVotes(p)}</span>${btn('vote-down','⌄',p.id,`link ${vote===-1?'active':''}`,`aria-label="Votar negativamente em ${esc(p.author)}"`)}</div><span class="avatar" aria-hidden="true"></span><div><div class="author">${p.mine?'<span class="own-check" aria-hidden="true">☑</span> ':''}${esc(p.author)} ${state.pinned.has(p.id)?'<span class="pin-badge">Fixado por você</span>':''}</div><div class="points">+${p.points} pontos</div></div><div class="date">${esc(p.date)}<br><button class="link" type="button">silenciar</button> · <button class="link" type="button">bloquear</button></div></div>
    ${showReplyReference?`<div class="reply-note"><span class="reply-arrow" aria-hidden="true">↳</span>${btn('parent-preview',`Em resposta a <strong>${esc(get(p.parent)?.author||'comentário')}</strong><span class="chevron ${state.parentPreviews.has(p.id)?'expanded':''}" aria-hidden="true">⌄</span>`,p.id,'link',`aria-expanded="${state.parentPreviews.has(p.id)}"`)}</div>`:''}
    ${showReplyReference?renderParentPreview(p):''}
    <div class="post-content">${body(p.body)}</div>
    ${isDiscussion&&state.mode==='Encadeada'&&!state.segments.length?renderOriginal(p):''}
    ${options.continue?`<div class="continuation-link">${btn('continue','Ver a continuação desta conversa →',p.id)}</div>`:''}
    <div class="post-actions"><div class="action-list">${actions.map((x,i)=>i?`<span class="dot">·</span>${x}`:x).join('')}</div>${end}</div>
    ${jumpTarget?`<div class="jump-pill" role="group" aria-label="Retorno ao comentário anterior">${btn('jump-back','Voltar','','jump-pill-back')}${btn('jump-dismiss','×','','jump-pill-close','aria-label="Fechar botão de voltar"')}</div>`:''}
    ${!isOriginal&&(!isPreview||state.composer?.editId===p.id)&&(state.composer?.editId===p.id||state.composer?.parentId===p.id)&&state.composer.place===composerPlace?editor(state.composer.place,p.id,state.composer.draft):''}
    ${state.preview?.parentId===p.id&&state.preview.visible&&state.preview.where===(isDiscussion?'discussion':'forum')&&(context==='forum'||isDiscussion)?preview(isDiscussion?'discussion':'forum'):''}
  </article>`;
}
function preview(view='forum'){const p=get(state.preview?.id);if(!p)return '';return `<div class="inline-preview"><div class="preview-banner"><span class="success-check" aria-hidden="true">✓</span><strong>Post publicado com sucesso.</strong>${btn('go-forum','Ver no fórum →',p.id)}<span class="spacer"></span>${btn('hide-preview','Ocultar visualização',p.id)}</div>${postCard(p,'preview',{previewView:view})}</div>`}
function summary(){return `<section class="summary" aria-label="Resumo da discussão"><div class="summary-head"><span class="star">✦</span> Resumo criado por IA</div><h2>A discussão principal esclarece os quatro usos dos porquês com exemplos da questão.</h2><ul><li><strong>Marina</strong> pergunta por que “porque” explica a ausência, enquanto “por que” aparece na pergunta.</li><li><strong>Pedro e Lívia</strong> mostram que “por que” também vale em perguntas indiretas: “Quero saber por que você faltou”.</li><li><strong>Mestre Oliva e Tiago</strong> distinguem “por quê” no fim da frase e “o porquê” como substantivo.</li><li>O teste prático da conversa é trocar por <strong>“por qual motivo”</strong> ou <strong>“pois”</strong>.</li><li>Em posts separados, <strong>Renata e Caio</strong> comentam a dificuldade da questão e da banca.</li></ul><div class="summary-feedback">${state.summaryVote?'<span>Avaliação registrada.</span>':`Este resumo foi útil? ${btn('summary-yes','Sim')} ${btn('summary-no','Não')}`}</div></section>`}
function forum(){
  const rootPreview=state.preview?.visible&&state.preview.parentId===null&&state.preview.where==='forum';
  return `<section class="forum" aria-label="Fórum de discussão"><div class="forum-bar"><div class="forum-title"><span class="bubble-icon">☁</span> Fórum de discussão ${btn('add-top','Adicionar post','', 'btn btn-small')}</div><div class="right-tools">Visualizar: ▤ ${btn('scroll-top','Acima')} ${btn('toggle-forum',state.forumOpen?'× Fechar':'Abrir','','link tiny upper')}</div></div>${state.forumOpen?`${state.composer?.place==='top'?`<div class="forum-inner">${editor('top',null,state.composer.draft)}</div>`:''}${rootPreview&&state.preview.place==='top'?`<div class="forum-inner">${preview()}</div>`:''}${summary()}<div class="forum-inner"><div class="filter-bar"><div>${btn('follow',state.follow?'Você acompanha esta questão':'Acompanhe essa questão')} para saber de novos posts</div><div class="filter-actions"><div class="filter-group">Exibir: ${dropdown('filter',state.filter,filters)}</div><div class="filter-group">Ordenar por: ${dropdown('sort',state.sort,sorts)}</div></div></div>${forumPosts().length?forumPosts().map(p=>postCard(p)).join(''):'<div class="empty">Nenhum post nesta visualização.</div>'}${rootPreview&&state.preview.place==='bottom'?preview():''}${state.composer?.place==='bottom'?editor('bottom',null,state.composer.draft):''}<div class="bottom-add">${btn('add-bottom','Adicionar post','', 'btn btn-small')}</div></div>`:''}</section>`;
}
function threadItems(root){
  if(state.mode==='Cronológica'&&!state.segments.length)return descendants(root).filter(p=>p.id!==state.preview?.id).sort((a,b)=>a.order-b.order).map(p=>postCard(p,'discussion')).join('');
  function branch(p,depth){
    const kids=posts.filter(x=>x.parent===p.id&&x.id!==state.preview?.id).sort((a,b)=>a.order-b.order);
    const cutoff=depth>=MAX_DEPTH&&kids.length>0;
    const card=postCard(p,'discussion',{continue:cutoff});
    if(cutoff||!kids.length)return card;
    if(state.collapsed.has(p.id))return card;
    return `${card}<div class="tree-branch">${kids.map(child=>branch(child,depth+1)).join('')}</div>`;
  }
  const segmentParent=state.segments.at(-1)?.id;
  if(segmentParent)return `<div class="segment-list">${posts.filter(p=>p.parent===segmentParent).sort((a,b)=>a.order-b.order).map(p=>branch(p,0)).join('')}</div>`;
  return branch(get(root),0);
}
function discussionContent(){const root=rootOf(state.selected)||'p1';const continuation=state.segments.length>0;const rootPreview=state.preview?.visible&&state.preview.parentId===null&&state.preview.where==='discussion';return `<div class="discussion-head ${continuation?'continuation-head':''}">${continuation?`<span class="muted">Você está vendo a continuação de uma conversa.</span> ${btn('back-segment','Voltar para a discussão')}<span class="spacer"></span>`:`${btn('close-discussion','‹ Voltar para o fórum')} <span class="spacer"></span><span class="muted">Visualização:</span><label><span class="sr-only">Modo de visualização</span><select id="mode"><option ${state.mode==='Encadeada'?'selected':''}>Encadeada</option><option ${state.mode==='Cronológica'?'selected':''}>Cronológica</option></select></label>${btn(state.page?'to-modal':'to-page',state.page?'Abrir em modal':'Abrir em página','','link tiny')}`}${btn('close-discussion','×','','close-x')}</div><div class="discussion-scroll">${threadItems(root)}${rootPreview?preview('discussion'):''}${state.composer?.place==='discussion-post'?editor('discussion-post',null,state.composer.draft):''}</div><div class="discussion-footer">${btn('add-discussion','Adicionar post','', 'btn btn-small')}</div>`}
function reportDialog(){return `<div class="overlay report-overlay" data-overlay="report"><section class="report-dialog" role="dialog" aria-modal="true" aria-labelledby="report-title"><h2 id="report-title">Denunciar comentário</h2>${state.report.step==='done'?`<div class="report-body"><p>Sua denúncia foi recebida.</p></div><div class="report-foot">${btn('report-ok','OK','','send')}</div>`:`<div class="report-body"><p>Assinale o motivo da denúncia</p>${['Spam','Discurso de ódio','Ameaça de violência','Conteúdo ilegal','Assédio moral, bullying'].map(x=>`<label><input type="radio" name="reason" value="${esc(x)}" ${state.report.reason===x?'checked':''}> ${esc(x)}</label>`).join('')}</div><div class="report-foot">${btn('send-report','Enviar','','send')} ${btn('cancel-report','Cancelar','','')}</div>`}</section></div>`}
function render(){
  const sy=window.scrollY,ms=document.querySelector('.discussion-scroll')?.scrollTop||0;
  app.innerHTML=`<div class="shell"><div class="header-wrap"><img class="tec-header" src="header.png" alt="Tec Concursos — questão de Língua Portuguesa"></div>${state.page?`<div class="page-tint"><div class="discussion-page">${discussionContent()}</div></div>`:forum()}</div>${state.modal?`<div class="overlay" data-overlay="discussion"><section class="discussion-modal" role="dialog" aria-modal="true" aria-label="Discussão da questão">${discussionContent()}</section></div>`:''}${state.report?reportDialog():''}${state.toast?`<div class="toast" role="status">${esc(state.toast)}</div>`:''}`;
  document.body.style.overflow=state.modal||state.report?'hidden':'';
  window.scrollTo(0,sy);
  const scroll=document.querySelector('.discussion-modal .discussion-scroll');if(scroll)scroll.scrollTop=ms;
}
function focusEditor(){requestAnimationFrame(()=>{const e=document.querySelector('.editor');e?.focus();e?.scrollIntoView({block:'center',behavior:'smooth'})})}
function notify(message){state.toast=message;render();clearTimeout(notify.timer);notify.timer=setTimeout(()=>{state.toast='';render()},2600)}
function segmentTrail(id){const path=[];for(let p=get(id);p;p=get(p.parent))path.unshift(p.id);const segments=[];for(let i=MAX_DEPTH;i<path.length-1;i+=MAX_DEPTH+1)segments.push({id:path[i],scrollTop:0});return segments}
function revealAncestors(id){for(let parent=get(id)?.parent;parent;parent=get(parent)?.parent)state.collapsed.delete(parent)}
function scrollToDiscussionPost(id){requestAnimationFrame(()=>document.getElementById('discussion-'+id)?.scrollIntoView({block:'center'}))}
function scrollToPost(id,view){requestAnimationFrame(()=>(document.getElementById(`${view}-${id}`)||document.getElementById(`${view}-preview-${id}`))?.scrollIntoView({block:'center'}))}
function jumpToComment(id,fromId){
  if(!get(id)||!get(fromId))return;
  const view=state.modal||state.page?'discussion':'forum';
  state.flash={id,view};state.flashOnly=true;
  state.jumpStack.push({fromId,targetId:id,view,modal:state.modal,page:state.page,selected:state.selected,segments:state.segments.map(s=>({...s})),filter:state.filter,sort:state.sort});
  if(view==='discussion'){state.selected=id;state.segments=state.mode==='Encadeada'?segmentTrail(id):[];revealAncestors(id)}
  else state.filter='Todos os posts';
  render();scrollToPost(id,view);
}
function jumpBack(){
  const previous=state.jumpStack.pop();if(!previous)return;
  state.modal=previous.modal;state.page=previous.page;state.selected=previous.selected;state.segments=previous.segments;state.filter=previous.filter;state.sort=previous.sort;
  state.flash={id:previous.fromId,view:previous.view};
  render();scrollToPost(previous.fromId,previous.view);
}
function clearJumps(){state.jumpStack=[];state.flash=null}
function openDiscussion(id,page=false){state.forumY=window.scrollY;state.selected=id;state.page=page;state.modal=!page;state.segments=state.mode==='Encadeada'?segmentTrail(id):[];if(state.preview?.where==='forum')state.preview=null;clearJumps();state.flashOnly=false;state.originals.clear();state.menu=null;revealAncestors(id);render();scrollToDiscussionPost(id)}
function closeDiscussion(){state.modal=false;state.page=false;state.segments=[];if(state.preview?.where==='discussion')state.preview=null;clearJumps();state.flashOnly=false;render();window.scrollTo(0,state.forumY)}
function openComposer(place,parentId=null,editId=null){state.composer={place,parentId,editId,draft:editId?get(editId).body:''};render();focusEditor()}
function publish(){
  const raw=document.querySelector('.editor')?.innerText?.trim()||state.composer?.draft?.trim();
  if(!raw){notify('Escreva um comentário antes de publicar.');focusEditor();return}
  const c=state.composer;
  if(c.editId){get(c.editId).body=raw;state.composer=null;notify('Comentário atualizado.');return}
  const p={id:'p'+nextPostId++,parent:c.parentId||null,author:'TecConcursos (Você)',points:49449,votes:0,pins:0,date:new Date().toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}),body:raw,mine:true,order:Math.max(...posts.map(p=>p.order))+1};
  posts.push(p);state.votes[p.id]=1;
  state.preview={id:p.id,parentId:p.parent,where:c.place.startsWith('discussion')?'discussion':'forum',place:c.place,visible:true};
  state.composer=null;render();
  const scope=state.modal?'.discussion-modal':state.page?'.discussion-page':'.forum';
  requestAnimationFrame(()=>document.querySelector(`${scope} .inline-preview`)?.scrollIntoView({block:'center',behavior:'smooth'}));
}
app.addEventListener('input',e=>{if(e.target.classList.contains('editor')){if(state.composer)state.composer.draft=e.target.innerText;const s=e.target.innerText||'';e.target.parentElement.querySelector('.editor-foot').textContent=`Palavras: ${s.trim()?s.trim().split(/\s+/).length:0}   Caracteres: ${s.length}`}});
app.addEventListener('change',e=>{if(e.target.id==='mode'){state.mode=e.target.value;state.segments=[];clearJumps();try{localStorage.setItem('tec-forum-mode',state.mode)}catch{}render()}if(e.target.name==='reason')state.report.reason=e.target.value});
app.addEventListener('mousedown',e=>{if(e.target.closest('[data-action="format"]'))e.preventDefault()});
app.addEventListener('animationend',e=>{if(e.animationName!=='commentFlash'||!e.target.classList.contains('jump-target'))return;e.target.classList.remove('jump-target');if(state.flash?.id===e.target.dataset.post)state.flash=null});
app.addEventListener('click',e=>{
  if(e.target.matches('[data-overlay="discussion"]')){closeDiscussion();return}
  if(e.target.matches('[data-overlay="report"]')){state.report=null;render();return}
  const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action,id=el.dataset.id;
  if(action.startsWith('menu-')){state.menu=state.menu===action.slice(5)?null:action.slice(5);render();return}
  if(action.startsWith('set-')){state[action.slice(4)]=el.dataset.value;state.menu=null;clearJumps();render();return}
  if(action==='add-top'){state.modal=false;state.page=false;clearJumps();openComposer('top');return}
  if(action==='add-bottom'){openComposer('bottom');return}
  if(action==='add-discussion'){openComposer('discussion-post');return}
  if(action==='reply'){openComposer(state.modal||state.page?'discussion':'reply',id);return}
  if(action==='cancel-composer'){state.composer=null;render();return}
  if(action==='publish'){publish();return}
  if(action==='discussion'){openDiscussion(id);return}
  if(action==='close-discussion'){closeDiscussion();return}
  if(action==='to-page'){state.modal=false;state.page=true;clearJumps();render();window.scrollTo(0,0);return}
  if(action==='to-modal'){state.page=false;state.modal=true;clearJumps();render();window.scrollTo(0,state.forumY);return}
  if(action==='original'){state.originals.has(id)?state.originals.delete(id):state.originals.add(id);render();return}
  if(action==='parent-preview'){state.parentPreviews.has(id)?state.parentPreviews.delete(id):state.parentPreviews.add(id);render();return}
  if(action==='go-comment'){jumpToComment(id,el.dataset.from);return}
  if(action==='jump-back'){jumpBack();return}
  if(action==='jump-dismiss'){clearJumps();render();return}
  if(action==='continue'){const scrollTop=state.page?window.scrollY:document.querySelector('.discussion-modal .discussion-scroll')?.scrollTop||0;clearJumps();state.segments.push({id,scrollTop});render();if(state.page)window.scrollTo(0,0);else{const sc=document.querySelector('.discussion-modal .discussion-scroll');if(sc)sc.scrollTop=0}return}
  if(action==='back-segment'){const previous=state.segments.pop();clearJumps();render();if(state.page)window.scrollTo(0,previous?.scrollTop||0);else{const sc=document.querySelector('.discussion-modal .discussion-scroll');if(sc)sc.scrollTop=previous?.scrollTop||0}return}
  if(action==='expand'||action==='collapse'){action==='expand'?state.collapsed.delete(id):state.collapsed.add(id);render();return}
  if(action==='vote-up'||action==='vote-down'){const n=action==='vote-up'?1:-1;state.votes[id]=state.votes[id]===n?0:n;render();return}
  if(action==='pin'){state.pinned.has(id)?state.pinned.delete(id):state.pinned.add(id);render();return}
  if(action==='report'){state.report={id,reason:'',step:'choose'};render();return}
  if(action==='cancel-report'||action==='report-ok'){state.report=null;render();return}
  if(action==='send-report'){if(!state.report.reason){notify('Selecione o motivo da denúncia.');return}state.reported.add(state.report.id);state.report.step='done';render();return}
  if(action==='summary-yes'||action==='summary-no'){state.summaryVote=action;render();return}
  if(action==='follow'){state.follow=!state.follow;render();return}
  if(action==='toggle-forum'){state.forumOpen=!state.forumOpen;clearJumps();render();return}
  if(action==='scroll-top'){window.scrollTo({top:0,behavior:'smooth'});return}
  if(action==='hide-preview'){state.preview=null;clearJumps();render();return}
  if(action==='go-forum'){state.preview=null;state.modal=false;state.page=false;state.filter='Todos os posts';clearJumps();render();requestAnimationFrame(()=>document.getElementById('forum-'+id)?.scrollIntoView({block:'center',behavior:'smooth'}));return}
  if(action==='edit'){openComposer(state.modal||state.page?'discussion':'reply',get(id).parent,id);return}
  if(action==='delete'){if(confirm('Apagar este post do protótipo?')){const children=descendants(id).filter(p=>p.id!==id);if(children.length){notify('Este post tem respostas e não pode ser apagado.');return}clearJumps();if(state.preview?.id===id)state.preview=null;if(state.composer?.editId===id)state.composer=null;posts.splice(posts.findIndex(p=>p.id===id),1);render()}return}
  if(action==='format'){const editor=document.querySelector('.editor');editor?.focus();const type=el.dataset.format;if(type==='createLink'){const url=prompt('URL do link');if(url)document.execCommand(type,false,url)}else document.execCommand(type,false,type==='formatBlock'?'blockquote':null);return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(state.report){state.report=null;render()}else if(state.modal)closeDiscussion();else if(state.menu){state.menu=null;render()}}});
console.assert(posts.every(p=>!p.parent||get(p.parent)?.order<p.order),'Cada resposta precisa de um comentário anterior');
console.assert(descendants('p1').length===15&&posts.filter(p=>!p.parent).length===3,'O fórum inicial deve conter uma conversa e dois posts raiz independentes');
render();
