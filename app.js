const characters=[
{name:'Auren',role:'Mago',slug:'mago',origin:'Creció en una torre de vigía, entre cartas celestes y bastones heredados. Estudia cada hechizo como si fuera un rompecabezas que hay que resolver de memoria.'},
{name:'Vespera',role:'Maga',slug:'maga',origin:'Creció entre bibliotecas y torres antiguas, aprendiendo a leer lo que otros pasan por alto. Su magia es precisa, paciente y difícil de anticipar.'},
{name:'Bram',role:'Guerrero',slug:'guerrero',origin:'Entrenado desde joven en la guardia de su ciudad, Bram convirtió el esfuerzo en impulso. Entra primero, golpea fuerte y marca el ritmo de la batalla.'},
{name:'Selene',role:'Guerrera',slug:'guerrera',origin:'Escuchó de niña relatos de batallas antiguas y juró responder por quienes ya no podían. Su escudo es una promesa, y nunca lo baja ante un aliado en peligro.'},
{name:'Corin',role:'Arquero',slug:'arquero',origin:'Aprendió a cazar siguiendo huellas, viento y sonidos lejanos. Sus flechas encuentran el camino incluso cuando el blanco apenas se deja ver.'},
{name:'Nerea',role:'Arquera',slug:'arquera',origin:'Criada en tierras de frontera, Nerea lee la distancia como otros leen cartas. Controla el terreno y desplaza el peligro antes de que la alcance.'}];
const gestures=[['neutro','Neutro'],['combate','Combate'],['herido','Herido'],['victoria','Victoria'],['habilidad','Habilidad'],['dialogo','Diálogo']];
const feminine={maga:1,guerrera:1,arquera:1};
function gestureFile(c,g){let suffix=g;if(feminine[c.slug]){if(g==='neutro')suffix='neutra';if(g==='herido')suffix='herida';}return `../assets/personajes/${c.slug}-${suffix}.jpg`}
document.querySelector('#character-grid').innerHTML=characters.map((c,i)=>`<article class="card"><img class="main" id="main-${i}" src="${gestureFile(c,'neutro')}" alt="${c.name}, ${c.role}"><h3>${c.name}</h3><p><strong>${c.role}</strong></p><p>${c.origin}</p><div class="gestures">${gestures.map(([g,label],j)=>`<button class="${j===0?'active':''}" title="${label}" aria-label="Ver gesto ${label} de ${c.name}" onclick="setGesture(${i},'${gestureFile(c,g)}',this)"><img src="${gestureFile(c,g)}" alt=""></button>`).join('')}</div></article>`).join('');
window.setGesture=(i,src,btn)=>{document.querySelector('#main-'+i).src=src;btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('active'));btn.classList.add('active')};
const pulses=[
['Aurora','aurora','El pulso que nace. Procede del primer amanecer y se manifiesta en dorados que curan, revelan lo oculto y protegen a los aliados.','Crepúsculo','Brasa'],
['Crepúsculo','crepusculo','El pulso que muere. Nace en la hora violeta, cuando las sombras se alargan; engaña, debilita y oculta.','Eco','Aurora'],
['Brasa','brasa','Calor e impulso. Es la chispa primera que destruye lo viejo y acelera todo lo que toca.','Aurora','Marea'],
['Marea','marea','Flujo y presión. Viene de las aguas profundas que nunca están quietas; controla, desplaza y se adapta a cada combate.','Brasa','Eco'],
['Eco','eco','Sonido y memoria. Resuena en bóvedas y campos de batalla, repite lo ocurrido y desorienta a quien escucha demasiado tarde.','Marea','Crepúsculo']];
document.querySelector('#pulse-grid').innerHTML=pulses.map(([n,cls,desc,s,w])=>`<article class="card pulse ${cls}"><div class="orb"></div><h3>Pulso de ${n}</h3><p style="color:var(--muted)">${desc}</p><p><strong>Fuerte contra:</strong> ${s}<br><strong>Débil contra:</strong> ${w}</p></article>`).join('');
async function loadEvents(){const box=document.querySelector('#event-list');try{const r=await fetch('../data/eventos.json',{cache:'no-store'});if(!r.ok)throw 0;const data=await r.json();const items=(data.eventos||[]).filter(e=>e.publicado!==false);box.innerHTML=items.length?items.map(e=>`<article class="event"><time>${e.fecha||''}</time><h3>${e.titulo||''}</h3><p>${e.texto||''}</p></article>`).join(''):'<p>Pronto habrá nuevas crónicas.</p>'}catch{box.innerHTML='<article class="event"><h3>La primera crónica está en camino</h3><p>Los eventos y novedades de Luminescent Tales aparecerán aquí.</p></article>'}}
loadEvents();
const galleryMedia=window.LT_GALLERY_MEDIA||{};document.querySelectorAll('[data-gallery-media]').forEach(el=>{const src=galleryMedia[el.dataset.galleryMedia];if(src)el.src=src;const poster=galleryMedia[el.dataset.galleryPoster];if(poster&&el.tagName==='VIDEO')el.poster=poster});
