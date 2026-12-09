/* Shared header, mobile menu and footer for every page.
   Each page loads this with data-root (path back to the site root) and data-page. */
(function () {
  var me = document.currentScript;
  var root = me.dataset.root || './';
  var page = me.dataset.page || 'home';
  var email = 'mailto:muhammadawais00919425@gmail.com';
  var linkedin = 'https://www.linkedin.com/in/muhammad-awais-1b625034a/';
  var liIcon = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" d="M7.1 9.5h2.6V18H7.1zM8.4 5.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM11.3 9.5h2.5v1.2h.1c.4-.7 1.2-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18h-2.6z"/></svg>';
  var whatsapp = 'https://wa.me/923130019425';
  var waIcon = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path fill="#fff" d="M12 5.5a6.4 6.4 0 0 0-5.5 9.7l-.8 3 3.1-.8A6.4 6.4 0 1 0 12 5.5zm3.3 8.9c-.1.4-.8.8-1.2.8-.3 0-.7.1-2.1-.5-1.8-.7-2.9-2.5-3-2.6-.1-.1-.7-1-.7-1.9s.5-1.3.6-1.5c.2-.2.4-.2.5-.2h.4c.1 0 .3 0 .4.3l.6 1.4c0 .1.1.3 0 .4l-.3.4-.2.3c.1.2.4.7.9 1.2.7.6 1.2.8 1.4.9.2.1.3.1.4-.1l.6-.7c.1-.2.3-.2.4-.1l1.3.6c.2.1.3.2.4.2.1.1.1.6-.1 1.1z"/></svg>';
  var mailIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" stroke-width="2"/><path d="m3 6 9 7 9-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  var links = [
    ['home', '', 'Home'],
    ['about', 'about/', 'About'],
    ['services', 'services/', 'Services'],
    ['work', 'work/', 'Web Work'],
    ['videos', 'videos/', 'AI Videos'],
  ];
  var href = function (p) { return root + p + (p ? 'index.html' : 'index.html'); };
  var cur = function (k) { return k === page ? ' aria-current="page"' : ''; };

  var header =
    '<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream">Skip to content</a>' +
    '<div class="bg-ink text-cream"><div class="wrap flex items-center justify-center gap-2 py-2 text-center text-[13px] font-medium">' +
      '<span class="h-2 w-2 shrink-0 rounded-full bg-mint"></span>Open for web &amp; AI video projects. <a class="underline decoration-butter underline-offset-4 hover:text-butter" href="' + email + '">Email me</a></div></div>' +
    '<header class="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur">' +
      '<div class="wrap flex h-[72px] items-center justify-between gap-4">' +
        '<a href="' + href('') + '" class="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight">' +
          '<span class="grid h-9 w-9 place-items-center rounded-xl bg-tangerine text-base text-ink">ma</span>Muhammad Awais</a>' +
        '<nav class="hidden items-center gap-1 lg:flex" aria-label="Main">' +
          links.map(function (l) { return '<a class="nav-link" href="' + href(l[1]) + '"' + cur(l[0]) + '>' + l[2] + '</a>'; }).join('') +
        '</nav>' +
        '<div class="flex items-center gap-2">' +
          '<a href="' + email + '" class="btn hidden border-2 border-ink !px-4 !py-2 hover:bg-white md:inline-flex">' + mailIcon + 'Email</a>' +
          '<a href="' + linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn" class="btn hidden border-2 border-ink !px-3 !py-2 hover:bg-white md:inline-flex">' + liIcon + '</a>' +
          '<a href="' + whatsapp + '" target="_blank" rel="noopener" aria-label="WhatsApp 0313 0019425" class="btn hidden border-2 border-ink !px-3 !py-2 hover:bg-white md:inline-flex">' + waIcon + '</a>' +
          '<a href="' + href('contact/') + '" class="btn-ink hidden !px-5 !py-2.5 sm:inline-flex"' + cur('contact') + '>Contact <span aria-hidden="true">→</span></a>' +
          '<button type="button" class="grid h-11 w-11 place-items-center rounded-full border-2 border-ink lg:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu" data-menu-btn>' +
            '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        '</div>' +
      '</div>' +
      '<nav id="mobile-menu" class="hidden border-t border-ink/10 bg-cream lg:hidden" aria-label="Mobile">' +
        '<div class="wrap flex flex-col py-4">' +
          links.concat([['contact', 'contact/', 'Contact']]).map(function (l) {
            return '<a class="border-b border-ink/10 py-4 font-display text-2xl font-bold last:border-0 aria-[current=page]:text-tangerine" href="' + href(l[1]) + '"' + cur(l[0]) + '>' + l[2] + '</a>';
          }).join('') +
          '<a class="btn mt-4 self-start bg-[#1DBF73] text-white" href="' + email + '">Email me ↗</a>' +
          '<a class="btn mt-3 self-start bg-[#0A66C2] text-white" href="' + linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a>' +
          '<a class="btn mt-3 self-start bg-[#25D366] text-ink" href="' + whatsapp + '" target="_blank" rel="noopener">WhatsApp 0313 0019425 ↗</a>' +
        '</div>' +
      '</nav>' +
    '</header>';

  me.insertAdjacentHTML('beforebegin', header);

  var footer =
    '<footer class="bg-ink text-cream">' +
      '<div class="wrap grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">' +
        '<div>' +
          '<p class="font-display text-3xl font-extrabold leading-tight md:text-4xl">Websites that work.<br><span class="accent text-butter">Videos that move.</span></p>' +
          '<div class="mt-6 flex flex-wrap gap-3"><a class="btn bg-[#1DBF73] text-white hover:-translate-y-0.5" href="' + email + '">Email me ↗</a><a class="btn bg-[#0A66C2] text-white hover:-translate-y-0.5" href="' + linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn bg-[#25D366] text-ink hover:-translate-y-0.5" href="' + whatsapp + '" target="_blank" rel="noopener">WhatsApp ↗</a></div>' +
          '<p class="mt-4 text-sm text-cream/70">WhatsApp: <a class="hover:text-butter" href="' + whatsapp + '" target="_blank" rel="noopener">0313 0019425</a></p>' +
        '</div>' +
        '<div><p class="text-sm font-semibold text-cream/50">Pages</p><ul class="mt-4 space-y-2.5">' +
          links.concat([['contact', 'contact/', 'Contact']]).map(function (l) { return '<li><a class="hover:text-butter" href="' + href(l[1]) + '">' + l[2] + '</a></li>'; }).join('') +
        '</ul></div>' +
        '<div><p class="text-sm font-semibold text-cream/50">What I do</p><ul class="mt-4 space-y-2.5 text-cream/85">' +
          '<li>AI video ads</li><li>AI talking avatars</li><li>Cinematic AI films</li><li>Frontend development</li><li>UI/UX design</li></ul></div>' +
      '</div>' +
      '<div class="border-t border-cream/10"><div class="wrap flex flex-col gap-2 py-6 text-sm text-cream/60 sm:flex-row sm:justify-between">' +
        '<p>© ' + new Date().getFullYear() + ' Muhammad Awais.</p><p>Designed and built by Awais.</p></div></div>' +
    '</footer>';

  // Only one video with sound plays at a time: starting one pauses the others.
  // Muted background loops (no controls) keep playing.
  document.addEventListener('play', function (e) {
    var cur = e.target;
    if (!cur.controls) return;
    document.querySelectorAll('video[controls]').forEach(function (v) {
      if (v !== cur && !v.paused) v.pause();
    });
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    var slot = document.querySelector('[data-footer]');
    if (slot) slot.outerHTML = footer;

    var btn = document.querySelector('[data-menu-btn]');
    var menu = document.getElementById('mobile-menu');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      menu.classList.toggle('hidden', open);
    });

    // Filter buttons: <button data-filter="web"> toggles items with data-cat
    var filters = document.querySelectorAll('[data-filter]');
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        var v = f.dataset.filter;
        filters.forEach(function (o) { o.setAttribute('aria-pressed', String(o === f)); });
        document.querySelectorAll('[data-cat]').forEach(function (item) {
          item.hidden = v !== 'all' && item.dataset.cat.split(' ').indexOf(v) === -1;
        });
      });
    });

  });
})();
