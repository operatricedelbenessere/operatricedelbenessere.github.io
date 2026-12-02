/**
 * Modulo di contatto: versione vetrina (sito statico, senza server).
 *
 * Non spedisce nulla da solo: apre il programma di posta del visitatore con un'email
 * già compilata per Elisa (destinatario, oggetto e testo). Il visitatore preme «Invia».
 * Nessun servizio esterno: i dati non passano da altri server.
 */
window.handleContactForm = async function (formData) {
  if (!formData.name || !formData.email || !formData.message) {
    throw new Error('Campi obbligatori mancanti');
  }
  if (formData._honey) {
    return { success: true }; // campo trappola compilato: è un bot
  }

  // destinatario: l'email mostrata nella sezione Contatti della pagina
  var link = document.querySelector('a[href^="mailto:"]');
  var to = link ? link.getAttribute('href').slice('mailto:'.length) : 'elisa.magni@operatricedelbenessere.com';

  var subject = 'Richiesta dal sito – ' + formData.name;
  var body = [
    'Nome e cognome: ' + formData.name,
    'Email: ' + formData.email,
    'Telefono: ' + (formData.phone || '-'),
    'Trattamento di interesse: ' + (formData.massageLabel || '-'),
    '',
    'Messaggio:',
    formData.message
  ].join('\r\n').replace(/\r?\n/g, '\r\n');

  window.location.href = 'mailto:' + to +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);

  return { success: true };
};
