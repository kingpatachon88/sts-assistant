(() => {
  "use strict";
  if (window.__stsVoituresHiver2027) return;
  if (location.protocol !== "https:" || location.hostname !== "ws.sts.qc.ca" ||
      location.port !== "8443" || !location.pathname.startsWith("/chauffeur/")) return;
  window.__stsVoituresHiver2027 = true;

  // Index : [type de service, première page du document source, nombre de pages].
  const cars = {"201":["Fin de semaine",1,4],"202":["Fin de semaine",5,4],"203":["Fin de semaine",9,4],"204":["Fin de semaine",13,4],"205":["Fin de semaine",17,4],"206":["Fin de semaine",21,4],"207":["Fin de semaine",25,4],"208":["Fin de semaine",29,4],"209":["Fin de semaine",33,4],"210":["Fin de semaine",37,3],"211":["Fin de semaine",40,5],"212":["Fin de semaine",45,5],"213":["Fin de semaine",50,4],"214":["Fin de semaine",54,4],"215":["Fin de semaine",58,4],"216":["Fin de semaine",62,4],"217":["Fin de semaine",66,4],"218":["Fin de semaine",70,5],"219":["Fin de semaine",75,4],"220":["Fin de semaine",79,5],"221":["Fin de semaine",84,4],"222":["Fin de semaine",88,4],"223":["Fin de semaine",92,5],"224":["Fin de semaine",97,2],"225":["Fin de semaine",99,5],"226":["Fin de semaine",104,4],"227":["Fin de semaine",108,5],"228":["Fin de semaine",113,4],"229":["Fin de semaine",117,3],"230":["Fin de semaine",120,3],"231":["Fin de semaine",123,3],"232":["Fin de semaine",126,4],"233":["Fin de semaine",130,4],"234":["Fin de semaine",134,4],"235":["Fin de semaine",138,3],"236":["Fin de semaine",141,5],"237":["Fin de semaine",146,3],"238":["Fin de semaine",149,4],"239":["Fin de semaine",153,4],"240":["Fin de semaine",157,5],"241":["Fin de semaine",162,4],"242":["Fin de semaine",166,4],"243":["Fin de semaine",170,4],"244":["Fin de semaine",174,4],"245":["Fin de semaine",178,4],"246":["Fin de semaine",182,4],"247":["Fin de semaine",186,4],"248":["Fin de semaine",190,4],"249":["Fin de semaine",194,4],"250":["Fin de semaine",198,4],"251":["Fin de semaine",202,4],"252":["Fin de semaine",206,4],"253":["Fin de semaine",210,2],"254":["Fin de semaine",212,4],"255":["Fin de semaine",216,3],"256":["Fin de semaine",219,2],"1":["Semaine",1,2],"2":["Semaine",3,4],"3":["Semaine",7,2],"4":["Semaine",9,4],"5":["Semaine",13,4],"6":["Semaine",17,4],"7":["Semaine",21,2],"8":["Semaine",23,2],"9":["Semaine",25,2],"10":["Semaine",27,4],"11":["Semaine",31,2],"12":["Semaine",33,3],"13":["Semaine",36,4],"14":["Semaine",40,4],"15":["Semaine",44,2],"16":["Semaine",46,3],"17":["Semaine",49,3],"18":["Semaine",52,2],"19":["Semaine",54,3],"20":["Semaine",57,2],"21":["Semaine",59,3],"22":["Semaine",62,4],"23":["Semaine",66,3],"24":["Semaine",69,4],"25":["Semaine",73,2],"26":["Semaine",75,1],"27":["Semaine",76,4],"28":["Semaine",80,3],"29":["Semaine",83,2],"30":["Semaine",85,2],"31":["Semaine",87,2],"32":["Semaine",89,3],"33":["Semaine",92,3],"34":["Semaine",95,4],"35":["Semaine",99,2],"36":["Semaine",101,3],"37":["Semaine",104,3],"38":["Semaine",107,2],"39":["Semaine",109,4],"40":["Semaine",113,3],"41":["Semaine",116,5],"42":["Semaine",121,3],"43":["Semaine",124,2],"44":["Semaine",126,3],"45":["Semaine",129,2],"46":["Semaine",131,3],"47":["Semaine",134,4],"48":["Semaine",138,3],"49":["Semaine",141,1],"50":["Semaine",142,1],"51":["Semaine",143,3],"52":["Semaine",146,2],"53":["Semaine",148,2],"54":["Semaine",150,2],"55":["Semaine",152,3],"56":["Semaine",155,2],"57":["Semaine",157,4],"58":["Semaine",161,1],"59":["Semaine",162,4],"60":["Semaine",166,2],"61":["Semaine",168,4],"62":["Semaine",172,2],"63":["Semaine",174,1],"64":["Semaine",175,1],"65":["Semaine",176,5],"66":["Semaine",181,3],"67":["Semaine",184,4],"68":["Semaine",188,3],"69":["Semaine",191,2],"70":["Semaine",193,5],"71":["Semaine",198,2],"72":["Semaine",200,2],"73":["Semaine",202,4],"74":["Semaine",206,2],"75":["Semaine",208,2],"76":["Semaine",210,4],"77":["Semaine",214,2],"78":["Semaine",216,5],"79":["Semaine",221,4],"80":["Semaine",225,4],"81":["Semaine",229,2],"82":["Semaine",231,3],"83":["Semaine",234,3],"84":["Semaine",237,2],"85":["Semaine",239,5],"86":["Semaine",244,2],"87":["Semaine",246,3],"88":["Semaine",249,5],"89":["Semaine",254,2],"90":["Semaine",256,2],"91":["Semaine",258,2],"92":["Semaine",260,4],"93":["Semaine",264,2],"94":["Semaine",266,4],"95":["Semaine",270,3],"96":["Semaine",273,4],"97":["Semaine",277,4],"98":["Semaine",281,4],"99":["Semaine",285,3],"100":["Semaine",288,4],"101":["Semaine",292,3],"102":["Semaine",295,3],"103":["Semaine",298,2],"104":["Semaine",300,3],"105":["Semaine",303,2],"106":["Semaine",305,3],"107":["Semaine",308,3],"108":["Semaine",311,3],"109":["Semaine",314,3],"110":["Semaine",317,3],"111":["Semaine",320,5],"112":["Semaine",325,2],"113":["Semaine",327,5],"114":["Semaine",332,4],"115":["Semaine",336,3],"116":["Semaine",339,3],"117":["Semaine",342,3],"118":["Semaine",345,3],"119":["Semaine",348,2],"120":["Semaine",350,3],"121":["Semaine",353,3],"122":["Semaine",356,3],"123":["Semaine",359,5],"124":["Semaine",364,3],"125":["Semaine",367,3],"126":["Semaine",370,3],"127":["Semaine",373,3],"128":["Semaine",376,2],"129":["Semaine",378,2],"130":["Semaine",380,4],"131":["Semaine",384,3],"132":["Semaine",387,4],"133":["Semaine",391,3],"134":["Semaine",394,4],"135":["Semaine",398,2],"136":["Semaine",400,4],"137":["Semaine",404,2],"138":["Semaine",406,2],"139":["Semaine",408,4],"140":["Semaine",412,4],"141":["Semaine",416,2],"142":["Semaine",418,2],"143":["Semaine",420,5],"144":["Semaine",425,4],"145":["Semaine",429,4],"146":["Semaine",433,2],"147":["Semaine",435,2],"148":["Semaine",437,2],"149":["Semaine",439,5],"150":["Semaine",444,2],"151":["Semaine",446,4],"152":["Semaine",450,2],"153":["Semaine",452,4],"154":["Semaine",456,5],"155":["Semaine",461,5],"156":["Semaine",466,2],"157":["Semaine",468,2],"158":["Semaine",470,4],"159":["Semaine",474,2],"160":["Semaine",476,4],"161":["Semaine",480,4],"162":["Semaine",484,2],"163":["Semaine",486,2],"164":["Semaine",488,5],"165":["Semaine",493,4],"166":["Semaine",497,3],"167":["Semaine",500,5],"168":["Semaine",505,2],"169":["Semaine",507,4],"170":["Semaine",511,4],"171":["Semaine",515,5],"172":["Semaine",520,4],"173":["Semaine",524,2],"174":["Semaine",526,2],"175":["Semaine",528,2],"176":["Semaine",530,4],"177":["Semaine",534,4],"178":["Semaine",538,4],"179":["Semaine",542,3],"180":["Semaine",545,3],"181":["Semaine",548,3],"182":["Semaine",551,2]};
  const mark = "data-sts-voiture-hiver2027";
  const normalize = text => text.normalize("NFD")
    .replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const isCarHeader = cell => ["voiture","voitures","voit","nvoiture","novoiture","numerovoiture"].includes(normalize(cell.textContent));

  function carURL(id) {
    return "https://voitures.sts.local/fiche/" + encodeURIComponent(id);
  }

  function scanTable(table) {
    // Ne jamais deviner une colonne sans son en-tête.
    const rows = Array.from(table.rows);
    let column = -1;
    let headerRow = -1;
    for (let i = 0; i < rows.length; i++) {
      const cells = Array.from(rows[i].cells);
      if (cells.some(cell => cell.colSpan !== 1 || cell.rowSpan !== 1)) continue;
      const c = cells.findIndex(isCarHeader);
      if (c !== -1) { column = c; headerRow = i; break; }
    }
    if (column < 0) return;
    for (const row of rows.slice(headerRow + 1)) {
      const cells = Array.from(row.cells);
      if (cells.some(cell => cell.colSpan !== 1 || cell.rowSpan !== 1)) continue;
      const cell = cells[column];
      if (!cell || cell.tagName !== "TD" || cell.querySelector("a,button,input,select,textarea")) continue;
      const displayed = cell.textContent.trim();
      if (!/^\d{1,4}$/.test(displayed)) continue;
      const id = String(Number(displayed));
      if (!Object.prototype.hasOwnProperty.call(cars,id)) continue;
      const a = document.createElement("a");
      a.setAttribute(mark, id);
      a.href = carURL(id);
      a.title = "Voiture " + id + " – " + cars[id][0] + " – Hiver 2027 (PDF, " + cars[id][2] + " page(s))";
      a.setAttribute("aria-label", a.title);
      Object.assign(a.style, {color:"#0759b4", textDecoration:"underline", fontWeight:"bold", cursor:"pointer"});
      a.addEventListener("click", event => event.stopPropagation());
      a.addEventListener("pointerdown", event => event.stopPropagation());
      // Préserver les nœuds d'origine, sans modifier les autres colonnes.
      while (cell.firstChild) a.appendChild(cell.firstChild);
      cell.appendChild(a);
    }
  }

  // Mode de test local : visible seulement lorsqu'aucune voiture connue
  // n'est présente dans les tableaux du portail. Aucun envoi au serveur.
  function updateTestPanel() {
    const existing = document.getElementById("sts-test-hiver-2027");
    if (document.querySelector("[" + mark + "]")) {
      existing?.remove();
      return;
    }
    if (existing || !document.body) return;
    const panel = document.createElement("div");
    panel.id = "sts-test-hiver-2027";
    Object.assign(panel.style, {
      boxSizing:"border-box", background:"#edf6ff", color:"#173752",
      padding:"12px", margin:"8px", border:"1px solid #8eb4d6",
      borderRadius:"6px", font:"15px/1.5 Arial,sans-serif", textAlign:"left"
    });
    const title = document.createElement("strong");
    title.textContent = "Test local – Voitures Hiver 2027";
    panel.appendChild(title);
    const note = document.createElement("div");
    note.textContent = "Aucune voiture d’hiver reconnue dans le tableau. Essaie une fiche :";
    panel.appendChild(note);
    for (const id of ["59","201"]) {
      const a = document.createElement("a");
      a.href = carURL(id);
      a.textContent = "Voiture " + id + " · " + cars[id][0];
      Object.assign(a.style,{display:"inline-block",margin:"6px 14px 2px 0",padding:"8px 10px",color:"#fff",background:"#0759b4",borderRadius:"4px",textDecoration:"none",fontWeight:"bold"});
      panel.appendChild(a);
    }
    document.body.prepend(panel);
  }
  function scan() {
    for (const table of document.querySelectorAll("table")) scanTable(table);
    updateTestPanel();
  }
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); });
  });
  scan();
  observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
