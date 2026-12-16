/* =====================================================================
   pmx-catalogue-enseignes · export-sage.js — CONVERSION DU DEVIS
   Une seule fonction à adapter quand on aura un exemple de fichier
   d'import Sage (ou le nom exact de la version de Sage utilisée).

   Aujourd'hui : CSV générique, séparateur « ; », virgule décimale,
   UTF-8 avec BOM (Excel et la plupart des imports Sage l'acceptent).
   Colonnes : Référence ; Désignation ; Quantité ; PU HT ; Montant HT
   ===================================================================== */
(function () {
  'use strict';

  function nombre(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); }
  function cellule(t) {
    t = String(t == null ? '' : t).replace(/\r?\n/g, ' ');
    return /[;"]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }

  /* devis = { numero, client, date, lignes: [{ ref, designation, detail, qte, pu }] }
     renvoie { nom, contenu, type } : le fichier à télécharger */
  window.exporterPourSage = function (devis) {
    var lignes = [['Référence', 'Désignation', 'Quantité', 'PU HT', 'Montant HT']];
    devis.lignes.forEach(function (l) {
      lignes.push([l.ref, l.designation + (l.detail ? ' - ' + l.detail : ''), l.qte, nombre(l.pu), nombre(l.pu * l.qte)]);
    });
    var csv = '﻿' + lignes.map(function (r) { return r.map(cellule).join(';'); }).join('\r\n') + '\r\n';
    return { nom: 'devis-' + (devis.numero || 'demo') + '-sage.csv', contenu: csv, type: 'text/csv;charset=utf-8' };
  };
})();
