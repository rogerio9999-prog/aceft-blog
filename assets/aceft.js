/* AC&FT: cookies, medição e formulários. O mesmo arquivo é usado no site e no blog. */
(function () {
  'use strict';
  var TAG = 'AW-18187002136';               // Etiqueta do Google (também envia ao Analytics). Não acrescentar o G-.
  var COOKIE = 'aceft_cookies', DIAS = 180;
  var noAr = /(^|\.)aceft\.com\.br$/.test(location.hostname);   // fora do domínio nada é enviado ao Google
  var ligado = false;

  function escolha() {
    var m = document.cookie.match(new RegExp('(?:^|; )' + COOKIE + '=(aceito|recusado)'));
    return m ? m[1] : null;
  }
  function dominio() { return noAr ? '; domain=.aceft.com.br; secure' : ''; }
  function guardar(v) {
    document.cookie = COOKIE + '=' + v + '; path=/; max-age=' + (DIAS * 86400) + '; samesite=lax' + dominio();
  }
  function apagarGoogle() {
    document.cookie.split('; ').forEach(function (c) {
      var n = c.split('=')[0];
      if (/^(_ga|_gid|_gat|_gcl)/.test(n)) {
        document.cookie = n + '=; path=/; max-age=0';
        document.cookie = n + '=; path=/; max-age=0; domain=.aceft.com.br';
      }
    });
  }

  /* A etiqueta só é carregada depois do aceite (Consent Mode). */
  function ligar() {
    if (ligado) return;
    ligado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', TAG);
    if (!noAr) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG;
    document.head.appendChild(s);
  }
  function evento(nome) {
    if (ligado) gtag('event', nome, { pagina: location.pathname });
  }

  /* Aviso de cookies */
  function aviso() {
    if (document.getElementById('avisoCookies')) return;
    var st = document.createElement('style');
    st.textContent = '#avisoCookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:2000;max-width:720px;margin:0 auto;' +
      'background:#00283d;color:#f5f9fc;border:1px solid #2b6f92;border-radius:12px;padding:18px 20px;font:400 15px/1.5 Outfit,sans-serif;' +
      'box-shadow:0 12px 40px rgba(0,0,0,.45);display:flex;gap:14px 20px;align-items:center;flex-wrap:wrap}' +
      '#avisoCookies p{margin:0;flex:1 1 300px;color:#f5f9fc;font-size:15px}#avisoCookies a{color:#7fd0f7}' +
      '#avisoCookies div{display:flex;gap:10px;flex:1 1 220px}' +
      '#avisoCookies button{flex:1;min-height:44px;padding:10px 18px;border-radius:8px;border:1px solid #7fd0f7;background:#003d5c;' +
      'color:#fff;font:600 15px Outfit,sans-serif;cursor:pointer}#avisoCookies button:hover{background:#00547f}' +
      '#avisoCookies button:focus-visible{outline:3px solid #fff;outline-offset:2px}';
    document.head.appendChild(st);
    var d = document.createElement('section');
    d.id = 'avisoCookies';
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML = '<p>Usamos cookies do Google para medir as visitas e os anúncios. Eles só são ativados se você aceitar. ' +
      '<a href="https://aceft.com.br/politica-de-privacidade/">Política de privacidade</a></p>' +
      '<div><button type="button" data-c="recusado">Recusar</button><button type="button" data-c="aceito">Aceitar</button></div>';
    d.addEventListener('click', function (ev) {
      var c = ev.target.getAttribute('data-c');
      if (!c) return;
      var antes = escolha();
      guardar(c);
      d.remove();
      if (c === 'aceito') ligar();
      else { apagarGoogle(); if (antes === 'aceito') location.reload(); }
    });
    document.body.appendChild(d);
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-cookies')) { ev.preventDefault(); aviso(); return; }
    var h = a.getAttribute('href') || '';
    if (h.indexOf('https://wa.me/') === 0) evento('clique_whatsapp');
    else if (h.indexOf('mailto:') === 0) evento('clique_email');
  });

  /* Formulários (Web3Forms) */
  function mostrar(f, ok) {
    var r = f.querySelector('.form-retorno');
    r.className = 'form-retorno ' + (ok ? 'ok' : 'erro');
    r.textContent = ok ? 'Pedido enviado. Vamos entrar em contato em breve.'
                       : 'Não foi possível enviar. Tente de novo ou fale com a gente pelo WhatsApp.';
  }
  Array.prototype.forEach.call(document.querySelectorAll('form.js-form'), function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var b = f.querySelector('button[type=submit]'), texto = b.textContent;
      b.disabled = true; b.textContent = 'Enviando...';
      fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(f) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.success) { f.reset(); evento('envio_formulario'); }
          mostrar(f, !!j.success);
        })
        .catch(function () { mostrar(f, false); })
        .then(function () { b.disabled = false; b.textContent = texto; });
    });
  });

  if (escolha() === 'aceito') ligar();
  else if (!escolha()) aviso();
})();
