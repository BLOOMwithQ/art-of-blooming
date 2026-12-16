/* The Art of BLOOM-ing — sign-up form
   Sends the email to MailerLite, then opens the guide right away.

   SET THESE TWO VALUES from your MailerLite embedded form
   (MailerLite → Forms → Embedded forms → your form → Embed → HTML code).
   In that code, find the form's action address. It looks like:
     https://assets.mailerlite.com/jsonp/1234567/forms/987654321098765432/subscribe
                                         ^^^^^^^        ^^^^^^^^^^^^^^^^^^
                                         ACCOUNT_ID     FORM_ID
*/
var MAILERLITE = {
  ACCOUNT_ID: '2458368',
  FORM_ID: '206983580333639003'
};

var GUIDE_URL = '/read/';

(function () {
  var form = document.getElementById('bloom-signup');
  if (!form) return;
  var error = document.getElementById('form-error');
  var button = form.querySelector('button[type="submit"]');

  function configured() {
    return MAILERLITE.ACCOUNT_ID.indexOf('YOUR_') !== 0 && MAILERLITE.FORM_ID.indexOf('YOUR_') !== 0;
  }

  function openGuide() {
    try { sessionStorage.setItem('bloomSignedUp', '1'); } catch (e) {}
    window.location.href = GUIDE_URL;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    error.textContent = '';
    var email = form.email.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error.textContent = 'Please enter a valid email address, Darling.';
      form.email.focus();
      return;
    }

    button.disabled = true;
    button.textContent = 'Opening your guide…';

    if (!configured()) {
      console.warn('MailerLite is not connected yet: set ACCOUNT_ID and FORM_ID in assets/js/signup.js. Opening the guide without saving the email.');
      openGuide();
      return;
    }

    var data = new FormData();
    data.append('fields[email]', email);
    data.append('ml-submit', '1');
    data.append('anticsrf', 'true');

    var url = 'https://assets.mailerlite.com/jsonp/' + MAILERLITE.ACCOUNT_ID + '/forms/' + MAILERLITE.FORM_ID + '/subscribe';

    // no-cors: MailerLite receives the sign-up; the browser can't read the reply,
    // so we open the guide either way (value first, always).
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; openGuide(); } }, 4000);
    fetch(url, { method: 'POST', body: data, mode: 'no-cors' })
      .catch(function (e) { console.warn('MailerLite request failed', e); })
      .then(function () { if (!done) { done = true; clearTimeout(timer); openGuide(); } });
  });
})();
