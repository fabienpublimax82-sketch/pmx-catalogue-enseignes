/* =====================================================================
   pmx-catalogue-enseignes · schemas.js — schémas de principe (SVG)
   Dessins simplifiés : vue en coupe, mur à gauche. Aucune image externe.
   ===================================================================== */
(function () {
  'use strict';
  var G = '#5B6B72', B = '#00849B', C = '#22C1DC', L = '#D5DEE2', J = '#FFD27A';

  function mur() {
    return '<defs><pattern id="hach" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<line x1="0" y1="0" x2="0" y2="6" stroke="' + L + '" stroke-width="2"/></pattern></defs>' +
      '<rect x="6" y="8" width="22" height="134" fill="url(#hach)" stroke="' + G + '" stroke-width="1"/>' +
      '<text x="17" y="148" font-size="8" fill="' + G + '" text-anchor="middle">mur</text>';
  }
  function etiq(x, y, tx, x2, y2) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + G + '" stroke-width=".7"/>' +
      '<circle cx="' + x2 + '" cy="' + y2 + '" r="1.6" fill="' + G + '"/>' +
      '<text x="' + (x + 3) + '" y="' + (y + 3) + '" font-size="9" fill="#10242B">' + tx + '</text>';
  }
  function leds(x, y1, y2) {
    var s = '';
    for (var y = y1; y <= y2; y += 16) s += '<rect x="' + x + '" y="' + y + '" width="6" height="6" rx="1" fill="' + J + '" stroke="#C99A2E" stroke-width=".6"/>';
    return s;
  }
  function rayons(x, y1, y2) {
    var s = '';
    for (var y = y1; y <= y2; y += 14) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 14) + '" y2="' + y + '" stroke="' + J + '" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>';
    return s;
  }

  var D = {
    bloc: function () {
      return mur() + '<rect x="28" y="62" width="8" height="26" fill="' + G + '"/>' +
        '<rect x="36" y="30" width="40" height="90" rx="3" fill="#EAF7FA" stroke="' + B + '" stroke-width="2"/>' +
        leds(50, 40, 106) + rayons(80, 36, 112) +
        etiq(120, 30, 'PMMA diffusant', 70, 40) + etiq(120, 70, 'LEDs noyées', 56, 72) + etiq(120, 110, 'lisse / semelle', 32, 80);
    },
    neon: function () {
      return mur() + '<rect x="40" y="20" width="6" height="110" fill="#F4FBFD" stroke="' + G + '" stroke-dasharray="3 2"/>' +
        '<rect x="46" y="40" width="14" height="70" rx="7" fill="' + C + '" opacity=".85"/>' +
        '<rect x="28" y="30" width="12" height="4" fill="' + G + '"/><rect x="28" y="116" width="12" height="4" fill="' + G + '"/>' +
        rayons(64, 44, 104) +
        etiq(120, 32, 'fond PMMA incolore', 44, 30) + etiq(120, 74, 'gaine silicone LED', 58, 74) + etiq(120, 116, 'entretoises', 34, 118);
    },
    decoupe: function () {
      return mur() + '<rect x="28" y="40" width="10" height="8" fill="' + G + '"/><rect x="28" y="102" width="10" height="8" fill="' + G + '"/>' +
        '<rect x="38" y="30" width="12" height="90" fill="' + B + '"/>' +
        etiq(120, 40, 'lettre découpée 3 à 19 mm', 48, 50) + etiq(120, 104, 'collée ou sur entretoises', 34, 106);
    },
    relief: function () {
      return mur() + '<line x1="28" y1="50" x2="44" y2="50" stroke="' + G + '" stroke-width="3"/><line x1="28" y1="100" x2="44" y2="100" stroke="' + G + '" stroke-width="3"/>' +
        '<path d="M44 30 H96 V120 H44" fill="none" stroke="' + B + '" stroke-width="3"/><rect x="94" y="30" width="4" height="90" fill="' + B + '"/>' +
        etiq(120, 36, 'face', 96, 40) + etiq(120, 66, 'chant (profondeur 30 à 80)', 70, 31) + etiq(120, 104, 'tiges filetées', 36, 100);
    },
    boitier: function () {
      return mur() + '<rect x="28" y="64" width="16" height="22" fill="' + G + '"/>' +
        '<path d="M44 30 H92 M44 120 H92 M44 30 V120" fill="none" stroke="' + G + '" stroke-width="3"/>' +
        '<rect x="92" y="28" width="6" height="94" fill="#EAF7FA" stroke="' + B + '" stroke-width="2"/>' +
        leds(48, 38, 108) + rayons(56, 40, 110) +
        etiq(120, 30, 'face PMMA', 96, 36) + etiq(120, 62, 'chant alu (bender)', 70, 31) + etiq(120, 94, 'LEDs sur le fond', 51, 90) + etiq(120, 124, 'lisse', 36, 82);
    },
    creuse: function () {
      return mur() + '<path d="M28 30 H90 M28 120 H90 M30 30 V120" fill="none" stroke="' + B + '" stroke-width="3"/>' +
        leds(34, 38, 108) + rayons(44, 40, 110) +
        etiq(120, 40, 'lettre ouverte en U', 80, 31) + etiq(120, 84, 'LEDs ou ampoules', 37, 74);
    },
    caisson: function () {
      return mur() + '<rect x="28" y="20" width="62" height="110" fill="none" stroke="' + G + '" stroke-width="3"/>' +
        '<rect x="88" y="18" width="6" height="114" fill="#EAF7FA" stroke="' + B + '" stroke-width="2"/>' +
        leds(36, 30, 116) + rayons(46, 30, 118) +
        etiq(120, 26, 'face PMMA / toile', 92, 30) + etiq(120, 76, 'caisson alu', 60, 21) + etiq(120, 120, 'LEDs', 39, 112);
    },
    drapeau: function () {
      return mur() + '<rect x="28" y="60" width="40" height="8" fill="' + G + '"/>' +
        '<rect x="68" y="30" width="80" height="80" rx="4" fill="#EAF7FA" stroke="' + B + '" stroke-width="2"/>' +
        '<rect x="74" y="36" width="68" height="68" rx="3" fill="none" stroke="' + C + '" stroke-dasharray="4 3"/>' +
        etiq(160, 24, 'potence', 50, 62) + etiq(160, 76, '2 faces', 146, 70) + etiq(160, 126, 'éclairage (option)', 108, 100);
    },
    totem: function () {
      return '<rect x="10" y="136" width="220" height="6" fill="' + L + '"/><rect x="60" y="128" width="60" height="10" fill="' + G + '" opacity=".6"/>' +
        '<rect x="70" y="12" width="40" height="118" rx="3" fill="#F4FBFD" stroke="' + B + '" stroke-width="2"/>' +
        '<rect x="70" y="12" width="40" height="30" rx="3" fill="#EAF7FA" stroke="' + B + '" stroke-width="2"/>' +
        '<line x1="90" y1="44" x2="90" y2="128" stroke="' + G + '" stroke-dasharray="4 3"/>' +
        etiq(130, 26, 'tête (lumineuse en option)', 108, 26) + etiq(130, 80, 'ossature acier + faces alu', 92, 80) + etiq(130, 124, 'massif béton', 116, 132);
    },
    bardage: function () {
      var s = '<rect x="10" y="20" width="220" height="110" fill="#F4FBFD" stroke="' + G + '"/>';
      for (var x = 14; x < 226; x += 18) s += '<rect x="' + x + '" y="20" width="9" height="110" fill="' + B + '" opacity=".25"/>';
      return s + '<rect x="60" y="52" width="120" height="44" rx="4" fill="#fff" stroke="' + B + '" stroke-width="2"/>' +
        '<text x="120" y="79" font-size="12" fill="' + B + '" text-anchor="middle" font-weight="700">ENSEIGNE</text>' +
        '<text x="120" y="144" font-size="9" fill="' + G + '" text-anchor="middle">tôle nervurée calepinée</text>';
    }
  };

  window.SCHEMA = function (type) {
    var f = D[type] || D.decoupe;
    return '<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Segoe UI,Arial" role="img" aria-label="Schéma de principe">' + f() + '</svg>';
  };
})();
