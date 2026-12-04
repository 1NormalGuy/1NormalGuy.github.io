(function () {
  'use strict';

  var navigation = document.querySelector('.homepage-nav');
  var toggle = document.querySelector('.homepage-nav__toggle');
  var mobile = window.matchMedia('(max-width: 767px)');

  function closeNavigation(restoreFocus) {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }

  if (navigation && toggle) {
    toggle.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeNavigation(false); });
    });
    document.addEventListener('click', function (event) {
      if (!navigation.contains(event.target)) closeNavigation(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeNavigation(true);
      }
    });
    var onViewportChange = function () { closeNavigation(false); };
    if (mobile.addEventListener) mobile.addEventListener('change', onViewportChange);
    else mobile.addListener(onViewportChange);
  }

  function isChinese() {
    return document.documentElement.lang === 'zh-CN';
  }

  function renderCopyState(button) {
    var state = button.getAttribute('data-copy-state');
    var label = button.querySelector('[data-copy-label]');
    var feedback = button.parentElement.querySelector('.copy-feedback');
    label.textContent = state === 'copied' ? (isChinese() ? '已复制' : 'Copied') : (isChinese() ? '复制' : 'Copy');
    if (state === 'copied') feedback.textContent = isChinese() ? '引用已复制。' : 'Citation copied.';
    else if (state === 'error') feedback.textContent = isChinese() ? '无法自动复制，请选中上方引用并手动复制。' : 'Select the citation above and copy it manually.';
    else feedback.textContent = '';
  }

  var copyButtons = document.querySelectorAll('[data-copy-target]');
  copyButtons.forEach(function (button) {
    button.addEventListener('click', async function () {
      if (button.disabled) return;
      var citation = document.getElementById(button.getAttribute('data-copy-target'));
      if (!citation) return;
      window.clearTimeout(button.copyResetTimer);
      button.disabled = true;
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(citation.textContent);
        button.setAttribute('data-copy-state', 'copied');
        button.copyResetTimer = window.setTimeout(function () {
          button.removeAttribute('data-copy-state');
          renderCopyState(button);
        }, 2500);
      } catch (error) {
        button.setAttribute('data-copy-state', 'error');
        citation.focus();
        var selection = window.getSelection();
        if (selection) {
          var range = document.createRange();
          range.selectNodeContents(citation);
          selection.removeAllRanges();
          selection.addRange(range);
        }
      } finally {
        button.disabled = false;
        renderCopyState(button);
      }
    });
  });

  // Progressively enhance publication disclosures into a shared full-width drawer
  // below the pill bar so opening Abstract or BibTeX never shifts button positions.
  document.querySelectorAll('.publication').forEach(function (publication, pubIndex) {
    var resources = publication.querySelector('.publication__resources');
    if (!resources) return;
    var items = [];
    resources.querySelectorAll('.publication__details').forEach(function (details, itemIndex) {
      var summary = details.querySelector('summary');
      var panel = details.querySelector('.publication__abstract, .publication__bibtex');
      if (!summary || !panel) return;
      items.push({ details: details, summary: summary, panel: panel, id: 'pub-drawer-' + pubIndex + '-' + itemIndex });
    });
    if (!items.length) return;

    var drawers = document.createElement('div');
    drawers.className = 'publication__drawers';
    resources.insertAdjacentElement('afterend', drawers);

    items.forEach(function (item) {
      if (!item.panel.id) item.panel.id = item.id;
      item.summary.setAttribute('aria-controls', item.panel.id);
      item.summary.setAttribute('aria-expanded', String(item.details.open));
      item.panel.hidden = !item.details.open;
      drawers.appendChild(item.panel);
      item.details.setAttribute('data-enhanced', 'true');

      item.summary.addEventListener('click', function (event) {
        event.preventDefault();
        var willOpen = !item.details.open;
        items.forEach(function (other) {
          var open = other === item ? willOpen : false;
          other.details.open = open;
          other.summary.setAttribute('aria-expanded', String(open));
          other.panel.hidden = !open;
        });
      });
    });

    publication.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      var activeItem = items.find(function (item) { return item.details.open; });
      if (!activeItem) return;
      activeItem.details.open = false;
      activeItem.summary.setAttribute('aria-expanded', 'false');
      activeItem.panel.hidden = true;
      activeItem.summary.focus();
    });
  });

  // Hairline under the header once scrolled; mark the section being read.
  var body = document.body;
  var spyLinks = {};
  if (navigation) {
    navigation.querySelectorAll('a[href*="#"]').forEach(function (link) {
      spyLinks[decodeURIComponent(link.getAttribute('href').split('#')[1])] = link;
    });
  }
  var spyHeadings = Object.keys(spyLinks)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var ticking = false;

  function updateScrollState() {
    ticking = false;
    body.classList.toggle('is-scrolled', window.scrollY > 8);
    var current = spyHeadings.length ? spyHeadings[0].id : null;
    spyHeadings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top < window.innerHeight * 0.4) current = heading.id;
    });
    if (spyHeadings.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = spyHeadings[spyHeadings.length - 1].id;
    }
    Object.keys(spyLinks).forEach(function (id) {
      if (id === current) spyLinks[id].setAttribute('aria-current', 'true');
      else spyLinks[id].removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollState);
  updateScrollState();

  // Click-to-zoom lightbox for publication figures.
  var lightboxTriggers = document.querySelectorAll('[data-lightbox-src]');
  var lightbox = null;
  var lightboxImg = null;
  var lightboxCaption = null;
  var lightboxClose = null;

  function renderLightboxLabel() {
    if (!lightboxClose) return;
    lightboxClose.textContent = isChinese() ? '关闭 ×' : 'Close ×';
    lightboxClose.setAttribute('aria-label', isChinese() ? '关闭大图' : 'Close figure');
  }

  function ensureLightbox() {
    if (lightbox) return lightbox;
    lightbox = document.createElement('dialog');
    lightbox.className = 'figure-lightbox';
    var bar = document.createElement('div');
    bar.className = 'figure-lightbox__bar';
    lightboxCaption = document.createElement('p');
    lightboxCaption.className = 'figure-lightbox__caption';
    lightboxClose = document.createElement('button');
    lightboxClose.type = 'button';
    lightboxClose.className = 'figure-lightbox__close';
    renderLightboxLabel();
    lightboxImg = document.createElement('img');
    lightboxImg.className = 'figure-lightbox__img';
    lightboxImg.alt = '';
    bar.appendChild(lightboxCaption);
    bar.appendChild(lightboxClose);
    lightbox.appendChild(bar);
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);

    lightboxClose.addEventListener('click', function () {
      lightbox.close();
    });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    return lightbox;
  }

  lightboxTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var src = trigger.getAttribute('data-lightbox-src');
      if (!src) return;
      if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) {
        window.open(src, '_blank', 'noopener');
        return;
      }
      var dialog = ensureLightbox();
      var thumb = trigger.querySelector('img');
      lightboxImg.src = src;
      lightboxImg.alt = thumb ? thumb.alt : '';
      lightboxCaption.textContent = trigger.getAttribute('data-lightbox-title') || '';
      renderLightboxLabel();
      if (!dialog.open) dialog.showModal();
    });
  });

  document.addEventListener('homepage:languagechange', function () {
    copyButtons.forEach(renderCopyState);
    renderLightboxLabel();
    closeNavigation(false);
  });

}());
