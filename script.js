const $=id=>document.getElementById(id);const fmt=n=>"Rs "+Math.round(n).toLocaleString("en-PK");
let rows=[{name:"Paint and primer",qty:10,cost:3500},{name:"Floor tiles",qty:120,cost:900},{name:"Bathroom fittings",qty:1,cost:85000},{name:"Kitchen cabinets",qty:1,cost:180000}];
function draw(){$("rows").innerHTML=rows.map((r,i)=>'<div class="item"><div class="row"><div style="flex:2"><label>Item</label><input data-f="name" data-i="'+i+'" value="'+r.name.replace(/"/g,"&quot;")+'"></div><div><label>Qty</label><input type="number" min="0" data-f="qty" data-i="'+i+'" value="'+r.qty+'"></div><div><label>Unit cost (Rs)</label><input type="number" min="0" data-f="cost" data-i="'+i+'" value="'+r.cost+'"></div><button class="ghost" data-del="'+i+'">Remove</button></div><p class="muted">Line total: <b style="color:var(--text)">'+fmt(r.qty*r.cost)+'</b></p></div>').join("");
document.querySelectorAll("[data-f]").forEach(inp=>inp.oninput=()=>{const i=+inp.dataset.i;rows[i][inp.dataset.f]=inp.dataset.f==="name"?inp.value:+inp.value||0;totals();const lt=inp.closest(".item").querySelector("b");if(lt)lt.textContent=fmt(rows[i].qty*rows[i].cost)});
document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{rows.splice(+b.dataset.del,1);draw()});totals()}
function calc(){const m=rows.reduce((s,r)=>s+r.qty*r.cost,0);const labour=m*(+$("labour").value||0)/100;const sub=m+labour;const cont=sub*(+$("cont").value||0)/100;const tax=(sub+cont)*(+$("tax").value||0)/100;return{m,labour,cont,tax,grand:sub+cont+tax}}
function totals(){const c=calc();$("materials").textContent=fmt(c.m);$("extras").textContent=fmt(c.labour+c.cont+c.tax);$("grand").textContent=fmt(c.grand);
const parts=[["Materials",c.m],["Labour",c.labour],["Contingency",c.cont],["Tax",c.tax]];
$("breakdown").innerHTML=parts.map(([n,v])=>'<p class="muted" style="margin:8px 0 4px">'+n+' - '+fmt(v)+'</p><div class="bar"><i style="width:'+(c.grand?v/c.grand*100:0)+'%"></i></div>').join("")}
["labour","cont","tax"].forEach(id=>$(id).addEventListener("input",totals));
$("addRow").onclick=()=>{rows.push({name:"New item",qty:1,cost:10000});draw()};
$("reset").onclick=()=>location.reload();
$("copy").onclick=async()=>{const c=calc();const text="Home Renovation Budget\n"+rows.map(r=>"- "+r.name+": "+r.qty+" x "+fmt(r.cost)+" = "+fmt(r.qty*r.cost)).join("\n")+"\nMaterials: "+fmt(c.m)+"\nLabour: "+fmt(c.labour)+"\nContingency: "+fmt(c.cont)+"\nTax: "+fmt(c.tax)+"\nGRAND TOTAL: "+fmt(c.grand);
try{await navigator.clipboard.writeText(text);$("msg").textContent="Summary copied."}catch(e){$("msg").textContent="Copy blocked by the browser."}};
draw();
