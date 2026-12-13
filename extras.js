/* FITARIKANDRO – Formations, Témoignages, onglets Mentors. Chargé en dernier (script classique, compatible file://).
   Données bilingues « français|anglais ». Les mentors et témoignages sont des EXEMPLES DE DÉMONSTRATION (personnes fictives).
   Le contenu pédagogique des formations est réel et utilisable. */
Object.assign(P,{
 book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
 quote:'<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'});
Object.assign(EN,SCN_EN);

/* ---------- Données : formations (m = index du mentor dans MENTORS) ---------- */
const FO_CATS=['Numérique|Digital','Préparation professionnelle|Career preparation','Communication|Communication','Entrepreneuriat|Entrepreneurship','Sciences et confiance|Science and confidence'];
const FORMS=[
{id:'excel',rc:'CI',cat:0,lvl:1,min:9,m:5,t:'Excel : les formules essentielles|Excel: the essential formulas',
 r:"Les formules utilisées dans presque tous les emplois de bureau, expliquées avec un exemple de budget.|The formulas used in almost every office job, explained with a budget example.",
 l:['Additionner et calculer une moyenne|Add up and calculate an average','Compter selon une condition|Count according to a condition','Rechercher une valeur dans un tableau|Look up a value in a table'],
 ch:[['SOMME et MOYENNE|SUM and AVERAGE',"Une formule commence toujours par « = ». =SOMME(B2:B10) additionne les cellules de B2 à B10 ; =MOYENNE(B2:B10) calcule leur moyenne. Astuce : sélectionnez la plage avec la souris au lieu de la taper, vous éviterez les erreurs.|A formula always starts with “=”. =SUM(B2:B10) adds up cells B2 to B10; =AVERAGE(B2:B10) calculates their average. Tip: select the range with the mouse instead of typing it, you will avoid mistakes."],
  ['SI et NB.SI|IF and COUNTIF',"=SI(B2>=10;\"Admis\";\"Refusé\") affiche un texte selon une condition. =NB.SI(C2:C50;\"Antananarivo\") compte les lignes qui contiennent « Antananarivo ». Ces deux formules suffisent pour beaucoup de tableaux de suivi.|=IF(B2>=10,\"Pass\",\"Fail\") shows a text depending on a condition. =COUNTIF(C2:C50,\"Antananarivo\") counts the rows containing “Antananarivo”. These two formulas are enough for many tracking tables."],
  ['RECHERCHEX (ou RECHERCHEV)|XLOOKUP (or VLOOKUP)',"=RECHERCHEX(\"P012\";A:A;C:C) cherche le code P012 dans la colonne A et renvoie le prix de la colonne C. Sur les anciennes versions, utilisez RECHERCHEV. C'est une formule très demandée en entretien.|=XLOOKUP(\"P012\",A:A,C:C) looks for code P012 in column A and returns the price from column C. On older versions, use VLOOKUP. It is a formula often asked about in interviews."]],
 ex:"Créez un tableau de votre budget du mois (10 lignes), puis calculez le total, la moyenne et le nombre de dépenses supérieures à 10 000 Ar.|Create a table of your monthly budget (10 rows), then calculate the total, the average and the number of expenses above 10,000 Ar."},
{id:'html',rc:'AIR',cat:0,lvl:1,min:11,m:1,t:'HTML et CSS : une première page web|HTML and CSS: a first web page',
 r:"Créez une vraie page de présentation avec un simple bloc-notes et un navigateur, sans rien installer.|Create a real personal page with a simple text editor and a browser, without installing anything.",
 l:["La structure d'une page HTML|The structure of an HTML page",'Les balises essentielles|The essential tags','La mise en forme avec CSS|Styling with CSS'],
 ch:[["Le squelette d'une page|The skeleton of a page","Une page HTML est un fichier texte qui se termine par .html. Elle contient <html>, <head> (titre, réglages) et <body> (ce qui s'affiche). Enregistrez le fichier, puis ouvrez-le avec votre navigateur : votre première page existe.|An HTML page is a text file ending in .html. It contains <html>, <head> (title, settings) and <body> (what is displayed). Save the file, then open it in your browser: your first page exists."],
  ['Titres, textes, images, liens|Headings, text, images, links',"<h1> pour le grand titre, <p> pour un paragraphe, <img src=\"photo.jpg\" alt=\"description\"> pour une image et <a href=\"https://...\">texte</a> pour un lien. Le texte alt décrit l'image aux personnes malvoyantes : ne l'oubliez jamais.|<h1> for the main heading, <p> for a paragraph, <img src=\"photo.jpg\" alt=\"description\"> for an image and <a href=\"https://...\">text</a> for a link. The alt text describes the image to visually impaired people: never forget it."],
  ['Un peu de style avec CSS|A little style with CSS',"Le CSS change l'apparence : body { font-family: sans-serif; } h1 { color: #7a4fb8; }. Commencez par les couleurs, les tailles de texte et les marges. Votre page devient un premier élément de portfolio.|CSS changes the look: body { font-family: sans-serif; } h1 { color: #7a4fb8; }. Start with colours, text sizes and margins. Your page becomes a first portfolio piece."]],
 ex:"Créez une page « À propos de moi » avec un titre, une photo, trois paragraphes et un lien vers votre profil LinkedIn.|Create an “About me” page with a heading, a photo, three paragraphs and a link to your LinkedIn profile."},
{id:'cyber',rc:'IRC',cat:0,lvl:1,min:7,m:1,t:'Cybersécurité : les bons réflexes|Cybersecurity: good habits',
 r:"Mots de passe, hameçonnage, mises à jour : les gestes qui protègent, et une porte d'entrée vers un métier.|Passwords, phishing, updates: the habits that protect you, and a way into a career.",
 l:['Créer un mot de passe solide|Create a strong password',"Reconnaître un message d'hameçonnage|Recognise a phishing message","Découvrir les métiers de la cybersécurité|Discover cybersecurity careers"],
 ch:[['Mots de passe|Passwords',"Une phrase de passe longue (quatre mots au hasard) est plus solide qu'un mot court compliqué. Utilisez un mot de passe différent par compte, et la validation en deux étapes partout où c'est possible.|A long passphrase (four random words) is stronger than a short complicated word. Use a different password for each account, and two-step verification wherever possible."],
  ['Hameçonnage|Phishing',"Un message urgent, une faute dans l'adresse de l'expéditeur, un lien raccourci, une demande de code : ce sont des signaux d'alerte. Une banque ou un opérateur mobile ne demande jamais votre code secret.|An urgent message, a typo in the sender's address, a shortened link, a request for a code: these are warning signs. A bank or mobile operator never asks for your secret code."],
  ['Et si c\'était votre métier ?|What if it were your job?',"Les compétitions CTF (Capture The Flag) sont des jeux où l'on cherche des failles dans des systèmes prévus pour cela. C'est une façon légale de pratiquer et de se faire remarquer par les recruteurs.|CTF (Capture The Flag) competitions are games where you look for flaws in systems built for that purpose. It is a legal way to practise and get noticed by recruiters."]],
 ex:"Activez la validation en deux étapes sur votre messagerie et sur votre principal réseau social.|Turn on two-step verification for your email and your main social network."},
{id:'cv',rc:'CSE',cat:1,lvl:1,min:8,m:2,t:'Un CV lisible par les recruteurs|A CV recruiters can read',
 r:"Beaucoup d'entreprises trient les CV avec un logiciel. Voici comment passer ce premier filtre.|Many companies sort CVs with software. Here is how to get through that first filter.",
 l:["La structure d'un CV simple|The structure of a simple CV","Les mots-clés de l'offre|The keywords of the job ad",'Les erreurs qui éliminent|The mistakes that rule you out'],
 ch:[['Une structure simple|A simple structure',"Une colonne, des titres clairs (Formation, Expériences, Compétences), pas de tableau ni de texte dans une image. Le logiciel lit le texte de haut en bas : ce qu'il ne peut pas lire n'existe pas pour lui.|One column, clear headings (Education, Experience, Skills), no tables and no text inside images. The software reads from top to bottom: what it cannot read does not exist for it."],
  ['Les mots-clés|Keywords',"Reprenez les mots exacts de l'offre : si l'offre demande « Power BI », écrivez « Power BI » et pas seulement « outils de visualisation ». Adaptez votre CV à chaque candidature.|Use the exact words of the job ad: if it asks for “Power BI”, write “Power BI” and not just “visualisation tools”. Adapt your CV to each application."],
  ['Les erreurs fréquentes|Common mistakes',"Fautes d'orthographe, adresse e-mail fantaisiste, dates incohérentes, CV de trois pages. Utilisez une adresse sérieuse (prenom.nom@…) et relisez-vous à voix haute.|Spelling mistakes, a fanciful email address, inconsistent dates, a three-page CV. Use a serious address (firstname.lastname@…) and read your CV aloud."]],
 ex:"Complétez votre profil FITARIKANDRO puis ouvrez votre CV : il suit déjà cette structure simple.|Complete your FITARIKANDRO profile then open your CV: it already follows this simple structure."},
{id:'entretien',rc:'SE',cat:1,lvl:1,min:9,m:4,t:'Réussir un premier entretien|Succeed in a first interview',
 r:"Se présenter, répondre aux questions difficiles et poser les bonnes questions à la fin.|Introduce yourself, answer difficult questions and ask the right questions at the end.",
 l:['Se présenter en une minute|Introduce yourself in one minute','La méthode STAR|The STAR method','Les questions à poser|The questions to ask'],
 ch:[['Se présenter|Introducing yourself',"Présent (qui vous êtes, ce que vous étudiez), passé (une expérience qui vous a appris quelque chose), futur (pourquoi ce poste). Une minute, pas plus. Entraînez-vous devant un miroir ou une amie.|Present (who you are, what you study), past (an experience that taught you something), future (why this job). One minute, no more. Practise in front of a mirror or a friend."],
  ['La méthode STAR|The STAR method',"Pour « Parlez-moi d'une difficulté » : Situation, Tâche, Action, Résultat. Exemple : un exposé de groupe désorganisé (S), je devais rendre le travail (T), j'ai réparti les rôles (A), nous avons eu 16/20 (R).|For “Tell me about a difficulty”: Situation, Task, Action, Result. Example: a disorganised group presentation (S), I had to hand in the work (T), I shared out the roles (A), we got 16/20 (R)."],
  ["À la fin de l'entretien|At the end of the interview","Posez une ou deux questions : « À quoi ressemble une journée type ? », « Quelles sont les prochaines étapes ? ». Envoyez ensuite un court message de remerciement : peu de candidats le font.|Ask one or two questions: “What does a typical day look like?”, “What are the next steps?”. Then send a short thank-you message: few candidates do."]],
 ex:"Écrivez et chronométrez votre présentation d'une minute, puis préparez deux exemples STAR.|Write and time your one-minute introduction, then prepare two STAR examples."},
{id:'parole',rc:'ESA',cat:2,lvl:1,min:8,m:4,t:'Oser prendre la parole en public|Dare to speak in public',
 r:"Gérer le trac, structurer son message et parler avec assurance devant un groupe.|Manage stage fright, structure your message and speak confidently in front of a group.",
 l:['Gérer le trac|Manage stage fright','Structurer un message|Structure a message','Poser sa voix|Use your voice'],
 ch:[['Apprivoiser le trac|Taming stage fright',"Le trac est normal, même chez les personnes expérimentées. Respirez lentement (4 secondes d'inspiration, 4 d'expiration), ancrez vos pieds au sol et regardez un visage bienveillant dans le public.|Stage fright is normal, even for experienced people. Breathe slowly (4 seconds in, 4 out), plant your feet on the ground and look at a friendly face in the audience."],
  ['Un message en trois parties|A three-part message',"Une accroche (une question, un chiffre), trois idées au maximum, une conclusion qui dit ce que vous attendez du public. Ce qui est simple se retient.|A hook (a question, a figure), three ideas at most, a conclusion saying what you expect from the audience. What is simple is remembered."],
  ['La voix et le regard|Voice and eye contact',"Parlez un peu plus lentement que d'habitude, marquez des pauses après les idées importantes et balayez la salle du regard. Filmez-vous une fois : c'est le moyen le plus rapide de progresser.|Speak a little more slowly than usual, pause after important ideas and look around the room. Film yourself once: it is the fastest way to improve."]],
 ex:"Présentez en deux minutes un sujet qui vous passionne à votre famille ou à vos amies, puis demandez-leur un conseil.|Present a topic you love to your family or friends in two minutes, then ask them for advice."},
{id:'budget',rc:'EC',cat:3,lvl:1,min:8,m:5,t:"Le budget d'un petit projet|The budget of a small project",
 r:"Recettes, dépenses, seuil de rentabilité : savoir si une idée peut tenir financièrement.|Income, costs, break-even point: knowing whether an idea can hold up financially.",
 l:['Distinguer coûts fixes et variables|Tell fixed and variable costs apart','Calculer une marge|Calculate a margin','Trouver le seuil de rentabilité|Find the break-even point'],
 ch:[['Coûts fixes et variables|Fixed and variable costs',"Les coûts fixes ne changent pas avec les ventes (loyer, abonnement). Les coûts variables augmentent avec chaque produit vendu (matières premières, emballage). Listez-les séparément.|Fixed costs do not change with sales (rent, subscription). Variable costs rise with each product sold (raw materials, packaging). List them separately."],
  ['La marge|The margin',"Marge par produit = prix de vente − coût variable. Si vous vendez un jus 2 000 Ar et qu'il vous coûte 1 200 Ar en fruits et gobelet, votre marge est de 800 Ar.|Margin per product = selling price − variable cost. If you sell a juice for 2,000 Ar and it costs you 1,200 Ar in fruit and cup, your margin is 800 Ar."],
  ['Le seuil de rentabilité|The break-even point',"Seuil = coûts fixes ÷ marge par produit. Avec 40 000 Ar de coûts fixes par mois et 800 Ar de marge, il faut vendre 50 jus par mois pour ne pas perdre d'argent.|Break-even = fixed costs ÷ margin per product. With 40,000 Ar of fixed costs per month and an 800 Ar margin, you need to sell 50 juices a month not to lose money."]],
 ex:"Calculez le seuil de rentabilité d'une petite activité que vous pourriez lancer dans votre quartier.|Calculate the break-even point of a small activity you could start in your neighbourhood."},
{id:'stem',rc:'IR',cat:4,lvl:1,min:6,m:2,t:"Les sciences, c'est aussi pour vous|Science is for you too",
 r:"Dépasser les stéréotypes et s'imaginer ingénieure, scientifique ou développeuse.|Move past stereotypes and picture yourself as an engineer, scientist or developer.",
 l:['Reconnaître un stéréotype|Recognise a stereotype','Trouver des modèles féminins|Find female role models','Faire un premier pas concret|Take a first concrete step'],
 ch:[['Les stéréotypes|Stereotypes',"« Les maths, ce n'est pas pour les filles » n'est pas un fait : c'est une idée reçue. L'écart de réussite vient surtout de la confiance et des encouragements, pas des capacités.|“Maths is not for girls” is not a fact: it is a preconceived idea. The gap in results comes mostly from confidence and encouragement, not ability."],
  ['Des modèles|Role models',"Il est plus facile de se projeter quand on voit une femme exercer un métier. Les témoignages et les mentors de FITARIKANDRO sont là pour cela.|It is easier to picture yourself in a job when you see a woman doing it. FITARIKANDRO's testimonials and mentors are there for that."],
  ['Un premier pas|A first step',"Participer à un club scientifique, suivre une formation courte, visiter une entreprise : un petit pas concret vaut mieux qu'une longue hésitation.|Joining a science club, taking a short course, visiting a company: a small concrete step is better than a long hesitation."]],
 ex:"Choisissez une femme qui travaille dans un métier scientifique ou technique et préparez trois questions à lui poser.|Choose a woman who works in a scientific or technical job and prepare three questions to ask her."}];

/* ---------- Données : témoignages (EXEMPLES DE DÉMONSTRATION, personnes fictives) ---------- */
const TEMS=[
{n:'Ando RAMANGALAHY',job:'Head of Project Delivery & Integration',co:'Yas Madagascar',ph:'assets/people/ando.png',q:"Ne vous limitez pas, découvrez ce qui vous anime.|Don't limit yourself, discover what drives you."}
];

/* ---------- Formations : l'état est dérivé de l'objectif lié (source unique de vérité, comme les challenges) ---------- */
S.foTab=S.foTab||'avail';
const fOf=id=>S.g.find(g=>g.from==='fo:'+id),fState=id=>{const g=fOf(id);return !g?'new':g.val?'done':'run'};
const fMeta=f=>`${L2(LEVELS[f.lvl-1])} · ${f.min} min · ${tr('{n} chapitres',{n:f.ch.length})}`;
/* recommandation selon le résultat du test : lettres du code RIASEC communes avec la formation (pondération 3-2-1) */
const fScore=f=>(S.res?S.res.top.slice(0,3):[]).reduce((a,l,i)=>a+(f.rc.includes(l)?3-i:0),0),fRec=f=>fScore(f)>=3;
const fCard=f=>{const g=fOf(f.id),st=fState(f.id);return `<a class="card ccard" href="#formation/${f.id}"><div class=between><h3>${esc(L2(f.t))}</h3>${st=='done'?'<span class="pill ok">Terminée</span>':st=='run'?'<span class=pill>En cours</span>':fRec(f)?'<span class=pill>Pour votre profil</span>':''}</div><p class=mu>${esc(L2(FO_CATS[f.cat]))}</p><p class=mu>${esc(fMeta(f))}</p>${g?bar(pg(g)):''}</a>`};
V.formations=()=>{const tab=S.foTab||'avail',cat=String(S.foCat??''),want={avail:'new',mine:'run',done:'done'}[tab],n=k=>FORMS.filter(f=>fState(f.id)==k).length,
 list=FORMS.filter(f=>fState(f.id)==want&&(cat===''||String(f.cat)===cat)).sort((a,b)=>fScore(b)-fScore(a)),run=FORMS.find(f=>fState(f.id)=='run'),
 empty={avail:'Aucune formation disponible dans ce domaine.',mine:'Aucune formation en cours. Choisissez-en une dans « Disponibles ».',done:'Vos formations terminées apparaîtront ici.'}[tab];
 return `<h1>${ic('book')} Formations</h1><p class=mu>Des formations courtes et gratuites, à suivre à votre rythme. Chaque chapitre terminé fait avancer votre objectif.</p>
${S.res?`<div class="card hero"><p class=eyebrow>${ic('bulb','xs')} ${tr('Selon votre test')}</p><h2>${tr('Profil')} ${S.res.top.join('')}</h2><p class=mu>${tr("Les formations liées à vos centres d'intérêt sont affichées en premier. Ce sont des suggestions : toutes restent ouvertes.")}</p></div>`:`<div class="card hero"><p class=mu>${tr('Passez le test de personnalité pour voir les formations qui correspondent à votre profil.')}</p><a class=btn href="#test">${tr('Passer le test RIASEC')} ${ic('arrow','xs')}</a></div>`}
${run?`<div class=card><p class=eyebrow>${ic('book','xs')} ${tr('Formation en cours')}</p><h2>${esc(L2(run.t))}</h2>${bar(pg(fOf(run.id)))}<p class=mu>${pg(fOf(run.id))} %</p><a class=btn href="#formation/${run.id}">${tr('Reprendre')} ${ic('arrow','xs')}</a></div>`:''}
<div class=tabs>${[['avail','Disponibles',n('new')],['mine','Mes formations',n('run')],['done','Terminées',n('done')]].map(([k,l,c])=>`<a href="#formations" data-a=foTab data-v=${k} class="${tab==k?'on':''}">${tr(l)} (${c})</a>`).join('')}</div>
<label for=foCat>Domaine</label><select id=foCat><option value="">${tr('Tous les domaines')}</option>${FO_CATS.map((c,i)=>`<option value=${i} ${cat===String(i)?'selected':''}>${esc(L2(c))}</option>`).join('')}</select>
${list.length?'<div class=fl>'+list.map(fCard).join('')+'</div>':`<div class=card><p class=mu>${tr(empty)}</p></div>`}`};
V.formation=()=>{const f=FORMS.find(x=>x.id===ARG);if(!f)return `<a class=back href="#formations">${ic('back')} Retour</a><p>${tr('Formation introuvable.')}</p>`;
 const g=fOf(f.id),st=fState(f.id),pc=g?pg(g):0,m=null;
 return `<a class=back href="#formations">${ic('back')} Retour</a><h1>${esc(L2(f.t))}</h1><p><span class=pill>${esc(L2(FO_CATS[f.cat]))}</span> <span class="pill mu">${esc(fMeta(f))}</span></p>
<div class=card><h2>Pourquoi cette formation</h2><p>${esc(L2(f.r))}</p><h3>Ce que vous allez apprendre</h3><ul class=chk>${f.l.map(x=>`<li>${esc(L2(x))}</li>`).join('')}</ul>${m?`<h3>Mentor associé</h3><a class=mrow href="#mentors" style="text-decoration:none;color:inherit"><i class=av>${esc(m.n[0])}</i><span><b>${esc(m.n)}</b><small>${esc(L2(m.f))}</small></span></a>`:''}</div>
<div class=card><h2>${tr('Chapitres')} (${f.ch.length})</h2>${g?`${bar(pc)}<p class=mu>${pc} %</p>`:''}${f.ch.map(([t,x],i)=>{const a=g&&g.a[i];return `<details class=acc ${st=='run'&&a&&!a.d&&g.a.findIndex(z=>!z.d)===i?'open':''}><summary><span>${i+1}. ${esc(L2(t))}</span>${a&&a.d?'<span class="pill ok">Terminé</span>':ic('chev')}</summary><div class=fiche><p>${esc(L2(x))}</p>${a&&!g.val?`<label class=li><input type=checkbox style="width:auto;min-height:0" data-a=foStep data-v="${f.id}:${i}" ${a.d?'checked':''}> ${tr('Chapitre terminé')}</label>`:''}</div></details>`}).join('')}
${st=='new'?`<button class=btn data-a=foStart data-v=${f.id}>Commencer la formation</button>`:st=='run'?(pc==100?`<button class=btn data-a=foValid data-v=${f.id}>Valider la formation</button>`:`<p class=mu>Cochez chaque chapitre terminé pour valider la formation.</p>`):''}</div>
<div class=card><h2>${ic('target','xs')} Exercice pratique</h2><p>${esc(L2(f.ex))}</p>${g?`<a class=btn2 href="#goals">${ic('target','xs')} Voir mes objectifs</a>`:''}</div>
${st=='done'?`<div class="card hero"><h2>${ic('trophy')} Formation terminée</h2><p class=mu>${tr('Démarré le')} ${esc(g.sd||'')} · ${tr('Validé le')} ${esc(g.vd||'')}</p>${g.cv?'<span class="pill ok">Ajouté au CV</span>':`<button class=btn2 data-a=toCV data-v=${g.id}>${ic('file','xs')} Ajouter au CV</button>`}</div>`:''}`};
Object.assign(A,{
foTab(v){S.foTab=v;render()},
foStart(id){const f=FORMS.find(x=>x.id===id);if(!f||fOf(id))return;S.g.push({id:uid(),t:L2(f.t),cat:'f',place:'FITARIKANDRO',start:today(),due:'',from:'fo:'+id,sd:today(),a:f.ch.map(([t])=>({id:uid(),t:L2(t),d:false}))});save();toast('Formation démarrée');render()},
foStep(v,el){const[id,i]=v.split(':'),g=fOf(id);if(!g||g.val||!g.a[i])return;g.a[i].d=el.checked;g.a[i].dt=el.checked?today():'';save();render()},
foValid(id){const g=fOf(id);if(!g||g.val||pg(g)<100)return;g.val=1;g.vd=today();g.due=g.due||today();save();toast('Formation validée');if(cf('Ajouter cette formation à votre CV ?'))A.toCV(g.id);else render()},
mTab(v){S.mTab=v;render()}});

/* ---------- Témoignages (onglet de la page Mentors) ---------- */
function temsHtml(){return `<div class=pgrid>${TEMS.map(t=>`<div class="card pcard">${pPhoto(t)}<div class=pbody><b class=pn>${esc(t.n)}</b><p class=pj>${esc(L2(t.job))} · ${esc(t.co)}</p><p class=tq>${ic('quote','xs')} ${esc(L2(t.q))}</p></div></div>`).join('')}</div>`}
/* formations proposées par un mentor (affichées dans sa fiche) */
function mForms(m){const i=MENTORS.indexOf(m),l=FORMS.filter(f=>f.m===i);return l.length?`<h3>${tr('Formations associées')}</h3><p>${l.map(f=>`<a class=tag href="#formation/${f.id}">${esc(L2(f.t))}</a>`).join(' ')}</p>`:''}

/* ---------- Navigation : Formations entre Découvrir et Challenges ---------- */
NAV.splice(2,0,['formations','book','Formations']);NAVMAP.formations=['formation'];

/* ---------- Assistant : réponses sur les formations et les témoignages ---------- */
{const prev=window.AIX;window.AIX=q=>{const x=prev&&prev(q);if(x)return x;const s=q.toLowerCase();
 if(/formation|cours|training|course/.test(s))return tr('Formations disponibles dans FITARIKANDRO :')+'\n'+FORMS.map(f=>'• '+L2(f.t)+' ('+f.min+' min)').join('\n')+'\n'+tr('Ouvrez la page Formations pour commencer.');
 if(/témoign|temoign|testimon/.test(s))return tr('Lisez les témoignages dans Mentors > Témoignages : des parcours (fictifs) pour vous inspirer.');return ''}}

/* ---------- Écouteurs ---------- */
document.addEventListener('change',e=>{if(e.target.id==='foCat'){S.foCat=e.target.value;save();render()}});
document.addEventListener('click',e=>{if(e.target.closest('[data-a=foTab],[data-a=mTab]'))e.preventDefault()},true);

/* ---------- Traductions anglaises des nouveaux textes ---------- */
Object.assign(EN,{"Formations":"Courses","Des formations courtes et gratuites, à suivre à votre rythme. Chaque chapitre terminé fait avancer votre objectif.":"Short, free courses to follow at your own pace. Each chapter you finish moves your goal forward.",
"Formation en cours":"Course in progress","Mes formations":"My courses","Terminées":"Completed","Terminée":"Completed","Aucune formation disponible dans ce domaine.":"No course available in this field.",
"Aucune formation en cours. Choisissez-en une dans « Disponibles ».":"No course in progress. Choose one in “Available”.","Vos formations terminées apparaîtront ici.":"Your completed courses will appear here.",
"Formation introuvable.":"Course not found.","Pourquoi cette formation":"Why this course","Ce que vous allez apprendre":"What you will learn","Mentor associé":"Linked mentor","Chapitres":"Chapters",
"{n} chapitres":"{n} chapters","Chapitre terminé":"Chapter completed","Commencer la formation":"Start the course","Valider la formation":"Complete the course",
"Cochez chaque chapitre terminé pour valider la formation.":"Tick each completed chapter to complete the course.","Exercice pratique":"Practical exercise","Formation terminée":"Course completed",
"Formation démarrée":"Course started","Formation validée":"Course completed","Ajouter cette formation à votre CV ?":"Add this course to your CV?","Domaine":"Field",
"Mentors":"Mentors","Témoignages":"Testimonials","Rencontres":"Meetings","Des parcours pour s'inspirer. Ces témoignages sont des exemples de démonstration : les personnes sont fictives.":"Journeys to inspire you. These testimonials are demo examples: the people are fictional.",
"Ce qui m'a aidée":"What helped me","Témoignage de démonstration":"Demo testimonial","Formations associées":"Linked courses","Pour votre profil":"For your profile","Selon votre test":"Based on your test","Profil":"Profile","Les formations liées à vos centres d'intérêt sont affichées en premier. Ce sont des suggestions : toutes restent ouvertes.":"Courses linked to your interests are shown first. These are suggestions: all of them remain open.","Passez le test de personnalité pour voir les formations qui correspondent à votre profil.":"Take the personality test to see the courses that match your profile.",
"Formations disponibles dans FITARIKANDRO :":"Courses available in FITARIKANDRO:","Ouvrez la page Formations pour commencer.":"Open the Courses page to get started.",
"Lisez les témoignages dans Mentors > Témoignages : des parcours (fictifs) pour vous inspirer.":"Read the testimonials in Mentors > Testimonials: (fictional) journeys to inspire you.",
"Ton avenir, c'est toi qui l'écris.":"Your future is yours to write.","Commencer":"Start","Situation {a} sur {b}":"Situation {a} of {b}","Il reste des situations sans réponse.":"Some situations are unanswered.","situations restantes":"situations left",
"7 situations · environ 3 minutes":"7 situations · about 3 minutes","Une journée dans ta peau : pour chaque situation, choisissez la réponse qui vous ressemble le plus.":"A day in your shoes: for each situation, choose the answer that is most like you.",
"Sept situations de la vie quotidienne qui classent vos centres d'intérêt en six types : Réaliste, Investigateur, Artistique, Social, Entreprenant, Conventionnel.":"Seven everyday situations that sort your interests into six types: Realistic, Investigative, Artistic, Social, Enterprising, Conventional."});

/* ancien lien « index.html#page » : redirection vers le fichier de la page */
if(ROUTE==='welcome'&&location.hash.length>1&&pageUrl(location.hash))location.replace(pageUrl(location.hash));
else{render();try{const q=sessionStorage.getItem('fit_q');if(q&&ROUTE==='chat'&&authed()){sessionStorage.removeItem('fit_q');chat(q)}}catch(e){}}
