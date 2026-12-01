if('serviceWorker' in navigator){navigator.serviceWorker.register('./service-worker.js').catch(e=>console.log('SW failed',e))}
const firebaseConfig={apiKey:"AIzaSyDfJhbsYH8LNgciNcoNKmwhZNWAKNLsXM",authDomain:"zoyra-chat.firebaseapp.com",projectId:"zoyra-chat",storageBucket:"zoyra-chat.firebasestorage.app",messagingSenderId:"499553089317",appId:"1:499553089317:web:47a6c01285809e0ae34ccc"};
firebase.initializeApp(firebaseConfig);const db=firebase.firestore();
const WORDLIST=["abandon","ability","able","about","above","absent","absorb","abstract","absurd","abuse","access","accident","account","accuse","achieve","acid","acoustic","acquire","across","act","action","actor","actress","actual","adapt","add","addict","address","adjust","admit","adult","advance","advice","aerobic","affair","afford","afraid","again","age","agent","agree","ahead","aim","air","airport","aisle","alarm","album","alcohol","alert","alien","all","alley","allow","almost","alone","alpha","already","also","alter","always","amateur","amazing","among","amount","amused","analyst","anchor","ancient","anger","angle","angry","animal","ankle","announce","annual","another","answer","antenna","antique","anxiety","any","apart","apology","appear","apple","approve","april","arch","arctic","area","arena","argue","arm","armed","armor","army","around","arrange","arrest","arrive","arrow","art","artefact","artist","artwork","ask","aspect","assault","asset","assist","assume","asthma","athlete","atom","attack","attend","attitude","attract","auction","audit","august","aunt","author","auto","autumn","average","avocado","avoid","awake","aware","awesome","awful","awkward","axis","baby","bachelor","bacon","badge","bag","balance","balcony","ball","bamboo","banana","banner","bar","barely","bargain","barrel","base","basic","basket","battle","beach","bean","beauty","because","become","beef","before","begin","behave","behind","believe","below","belt","bench","benefit","best","betray","better","between","beyond","bicycle","bid","bike","bind","biology","bird","birth","bitter","black","blade","blame","blanket","blast","bleak","bless","blind","blood","blossom","blow","blue","blur","blush","board","boat","body","boil","bomb","bone","bonus","book","boost","border","boring","borrow","boss","bottom","bounce","box","boy","bracket","brain","brand","brass","brave","bread","breeze","brick","bridge","brief","bright","bring","brisk","broccoli","broken","bronze","broom","brother","brown","brush","bubble","buddy","budget","buffalo","build","bulb","bulk","bullet","bundle","bunny","burden","burger","burst","bus","business","busy","butter","buyer","buzz","cabbage","cabin","cable","cactus","cage","cake","call","calm","camera","camp","can","canal","cancel","candy","cannon","canoe","canvas","canyon","capable","capital","captain","car","carbon","card","cargo","carpet","carry","cart","case","cash","casino","castle","casual","cat","catalog","catch","category","cattle","caught","cause","caution","cave","ceiling","celery","cement","census","century","cereal","certain","chair","chalk","champion","change","chaos","chapter","charge","chase","cheap","check","cheese","chef","cherry","chest","chicken","chief","child","chimney","choice","choose","chronic","chuckle","chunk","churn","citizen","city","civil","claim","clap","clarify","claw","clay","clean","clerk","clever","click","client","cliff","climb","clinic","clip","clock","clog","close","cloth","cloud","clown","club","clump","cluster","clutch","coach","coast","coconut","code","coffee","coil","coin","collect","color","column","combine","come","comfort","comic","common","company","concert","conduct","confirm","congress","connect","consider","control","convince","cook","cool","copper","copy","coral","core","corn","correct","cost","cotton","couch","country","couple","course","cousin","cover","coyote","crack","cradle","craft","cram","crane","crash","crater","crawl","crazy","cream","credit","creek","crew","cricket","crime","crisp","critic","crop","cross","crouch","crowd","crucial","cruel","cruise","crumble","crush","cry","crystal","cube","culture","cup","cupboard","curious","current","curtain","curve","cushion","custom","cute","cycle","dad","damage","damp","dance","danger","daring","dash","daughter","dawn","day","deal","debate","debris","decade","december","decide","decline","decorate","decrease","deer","defense","define","defy","degree","delay","deliver","demand","demise","denial","dentist","deny","depart","depend","deposit","depth","deputy","derive","describe","desert","design","desk","despair","destroy","detail","detect","develop","device","devote","diagram","dial","diamond","diary","dice","diesel","diet","differ","digital","dignity","dilemma","dinner","dinosaur","direct","dirt","disagree","discover","disease","dish","dismiss","disorder","display","distance","divert","divide","divorce","dizzy","doctor","document","dog","doll","dolphin","domain","donate","donkey","donor","door","dose","double","dove","draft","dragon","drama","drastic","draw","dream","dress","drift","drill","drink","drip","drive","drop","drum","dry","duck","dumb","dune","during","dust","dutch","duty","dwarf","dynamic","eager","eagle","early","earn","earth","easily","east","easy","echo","ecology","economy","edge","edit","educate","effort","egg","eight","either","elbow","elder","electric","elegant","element","elephant","elevator","elite","else","embark","embody","embrace","emerge","emotion","employ","empower","empty","enable","encourage","end","endless","endorse","enemy","energy","enforce","engage","engine","enhance","enjoy","enlist","enough","enrich","enroll","ensure","enter","entire","entry","envelope","episode","equal","equip","era","erase","erode","erosion","error","erupt","escape","essay","essence","estate","eternal","ethics","evidence","evil","evoke","evolve","exact","example","excess","exchange","excite","exclude","excuse","execute","exercise","exhaust","exhibit","exile","exist","exit","exotic","expand","expect","expire","explain","expose","express","extend","extra","eye","eyebrow","fabric","face","faculty","fade","faint","faith","fall","false","fame","family","famous","fan","fancy","fantasy","farm","fashion","fat","fatal","father","fatigue","fault","favorite","feature","february","federal","fee","feed","feel","female","fence","festival","fetch","fever","few","fiber","fiction","field","figure","file","film","filter","final","find","fine","finger","finish","fire","firm","fiscal","fish","fit","fitness","fix","flag","flame","flash","flat","flavor","flee","flight","flip","float","flock","floor","flower","fluid","flush","fly","foam","focus","fog","foil","fold","follow","food","foot","force","forest","forget","fork","fortune","forum","forward","fossil","foster","found","fox","fragile","frame","frequent","fresh","friend","fringe","frog","front","frost","frown","frozen","fruit","fuel","fun","funny","furnace","fury","future","gadget","gain","galaxy","gallery","game","gap","garage","garbage","garden","garlic","garment","gas","gasp","gate","gather","gauge","gaze","general","genius","genre","gentle","genuine","gesture","ghost","giant","gift","giggle","ginger","giraffe","girl","give","glad","glance","glare","glass","glide","glimpse","globe","gloom","glory","glove","glow","glue","goat","goddess","gold","good","goose","gorilla","gospel","gossip","govern","gown","grab","grace","grain","grant","grape","grass","gravity","great","green","grid","grief","grit","grocery","group","grow","grunt","guard","guess","guide","guilt","guitar","gun","gym","habit","hair","half","hammer","hamster","hand","happy","harbor","hard","harsh","harvest","hat","have","hawk","hazard","head","health","heart","heavy","hedgehog","height","hello","helmet","help","hen","hero","hip","hire","history","hobby","hockey","hold","hole","holiday","hollow","home","honey","hood","hope","horn","horror","horse","hospital","host","hotel","hour","hover","hub","huge","human","humble","humor","hundred","hungry","hunt","hurdle","hurry","hurt","husband","hybrid","ice","icon","idea","identify","idle","ignore","ill","illegal","illness","image","imitate","immense","immune","impact","impose","improve","impulse","inch","include","income","increase","index","indicate","indoor","industry","infant","inflict","inform","initial","inject","inmate","inner","innocent","input","inquiry","insane","insect","inside","inspire","install","intact","interest","into","invest","invite","involve","iron","island","isolate","issue","item","ivory","jacket","jaguar","jar","jazz","jealous","jeans","jelly","jewel","job","join","joke","journey","joy","judge","juice","jump","jungle","junior","junk","just","kangaroo","keen","keep","ketchup","key","kick","kid","kidney","kind","kingdom","kiss","kit","kitchen","kite","kitten","kiwi","knee","knife","knock","know","lab","label","labor","ladder","lady","lake","lamp","language","laptop","large","later","latin","laugh","laundry","lava","law","lawn","lawsuit","layer","lazy","leader","leaf","learn","leave","lecture","left","leg","legal","legend","leisure","lemon","lend","length","lens","leopard","lesson","letter","level","liberty","library","license","life","lift","light","like","limb","limit","link","lion","liquid","list","little","live","lizard","load","loan","lobster","local","lock","logic","lonely","long","loop","lottery","loud","lounge","love","loyal","lucky","luggage","lumber","lunar","lunch","luxury","lyrics","machine","mad","magic","magnet","maid","mail","main","major","make","mammal","man","manage","mandate","mango","mansion","manual","maple","marble","march","margin","marine","market","marriage","mask","mass","master","match","material","math","matrix","matter","maximum","maze","meadow","mean","measure","meat","mechanic","medal","media","melody","melt","member","memory","mention","menu","mercy","merge","merit","merry","mesh","message","metal","method","middle","midnight","milk","million","mimic","mind","minimum","minor","minute","miracle","mirror","misery","miss","mistake","mix","mixed","mixture","mobile","model","modify","mom","moment","monitor","monkey","monster","month","moon","moral","more","morning","mosquito","mother","motion","motor","mountain","mouse","move","movie","much","muffin","mule","multiply","muscle","museum","mushroom","music","must","mutual","myself","mystery","myth","naive","name","napkin","narrow","nasty","nation","nature","near","neck","need","negative","neglect","neither","nephew","nerve","nest","net","network","neutral","never","news","next","nice","night","noble","noise","nominee","noodle","normal","north","nose","notable","nothing","notice","novel","now","nuclear","number","nurse","nut","oak","obey","object","oblige","obscure","observe","obtain","obvious","occur","ocean","october","odor","off","offer","office","often","oil","okay","old","olive","olympic","omit","once","one","onion","online","only","open","opera","opinion","oppose","option","orange","orbit","orchard","order","ordinary","organ","orient","original","orphan","ostrich","other","outdoor","outer","output","outside","oval","oven","over","own","owner","oxygen","oyster","ozone","pact","paddle","page","pair","palace","palm","panda","panel","panic","panther","paper","parade","parent","park","parrot","party","pass","patch","path","patient","patrol","pattern","pause","pave","payment","peace","peanut","pear","peasant","pelican","pen","penalty","pencil","people","pepper","perfect","permit","person","pet","phone","photo","phrase","physical","piano","picnic","picture","piece","pig","pigeon","pill","pilot","pink","pioneer","pipe","pistol","pitch","pizza","place","planet","plastic","plate","play","please","pledge","pluck","plug","plunge","poem","poet","point","polar","pole","police","pond","pony","pool","popular","portion","position","possible","post","potato","pottery","poverty","powder","power","practice","praise","predict","prefer","prepare","present","pretty","prevent","price","pride","primary","print","priority","prison","private","prize","problem","process","produce","profit","program","project","promote","proof","property","prosper","protect","proud","provide","public","pudding","pull","pulp","pulse","pumpkin","punch","pupil","puppy","purchase","purity","purpose","purse","push","put","puzzle","pyramid","quality","quantum","quarter","question","quick","quit","quiz","quote","rabbit","raccoon","race","rack","radar","radio","rage","rail","rain","raise","rally","ramp","ranch","random","range","rapid","rare","rate","rather","raven","raw","razor","ready","real","reason","rebel","rebuild","recall","receive","recipe","record","recycle","reduce","reflect","reform","region","regret","regular","reject","relax","release","relief","rely","remain","remember","remind","remove","render","renew","rent","reopen","repair","repeat","replace","report","require","rescue","resemble","resist","resource","response","result","retire","retreat","return","reunion","reveal","review","reward","rhythm","rib","ribbon","rice","rich","ride","ridge","rifle","right","rigid","ring","riot","ripple","risk","ritual","rival","river","road","roast","robot","robust","rocket","romance","roof","rookie","room","rose","rotate","rough","round","route","royal","rubber","rude","rug","rule","run","runway","rural","sad","saddle","sadness","safe","sail","salad","salmon","salon","salt","salute","same","sample","sand","satisfy","satoshi","sauce","sausage","save","say","scale","scan","scare","scatter","scene","scheme","school","science","scissors","scorpion","scout","scrap","screen","script","scrub","sea","search","season","seat","second","secret","section","security","seed","seek","segment","select","sell","seminar","senior","sense","sentence","series","service","session","settle","setup","seven","shadow","shaft","shallow","share","shed","shell","sheriff","shield","shift","shine","ship","shiver","shock","shoe","shoot","shop","short","shoulder","shove","shrimp","shrug","shuffle","shy","sibling","sick","side","siege","sight","sign","silent","silk","silly","silver","similar","simple","since","sing","siren","sister","situate","six","size","skate","sketch","ski","skill","skin","skirt","skull","slab","slam","sleep","slender","slice","slide","slight","slim","slogan","slot","slow","slush","small","smart","smile","smoke","smooth","snack","snake","snap","sniff","snow","soap","soccer","social","sock","soda","soft","solar","soldier","solid","solution","solve","someone","song","soon","sorry","sort","soul","sound","soup","source","south","space","spare","spatial","spawn","speak","special","speed","spell","spend","sphere","spice","spider","spike","spin","spirit","split","sponsor","spoon","sport","spot","spray","spread","spring","spy","square","squeeze","squirrel","stable","stadium","staff","stage","stairs","stamp","stand","start","state","stay","steak","steel","stem","step","stereo","stick","still","sting","stock","stomach","stone","stool","story","stove","strategy","street","strike","strong","struggle","student","stuff","stumble","style","subject","submit","subway","success","such","sudden","suffer","sugar","suggest","suit","summer","sun","sunny","sunset","super","supply","supreme","sure","surface","surge","surprise","surround","survey","suspect","sustain","swallow","swamp","swap","swarm","swear","sweet","swim","swing","switch","sword","symbol","symptom","syrup","system","table","tackle","tag","tail","talent","talk","tank","tape","target","task","taste","tattoo","taxi","teach","team","tell","ten","tenant","tennis","tent","term","test","text","thank","that","theme","then","theory","there","they","thing","this","thought","three","thrive","throw","thumb","thunder","ticket","tide","tiger","tilt","timber","time","tiny","tip","tired","tissue","title","toast","tobacco","today","toddler","toe","together","toilet","token","tomato","tomorrow","tone","tongue","tonight","tool","tooth","top","topic","topple","torch","tornado","tortoise","toss","total","tourist","toward","tower","town","toy","track","trade","traffic","tragic","train","transfer","trap","trash","travel","tray","treat","tree","trend","trial","tribe","trick","trigger","trim","trip","trophy","trouble","truck","true","truly","trumpet","trust","truth","try","tube","tuna","tunnel","turkey","turn","turtle","twelve","twenty","twice","twin","twist","two","type","typical","ugly","umbrella","unable","unaware","uncle","uncover","under","undo","unfair","unfold","unhappy","uniform","union","unique","unit","universe","unknown","unlock","until","unusual","unveil","update","upgrade","uphold","upon","upper","upset","urban","usage","use","used","useful","useless","usual","utility","vacant","vacuum","vague","valid","valley","valve","van","vanish","vapor","various","vast","vault","vehicle","velvet","vendor","venture","venue","verb","verify","version","very","vessel","veteran","viable","vibrant","vicious","victory","video","view","village","vintage","violin","virtual","virus","visa","visit","visual","vital","vivid","vocal","voice","void","volcano","volume","vote","voyage","wage","wagon","wait","walk","wall","walnut","want","warfare","warm","warrior","wash","wasp","waste","water","wave","way","wealth","weapon","wear","weasel","weather","web","wedding","weekend","weird","welcome","well","west","wet","whale","what","wheat","wheel","when","where","whip","whisper","wide","width","wife","wild","will","win","window","wine","wing","wink","winner","winter","wire","wisdom","wise","wish","witness","wolf","woman","wonder","wood","wool","word","work","world","worry","worth","wrap","wreck","wrestle","wrist","write","wrong","yard","year","yellow","you","young","youth","zebra","zero","zone","zoo"];

const APP_VERSION='2.6.3';
(function checkUpdate(){const v=localStorage.getItem('zoyra_v')||'2.0';if(v!==APP_VERSION){localStorage.setItem('zoyra_v',APP_VERSION);if('caches' in window){caches.keys().then(n=>n.forEach(x=>caches.delete(x)))}location.reload(true)}})();

let themeMode=localStorage.getItem('zoyra-theme')||'dark';const themeMeta=document.getElementById('themeColorMeta');const prefersDark=window.matchMedia('(prefers-color-scheme: dark)');
function resolveTheme(){if(themeMode==='light')return'light';if(themeMode==='dark')return'dark';return prefersDark.matches?'dark':'light'}
function applyTheme(){const t=resolveTheme();document.documentElement.setAttribute('data-theme',t);themeMeta.setAttribute('content',t==='dark'?'#17212b':'#ffffff');document.getElementById('themeToggle').textContent=t==='dark'?'☀️':'🌙';document.getElementById('themeAuto').classList.toggle('active',themeMode==='auto');document.getElementById('themeLight').classList.toggle('active',themeMode==='light');document.getElementById('themeDark').classList.toggle('active',themeMode==='dark')}
function setTheme(mode){themeMode=mode;localStorage.setItem('zoyra-theme',mode);applyTheme();showToast(mode==='auto'?'🔄 Auto mode':mode==='light'?'☀️ Light':'🌙 Dark')}
function toggleTheme(){setTheme(resolveTheme()==='dark'?'light':'dark')}
prefersDark.addEventListener('change',()=>{if(themeMode==='auto')applyTheme()});applyTheme();

let heartbeatInterval=null;
function startHeartbeat(){
  if(heartbeatInterval)clearInterval(heartbeatInterval);
  const myId=localStorage.getItem('zoyra_preview_id');if(!myId)return;
  function pulse(){db.collection('users').doc(myId).set({isOnline:true,lastSeen:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(()=>{})}
  pulse();heartbeatInterval=setInterval(pulse,20000);
}
function stopHeartbeat(){if(heartbeatInterval){clearInterval(heartbeatInterval);heartbeatInterval=null}const myId=localStorage.getItem('zoyra_preview_id');if(myId)db.collection('users').doc(myId).update({isOnline:false,lastSeen:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{})}

(function keepAlive(){
  if('Notification' in window && Notification.permission==='default'){Notification.requestPermission()}
  let wakeLock=null;async function requestWakeLock(){try{if('wakeLock' in navigator){wakeLock=await navigator.wakeLock.request('screen')}}catch(e){}}
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible'){requestWakeLock();startHeartbeat();if(localStorage.getItem('zoyra_preview_id')){renderChats();renderContacts()}}
    else{stopHeartbeat()}
  });
  requestWakeLock();startHeartbeat();
  window.addEventListener('beforeunload',()=>stopHeartbeat());
})();

function checkOnboarding(){const onboarded=localStorage.getItem('zoyra_onboarded');const hasId=localStorage.getItem('zoyra_preview_id');setTimeout(()=>{document.getElementById('splashScreen').style.display='none';if(!onboarded){document.getElementById('onboardingModal').classList.add('show')}else if(!hasId){initId();generateAndSaveKeys()}else{generateAndSaveKeys();renderChats();renderContacts();go('chats',document.querySelector('[data-screen="chats"]'))}},1500)}
function completeOnboarding(){if(!document.getElementById('legalAccept').checked){showToast('Please accept Privacy & Terms');return}localStorage.setItem('zoyra_onboarded','true');closeModal('onboardingModal');initId();generateAndSaveKeys();setTimeout(()=>{renderChats();renderContacts();go('chats',document.querySelector('[data-screen="chats"]'))},500)}

function handleProfilePicUpload(event){const file=event.target.files[0];if(!file)return;if(file.size>5*1024*1024){showToast('Image too large (Max 5MB)');return}const reader=new FileReader();reader.onload=function(e){const img=new Image();img.onload=function(){const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');const size=150;canvas.width=size;canvas.height=size;ctx.drawImage(img,0,0,size,size);const compressedDataUrl=canvas.toDataURL('image/jpeg',0.7);try{localStorage.setItem('zoyra_profile_pic',compressedDataUrl);updateProfilePicDisplay(compressedDataUrl);showToast('Profile photo updated! 🔒')}catch(err){showToast('Storage full')}};img.src=e.target.result};reader.readAsDataURL(file)}
function updateProfilePicDisplay(dataUrl){const avatars=['profileAvatarLarge'];avatars.forEach(id=>{const el=document.getElementById(id);if(el){el.style.backgroundImage=`url(${dataUrl})`;el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.textContent=''}})}
const encStatus=document.getElementById('encStatus');
let sentMessagesCache={};function loadSentCache(){try{sentMessagesCache=JSON.parse(localStorage.getItem('zoyra_sent_cache')||'{}')}catch(e){sentMessagesCache={}}}function saveSentCache(){localStorage.setItem('zoyra_sent_cache',JSON.stringify(sentMessagesCache))}loadSentCache();
let unreadMessages={};
function arrayBufferToBase64(buffer){let binary='';const bytes=new Uint8Array(buffer);for(let i=0;i<bytes.byteLength;i++)binary+=String.fromCharCode(bytes[i]);return window.btoa(binary)}
function base64ToArrayBuffer(base64){const binary_string=window.atob(base64);const bytes=new Uint8Array(binary_string.length);for(let i=0;i<binary_string.length;i++)bytes[i]=binary_string.charCodeAt(i);return bytes.buffer}

async function generateAndSaveKeys(){if(localStorage.getItem('zoyra_private_key')&&localStorage.getItem('zoyra_public_key')){await uploadPublicKey();loadProfile();return}try{const keyPair=await window.crypto.subtle.generateKey({name:"RSA-OAEP",modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:"SHA-256"},true,["encrypt","decrypt"]);const publicKeyJwk=await window.crypto.subtle.exportKey("jwk",keyPair.publicKey);const privateKeyJwk=await window.crypto.subtle.exportKey("jwk",keyPair.privateKey);localStorage.setItem('zoyra_public_key',JSON.stringify(publicKeyJwk));localStorage.setItem('zoyra_private_key',JSON.stringify(privateKeyJwk));await uploadPublicKey();loadProfile()}catch(error){console.error("Key generation failed:",error)}}
function loadProfile(){const savedName=localStorage.getItem('zoyra_display_name');const savedPic=localStorage.getItem('zoyra_profile_pic');if(savedPic)updateProfilePicDisplay(savedPic);if(savedName){document.getElementById('profileNameLarge').textContent=savedName;document.getElementById('profileAvatarLarge').textContent=savedName.charAt(0).toUpperCase()}const myId=localStorage.getItem('zoyra_preview_id');if(myId)document.getElementById('profileIdDisplay').textContent=myId}
async function deriveKeyFromWords(words){const password=words.join(' ');const enc=new TextEncoder();const keyMaterial=await window.crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveKey"]);return await window.crypto.subtle.deriveKey({name:"PBKDF2",salt:enc.encode("zoyra-secure-salt-v1"),iterations:100000,hash:"SHA-256"},keyMaterial,{name:"AES-GCM",length:256},true,["encrypt","decrypt"])}
function generateRandomWords(count){const words=[];for(let i=0;i<count;i++){words.push(WORDLIST[Math.floor(Math.random()*256)])}return words}
async function generateBackup(wordCount){const myId=localStorage.getItem('zoyra_preview_id');const privateKey=localStorage.getItem('zoyra_private_key');if(!myId||!privateKey){showToast('Keys not ready yet.');return}const words=generateRandomWords(wordCount);const key=await deriveKeyFromWords(words);const enc=new TextEncoder();const iv=window.crypto.getRandomValues(new Uint8Array(12));const encrypted=await window.crypto.subtle.encrypt({name:"AES-GCM",iv},key,enc.encode(privateKey));await db.collection('users').doc(myId).set({encryptedBackup:{data:arrayBufferToBase64(encrypted),iv:arrayBufferToBase64(iv)}},{merge:true});localStorage.setItem('zoyra_has_backup','true');localStorage.setItem('zoyra_recovery_words',words.join(' '));document.getElementById('recoveryCodeDisplay').textContent=words.join(' ');closeModal('backupOptionsModal');document.getElementById('recoveryModal').classList.add('show')}
function copyRecoveryCode(){const code=document.getElementById('recoveryCodeDisplay').textContent;if(navigator.clipboard)navigator.clipboard.writeText(code).then(()=>showToast('Recovery code copied!'));else showToast('Select and copy manually.')}
async function restoreFromCode(){const userId=document.getElementById('restoreIdInput').value.trim().toUpperCase();const wordsStr=document.getElementById('restoreCodeInput').value.trim().toLowerCase();if(!userId||!wordsStr){showToast('Please enter both ZOYRA ID and recovery words');return}const words=wordsStr.split(/\s+/).filter(w=>w.length>0);if(words.length!==12&&words.length!==24){showToast('Code must be exactly 12 or 24 words');return}if(!confirm('This will replace your current keys and ID. Continue?'))return;try{const key=await deriveKeyFromWords(words);const doc=await db.collection('users').doc(userId).get();if(!doc.exists||!doc.data().encryptedBackup){showToast('No backup found for this ID.');return}const backup=doc.data().encryptedBackup;const iv=base64ToArrayBuffer(backup.iv);const encrypted=base64ToArrayBuffer(backup.data);const decrypted=await window.crypto.subtle.decrypt({name:"AES-GCM",iv},key,encrypted);const privateKey=new TextDecoder().decode(decrypted);const publicKeyJwk=doc.data().publicKey;localStorage.setItem('zoyra_preview_id',userId);localStorage.setItem('zoyra_private_key',privateKey);localStorage.setItem('zoyra_public_key',JSON.stringify(publicKeyJwk));localStorage.setItem('zoyra_has_backup','true');closeModal('restoreModal');showToast('✅ ID and keys restored successfully!');setTimeout(()=>location.reload(),1500)}catch(e){console.error('Restore failed:',e);showToast('❌ Failed to restore.')}}

window.resetKeys=async function(){
  let resetCount=parseInt(localStorage.getItem('zoyra_reset_count')||'0');
  if(resetCount>=2){showToast('⚠️ Free limit reached (2/2). Reset requires Premium.');return}
  if(!confirm('Reset encryption keys? Old messages may not decrypt. Your backup will also be deleted.'))return;
  const myId=localStorage.getItem('zoyra_preview_id');
  if(myId)db.collection('users').doc(myId).update({encryptedBackup:firebase.firestore.FieldValue.delete()}).catch(()=>{});
  localStorage.removeItem('zoyra_private_key');
  localStorage.removeItem('zoyra_public_key');
  localStorage.removeItem('zoyra_preview_id');
  localStorage.removeItem('zoyra_has_backup');
  localStorage.removeItem('zoyra_recovery_words');
  sentMessagesCache={};saveSentCache();
  resetCount++;localStorage.setItem('zoyra_reset_count',resetCount.toString());
  initId();
  await generateAndSaveKeys();
  showToast('Keys reset successfully ('+resetCount+'/2 free resets used)');
};

async function uploadPublicKey(){const myId=localStorage.getItem('zoyra_preview_id');if(!myId)return;try{const publicKeyJwk=JSON.parse(localStorage.getItem('zoyra_public_key'));await db.collection('users').doc(myId).set({publicKey:publicKeyJwk,isOnline:true,lastSeen:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});if(encStatus)encStatus.innerHTML='<span class="dot"></span> Active & Secure 🔐'}catch(error){console.error("Key upload failed:",error)}}
async function getPrivateKey(){const jwk=JSON.parse(localStorage.getItem('zoyra_private_key'));return await window.crypto.subtle.importKey("jwk",jwk,{name:"RSA-OAEP",hash:"SHA-256"},true,["decrypt"])}

let publicKeyCache={};
function loadPublicKeyCache(){try{publicKeyCache=JSON.parse(localStorage.getItem('zoyra_key_cache')||'{}')}catch(e){publicKeyCache={}}}
function savePublicKeyCache(){localStorage.setItem('zoyra_key_cache',JSON.stringify(publicKeyCache))}
loadPublicKeyCache();

async function getPublicKeyFromDB(targetId,maxRetries=4){
  if(publicKeyCache[targetId]){
    try{const jwk=JSON.parse(JSON.stringify(publicKeyCache[targetId]));return await window.crypto.subtle.importKey("jwk",jwk,{name:"RSA-OAEP",hash:"SHA-256"},true,["encrypt"])}catch(e){delete publicKeyCache[targetId];savePublicKeyCache()}
  }
  for(let i=0;i<maxRetries;i++){
    try{
      const doc=await db.collection('users').doc(targetId).get();
      if(doc.exists&&doc.data().publicKey){
        const jwk=JSON.parse(JSON.stringify(doc.data().publicKey));
        publicKeyCache[targetId]=jwk;savePublicKeyCache();
        return await window.crypto.subtle.importKey("jwk",jwk,{name:"RSA-OAEP",hash:"SHA-256"},true,["encrypt"]);
      }
    }catch(e){console.error(`Retry ${i+1} failed:`,e)}
    await new Promise(resolve=>setTimeout(resolve,1000));
  }
  return null;
}

async function encryptMessageHybrid(text, publicKey) {
    const enc = new TextEncoder();
    const aesKey = await window.crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encryptedMessage = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, enc.encode(text));
    const aesKeyRaw = await window.crypto.subtle.exportKey("raw", aesKey);
    const encryptedAesKey = await window.crypto.subtle.encrypt({ name: "RSA-OAEP" }, publicKey, aesKeyRaw);
    return {
        encryptedAesKey: arrayBufferToBase64(encryptedAesKey),
        encryptedMessage: arrayBufferToBase64(encryptedMessage),
        iv: arrayBufferToBase64(iv)
    };
}

async function decryptMessageHybrid(payload, privateKey) {
    try {
        const encryptedAesKeyBuffer = base64ToArrayBuffer(payload.encryptedAesKey);
        const encryptedMessageBuffer = base64ToArrayBuffer(payload.encryptedMessage);
        const ivBuffer = base64ToArrayBuffer(payload.iv);
        const aesKeyRaw = await window.crypto.subtle.decrypt({ name: "RSA-OAEP" }, privateKey, encryptedAesKeyBuffer);
        const aesKey = await window.crypto.subtle.importKey("raw", aesKeyRaw, { name: "AES-GCM" }, false, ["decrypt"]);
        const decryptedMessage = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv: ivBuffer }, aesKey, encryptedMessageBuffer);
        return new TextDecoder().decode(decryptedMessage);
    } catch (e) {
        console.error("Decryption failed:", e);
        return "[Decryption Failed]";
    }
}

async function decryptMessageLegacy(base64Cipher, privateKey){
    const cipherBuffer=base64ToArrayBuffer(base64Cipher);
    try{
        const decrypted=await window.crypto.subtle.decrypt({name:"RSA-OAEP"},privateKey,cipherBuffer);
        return new TextDecoder().decode(decrypted);
    }catch(e){return "[Decryption Failed]"}
}

const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';function makeId(){const a=new Uint32Array(12);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<a.length;i++)a[i]=Math.random()*4294967296;let s='';for(let i=0;i<12;i++){s+=alphabet[a[i]%alphabet.length];if(i%4===3&&i!==11)s+='-'}return'ZY-'+s}
function initId(){let id=localStorage.getItem('zoyra_preview_id');if(!id){id=makeId();localStorage.setItem('zoyra_preview_id',id)}document.getElementById('profileIdDisplay').textContent=id}
function openEditProfileModal(){document.getElementById('editProfileName').value=localStorage.getItem('zoyra_display_name')||'';document.getElementById('editProfileModal').classList.add('show')}
function saveProfileFromModal(){const name=document.getElementById('editProfileName').value.trim();if(!name){showToast('Please enter a name');return}localStorage.setItem('zoyra_display_name',name);loadProfile();closeModal('editProfileModal');showToast('Profile saved.')}
function copyId(){const id=document.getElementById('profileIdDisplay').textContent;if(navigator.clipboard)navigator.clipboard.writeText(id).then(()=>showToast('ID copied.'));else showToast('Select and copy your ID manually.')}

function go(id,btn){
  document.getElementById('chatRoom').classList.remove('active');
  document.getElementById('bottomNav').style.display='flex';
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  window.scrollTo(0,0);
  if(id==='chats'){unreadMessages={};const navBadge=document.getElementById('navBadge');if(navBadge){navBadge.style.display='none';navBadge.textContent='0'}renderChats();}
  if(id==='contacts'){renderContacts();}
  if(id==='calls')renderCallHistory();
}

function showToast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function playNotificationSound(){try{const audioCtx=new(window.AudioContext||window.webkitAudioContext)();const oscillator=audioCtx.createOscillator();const gainNode=audioCtx.createGain();oscillator.connect(gainNode);gainNode.connect(audioCtx.destination);oscillator.type='sine';oscillator.frequency.setValueAtTime(800,audioCtx.currentTime);gainNode.gain.setValueAtTime(0.1,audioCtx.currentTime);oscillator.start();oscillator.stop(audioCtx.currentTime+0.15)}catch(e){}}
let ringtoneCtx=null;let ringtoneInterval=null;let ringbackCtx=null;let ringbackInterval=null;
function startRingtone(){try{ringtoneCtx=new(window.AudioContext||window.webkitAudioContext)();let ringCount=0;const maxRings=30;function playRing(){if(ringCount>=maxRings){stopRingtone();return}const osc=ringtoneCtx.createOscillator();const gain=ringtoneCtx.createGain();osc.connect(gain);gain.connect(ringtoneCtx.destination);osc.frequency.setValueAtTime(440,ringtoneCtx.currentTime);osc.frequency.setValueAtTime(480,ringtoneCtx.currentTime+0.4);gain.gain.setValueAtTime(0.2,ringtoneCtx.currentTime);gain.gain.exponentialRampToValueAtTime(0.01,ringtoneCtx.currentTime+0.8);osc.start(ringtoneCtx.currentTime);osc.stop(ringtoneCtx.currentTime+0.8);ringCount++}playRing();ringtoneInterval=setInterval(playRing,1500)}catch(e){console.error('Ringtone error:',e)}}
function startRingback(){try{ringbackCtx=new(window.AudioContext||window.webkitAudioContext)();let count=0;function playBeep(){if(count>=30){stopRingback();return}const osc=ringbackCtx.createOscillator();const gain=ringbackCtx.createGain();osc.connect(gain);gain.connect(ringbackCtx.destination);osc.frequency.setValueAtTime(440,ringbackCtx.currentTime);gain.gain.setValueAtTime(0.1,ringbackCtx.currentTime);gain.gain.exponentialRampToValueAtTime(0.01,ringbackCtx.currentTime+1);osc.start(ringbackCtx.currentTime);osc.stop(ringbackCtx.currentTime+1);count++}playBeep();ringbackInterval=setInterval(playBeep,3000)}catch(e){}}
function stopRingtone(){if(ringtoneInterval){clearInterval(ringtoneInterval);ringtoneInterval=null}if(ringtoneCtx){ringtoneCtx.close().catch(()=>{});ringtoneCtx=null}}
function stopRingback(){if(ringbackInterval){clearInterval(ringbackInterval);ringbackInterval=null}if(ringbackCtx){ringbackCtx.close().catch(()=>{});ringbackCtx=null}}
function readContacts(){try{const v=JSON.parse(localStorage.getItem('zoyra_contacts')||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}

function renderContacts(){
  const list=document.getElementById('contactList');if(!list)return;
  const contacts=readContacts();list.innerHTML='';
  if(contacts.length===0){list.innerHTML='<div class="empty"><div class="symbol">👥</div><strong>No contacts added</strong><p>Tap + to add your first contact.</p></div>';return}
  contacts.forEach((contact,index)=>{
    const row=document.createElement('div');row.className='contact-item';
    const avatar=document.createElement('div');avatar.className='chat-avatar r'+(index%6);avatar.textContent=(contact.name||contact.id||'?').slice(0,1).toUpperCase();
    const main=document.createElement('div');main.className='contact-main';
    const strong=document.createElement('div');strong.className='contact-name';strong.textContent=contact.name||'ZOYRA contact';
    const small=document.createElement('div');small.className='contact-id';small.textContent=contact.id||'Unknown ID';
    main.append(strong,small);
    let longPressTriggered=false, scrollDetected=false, pressTimer=null, startY=0;
    const startPress=(e)=>{longPressTriggered=false;scrollDetected=false;startY=e.type.includes('mouse')?e.pageY:e.touches[0].clientY;pressTimer=setTimeout(()=>{longPressTriggered=true;showContactActionMenu(contact.id,contact.name,index)},800)};
    const cancelPress=()=>{if(pressTimer){clearTimeout(pressTimer);pressTimer=null}};
    const checkScroll=(e)=>{const currentY=e.type.includes('mouse')?e.pageY:e.touches[0].clientY;if(Math.abs(currentY-startY)>10){scrollDetected=true;cancelPress()}};
    row.addEventListener('touchstart',startPress,{passive:true});
    row.addEventListener('touchend',(e)=>{cancelPress();if(!longPressTriggered && !scrollDetected){openChatFromContacts(contact.id)}});
    row.addEventListener('touchmove',checkScroll,{passive:true});
    row.addEventListener('mousedown',startPress);
    row.addEventListener('mouseup',(e)=>{cancelPress();if(!longPressTriggered && !scrollDetected){openChatFromContacts(contact.id)}});
    row.addEventListener('mousemove',checkScroll);
    row.addEventListener('mouseleave',cancelPress);
    row.append(avatar,main);list.appendChild(row);
  });
}
function showContactActionMenu(contactId,contactName,index){window._pendingContact={id:contactId,name:contactName,index:index};document.getElementById('contactActionTitle').textContent=contactName||'Contact';document.getElementById('contactActionSubtitle').textContent=contactId;document.getElementById('contactActionModal').classList.add('show')}
function editContactFromModal(){const pc=window._pendingContact;if(!pc)return;closeModal('contactActionModal');document.getElementById('editContactNameInput').value=pc.name||'';document.getElementById('editContactIdInput').value=pc.id||'';document.getElementById('editContactModal').classList.add('show')}
function saveEditedContact(){const pc=window._pendingContact;if(!pc)return;const newName=document.getElementById('editContactNameInput').value.trim();const newId=document.getElementById('editContactIdInput').value.trim().toUpperCase();if(!newName){showToast('Please enter a name');return}if(!/^ZY-(?:[A-HJ-NP-Z2-9]{4}-){2}[A-HJ-NP-Z2-9]{4}$/.test(newId)){showToast('Invalid ID format.');return}const contacts=readContacts();if(contacts[pc.index]){if(contacts[pc.index].id!==newId && publicKeyCache[contacts[pc.index].id]){delete publicKeyCache[contacts[pc.index].id];savePublicKeyCache();}contacts[pc.index].name=newName;contacts[pc.index].id=newId;localStorage.setItem('zoyra_contacts',JSON.stringify(contacts));}closeModal('editContactModal');renderContacts();showToast('Contact updated successfully.')}
function callContactFromModal(){const pc=window._pendingContact;if(!pc)return;closeModal('contactActionModal');openChatFromContacts(pc.id);setTimeout(()=>{startCall('audio')},500)}
function chatContactFromModal(){const pc=window._pendingContact;if(!pc)return;closeModal('contactActionModal');openChatFromContacts(pc.id)}
function deleteContactFromModal(){const pc=window._pendingContact;if(!pc)return;closeModal('contactActionModal');if(!confirm('Delete '+pc.name+'?'))return;const contacts=readContacts();contacts.splice(pc.index,1);localStorage.setItem('zoyra_contacts',JSON.stringify(contacts));renderContacts();showToast('Contact deleted.')}
function showAddContactModal(){document.getElementById('modalContactName').value='';document.getElementById('modalContactId').value='';document.getElementById('addContactModal').classList.add('show')}
function addContactFromModal(){const id=document.getElementById('modalContactId').value.trim().toUpperCase();const name=document.getElementById('modalContactName').value.trim();if(!/^ZY-(?:[A-HJ-NP-Z2-9]{4}-){2}[A-HJ-NP-Z2-9]{4}$/.test(id)){showToast('Enter ID in format ZY-XXXX-XXXX-XXXX.');return}if(id===localStorage.getItem('zoyra_preview_id')){showToast('You cannot add your own ID.');return}const contacts=readContacts();if(contacts.some(c=>c.id===id)){showToast('ID already in contacts.');return}contacts.push({id,name});localStorage.setItem('zoyra_contacts',JSON.stringify(contacts));closeModal('addContactModal');renderContacts();showToast('Contact saved.')}
function openChatFromContacts(contactId){document.getElementById('bottomNav').style.display='none';document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById('chats').classList.add('active');document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active'));document.querySelector('[data-screen="chats"]').classList.add('active');window.scrollTo(0,0);openChat(contactId)}

function showBlockedContacts(){
  const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');
  const list=document.getElementById('blockedContactsList');list.innerHTML='';
  if(blocked.length===0){list.innerHTML='<div style="text-align:center;color:var(--text-muted);padding:20px;">No blocked contacts.</div>';}
  else{blocked.forEach((id,index)=>{const item=document.createElement('div');item.className='blocked-item';item.innerHTML=`<div class="blocked-item-info"><div style="font-weight:600;font-size:14px;">Blocked User</div><div class="blocked-item-id">${id}</div></div><button class="unblock-btn" onclick="unblockContact(${index})">Unblock</button>`;list.appendChild(item);})}
  document.getElementById('blockedContactsModal').classList.add('show');
}
function unblockContact(index){const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');blocked.splice(index,1);localStorage.setItem('zoyra_blocked',JSON.stringify(blocked));showBlockedContacts();showToast('User unblocked.')}

function showDebugPanel(){
  const myId=localStorage.getItem('zoyra_preview_id');
  let html=`<div class="debug-row"><span class="label">My ZOYRA ID:</span><span class="value ${myId?'ok':'err'}">${myId||'NOT SET'}</span></div>`;
  html+=`<div class="debug-row"><span class="label">Private Key:</span><span class="value ${localStorage.getItem('zoyra_private_key')?'ok':'err'}">${localStorage.getItem('zoyra_private_key')?'✅ Present':'❌ Missing'}</span></div>`;
  html+=`<div class="debug-row"><span class="label">App Version:</span><span class="value">${APP_VERSION}</span></div>`;
  document.getElementById('debugContent').innerHTML=html;
  document.getElementById('debugModal').classList.add('show');
}
async function runDebugCheck(){
  const myId=localStorage.getItem('zoyra_preview_id');
  if(!myId){document.getElementById('debugContent').innerHTML='<div style="color:var(--danger);padding:10px;">❌ No ZOYRA ID found.</div>';return}
  document.getElementById('debugContent').innerHTML='<div style="padding:10px;">🔄 Checking Firebase...</div>';
  try{
    const myDoc=await db.collection('users').doc(myId).get();
    let html=`<div class="debug-row"><span class="label">My ID:</span><span class="value ok">${myId}</span></div>`;
    html+=`<div class="debug-row"><span class="label">Firebase User Doc:</span><span class="value ${myDoc.exists?'ok':'err'}">${myDoc.exists?'✅ Exists':'❌ Missing'}</span></div>`;
    document.getElementById('debugContent').innerHTML=html;
  }catch(err){document.getElementById('debugContent').innerHTML=`<div style="color:var(--danger);padding:10px;">❌ Firebase Error: ${err.message}</div>`;}
}
function clearKeyCache(){if(!confirm('Clear cached public keys?'))return;publicKeyCache={};localStorage.removeItem('zoyra_key_cache');showToast('Key cache cleared. 🔑');}

function getChatId(id1,id2){return[id1,id2].sort().join('|')}
let activeChatId=null;let unsubscribeMessages=null;let unsubscribeTyping=null;let unsubscribeStatus=null;let unsubscribeInbox=null;let lastMsgCount=0;

function listenForInbox(){
  if(unsubscribeInbox)unsubscribeInbox();
  const myId=localStorage.getItem('zoyra_preview_id');if(!myId)return;
  const inboxRef=db.collection('users').doc(myId).collection('inbox').orderBy('timestamp','desc');
  unsubscribeInbox=inboxRef.onSnapshot(async(snapshot)=>{
    const requestsList=document.getElementById('requestsList');
    const requestsSection=document.getElementById('requestsSection');
    const requestsCount=document.getElementById('requestsCount');
    const navBadge=document.getElementById('navBadge');
    const contacts=readContacts();
    const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');
    let requestCount=0;
    requestsList.innerHTML='';
    snapshot.forEach(doc=>{
      const data=doc.data();const reqId=doc.id;const senderId=data.senderId;
      if(blocked.includes(senderId)){db.collection('users').doc(myId).collection('inbox').doc(reqId).delete().catch(()=>{});return;}
      const isSavedContact=contacts.some(c=>c.id===senderId);
      if(isSavedContact){
        if(data.chatId){db.collection('chats').doc(data.chatId).collection('messages').doc(reqId).update({status:'delivered'}).catch(()=>{})}
        if(activeChatId!==senderId){playNotificationSound();showToast(`New message from ${data.senderName||senderId}`);unreadMessages[senderId]=(unreadMessages[senderId]||0)+1;renderChats();}
        db.collection('users').doc(myId).collection('inbox').doc(reqId).delete().catch(e=>console.error(e));
        return;
      }
      requestCount++;
      const item=document.createElement('div');item.style.cssText='display:flex;align-items:center;gap:10px;padding:10px;background:var(--surface);border-radius:10px;margin-bottom:8px;border:1px solid var(--border)';
      const avatar=document.createElement('div');avatar.style.cssText='width:40px;height:40px;border-radius:50%;background:var(--tg-accent);color:#fff;display:grid;place-items:center;font-weight:700;flex-shrink:0';avatar.textContent=(data.senderName||senderId||'?').slice(0,1).toUpperCase();
      const info=document.createElement('div');info.style.cssText='flex:1;min-width:0';
      const nameEl=document.createElement('strong');nameEl.textContent=data.senderName||'Unknown';
      const idEl=document.createElement('small');idEl.style.cssText='font-size:12px;color:var(--text-muted)';idEl.textContent=senderId;
      info.append(nameEl,idEl);
      const actions=document.createElement('div');actions.style.cssText='display:flex;gap:6px';
      const acceptBtn=document.createElement('button');acceptBtn.style.cssText='padding:6px 10px;font-size:11px;border-radius:6px;font-weight:700;background:var(--success);color:#fff;border:none';acceptBtn.textContent='✓ Accept';acceptBtn.onclick=()=>acceptRequest(senderId,data.senderName,data.chatId,reqId);
      const blockBtn=document.createElement('button');blockBtn.style.cssText='padding:6px 10px;font-size:11px;border-radius:6px;font-weight:700;background:var(--surface-2);color:var(--text);border:1px solid var(--border)';blockBtn.textContent='✕ Block';blockBtn.onclick=()=>blockRequest(reqId,senderId);
      actions.append(acceptBtn,blockBtn);item.append(avatar,info,actions);requestsList.appendChild(item);
    });
    if(requestCount>0){requestsSection.style.display='block';requestsCount.textContent=`${requestCount} new`;navBadge.textContent=requestCount;navBadge.style.display='block';}
    else{requestsSection.style.display='none';navBadge.style.display='none'}
  });
}
async function acceptRequest(senderId,senderName,chatId,reqId){const myId=localStorage.getItem('zoyra_preview_id');const contacts=readContacts();if(!contacts.some(c=>c.id===senderId)){contacts.push({id:senderId,name:senderName||''});localStorage.setItem('zoyra_contacts',JSON.stringify(contacts))}await db.collection('users').doc(myId).collection('inbox').doc(reqId).delete();showToast('Contact accepted!');renderContacts();renderChats();openChat(senderId);}
async function blockRequest(reqId,senderId){const myId=localStorage.getItem('zoyra_preview_id');if(!confirm(`Block ${senderId}?`))return;const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');if(!blocked.includes(senderId)){blocked.push(senderId);localStorage.setItem('zoyra_blocked',JSON.stringify(blocked))}await db.collection('users').doc(myId).collection('inbox').doc(reqId).delete();showToast('User blocked.');}

function renderChats(){
  const list=document.getElementById('chatList');if(!list)return;
  const contacts=readContacts();
  const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');
  list.innerHTML='';
  const activeContacts = contacts.filter(c => !blocked.includes(c.id));
  if(activeContacts.length===0){list.innerHTML='<div class="empty"><div class="symbol">💬</div><strong>No conversations yet</strong><p>Add a contact to start chatting.</p></div>';return}
  activeContacts.forEach((c,idx)=>{
    const row=document.createElement('div');row.className='chat-item';
    const av=document.createElement('div');av.className='chat-avatar r'+(idx%6);av.textContent=(c.name||c.id||'?').slice(0,1).toUpperCase();
    const main=document.createElement('div');main.className='chat-main';
    const topRow=document.createElement('div');topRow.className='chat-top';
    const name=document.createElement('div');name.className='chat-name';name.textContent=c.name||c.id;
    const time=document.createElement('div');time.className='chat-time';time.textContent='';
    topRow.append(name,time);
    const preview=document.createElement('div');preview.className='chat-preview';
    const previewText=document.createElement('span');previewText.textContent='Tap to open chat';preview.appendChild(previewText);
    if(unreadMessages[c.id]&&unreadMessages[c.id]>0){const badge=document.createElement('span');badge.className='chat-badge';badge.textContent=unreadMessages[c.id];preview.appendChild(badge)}
    main.append(topRow,preview);
    const swipeActions=document.createElement('div');swipeActions.className='swipe-actions';
    const delBtn=document.createElement('button');delBtn.className='swipe-delete';delBtn.textContent='Delete';delBtn.onclick=(e)=>{e.stopPropagation();deleteChatById(c.id);row.classList.remove('swiped')};
    const blockBtn=document.createElement('button');blockBtn.className='swipe-block';blockBtn.textContent='Block';blockBtn.onclick=(e)=>{e.stopPropagation();blockContactById(c.id);row.classList.remove('swiped')};
    swipeActions.append(delBtn,blockBtn);row.append(av,main,swipeActions);
    let startX=0;let isSwiping=false;
    const handleStart=(e)=>{startX=e.type.includes('mouse')?e.pageX:e.touches[0].clientX;isSwiping=true};
    const handleMove=(e)=>{if(!isSwiping)return;const currentX=e.type.includes('mouse')?e.pageX:e.touches[0].clientX;const diff=startX-currentX;if(diff>50){row.classList.add('swiped')}else if(diff<-20){row.classList.remove('swiped')}};
    const handleEnd=()=>{isSwiping=false};
    row.addEventListener('mousedown',handleStart);row.addEventListener('touchstart',handleStart,{passive:true});
    row.addEventListener('mousemove',handleMove);row.addEventListener('touchmove',handleMove,{passive:true});
    row.addEventListener('mouseup',handleEnd);row.addEventListener('mouseleave',handleEnd);row.addEventListener('touchend',handleEnd);
    row.addEventListener('click',()=>{if(!row.classList.contains('swiped'))openChat(c.id)});
    list.appendChild(row);
  });
}
function deleteChatById(id){if(!confirm('Delete chat with '+id+'?'))return;const myId=localStorage.getItem('zoyra_preview_id');const chatId=getChatId(myId,id);db.collection('chats').doc(chatId).collection('messages').get().then(snap=>{const batch=db.batch();snap.forEach(doc=>batch.delete(doc.ref));return batch.commit()}).then(()=>{showToast('Chat deleted');renderChats()}).catch(e=>showToast('Failed to delete'))}
function blockContactById(id){if(!confirm('Block '+id+'?'))return;const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');if(!blocked.includes(id)){blocked.push(id);localStorage.setItem('zoyra_blocked',JSON.stringify(blocked))}showToast('User blocked');renderChats()}
function filterChats(query){const items=document.querySelectorAll('#chatList .chat-item');const q=query.toLowerCase();items.forEach(item=>{const name=item.querySelector('.chat-name').textContent.toLowerCase();item.style.display=name.includes(q)?'flex':'none'})}
function filterContacts(query){const items=document.querySelectorAll('#contactList .contact-item');const q=query.toLowerCase();items.forEach(item=>{const name=item.querySelector('.contact-name').textContent.toLowerCase();const id=item.querySelector('.contact-id').textContent.toLowerCase();item.style.display=(name.includes(q)||id.includes(q))?'flex':'none'})}
function startChat(){const id=prompt('Enter the ZOYRA ID:');if(!id)return;const clean=id.trim().toUpperCase();if(!/^ZY-(?:[A-HJ-NP-Z2-9]{4}-){2}[A-HJ-NP-Z2-9]{4}$/.test(clean)){showToast('Invalid ID format.');return}const contacts=readContacts();if(!contacts.some(c=>c.id===clean)){contacts.push({id:clean,name:''});localStorage.setItem('zoyra_contacts',JSON.stringify(contacts));renderContacts()}openChat(clean)}

function openChat(id){
  const contact=readContacts().find(c=>c.id===id);if(!contact){showToast('Contact not found.');return}
  activeChatId=id;lastMsgCount=0;unreadMessages[id]=0;
  renderChats();
  document.getElementById('chatRoom').classList.add('active');
  document.getElementById('bottomNav').style.display='none';
  document.getElementById('chatTitle').textContent=contact.name||'ZOYRA contact';
  document.getElementById('chatSubtitle').innerHTML='<span class="online-indicator online"></span>Online';
  document.getElementById('chatAvatar').textContent=(contact.name||id).slice(0,1).toUpperCase();
  document.getElementById('messageInput').value='';
  renderMessages();listenForTyping();listenForStatus();
  setTimeout(()=>{document.getElementById('messageInput').focus()},300);
}
function closeChat(){
  activeChatId=null;
  document.getElementById('chatRoom').classList.remove('active');
  document.getElementById('bottomNav').style.display='flex';
  if(unsubscribeMessages){unsubscribeMessages();unsubscribeMessages=null}
  if(unsubscribeTyping){unsubscribeTyping();unsubscribeTyping=null}
  if(unsubscribeStatus){unsubscribeStatus();unsubscribeStatus=null}
  document.getElementById('typingIndicator').style.display='none';
  renderChats();
}
function showChatMenu(){document.getElementById('chatOptionsModal').classList.add('show')}
async function deleteCurrentChat(){
  if(!activeChatId)return;
  if(!confirm(`Delete entire chat with ${activeChatId}?`))return;
  const myId=localStorage.getItem('zoyra_preview_id');
  const chatId=getChatId(myId,activeChatId);
  try{
    const snapshot=await db.collection('chats').doc(chatId).collection('messages').get();
    const batch=db.batch();
    snapshot.forEach(doc=>{
      batch.delete(doc.ref);
      delete sentMessagesCache[doc.id];
    });
    await batch.commit();
    saveSentCache();
    showToast('Chat deleted.');
    closeChat();
  }catch(e){console.error(e);showToast('Failed to delete chat.')}
}
function blockCurrentContact(){if(!activeChatId)return;if(!confirm(`Block ${activeChatId}?`))return;const blocked=JSON.parse(localStorage.getItem('zoyra_blocked')||'[]');if(!blocked.includes(activeChatId)){blocked.push(activeChatId);localStorage.setItem('zoyra_blocked',JSON.stringify(blocked))}showToast('User blocked.');closeChat()}

function listenForStatus(){
  if(unsubscribeStatus)unsubscribeStatus();
  unsubscribeStatus=db.collection('users').doc(activeChatId).onSnapshot(doc=>{
    if(!doc.exists){document.getElementById('chatSubtitle').innerHTML='<span class="online-indicator offline"></span>Offline';return}
    const data=doc.data();
    if(data.isOnline && data.lastSeen && data.lastSeen.toMillis){
      const diff=Date.now()-data.lastSeen.toMillis();
      document.getElementById('chatSubtitle').innerHTML=diff<120000?'<span class="online-indicator online"></span>Online':'<span class="online-indicator offline"></span>Offline';
    }else{document.getElementById('chatSubtitle').innerHTML='<span class="online-indicator offline"></span>Offline'}
  });
}
function listenForTyping(){
  if(unsubscribeTyping)unsubscribeTyping();
  const myId=localStorage.getItem('zoyra_preview_id');const chatId=getChatId(myId,activeChatId);
  const typingRef=db.collection('chats').doc(chatId).collection('typing').doc(activeChatId);
  unsubscribeTyping=typingRef.onSnapshot(doc=>{
    document.getElementById('typingIndicator').style.display=(doc.exists&&doc.data().isTyping)?'block':'none';
  });
}

let isCurrentlyTyping = false;
let typingTimeout;
document.getElementById('messageInput').addEventListener('input',()=>{
  if(!activeChatId)return;
  const myId=localStorage.getItem('zoyra_preview_id');const chatId=getChatId(myId,activeChatId);
  const typingRef=db.collection('chats').doc(chatId).collection('typing').doc(myId);
  if(!isCurrentlyTyping){typingRef.set({isTyping:true,timestamp:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});isCurrentlyTyping = true;}
  clearTimeout(typingTimeout);
  typingTimeout=setTimeout(()=>{typingRef.set({isTyping:false});isCurrentlyTyping = false;},2000);
});
async function renderMessages(){
  if(!activeChatId)return;
  if(unsubscribeMessages){unsubscribeMessages()}
  const box=document.getElementById('messageList');
  const myId=localStorage.getItem('zoyra_preview_id');
  const chatId=getChatId(myId,activeChatId);
  const q=db.collection('chats').doc(chatId).collection('messages').orderBy('timestamp','asc');
  const myPrivateKey=await getPrivateKey();
  
  unsubscribeMessages=q.onSnapshot(async(snapshot)=>{
    const hasNewMessages = snapshot.size > lastMsgCount;
    if(!hasNewMessages && lastMsgCount!==0 && box.children.length>1){
      snapshot.forEach(doc=>{
        const m=doc.data();const msgId=doc.id;
        const msgEl=box.querySelector(`[data-msgid="${msgId}"]`);
        if(msgEl && m.senderId===myId){
          const ticksEl=msgEl.querySelector('.msg-ticks');
          if(ticksEl){
            const status=m.status||'sent';ticksEl.className='msg-ticks '+status;
            ticksEl.innerHTML=status==='read'?'<span style="color:#4caf50">✓✓</span>':status==='delivered'?'<span style="color:#a0c4e8">✓✓</span>':'<span style="color:#7a8b99">✓</span>';
          }
        }
        if(m.senderId!==myId && m.status!=='read'){db.collection('chats').doc(chatId).collection('messages').doc(msgId).update({status:'read'}).catch(()=>{})}
      });
      return;
    }
    if(lastMsgCount === 0) box.innerHTML='';
    if(snapshot.empty){if(lastMsgCount === 0){const empty=document.createElement('div');empty.className='empty';empty.textContent='No messages yet. Say hi! 👋';box.appendChild(empty);}lastMsgCount=0;return;}
    if(!snapshot.empty&&snapshot.size>lastMsgCount&&lastMsgCount!==0){const lastDoc=snapshot.docs[snapshot.docs.length-1];if(lastDoc.data().senderId!==myId)playNotificationSound();}
    lastMsgCount=snapshot.size;
    let appended = false;
    for(const doc of snapshot.docs){
      const m=doc.data();const msgId=doc.id;
      if(box.querySelector(`[data-msgid="${msgId}"]`)) continue;
      const isMine=m.senderId===myId;
      const msg=document.createElement('div');msg.className='msg '+(isMine?'mine':'theirs');msg.setAttribute('data-msgid',msgId);
      const body=document.createElement('div');
      if(isMine&&sentMessagesCache[msgId]){body.textContent=sentMessagesCache[msgId];}
      else if(m.isEncrypted && m.encryptedMessage) {
        try{body.textContent=await decryptMessageHybrid({encryptedAesKey: m.encryptedAesKey, encryptedMessage: m.encryptedMessage, iv: m.iv}, myPrivateKey);}
        catch(err){body.textContent='[Decryption Failed]';}
      } else if(m.isEncrypted && m.text) {
        try{body.textContent=await decryptMessageLegacy(m.text, myPrivateKey);}
        catch(err){body.textContent='[Decryption Failed]';}
      } else {body.textContent='[Blocked or Invalid]';}
      msg.appendChild(body);
      const meta=document.createElement('div');meta.className='msg-meta';
      const stamp=document.createElement('span');stamp.className='msg-time';
      stamp.textContent=m.timestamp&&m.timestamp.toDate?new Date(m.timestamp.toDate()).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'sending...';
      if(isMine){
        const ticks=document.createElement('span');const status=m.status||'sent';ticks.className='msg-ticks '+status;
        ticks.innerHTML=status==='read'?'<span style="color:#4caf50">✓✓</span>':status==='delivered'?'<span style="color:#a0c4e8">✓✓</span>':'<span style="color:#7a8b99">✓</span>';
        meta.appendChild(stamp);meta.appendChild(ticks);
      }else{
        meta.appendChild(stamp);
        if(m.status!=='read'){db.collection('chats').doc(chatId).collection('messages').doc(msgId).update({status:'read'}).catch(()=>{})}
      }
      if(isMine){const delBtn=document.createElement('button');delBtn.className='msg-del';delBtn.innerHTML='🗑️';delBtn.addEventListener('click',()=>deleteMessage(chatId,msgId));meta.appendChild(delBtn);}
      msg.appendChild(meta);box.appendChild(msg);appended = true;
    }
    if(appended || lastMsgCount === 1) box.scrollTop=box.scrollHeight;
  },(err)=>{console.error(err)});
}
window.deleteMessage=function(chatId,msgId){if(!confirm('Delete this message?'))return;db.collection('chats').doc(chatId).collection('messages').doc(msgId).delete().then(()=>{delete sentMessagesCache[msgId];saveSentCache();showToast('Message deleted.')}).catch((e)=>showToast('Failed to delete.'))};

async function sendMessage(){
  if(!activeChatId)return;
  const input=document.getElementById('messageInput');const text=input.value.trim();
  if(!text){showToast('Write a message first.');return}
  const myId=localStorage.getItem('zoyra_preview_id');const chatId=getChatId(myId,activeChatId);
  db.collection('chats').doc(chatId).collection('typing').doc(myId).set({isTyping:false});
  showToast('Encrypting... 🔒');
  try{
    const friendPublicKey=await getPublicKeyFromDB(activeChatId,4);
    if(!friendPublicKey){showToast('❌ Friend\'s key not found! Ask them to open the app.');return}
    const encryptedPayload = await encryptMessageHybrid(text, friendPublicKey);
    const docRef=await db.collection('chats').doc(chatId).collection('messages').add({
      encryptedAesKey: encryptedPayload.encryptedAesKey, encryptedMessage: encryptedPayload.encryptedMessage, iv: encryptedPayload.iv,
      isEncrypted:true, senderId:myId, status:'sent', timestamp:firebase.firestore.FieldValue.serverTimestamp()
    });
    sentMessagesCache[docRef.id]=text;saveSentCache();
    const myName=localStorage.getItem('zoyra_display_name')||'Anonymous';
    await db.collection('users').doc(activeChatId).collection('inbox').doc(docRef.id).set({
      chatId:chatId, senderId:myId, senderName:myName, encryptedAesKey: encryptedPayload.encryptedAesKey, encryptedMessage: encryptedPayload.encryptedMessage, iv: encryptedPayload.iv,
      isEncrypted:true, status:'sent', timestamp:firebase.firestore.FieldValue.serverTimestamp()
    });
    showToast('Sent! 🔐');input.value='';
  }catch(e){console.error(e);showToast('Failed to send. Check network.')}
}
document.getElementById('messageInput').addEventListener('keydown',e=>{if(e.key==='Enter')sendMessage()});

let localStream,remoteStream,peerConnection;
const servers={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun2.l.google.com:19302'},{urls:'stun:stun3.l.google.com:19302'},{urls:'stun:stun4.l.google.com:19302'}]};
let callListener=null;let callTimerInterval;let callStartTime=0;let currentCallType='video';
let pendingIncomingCall=null;let currentFacingMode='user';let isSpeakerOn=false;

async function setAudioOutput(deviceId){try{const remoteVideo=document.getElementById('remoteVideo');if(remoteVideo && typeof remoteVideo.setSinkId==='function'){await remoteVideo.setSinkId(deviceId);return true}}catch(e){}return false;}
async function getAudioDevices(){try{const devices=await navigator.mediaDevices.enumerateDevices();return devices.filter(d=>d.kind==='audiooutput')}catch(e){return []}}
async function routeAudioToEarpiece(){const devices=await getAudioDevices();const earpiece=devices.find(d=>d.label.toLowerCase().includes('earpiece')) || devices[0];if(earpiece){await setAudioOutput(earpiece.deviceId);return true}return false}
async function routeAudioToSpeaker(){const devices=await getAudioDevices();const speaker=devices.find(d=>d.label.toLowerCase().includes('speaker')) || devices[devices.length-1];if(speaker){await setAudioOutput(speaker.deviceId);return true}return false}

async function toggleSpeaker(){
  isSpeakerOn=!isSpeakerOn;const btn=document.getElementById('speakerBtn');
  if(isSpeakerOn){btn.innerHTML='🔊<span class="call-btn-label">Speaker</span>';btn.classList.add('active-toggle');await routeAudioToSpeaker();showToast('🔊 Speaker ON');}
  else{btn.innerHTML='🔈<span class="call-btn-label">Earpiece</span>';btn.classList.remove('active-toggle');await routeAudioToEarpiece();showToast('🔈 Earpiece ON');}
}
async function toggleVideo(){
  if(!localStream||!peerConnection)return;
  const videoTrack=localStream.getVideoTracks()[0];
  if(videoTrack){videoTrack.enabled=!videoTrack.enabled;const btn=document.getElementById('videoBtn');btn.innerHTML=videoTrack.enabled?'📹<span class="call-btn-label">Video</span>':'📹<span class="call-btn-label">Video Off</span>';btn.classList.toggle('active-toggle',!videoTrack.enabled);document.getElementById('localVideo').style.display=videoTrack.enabled?'block':'none';showToast(videoTrack.enabled?'Video ON':'Video OFF');}
  else{showToast('⚠️ Start a video call to use video')}
}
function toggleMute(){if(localStream){const audioTrack=localStream.getAudioTracks()[0];if(audioTrack){audioTrack.enabled=!audioTrack.enabled;const btn=document.getElementById('muteBtn');btn.innerHTML=audioTrack.enabled?'🎤<span class="call-btn-label">Mute</span>':'🔇<span class="call-btn-label">Unmute</span>';btn.classList.toggle('active-toggle',!audioTrack.enabled);showToast(audioTrack.enabled?'Unmuted':'Muted')}}}

async function startCall(type='video'){
  if(!activeChatId)return;
  const myId=localStorage.getItem('zoyra_preview_id');const chatId=getChatId(myId,activeChatId);
  const contact=readContacts().find(c=>c.id===activeChatId);
  document.getElementById('callAvatar').textContent=(contact?.name||activeChatId).slice(0,1).toUpperCase();
  currentCallType=type;currentFacingMode='user';isSpeakerOn=false;
  try{
    showToast(`Requesting ${type==='audio'?'Microphone':'Camera'}...`);
    localStream=await navigator.mediaDevices.getUserMedia(type==='audio'?{audio:{echoCancellation:true,noiseSuppression:true}}:{video:{facingMode:'user'},audio:{echoCancellation:true,noiseSuppression:true}});
    document.getElementById('localVideo').style.display=type==='audio'?'none':'block';
    document.getElementById('localVideo').srcObject=localStream;
    document.getElementById('callOverlay').style.display='flex';
    document.getElementById('callControlsIncoming').style.display='none';
    document.getElementById('callControlsActive').style.display='flex';
    document.getElementById('videoBtn').style.display=type==='audio'?'grid':'none';
    if(type==='audio'){await routeAudioToEarpiece();document.getElementById('speakerBtn').innerHTML='🔈<span class="call-btn-label">Earpiece</span>';}
    else{document.getElementById('speakerBtn').innerHTML='🔊<span class="call-btn-label">Speaker</span>';}
    document.getElementById('callStatusText').textContent='Requesting...';document.getElementById('callSubStatus').textContent='Connecting to server';document.getElementById('callTimer').textContent='00:00';
    peerConnection=new RTCPeerConnection(servers);
    localStream.getTracks().forEach(track=>peerConnection.addTrack(track,localStream));
    peerConnection.onicecandidate=event=>{if(event.candidate){db.collection('calls').doc(chatId).collection('ice').add({candidate:event.candidate.toJSON(),sender:myId,timestamp:firebase.firestore.FieldValue.serverTimestamp()})}};
    let remoteStreamSet=false;
    peerConnection.ontrack=event=>{if(!remoteStreamSet){remoteStreamSet=true;document.getElementById('remoteVideo').srcObject=event.streams[0];document.getElementById('callStatusText').textContent='Connected';document.getElementById('callSubStatus').textContent='';stopRingback();callStartTime=Date.now();startCallTimer();}};
    peerConnection.oniceconnectionstatechange=()=>{if(peerConnection.iceConnectionState==='failed'){showToast('Connection failed');endCall()}};
    const offer=await peerConnection.createOffer();await peerConnection.setLocalDescription(offer);
    await db.collection('calls').doc(chatId).set({offer:{type:offer.type,sdp:offer.sdp},caller:myId,callee:activeChatId,callType:type,status:'ringing',handled:false,timestamp:firebase.firestore.FieldValue.serverTimestamp()});
    document.getElementById('callStatusText').textContent='Ringing...';document.getElementById('callSubStatus').textContent='Waiting for answer';
    startRingback();
    callListener=db.collection('calls').doc(chatId).onSnapshot(async doc=>{
      if(!doc.exists)return;const data=doc.data();
      if(data.status==='answered' && data.answer && !peerConnection.currentRemoteDescription){await peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer))}
      if(data.status==='ended'){showToast('Call ended');endCallUI()}
      if(data.status==='rejected'){showToast('Call rejected');endCallUI()}
    });
    db.collection('calls').doc(chatId).collection('ice').onSnapshot(snapshot=>{snapshot.docChanges().forEach(change=>{if(change.type==='added'){const data=change.doc.data();if(data.sender!==myId){peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate)).catch(e=>console.error(e))}}})});
    setTimeout(()=>{if(peerConnection && document.getElementById('callStatusText').textContent!=='Connected'){showToast('No answer');db.collection('calls').doc(chatId).update({status:'ended'}).catch(()=>{});endCall()}},45000);
  }catch(err){console.error(err);showToast('Camera/Mic access denied.');endCallUI()}
}

function listenForIncomingCalls(){
  const myId=localStorage.getItem('zoyra_preview_id');if(!myId)return;
  db.collection('calls').where('callee','==',myId).where('status','==','ringing').onSnapshot(snapshot=>{
    snapshot.docChanges().forEach(change=>{if(change.type==='added'){const callData=change.doc.data();if(!callData.handled){handleIncomingCall(change.doc.id,callData);change.doc.ref.update({handled:true}).catch(()=>{})}}});
  });
}

function handleIncomingCall(chatId,callData){
  if(pendingIncomingCall)return;
  const callerId=callData.caller;const callType=callData.callType||'video';
  const contact=readContacts().find(c=>c.id===callerId);const callerName=contact?.name||callerId;
  pendingIncomingCall={chatId,callData,callerId,callType,callerName};
  document.getElementById('callAvatar').textContent=callerName.slice(0,1).toUpperCase();
  document.getElementById('callStatusText').textContent=`${callType==='audio'?'Audio':'Video'} Call`;
  document.getElementById('callSubStatus').textContent=`from ${callerName}`;
  document.getElementById('callControlsIncoming').style.display='flex';
  document.getElementById('callControlsActive').style.display='none';
  document.getElementById('callOverlay').style.display='flex';
  startRingtone();
  setTimeout(()=>{if(pendingIncomingCall&&pendingIncomingCall.chatId===chatId){rejectIncomingCall()}},45000);
}

async function acceptIncomingCall(){
  if(!pendingIncomingCall)return;stopRingtone();
  const{chatId,callData,callerId,callType}=pendingIncomingCall;
  const myId=localStorage.getItem('zoyra_preview_id');
  activeChatId=callerId;currentCallType=callType;currentFacingMode='user';isSpeakerOn=false;
  document.getElementById('callControlsIncoming').style.display='none';
  document.getElementById('callControlsActive').style.display='flex';
  document.getElementById('callStatusText').textContent='Connecting...';document.getElementById('callSubStatus').textContent='';
  document.getElementById('videoBtn').style.display=callType==='audio'?'grid':'none';
  try{
    localStream=await navigator.mediaDevices.getUserMedia(callType==='audio'?{audio:{echoCancellation:true,noiseSuppression:true}}:{video:{facingMode:'user'},audio:{echoCancellation:true,noiseSuppression:true}});
    document.getElementById('localVideo').style.display=callType==='audio'?'none':'block';
    document.getElementById('localVideo').srcObject=localStream;
    if(callType==='audio'){await routeAudioToEarpiece();document.getElementById('speakerBtn').innerHTML='🔈<span class="call-btn-label">Earpiece</span>';}
    else{document.getElementById('speakerBtn').innerHTML='🔊<span class="call-btn-label">Speaker</span>';}
    peerConnection=new RTCPeerConnection(servers);
    localStream.getTracks().forEach(track=>peerConnection.addTrack(track,localStream));
    peerConnection.onicecandidate=event=>{if(event.candidate){db.collection('calls').doc(chatId).collection('ice').add({candidate:event.candidate.toJSON(),sender:myId,timestamp:firebase.firestore.FieldValue.serverTimestamp()})}};
    let remoteStreamSet=false;
    peerConnection.ontrack=event=>{if(!remoteStreamSet){remoteStreamSet=true;document.getElementById('remoteVideo').srcObject=event.streams[0];document.getElementById('callStatusText').textContent='Connected';document.getElementById('callSubStatus').textContent='';callStartTime=Date.now();startCallTimer();}};
    await peerConnection.setRemoteDescription(new RTCSessionDescription(callData.offer));
    const answer=await peerConnection.createAnswer();await peerConnection.setLocalDescription(answer);
    await db.collection('calls').doc(chatId).update({answer:{type:answer.type,sdp:answer.sdp},status:'answered'});
    callListener=db.collection('calls').doc(chatId).onSnapshot(doc=>{if(doc.exists && doc.data().status==='ended'){endCallUI()}});
    db.collection('calls').doc(chatId).collection('ice').onSnapshot(snapshot=>{snapshot.docChanges().forEach(change=>{if(change.type==='added'){const data=change.doc.data();if(data.sender!==myId){peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate)).catch(e=>console.error(e))}}})});
    pendingIncomingCall=null;
  }catch(err){console.error(err);showToast('Camera/Mic access denied');endCallUI()}
}

async function rejectIncomingCall(){
  if(!pendingIncomingCall)return;stopRingtone();
  const{chatId,callerId,callType}=pendingIncomingCall;const myId=localStorage.getItem('zoyra_preview_id');
  await db.collection('calls').doc(chatId).update({status:'rejected'}).catch(()=>{});
  saveCallHistory(myId,callType,'missed',0,callerId);
  pendingIncomingCall=null;endCallUI();
}

function startCallTimer(){let seconds=0;const timerEl=document.getElementById('callTimer');clearInterval(callTimerInterval);callTimerInterval=setInterval(()=>{seconds++;const m=Math.floor(seconds/60).toString().padStart(2,'0');const s=(seconds%60).toString().padStart(2,'0');timerEl.textContent=`${m}:${s}`},1000)}

async function endCall(){
  const myId=localStorage.getItem('zoyra_preview_id');
  const savedActiveChatId=activeChatId;
  const savedCallType=currentCallType;
  const chatId=savedActiveChatId?getChatId(myId,savedActiveChatId):null;
  if(chatId){
    await db.collection('calls').doc(chatId).update({status:'ended'}).catch(e=>{});
    db.collection('calls').doc(chatId).collection('ice').get().then(snap=>{snap.forEach(doc=>doc.ref.delete())});
  }
  const duration=Math.floor((Date.now()-callStartTime)/1000);
  if(savedActiveChatId && duration>0){
    saveCallHistory(myId,savedCallType,'outgoing',duration,savedActiveChatId);
  }
  endCallUI();
}

function endCallUI(){
  stopRingtone();stopRingback();clearInterval(callTimerInterval);
  if(peerConnection){try{peerConnection.close()}catch(e){}peerConnection=null}
  if(localStream){localStream.getTracks().forEach(track=>{try{track.stop()}catch(e){}});localStream=null}
  if(callListener){try{callListener()}catch(e){}callListener=null}
  document.getElementById('callOverlay').style.display='none';
  document.getElementById('remoteVideo').srcObject=null;
  document.getElementById('localVideo').srcObject=null;
  document.getElementById('localVideo').style.display='none';
  document.getElementById('videoBtn').style.display='none';
  document.getElementById('callTimer').textContent='00:00';
  document.getElementById('callStatusText').textContent='';
  document.getElementById('callSubStatus').textContent='';
  document.getElementById('muteBtn').innerHTML='🎤<span class="call-btn-label">Mute</span>';
  document.getElementById('muteBtn').classList.remove('active-toggle');
  document.getElementById('speakerBtn').innerHTML='🔊<span class="call-btn-label">Speaker</span>';
  document.getElementById('speakerBtn').classList.remove('active-toggle');
  currentFacingMode='user';isSpeakerOn=false;
  activeChatId=null;
  showToast('Call Ended');
}

async function saveCallHistory(userId,callType,callStatus,duration,contactId){
  const contact=readContacts().find(c=>c.id===contactId);const contactName=contact?.name||contactId;
  try{await db.collection('users').doc(userId).collection('callHistory').add({contactId:contactId,contactName:contactName,callType:callType,callStatus:callStatus,duration:duration,timestamp:firebase.firestore.FieldValue.serverTimestamp()})}catch(e){console.error('Failed to save call history:',e)}
}

let selectedCallHistory=null;let selectedCallDocId=null;
function renderCallHistory(){
  const list=document.getElementById('callHistoryList');if(!list)return;const myId=localStorage.getItem('zoyra_preview_id');if(!myId)return;list.innerHTML='';
  db.collection('users').doc(myId).collection('callHistory').orderBy('timestamp','desc').limit(20).get().then(snapshot=>{
    if(snapshot.empty){list.innerHTML='<div class="empty"><div class="symbol">📞</div><strong>No call history</strong></div>';return}
    let idx=0;snapshot.forEach(doc=>{
      const data=doc.data();const item=document.createElement('div');item.className='call-item';item.onclick=()=>showCallActionMenu(doc.id,data.contactId,data.contactName,data.callType);
      const avatar=document.createElement('div');avatar.className='chat-avatar r'+(idx%6);avatar.textContent=(data.contactName||'?').slice(0,1).toUpperCase();idx++;
      const info=document.createElement('div');info.className='call-main';
      const name=document.createElement('div');name.className='call-name';name.textContent=data.contactName||data.contactId;
      const details=document.createElement('div');details.className='call-details';
      const typeIcon=data.callType==='audio'?'📞':'📹';const statusText=data.callStatus==='incoming'?'Incoming':data.callStatus==='outgoing'?'Outgoing':'Missed';
      const durationText=data.duration>0?` ${Math.floor(data.duration/60)}:${(data.duration%60).toString().padStart(2,'0')}`:'';
      details.innerHTML=`${typeIcon} ${statusText}${durationText}`;info.append(name,details);
      const icon=document.createElement('div');icon.className=`call-icon-arrow ${data.callStatus}`;icon.textContent=data.callStatus==='incoming'?'↙':data.callStatus==='outgoing'?'↗':'✕';
      item.append(avatar,info,icon);list.appendChild(item);
    });
  }).catch(err=>{console.error('Failed to load call history:',err)});
}
function showCallActionMenu(docId,contactId,contactName,callType){selectedCallDocId=docId;selectedCallHistory={contactId,contactName,callType};document.getElementById('callActionTitle').textContent=contactName||contactId;document.getElementById('callActionSubtitle').textContent=contactId;document.getElementById('callActionModal').classList.add('show')}
function callBackFromHistory(){if(!selectedCallHistory)return;closeModal('callActionModal');const contacts=readContacts();if(!contacts.some(c=>c.id===selectedCallHistory.contactId)){contacts.push({id:selectedCallHistory.contactId,name:selectedCallHistory.contactName});localStorage.setItem('zoyra_contacts',JSON.stringify(contacts))}document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById('chats').classList.add('active');document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active'));document.querySelector('[data-screen="chats"]').classList.add('active');document.getElementById('bottomNav').style.display='flex';openChat(selectedCallHistory.contactId);setTimeout(()=>{startCall(selectedCallHistory.callType||'video')},500)}
function openChatFromHistory(){if(!selectedCallHistory)return;closeModal('callActionModal');const contacts=readContacts();if(!contacts.some(c=>c.id===selectedCallHistory.contactId)){contacts.push({id:selectedCallHistory.contactId,name:selectedCallHistory.contactName});localStorage.setItem('zoyra_contacts',JSON.stringify(contacts))}openChatFromContacts(selectedCallHistory.contactId)}
async function removeCallRecord(){
  if(!selectedCallDocId){closeModal('callActionModal');return}
  if(!confirm('Delete this call record?'))return;
  const myId=localStorage.getItem('zoyra_preview_id');
  try{await db.collection('users').doc(myId).collection('callHistory').doc(selectedCallDocId).delete();showToast('Call record deleted.');closeModal('callActionModal');renderCallHistory();}
  catch(err){console.error('Delete failed:',err);showToast('Failed to delete. Check Firebase Rules.');}
}

function showBackupOptions(){if(!localStorage.getItem('zoyra_private_key')){showToast('Keys not ready yet.');return}const existingWords=localStorage.getItem('zoyra_recovery_words');if(existingWords){document.getElementById('recoveryCodeDisplay').textContent=existingWords;document.getElementById('recoveryModalText').textContent='This is your existing recovery code. Keep it safe.';document.getElementById('recoveryModal').classList.add('show')}else{document.getElementById('recoveryModalText').textContent='Write these words down in order.';document.getElementById('backupOptionsModal').classList.add('show')}}
function showRestoreModal(){document.getElementById('restoreIdInput').value=localStorage.getItem('zoyra_preview_id')||'';document.getElementById('restoreCodeInput').value='';document.getElementById('restoreModal').classList.add('show')}
async function shareApp(){const shareData={title:'ZOYRA - Private Chat',text:'Check out ZOYRA — a private encrypted chat app!',url:'https://zoya992.github.io/ZOYRA_App/'};if(navigator.share){try{await navigator.share(shareData)}catch(err){}}else{if(navigator.clipboard){navigator.clipboard.writeText(shareData.url).then(()=>{showToast('Link copied!')})}else{showToast('Copy: '+shareData.url)}}}
function showLegalModal(){document.getElementById('legalModal').classList.add('show')}
function openDeleteAccountModal(){document.getElementById('deleteAccountModal').classList.add('show')}
function showQuickDelete(){if(!confirm('⚠️ This will permanently delete your account. Continue?'))return;const myId=localStorage.getItem('zoyra_preview_id');if(myId){db.collection('users').doc(myId).delete().catch(()=>{});db.collection('users').doc(myId).collection('callHistory').get().then(s=>s.forEach(d=>d.ref.delete()))}localStorage.clear();localStorage.setItem('zoyra_v',APP_VERSION);showToast('Account deleted');setTimeout(()=>location.reload(),1500)}
function showSecureWipe(){document.getElementById('secureWipeModal').classList.add('show')}
async function confirmSecureWipe(){const wordsStr=document.getElementById('wipeCodeInput').value.trim().toLowerCase();const words=wordsStr.split(/\s+/).filter(w=>w.length>0);if(words.length!==12&&words.length!==24){showToast('Invalid recovery code');return}try{const key=await deriveKeyFromWords(words);const myId=localStorage.getItem('zoyra_preview_id');const doc=await db.collection('users').doc(myId).get();if(!doc.exists||!doc.data().encryptedBackup){showToast('Invalid code for this account');return}await db.collection('users').doc(myId).delete();db.collection('users').doc(myId).collection('callHistory').get().then(s=>s.forEach(d=>d.ref.delete()));localStorage.clear();localStorage.setItem('zoyra_v',APP_VERSION);showToast('Account securely wiped');setTimeout(()=>location.reload(),1500)}catch(e){showToast('Invalid recovery code')}}
function closeModal(modalId){document.getElementById(modalId).classList.remove('show')}

checkOnboarding();renderContacts();
setTimeout(()=>{listenForIncomingCalls();listenForInbox()},2000);