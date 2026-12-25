// V11: mobile-first shell, resilient timer, complete recipe methods and streamlined navigation.
const previous11={nutrition,training,progressPage,coach,settings};
const pageNames11=['Home','Nutrition','Meals','Training','Progress','Coach','Settings'];
const icons11={Home:'<path d="M3 10 12 3l9 7v11H4V10m6 11v-7h4v7"/>',Nutrition:'<path d="M5 3v7m3-7v7M2 3v4c0 3 6 3 6 0M5 10v11m12-18c-2 2-3 6-3 10h4v8m0-18v10"/>',Meals:'<path d="M4 8h16M5 8l1 13h12l1-13M9 4h6m-3 0v4"/>',Training:'<path d="M3 9v6m3-8v10m12-10v10m3-8v6M6 12h12"/>',Progress:'<path d="M3 3v18h18M7 16l4-5 4 2 5-7"/>',Coach:'<path d="M4 4h16v12H9l-5 4V4Zm4 5h8m-8 3h5"/>',Settings:'<circle cx="12" cy="12" r="4"/><path d="m12 2 2 3 4-1 1 4 3 2-2 3 1 4-4 1-2 3-3-2-4 1-1-4-3-2 2-3-1-4 4-1Z"/>'};
function icon11(name){return '<svg class="navicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons11[name]+'</svg>'}
function routeButton11(name,top=false){return '<button type="button" class="'+(name===tab?'active ':'')+(top?'toplink':'')+'" aria-current="'+(name===tab?'page':'false')+'" onclick="go(\''+name+'\')">'+icon11(name)+'<span>'+name+'</span></button>'}
function scroll11(id){document.getElementById(id)?.scrollIntoView({block:'start',behavior:'smooth'})}
function prettyDate11(){return new Date(date+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long'})}
function meter11(v,g){return Math.min(100,Math.max(0,g>0?v/g*100:0))}
function home11(){
 const f=todayFoods(),p=s.profile,w=latest(),h=s.habits[date]||{},cal=sum(f,'cal');
 const macros=[['Protein','protein'],['Carbs','carb'],['Fat','fat']];
 return (s.profile.backupReminder&&(!s.lastBackup||Date.now()-new Date(s.lastBackup).getTime()>7*86400000)?'<section><h2>Backup due</h2>'+btn('Download backup','backup4();render()')+'</section>':'')+(!s.setup10?setup10():'')+
 '<div class="welcome11"><div><p class="eyebrow11">'+esc(prettyDate11())+'</p><h1>Hello, '+esc(p.name)+'</h1></div><button class="secondary" onclick="go(\'Coach\')">Your coach</button></div>'+
 '<section class="dashboard11"><div class="dashhead11"><h2>Daily nutrition</h2>'+btn('Log food',"go('Nutrition')",'secondary')+'</div><div class="nutrition11"><div class="ring11" style="--pct:'+meter11(cal,p.cal)+'%"><div><small>Calories logged</small><strong>'+Math.round(cal).toLocaleString()+'</strong><small>of '+Math.round(p.cal).toLocaleString()+' kcal</small></div></div><div class="macro11">'+macros.map(([label,k])=>'<div><div class="metriclabel11"><span>'+label+'</span><b>'+Math.round(sum(f,k))+' / '+p[k]+' g</b></div><progress max="'+p[k]+'" value="'+sum(f,k)+'"></progress></div>').join('')+'</div></div><p class="muted">'+(cal<=p.cal?Math.round(p.cal-cal)+' kcal to your recorded target':'Recorded target reached; eat according to your needs.')+'</p></section>'+
 '<div class="statgrid11">'+[['Weight',w?w.kg+' kg':'—', "go('Progress')"],['Steps',h.steps!=null?h.steps.toLocaleString():'—',"scroll11('habits11')"],['Water',h.water!=null?(h.water/1000).toFixed(1)+' L':'—',"scroll11('habits11')"],['Sleep',h.sleep!=null?h.sleep+' hrs':'—',"scroll11('habits11')"]].map(([l,v,a])=>'<button class="stat11" onclick="'+esc(a)+'"><small>'+l+'</small><b>'+esc(v)+'</b><span>↗</span></button>').join('')+'</div>'+
 '<section class="trainingHome11"><div><p class="eyebrow11">Training plan</p><h2>Today’s activity</h2><p>'+esc(plan7(date))+'</p></div>'+btn('Open training',"go('Training')")+'</section>'+
 '<section><div class="dashhead11"><h2>Meal inspiration</h2>'+btn('All recipes',"go('Meals')",'secondary')+'</div>'+['Breakfast','Lunch','Dinner'].map(m=>{let a=recipes.filter(x=>x[1]===m);return recipeCard(a[(new Date(date+'T12:00:00').getDate()-1)%a.length])}).join('')+'</section>'+
 challengeView()+
 '<section id="habits11"><h2>Daily check-in</h2><div class="formgrid11">'+field('water','Water (ml)',h.water||0)+field('coffee','Coffee (cups)',h.coffee||0)+field('steps','Steps',h.steps||0)+field('sleep','Sleep (hours)',h.sleep||0,'number','step="0.1"')+field('energy','Energy (1–5)',h.energy||3,'number','min="1" max="5"')+'</div>'+btn('Save check-in','saveHabits()')+'</section>'+milestones();
}
home=home11;

// For the same recipe, every card gets a separate identifier, including weekly plans.
recipeCard=function(r){
 if(!r)return '';let i=recipes.indexOf(r),id=++card5,info=recipeInfo11(r);
 return '<details class="recipe5 recipe11"><summary><div class="recipeTitle11"><small>'+esc(r[1])+' · ~'+info.minutes+' min</small><b>'+esc(r[0])+'</b><span>'+r[2]+' kcal / serving · '+r[3]+' g protein</span></div><span class="chevron11" aria-hidden="true">⌄</span></summary><div class="recipeBody11"><div class="recipeControls11"><label>Servings<input id="serving5_'+id+'" type="number" min="0.25" max="8" step="0.25" value="1" oninput="recipePreview5('+i+','+id+')"></label><p id="macro5_'+id+'" class="nutriTag11">'+r[2]+' kcal · '+r[3]+'g protein · '+r[4]+'g carbs · '+r[5]+'g fat</p></div><h3>Ingredients</h3><ul class="ingredient11" id="ingredients11_'+id+'">'+scaledIngredients11(r,1).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h3>Step-by-step method</h3><ol class="method11">'+info.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p class="muted">Cooking times and nutrition are estimates. Nutrition values are retained from the recipe library and have not been recalculated for these ingredient quantities. Adjust for your portions. Follow cooking and storage instructions on packaging; do not use the timer to determine doneness.</p><div class="row">'+btn('Log servings','logRecipe11('+i+','+id+')')+btn('Set '+info.minutes+' min timer','recipeTimer11('+info.minutes+')','secondary')+'</div></div></details>';
};
const oldPreview11=recipePreview5;
recipePreview5=function(i,id){oldPreview11(i,id);const n=serving5(id);if(n)$('ingredients11_'+id).innerHTML=scaledIngredients11(recipes[i],n).map(x=>'<li>'+esc(x)+'</li>').join('')};
function logRecipe11(i,id){let n=serving5(id),r=recipes[i];if(!n)return alert('Choose 0.25–8 servings.');s.foods.push({id:uid(),date,name:r[0],meal:r[1],grams:null,servings:n,cal:r[2]*n,protein:r[3]*n,carb:r[4]*n,fat:r[5]*n,fibre:0,sugar:0});save();if(tab==='Home')render();status11('Added '+n+' serving'+(n===1?'':'s')+' to your diary.');}
let mealCategory11='All',limit11=12;
function chosenRecipes11(){return recipes.filter(r=>(mealCategory11==='All'||r[1]===mealCategory11)&&r[0].toLowerCase().includes(recipeQuery.trim().toLowerCase()))}
function recipeResults11(){let a=chosenRecipes11();return '<p class="results11">'+a.length+' recipes and variations</p>'+a.slice(0,limit11).map(recipeCard).join('')+(a.length>limit11?btn('Show more recipes','limit11+=12;filterRecipes()','secondary'):'')+(!a.length?'<p>No matching recipes. Try another search.</p>':'')}
filterRecipes=function(){$('recipeResults').innerHTML=recipeResults11()}
function category11(v){mealCategory11=v;limit11=12;document.querySelectorAll('.filters11 button').forEach(b=>b.classList.toggle('active',b.textContent===v));filterRecipes()}
function recipeLibrary11(){return '<section id="recipeLibrary11"><h2>Recipe library</h2><p class="muted">Fish-free meal ideas. Tap a recipe for its ingredient list and cooking method.</p><label class="search11">Search recipes<input type="search" id="recipeQuery" value="'+esc(recipeQuery)+'" placeholder="Chicken, pasta, porridge…" oninput="recipeQuery=this.value;limit11=12;filterRecipes()"></label><div class="filters11">'+['All','Breakfast','Lunch','Dinner','Snack'].map(x=>btn(x,'category11(\''+x+'\')',x===mealCategory11?'active':'secondary')).join('')+'</div><div id="recipeResults">'+recipeResults11()+'</div></section>'}

// A wall-clock timer that stays accurate after navigation and can always be stopped.
let cookState11={mode:'idle',remaining:600,ends:0,initial:600},cookHandle11=null;
function remaining11(now=Date.now()){return cookState11.mode==='running'?Math.max(0,Math.ceil((cookState11.ends-now)/1000)):cookState11.remaining}
function timerText11(t){return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
function updateCook11(){
 const n=remaining11(); if(cookState11.mode==='running'&&n===0){cookState11.mode='done';cookState11.remaining=0;clearInterval(cookHandle11);cookHandle11=null;status11('Cooking timer finished. Check the food.');}
 const label={idle:'Ready',running:'Time remaining',paused:'Paused',done:'Timer finished'}[cookState11.mode];
 if($('cookClock9'))$('cookClock9').textContent=timerText11(n);
 if($('cookStatus11'))$('cookStatus11').textContent=label;
 if($('cookStart11')){$('cookStart11').textContent=cookState11.mode==='paused'?'Resume':'Start';$('cookStart11').disabled=cookState11.mode==='running';}
 if($('cookPause11'))$('cookPause11').disabled=cookState11.mode!=='running';
 if($('cookCancel11'))$('cookCancel11').disabled=cookState11.mode==='idle';
 if($('cookMinutes9'))$('cookMinutes9').disabled=['running','paused'].includes(cookState11.mode);
 const badge=$('timerBadge11');if(badge){badge.hidden=cookState11.mode==='idle';badge.textContent='Timer · '+timerText11(n);}
}
function previewCook11(){let n=Math.round(num('cookMinutes9')*60);if(cookState11.mode==='idle'&&n>=60&&n<=10800){cookState11.initial=n;cookState11.remaining=n;updateCook11()}}
function startCook11(){if(cookState11.mode==='running')return;let n=cookState11.mode==='paused'?cookState11.remaining:Math.round(num('cookMinutes9')*60);if(!Number.isFinite(n)||n<60&&cookState11.mode!=='paused'||n>10800||n<=0)return alert('Enter a time from 1 to 180 minutes.');if(cookState11.mode!=='paused')cookState11.initial=n;cookState11={...cookState11,mode:'running',remaining:n,ends:Date.now()+n*1000};clearInterval(cookHandle11);cookHandle11=setInterval(updateCook11,250);updateCook11()}
function pauseCook11(){if(cookState11.mode!=='running')return;let n=remaining11();clearInterval(cookHandle11);cookHandle11=null;cookState11.mode=n?'paused':'done';cookState11.remaining=n;updateCook11()}
function cancelCook11(){clearInterval(cookHandle11);cookHandle11=null;cookState11={mode:'idle',remaining:cookState11.initial,initial:cookState11.initial,ends:0};updateCook11();status11('Cooking timer cancelled.')}
function recipeTimer11(n){if(['running','paused'].includes(cookState11.mode)&&!confirm('Replace the current timer?'))return;cancelCook11();cookState11={mode:'idle',remaining:n*60,initial:n*60,ends:0};go('Meals');setMealPanel11('tools');scroll11('timer11');status11('Timer set to '+n+' minutes. Press Start when ready.')}
function cookPanel11(){return '<section id="timer11" class="timer11"><h2>Cooking timer</h2><p id="cookStatus11" aria-live="polite">Ready</p><div class="timerDigits11" id="cookClock9">'+timerText11(remaining11())+'</div>'+field('cookMinutes9','Minutes',cookState11.initial/60,'number','min="1" max="180" step="1" onchange="previewCook11()"')+'<div class="row"><button id="cookStart11" onclick="startCook11()">Start</button><button class="secondary" id="cookPause11" onclick="pauseCook11()">Pause</button><button class="secondary" id="cookCancel11" onclick="cancelCook11()">Cancel</button></div><small>Keep the app open for the countdown. Background notifications are not guaranteed.</small></section>'}
let mealPanel11='recipes';
function setMealPanel11(panel){mealPanel11=panel;document.querySelectorAll('[data-meal-panel]').forEach(el=>el.hidden=el.dataset.mealPanel!==panel);document.querySelectorAll('[data-meal-tab]').forEach(el=>{el.classList.toggle('active',el.dataset.mealTab===panel);el.setAttribute('aria-pressed',String(el.dataset.mealTab===panel))});updateCook11()}
function meals11(){
 const tabs=[['recipes','Recipes'],['plan','Meal plans'],['tools','Kitchen tools']];
 return '<div class="subnav11">'+tabs.map(([k,n])=>'<button type="button" data-meal-tab="'+k+'" class="'+(k===mealPanel11?'active':'secondary')+'" aria-pressed="'+(k===mealPanel11)+'" onclick="setMealPanel11(\''+k+'\')">'+n+'</button>').join('')+'</div>'+
 '<div data-meal-panel="recipes">'+recipeLibrary11()+'</div>'+
 '<div data-meal-panel="plan"><section><h2>Weekly meal generator</h2><p>Generate meal ideas based on your saved targets and preferences. Estimates only; add or adjust food to suit appetite and needs.</p>'+btn('Generate or refresh week','generateWeek4()')+smartView()+btn('Print meal plan','print6("meals")','secondary')+'</section>'+
 '<section><h2>Shopping list</h2><p>Scale the weekly list for your household. Cooked weights and unspecified quantities need checking.</p>'+field('household5','People',s.household11||1,'number','min="1" max="8" onchange="s.household11=Number(this.value);save()"')+btn('Build quantity checklist','smartShopping()')+'<div class="checklist11">'+(s.shopping.map((x,i)=>'<label><input class="tick" type="checkbox" '+(x.done?'checked':'')+' onchange="s.shopping['+i+'].done=this.checked;save()"> '+esc(x.name)+'</label>').join('')||'<p>No items yet.</p>')+'</div></section>'+
 '<section><h2>28-day meal inspiration</h2><label>Day<select onchange="planDay=Number(this.value);render()">'+Array.from({length:28},(_,i)=>'<option value="'+i+'" '+(i===planDay?'selected':'')+'>Day '+(i+1)+'</option>').join('')+'</select></label>'+mealPlan(planDay).map(recipeCard).join('')+btn('Generate rotating-plan shopping list','shopping()','secondary')+'</section>'+
 '<section><h2>Meal prep checklist</h2><label>Preferred supermarket<select onchange="s.profile.market=this.value;save()">'+['Any supermarket','Tesco','Asda','Lidl','Aldi','Sainsbury’s'].map(x=>'<option '+(s.profile.market===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'+btn('Build prep checklist','buildPrep()')+'<div id="prepList">'+prepView()+'</div></section></div>'+
 '<div data-meal-panel="tools">'+cookPanel11()+ingredientView8()+budget9()+'</div>';
}
meals=meals11;
let toastHandle11;function status11(message){let el=$('toast11');if(!el)return;el.textContent=message;el.hidden=false;clearTimeout(toastHandle11);toastHandle11=setTimeout(()=>el.hidden=true,3500)}
function selectDate11(d){if(!d||guided)return guided?alert('Finish the current workout before changing the diary date.'):undefined;date=d;render()}
function timerJump11(){if(tab==='Meals'){setMealPanel11('tools');scroll11('timer11')}else{go('Meals');if(tab==='Meals'){setMealPanel11('tools');scroll11('timer11')}}}
// Open the most commonly used sections first; preserve every original control in secondary sections.
function arrange11(){
 const main=$('app'),sections=Array.from(main.querySelectorAll(':scope > section'));
 const order={Nutrition:['Find food','Log food','Logged meals','Manage diary','Favourites','Meal photo','Reusable meal templates','Scan a nutrition label','Portion calculator','Food diary calendar','14-day nutrition trends'],Training:['Week '+planWeek10()+' · guided plan','Guided personal trainer','Personal 12-week plan','Target your workout','Custom workout builder','Training difficulty','Paced repetition timer','Workout calendar'],Progress:['Weight trend','Log measurements','Personal records','Body trends','Private photo comparison','Transformation reports','Goal outlook','History'],Settings:['Your profile and targets','Appearance & local profiles','iPhone installation & diagnostics','Install & offline','Data and privacy','Encrypted backup'],Coach:['Ask your local coach','Personal weekly review','Today\'s guidance','Weekly coaching insights']}[tab];
 if(!order)return;
 const heading=section=>section.querySelector('h2')?.textContent.trim()||'';
 const rank=section=>{let i=order.findIndex(t=>heading(section).startsWith(t));return i<0?999:i};
 sections.sort((a,b)=>rank(a)-rank(b));
 sections.forEach(section=>main.appendChild(section));
 if(tab==='Nutrition'){
  const find=sections.find(x=>heading(x)==='Find food'),log=sections.find(x=>heading(x)==='Log food');
  if(find&&!$('stopScan11')){find.insertAdjacentHTML('beforeend','<button class="secondary" id="stopScan11" type="button" onclick="stopCamera11()">Close camera</button>');}
  if(log){log.id='foodEntry11';}
 }
}
function stopCamera11(){if(zxingControls){zxingControls.stop();zxingControls=null}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}let v=$('video');if(v){v.srcObject=null;v.hidden=true}if($('scanStatus'))$('scanStatus').textContent='Camera closed.'}
const oldScan11=scan;scan=async function(){stopCamera11();await oldScan11()};
const oldRender11=render;
render=function(){
 theme7();card5=0;const nav=$('nav'),main=$('app'),top=$('topnav11');
 nav.innerHTML=pageNames11.slice(0,5).map(n=>routeButton11(n)).join('');
 if(top)top.innerHTML=pageNames11.slice(5).map(n=>routeButton11(n,true)).join('');
 main.innerHTML=(tab==='Home'?'':'<div class="pagehead11"><h1>'+tab+'</h1><span>'+esc(prettyDate11())+'</span></div>')+ '<div class="datebar11"><button class="secondary" aria-label="Previous day" onclick="selectDate11(day6(-1))">‹</button><label class="sr11" for="globalDate11">Selected date</label><input id="globalDate11" aria-label="Selected date" type="date" value="'+esc(date)+'" onchange="selectDate11(this.value)"><button class="secondary" aria-label="Next day" onclick="selectDate11(day6(1))">›</button><button class="secondary" onclick="selectDate11(day())">Today</button></div>'+
 ({Home:home,Nutrition:nutrition,Meals:meals,Training:training,Progress:progressPage,Coach:coach,Settings:settings}[tab])();
 Array.from(main.querySelectorAll(':scope > h1')).forEach(el=>{if(el.previousElementSibling)el.remove()});
 // Legacy date fields are redundant with the global picker; retain the measurement date.
 for(const id of ['date','planDate7']){let el=$(id);if(el)el.closest('label')?.remove()}
 arrange11();if(tab==='Meals')setMealPanel11(mealPanel11);
 updateCook11();
};
const navigate11=go;go=function(t){let was=tab;navigate11(t);if(tab!==was){window.scrollTo(0,0)}};
offlineCheck5=async function(){let el=$('offline5');try{let reg=await navigator.serviceWorker.getRegistration(),cache=await caches.open('fit2027-v11'),keys=await cache.keys();el.textContent=reg?.active&&keys.length>=19?'V11 core cache present. Test in airplane mode.':'V11 cache not ready. Reopen online.'}catch{el.textContent='Offline cache unavailable.'}};
render();
