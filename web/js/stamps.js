/* Ranks drawn as postage stamps, and the postmarks for right and wrong answers. */
var Stamps = (function () {
  'use strict';
  var n = 0;
  var INKS = [['#2f6fb8', '#bcd8f3'], ['#0f7d7a', '#b9e4dd'], ['#8a3a78', '#efcbe4'], ['#b8560f', '#fbd9b0'], ['#13683f', '#bfe5c8'], ['#a80d27', '#ffd66e']];
  var ART = [
    // Page: a quill
    '<path d="M28 80C30 56 42 30 74 18c0 26-10 46-36 52z" fill="L"/><path d="M74 18c0 26-10 46-36 52l-3 1z" fill="W"/><path d="M23 88C30 66 46 40 70 23" fill="none" stroke="D" stroke-width="2.6" stroke-linecap="round"/><path d="M52 44l13-1M45 54l14 0" stroke="D" stroke-width="2"/>',
    // Squire: a shield
    '<path d="M24 22h52v26c0 20-11 32-26 40C35 80 24 68 24 48z" fill="W"/><path d="M50 22h26v26c0 20-11 32-26 40z" fill="L"/><path d="M24 34l52 30-6 11L24 49z" fill="D"/><path d="M24 22h52v26c0 20-11 32-26 40C35 80 24 68 24 48z" fill="none" stroke="W" stroke-width="3"/>',
    // Knight: a helmet with a plume
    '<path d="M46 30c-4-14 10-20 26-14 10 4 12 16 8 26-4-10-14-15-26-12z" fill="W"/><path d="M27 54c0-16 9-26 23-26s23 10 23 26v32H27z" fill="L"/><path d="M50 28c14 0 23 10 23 26v32H50z" fill="W"/><path d="M27 48h46v11H27z" fill="D"/><path d="M47 40h6v48h-6z" fill="L"/><path d="M35 68v12M41 68v12M59 68v12M65 68v12" stroke="D" stroke-width="3" stroke-linecap="round"/>',
    // Baron: a coronet with pearls
    '<path d="M20 40l12 20 12-14 6 0 6 0 12 14 12-20-6 42c-15 6-33 6-48 0z" fill="L"/><path d="M50 46h6l12 14 12-20-6 42c-7 3-15 4.500-24 4.500z" fill="W"/><path d="M24 66c17 7 35 7 52 0" stroke="D" stroke-width="3" fill="none"/><g fill="W"><circle cx="19" cy="34" r="7.500"/><circle cx="81" cy="34" r="7.500"/><circle cx="50" cy="38" r="8.500"/></g><g fill="D"><path d="M34 73l4 4-4 4-4-4zM50 75l4 4-4 4-4-4zM66 73l4 4-4 4-4-4z"/></g>',
    // Duke: a coronet with strawberry leaves
    '<path d="M22 58c18 8 38 8 56 0l-3 24c-16 6-34 6-50 0z" fill="L"/><path d="M50 64c10 0 19-2 28-6l-3 24c-8 3-16 4.500-25 4.500z" fill="W"/><g fill="W"><g transform="translate(24 36)"><circle cx="0" cy="0" r="6.500"/><circle cx="-7.500" cy="9" r="6"/><circle cx="7.500" cy="9" r="6"/><path d="M-2.500 6h5l2 20h-9z"/></g><g transform="translate(76 36)"><circle cx="0" cy="0" r="6.500"/><circle cx="-7.500" cy="9" r="6"/><circle cx="7.500" cy="9" r="6"/><path d="M-2.500 6h5l2 20h-9z"/></g><g transform="translate(50 30)"><circle cx="0" cy="0" r="6.500"/><circle cx="-7.500" cy="9" r="6"/><circle cx="7.500" cy="9" r="6"/><path d="M-2.500 6h5l2 20h-9z"/></g><circle cx="37" cy="54" r="4"/><circle cx="63" cy="54" r="4"/></g><path d="M27 70c15 5 31 5 46 0" stroke="D" stroke-width="4" fill="none" stroke-dasharray="0.100 8" stroke-linecap="round"/>',
    // Sovereign: an arched crown
    '<path d="M28 64c-10-18-2-30 10-28 6 1 10 5 12 10 2-5 6-9 12-10 12-2 20 10 10 28z" fill="#d9304a"/><path d="M27 66C12 42 26 26 42 32c5 2 8 6 8 6s3-4 8-6c16-6 30 10 15 34" fill="none" stroke="L" stroke-width="6"/><path d="M50 38v28" stroke="L" stroke-width="6"/><path d="M22 62c18 7 38 7 56 0l-3 20c-16 6-34 6-50 0z" fill="L"/><path d="M50 67c10 0 19-2 28-5l-3 20c-8 3-16 4.500-25 4.500z" fill="#fff0bf"/><circle cx="50" cy="30" r="6" fill="#fff0bf"/><path d="M50 12v14M44 18h12" stroke="#fff0bf" stroke-width="4.500"/><g fill="#a80d27"><circle cx="35" cy="75" r="3.200"/><circle cx="50" cy="77" r="4"/><circle cx="65" cy="75" r="3.200"/></g>'
  ];
  function stamp(rank, name) {
    var id = 'pf' + (++n), ink = INKS[rank], holes = '', i;
    for (i = 0; i <= 8; i++) holes += '<circle cx="' + (6 + i * 11) + '" cy="0" r="3.400"/><circle cx="' + (6 + i * 11) + '" cy="124" r="3.400"/>';
    for (i = 0; i <= 10; i++) holes += '<circle cx="0" cy="' + (7 + i * 11) + '" r="3.400"/><circle cx="100" cy="' + (7 + i * 11) + '" r="3.400"/>';
    var art = ART[rank].replace(/"L"/g, '"' + ink[1] + '"').replace(/"D"/g, '"' + ink[0] + '"').replace(/"W"/g, '"#fff"');
    return '<svg viewBox="0 0 100 124" role="img" aria-label="' + name + ' stamp"><mask id="' + id + '"><rect width="100" height="124" fill="#fff"/>' + holes +
      '</mask><g mask="url(#' + id + ')"><rect width="100" height="124" fill="#fff"/><rect x="8" y="8" width="84" height="108" fill="' + ink[0] + '"/><g transform="translate(6 8) scale(.88)">' + art +
      '</g><text x="50" y="107" text-anchor="middle" fill="#fff" font-family="Hammersmith One,Gill Sans,sans-serif" font-size="14">' + name + '</text></g></svg>';
  }
  function waves() {
    var d = '';
    for (var i = 0; i < 5; i++) d += 'M2 ' + (10 + i * 11) + 'q12-9 24 0t24 0 24 0 24 0 24 0 24 0';
    return '<svg class="waves" viewBox="0 0 150 64" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".5"/></svg>';
  }
  /* A round postmark with today's date. */
  function mark(top, bottom) {
    var id = 'mk' + (++n);
    var day = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase();
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="27" stroke-width="2"/></g>' +
      '<defs><path id="' + id + 'a" d="M17.500 50a32.500 32.500 0 0 1 65 0"/><path id="' + id + 'b" d="M10.500 50a39.500 39.500 0 0 0 79 0"/></defs>' +
      '<g fill="currentColor" font-family="Hammersmith One,Gill Sans,sans-serif" text-anchor="middle" font-size="11.500"><text><textPath href="#' + id + 'a" startOffset="50%">' + top + '</textPath></text>' +
      '<text><textPath href="#' + id + 'b" startOffset="50%">' + bottom + '</textPath></text><text x="50" y="54" font-size="12">' + day + '</text></g></svg>';
  }
  return { stamp: stamp, waves: waves, mark: mark };
})();
