/* =====================================================================
   pmx-catalogue-enseignes · app.js — écrans (même ergonomie que Survey)
   Rail des familles à gauche, recherche + filtres, cartes, fiche à
   droite, devis. Données : CATALOGUE (catalogue.js). Devis : navigateur.
   ===================================================================== */
(function () {
  'use strict';
  var K = window.CATALOGUE;
  var $ = function (id) { return document.getElementById(id); };
  var CLE_DEVIS = 'pmx-catalogue-devis-v1';
  var etat = { famille: '', filtre: 'all', q: '', options: false };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function eur(n) { return (Math.round(n * 100) / 100).toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' €'; }
  function prixMin(p) {
    var m = Infinity;
    p.tarifs.lignes.forEach(function (l) { l.valeurs.forEach(function (v) { if (v < m) m = v; }); });
    return m;
  }
  function famille(id) { return K.FAMILLES.filter(function (f) { return f.id === id; })[0]; }
  function produit(id) { return K.PRODUITS.filter(function (p) { return p.id === id; })[0]; }
  function toast(t) { var e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 1800); }

  /* ---------- devis (stocké dans le navigateur) ---------- */
  function lireDevis() {
    try { var d = JSON.parse(localStorage.getItem(CLE_DEVIS)); if (d && d.lignes) return d; } catch (e) { /* neuf */ }
    return { numero: 'D' + new Date().toISOString().slice(2, 10).replace(/-/g, ''), client: '', lignes: [] };
  }
  function ecrireDevis(d) { try { localStorage.setItem(CLE_DEVIS, JSON.stringify(d)); } catch (e) { /* privé */ } majCompteur(); }
  function majCompteur() {
    var n = lireDevis().lignes.length;
    $('b_devis').textContent = 'Devis' + (n ? ' (' + n + ')' : '');
  }
  function qteDansDevis(idProduit) {
    return lireDevis().lignes.filter(function (l) { return l.produit === idProduit; }).reduce(function (t, l) { return t + l.qte; }, 0);
  }

  /* ---------- rail des familles ---------- */
  function rendreRail() {
    var tabs = '<button class="tab' + (!etat.famille && !etat.options ? ' on' : '') + '" data-c="" data-fam="">Tout le catalogue <span class="k">' + K.PRODUITS.length + '</span></button>';
    K.FAMILLES.forEach(function (f) {
      var n = K.PRODUITS.filter(function (p) { return p.famille === f.id; }).length;
      tabs += '<button class="tab' + (etat.famille === f.id && !etat.options ? ' on' : '') + '" data-c="" data-fam="' + f.id + '">' + esc(f.court) + ' <span class="k">' + n + '</span></button>';
    });
    tabs += '<button class="tab' + (etat.options ? ' on' : '') + '" data-c="info" data-opt="1">Options<br><small>LED · RAL · vinyles</small></button>';
    $('tabs').innerHTML = tabs;
    var f = famille(etat.famille);
    $('chaps').innerHTML = '<button class="seg on">' + (etat.options ? 'Options' : f ? esc(f.nom) : 'Tout le catalogue') + '</button>' +
      '<span class="prog"><span class="demo-tag">PRIX FICTIFS · DÉMO</span></span>';
  }

  /* ---------- liste des produits ---------- */
  function visibles() {
    var q = etat.q.trim().toLowerCase();
    return K.PRODUITS.filter(function (p) {
      if (etat.famille && p.famille !== etat.famille) return false;
      if (etat.filtre === 'lum' && !p.lumineux) return false;
      if (etat.filtre === 'nonlum' && p.lumineux) return false;
      if (etat.filtre === 'script' && !p.scripts.length) return false;
      if (!q) return true;
      return (p.nom + ' ' + p.sous + ' ' + p.ref + ' ' + p.desc + ' ' + p.scripts.map(function (s) { return K.SCRIPTS[s].nom; }).join(' ')).toLowerCase().indexOf(q) >= 0;
    });
  }
  function carte(p) {
    var n = qteDansDevis(p.id);
    var sc = p.scripts.length ? '<span class="tag g">Script ' + esc(K.SCRIPTS[p.scripts[0]].nom) + '</span>' : '';
    return '<div class="card' + (p.lumineux ? ' cS' : '') + (n ? ' on' : '') + '">' +
      '<div class="im rendu" data-fiche="' + p.id + '"><img src="img/rendus/' + p.schema + '.jpg?v=c2" alt="" loading="lazy">' + (n ? '<span class="chk">' + n + '</span>' : '') + '</div>' +
      '<div class="bd"><span class="ti">' + esc(p.nom) + '</span><span class="dm">' + esc(p.ref) + ' · dès <span class="prix-des">' + eur(prixMin(p)) + '</span> HT</span>' +
      '<span class="row"><span class="tag' + (p.lumineux ? ' cS' : '') + '">' + (p.lumineux ? 'Lumineux' : 'Non lumineux') + '</span>' + sc + '</span></div>' +
      '<div class="ft"><button class="btn sm" data-fiche="' + p.id + '" style="flex:1">Voir la fiche</button></div></div>';
  }
  function rendreListe() {
    $('c_bar').classList.toggle('hid', etat.options);
    $('list').classList.toggle('hid', etat.options);
    $('info').classList.toggle('hid', !etat.options);
    if (etat.options) { rendreOptions(); return; }
    var v = visibles(), html = '';
    var fams = etat.famille ? [famille(etat.famille)] : K.FAMILLES;
    fams.forEach(function (f) {
      var ps = v.filter(function (p) { return p.famille === f.id; });
      if (!ps.length) return;
      html += '<div class="sech"><span>' + esc(f.nom) + '</span><small>' + ps.length + ' produit' + (ps.length > 1 ? 's' : '') + '</small></div>' +
        '<div class="grid">' + ps.map(carte).join('') + '</div>';
    });
    $('list').innerHTML = html || '<p class="mute">Aucun produit ne correspond.</p>';
  }

  /* ---------- page Options ---------- */
  function rendreOptions() {
    var o = K.OPTIONS;
    $('info').innerHTML = '<div class="ibox"><h2>Options</h2><p class="mute">Les finitions proposées sur l’ensemble du catalogue.</p>' +
      '<div class="sl">Couleurs de LED</div><div class="nuancier">' + o.led.map(function (x) {
        return '<div class="pastille-c"><i style="background:' + x.c + '"></i><div><b>' + esc(x.nom) + '</b>' + esc(x.k) + '</div></div>';
      }).join('') + '</div>' +
      '<div class="sl">Laquage RAL (sélection courante)</div><div class="nuancier">' + o.ral.map(function (x) {
        return '<div class="pastille-c"><i style="background:' + x[2] + '"></i><div><b>RAL ' + esc(x[0]) + '</b>' + esc(x[1]) + '</div></div>';
      }).join('') + '</div><p class="mute" style="font-size:13px">Teintes à l’écran indicatives : se référer au nuancier physique.</p>' +
      '<div class="sl">Vinyles</div><div class="nuancier">' + o.vinyles.map(function (x) {
        return '<div class="pastille-c"><div><b>' + esc(x.nom) + '</b>' + esc(x.desc) + '</div></div>';
      }).join('') + '</div></div>';
  }

  /* ---------- fiche produit (panneau de droite) ---------- */
  var choix = null; // { produit, ligne, col, qte, options: [] }
  function ouvrirFiche(id) {
    var p = produit(id);
    choix = { produit: p, ligne: null, col: 0, qte: 1, options: [] };
    rendreFiche();
    $('sheet').classList.remove('hid');
  }
  function fermerFiche() { $('sheet').classList.add('hid'); choix = null; }
  function prixChoisi() { return choix.ligne == null ? null : choix.produit.tarifs.lignes[choix.ligne].valeurs[choix.col]; }

  function rendreFiche() {
    var p = choix.produit, t = p.tarifs, f = famille(p.famille), pu = prixChoisi();
    var html = '<div class="hd"><div style="flex:1"><span class="tag g">' + esc(f.nom) + '</span> <span class="tag">' + esc(p.ref) + '</span>' +
      '<h2 style="margin-top:6px">' + esc(p.nom) + '</h2><p class="mute">' + esc(p.sous) + '</p></div>' +
      '<button class="ib" data-act="fermer" aria-label="Fermer">✕</button></div>' +
      '<div class="rendu-grand"><img src="img/rendus/' + p.schema + '.jpg?v=c2" alt="Vue 3D"><span class="tag">Vue 3D · illustration</span></div>' +
      '<div class="sl">Coupe technique</div><div class="schema-grand">' + window.SCHEMA(p.schema) + '</div>' +
      '<p class="desc">' + esc(p.desc) + '</p>';

    html += '<div class="sl">Options proposées</div>' + p.options.map(function (o, i) {
      var on = choix.options.indexOf(i) >= 0;
      return '<label class="o' + (on ? ' on' : '') + '"><span class="tx">' + esc(o) + '</span><input type="checkbox" data-opt="' + i + '"' + (on ? ' checked' : '') + '></label>';
    }).join('');

    html += '<div class="sl">Tarifs <span class="demo-tag">FICTIFS · DÉMO</span></div>' +
      '<table class="tarifs"><tr><th>' + esc(t.ligne) + '</th>' + t.colonnes.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' +
      t.lignes.map(function (l, i) {
        return '<tr><td>' + esc(l.cle) + '</td>' + l.valeurs.map(function (v, j) {
          return '<td><button data-prix="' + i + ',' + j + '" class="' + (choix.ligne === i && choix.col === j ? 'on' : '') + '">' + eur(v) + '</button></td>';
        }).join('') + '</tr>';
      }).join('') + '</table><p class="unite">' + esc(t.unite) + ' · touche un prix pour le choisir</p>';

    html += '<div class="sl">Fabrication : script Corel</div>' + (p.scripts.length ? p.scripts.map(function (k) {
      var s = K.SCRIPTS[k];
      return '<div class="corel"><img src="img/scripts/' + esc(s.icone) + '" alt=""><div class="tx"><b>' + esc(s.nom) + '</b>' +
        '<small>' + esc(s.chemin) + '</small><span>' + esc(s.role) + '</span></div>' +
        '<a class="btn" href="' + esc(K.COREL) + '" target="_blank" rel="noopener">Démo Corel</a></div>';
    }).join('') : '<div class="aucun-script">Pas encore de script Corel pour ce produit.</div>');

    html += '<div class="foot"><div class="total-ligne">' +
      '<span class="st"><button data-act="moins">−</button><b>' + choix.qte + '</b><button data-act="plus">+</button></span>' +
      '<span>' + (pu == null ? '<span class="mute">Choisis un prix dans la grille</span>' : '<b>' + eur(pu * choix.qte) + '</b> HT') + '</span></div>' +
      '<button class="btn" data-act="ajouter" style="width:100%;margin-top:10px"' + (pu == null ? ' disabled' : '') + '>Ajouter au devis</button></div>';
    $('sh_p').innerHTML = html;
  }

  $('sheet').addEventListener('click', function (e) {
    if (e.target === $('sheet')) return fermerFiche();
    var b = e.target.closest('[data-prix]');
    if (b) { var ij = b.getAttribute('data-prix').split(','); choix.ligne = +ij[0]; choix.col = +ij[1]; rendreFiche(); return; }
    var a = e.target.closest('[data-act]');
    if (!a) return;
    var act = a.getAttribute('data-act');
    if (act === 'fermer') return fermerFiche();
    if (act === 'plus') { choix.qte++; rendreFiche(); return; }
    if (act === 'moins') { choix.qte = Math.max(1, choix.qte - 1); rendreFiche(); return; }
    if (act === 'ajouter' && prixChoisi() != null) {
      var p = choix.produit, t = p.tarifs, l = t.lignes[choix.ligne];
      var detail = [l.cle, t.colonnes.length > 1 ? t.colonnes[choix.col] : ''].concat(choix.options.map(function (i) { return p.options[i]; }))
        .filter(Boolean).join(' · ');
      var d = lireDevis();
      d.lignes.push({ id: 'L' + Date.now(), produit: p.id, ref: p.ref, designation: p.nom, detail: detail, qte: choix.qte, pu: prixChoisi() });
      ecrireDevis(d);
      toast('Ajouté au devis');
      fermerFiche();
      rendreListe();
    }
  });
  $('sheet').addEventListener('change', function (e) {
    var c = e.target.closest('[data-opt]');
    if (!c) return;
    var i = +c.getAttribute('data-opt');
    choix.options = c.checked ? choix.options.concat(i) : choix.options.filter(function (x) { return x !== i; });
    rendreFiche();
  });

  /* ---------- devis (écran récap) ---------- */
  function rendreDevis() {
    var d = lireDevis(), ht = d.lignes.reduce(function (t, l) { return t + l.pu * l.qte; }, 0);
    $('r_title').textContent = 'Devis ' + d.numero;
    var html = '<div class="rc"><h3>Client</h3><input class="in" id="r_client" placeholder="Nom du client (facultatif)" value="' + esc(d.client) + '"></div>' +
      '<div class="rc"><h3>Lignes</h3>' + (d.lignes.length ? d.lignes.map(function (l) {
        return '<div class="rl"><span class="q">×' + l.qte + '</span><div class="tx"><b>' + esc(l.designation) + '</b><small>' + esc(l.ref) + ' · ' + esc(l.detail) + '</small></div>' +
          '<span class="pu">' + eur(l.pu * l.qte) + '</span><span class="ac"><button class="ib" data-q="' + l.id + ',-1" aria-label="Moins">−</button>' +
          '<button class="ib" data-q="' + l.id + ',1" aria-label="Plus">+</button><button class="ib d" data-suppr="' + l.id + '" aria-label="Supprimer">✕</button></span></div>';
      }).join('') + '<div class="totaux"><span>Total HT</span><b>' + eur(ht) + '</b><span>TVA 20 %</span><span>' + eur(ht * 0.2) + '</span><span>Total TTC</span><span>' + eur(ht * 1.2) + '</span></div>'
        : '<p class="mute">Le devis est vide : ajoute des produits depuis le catalogue.</p>') + '</div>' +
      '<div class="avert-sage noprint">Export Sage : fichier CSV générique (référence, désignation, quantité, PU HT). Pour qu’il entre directement dans Sage, il faudra l’adapter à ton format d’import. Prix fictifs de démo.</div>';
    $('r_body').innerHTML = html;
    $('r_client').addEventListener('change', function () { var d2 = lireDevis(); d2.client = this.value.trim(); ecrireDevis(d2); });
  }
  $('r_body').addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'), s = e.target.closest('[data-suppr]'), d = lireDevis();
    if (q) {
      var p = q.getAttribute('data-q').split(','), l = d.lignes.filter(function (x) { return x.id === p[0]; })[0];
      if (l) { l.qte = Math.max(1, l.qte + (+p[1])); ecrireDevis(d); rendreDevis(); }
    }
    if (s) { d.lignes = d.lignes.filter(function (x) { return x.id !== s.getAttribute('data-suppr'); }); ecrireDevis(d); rendreDevis(); }
  });
  $('r_sage').addEventListener('click', function () {
    var d = lireDevis();
    if (!d.lignes.length) return toast('Le devis est vide');
    var f = window.exporterPourSage(d);
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([f.contenu], { type: f.type })); a.download = f.nom;
    document.body.appendChild(a); a.click(); a.remove();
    toast('Fichier ' + f.nom + ' téléchargé');
  });
  $('r_prt').addEventListener('click', function () { window.print(); });
  $('r_vider').addEventListener('click', function () {
    if (!confirm('Vider le devis ?')) return;
    localStorage.removeItem(CLE_DEVIS); majCompteur(); rendreDevis(); rendreListe();
  });

  /* ---------- navigation ---------- */
  function montrer(ecran) {
    $('cat').classList.toggle('hid', ecran !== 'cat');
    $('recap').classList.toggle('hid', ecran !== 'recap');
    if (ecran === 'recap') rendreDevis();
  }
  $('tabs').addEventListener('click', function (e) {
    var t = e.target.closest('.tab');
    if (!t) return;
    etat.options = !!t.getAttribute('data-opt');
    if (!etat.options) etat.famille = t.getAttribute('data-fam');
    rendreRail(); rendreListe(); $('list').scrollTop = 0;
  });
  $('c_bar').addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    etat.filtre = c.getAttribute('data-f');
    Array.prototype.forEach.call(document.querySelectorAll('#c_bar .chip'), function (x) { x.classList.toggle('on', x === c); });
    rendreListe();
  });
  $('c_q').addEventListener('input', function () { etat.q = this.value; rendreListe(); });
  $('list').addEventListener('click', function (e) { var b = e.target.closest('[data-fiche]'); if (b) ouvrirFiche(b.getAttribute('data-fiche')); });
  $('b_devis').addEventListener('click', function () { montrer('recap'); });
  $('r_back').addEventListener('click', function () { montrer('cat'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('sheet').classList.contains('hid')) fermerFiche(); });

  // Lien direct vers une fiche : index.html#p=bl-diffusant
  function lienDirect() {
    var m = location.hash.match(/p=([\w-]+)/);
    if (m && produit(m[1])) ouvrirFiche(m[1]);
  }

  rendreRail(); rendreListe(); majCompteur(); montrer('cat'); lienDirect();
  setTimeout(function () { $('splash').classList.add('out'); }, 900);
})();
