/* ============================================================
   Mamsie 65 in Rome: interacties
   Alle inhoud staat in index.html; dit bestand voegt alleen
   beweging en klikgedrag toe.
   ============================================================ */

(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const random = (min, max) => min + Math.random() * (max - min);

  // Korte "boing" als je op een icoontje of hero-titel tikt
  function bounce(el) {
    el.animate([
      { transform: 'scale(1)', easing: 'ease-out' },
      { transform: 'scale(1.14)', offset: .12, easing: 'ease-in-out' },
      { transform: 'scale(.95)', offset: .35, easing: 'ease-in-out' },
      { transform: 'scale(1.02)', offset: .6, easing: 'ease-in-out' },
      { transform: 'scale(.99)', offset: .8, easing: 'ease-in-out' },
      { transform: 'scale(1)' }
    ], { duration: 2000, easing: 'linear' });
  }

  // Voert een functie één keer uit zodra een element in beeld komt
  function onceVisible(elements, rootMargin, callback) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          callback(entry.target);
        }
      });
    }, { rootMargin, threshold: 0 });
    elements.forEach(el => observer.observe(el));
  }


  /* ---------- 1. HERO ---------- */

  // Herlaadknop linksboven: terug naar boven en de intro opnieuw afspelen
  $('#reloadBtn').addEventListener('click', () => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    location.reload();
  });

  // Parallax: elke laag schuift met zijn eigen snelheid (data-depth) omhoog,
  // tot maximaal 20% van de schermhoogte zodat er geen gaten ontstaan
  const layers = $$('.px-layer');

  function updateParallax() {
    const limit = window.innerHeight * 0.2;
    layers.forEach(layer => {
      const shift = Math.min(window.scrollY * parseFloat(layer.dataset.depth), limit);
      layer.style.transform = `translate3d(0, ${(-shift).toFixed(1)}px, 0)`;
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateParallax();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener('resize', updateParallax);
  updateParallax();

  $$('.hero-gef, .hero-mam').forEach(el => el.addEventListener('click', () => bounce(el)));


  /* ---------- 2. WILLEKEURIGE KANTELING ---------- */

  // Herinneringsfoto's: elk een eigen kanteling en verschuiving, en een eigen moment om te verschijnen
  $$('.mem-grid .pic').forEach((pic, i) => {
    pic.style.setProperty('--r', random(-4, 4).toFixed(1) + 'deg');
    pic.style.setProperty('--y', random(-12, 12).toFixed(0) + 'px');
    pic.style.setProperty('--x', random(-8, 8).toFixed(0) + 'px');
    pic.style.setProperty('--i', i);
  });

  // Polaroids van de dagen (dag 1 heeft een vaste kanteling in de CSS)
  $$('.polaroid').forEach(pol => {
    pol.style.setProperty('--r', random(-4, 4).toFixed(1) + 'deg');
  });

  // Koffer-iconen: lichte kanteling en een eigen pop-moment, 0,2 seconde na elkaar
  $$('.tips li').forEach((li, i) => {
    $('.ci', li).style.setProperty('--d', (i * 0.2) + 's');
    $('.ico', li).style.setProperty('--tr', random(-4, 4).toFixed(1) + 'deg');
    $('.ico', li).style.setProperty('--tx', random(-5, 5).toFixed(0) + 'px');
  });


  /* ---------- 3. IN BEELD KOMEN ---------- */

  // Blokken schuiven in beeld en weer weg als je terugscrolt
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('vis', entry.isIntersecting));
  }, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  // Eenmalige fade-ins
  onceVisible($$('.divider, .day-divider, .end-foto'), '0px 0px -10% 0px', el => el.classList.add('vis'));
  onceVisible($$('.day-banner'), '0px 0px -15% 0px', el => el.classList.add('vis'));

  // Icoontjes poppen één voor één in
  onceVisible($$('img.ci'), '0px 0px -12% 0px', el => el.classList.add('pop-in'));

  // Elk icoontje reageert op een tik
  document.addEventListener('click', e => {
    const icon = e.target.closest('img.ci');
    if (icon) bounce(icon);
  });


  /* ---------- 4. DENKWOLKJES ---------- */

  // Tik op het koffertje, de camera of de routekaart: het wolkje ernaast verschijnt of verdwijnt
  function toggleCloud(cloud) {
    if (cloud.classList.contains('on')) {
      cloud.classList.remove('on', 'pop');
      return;
    }
    cloud.classList.remove('pop');
    void cloud.offsetWidth; // animatie opnieuw starten
    cloud.classList.add('on', 'pop');
  }

  [['.koffer-ico', '.denkwolk'], ['.cam-wrap', '.denkwolk-cam'], ['.route-ico', '.denkwolk-route']]
    .forEach(([wrapSel, cloudSel]) => {
      const wrap = $(wrapSel);
      $('img.ci', wrap).addEventListener('click', () => toggleCloud($(cloudSel, wrap)));
    });

  // Het cadeau-wolkje verschijnt vanzelf, een seconde nadat het cadeau in beeld komt
  const giftWrap = $('.verras-wrap');
  const giftObserver = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    giftObserver.disconnect();
    setTimeout(() => $('.denkwolk-gift').classList.add('on', 'pop'), 1000);
  }, { threshold: 0.4 });
  giftObserver.observe(giftWrap);

  // Tik op een wolkje: groot in het midden van het scherm; nog een tik zet hem terug
  let zoomedCloud = null;
  let cloudHome = null;
  let cloudBg = null;

  function shrinkCloud() {
    if (!zoomedCloud) return;
    zoomedCloud.classList.remove('zoom');
    cloudHome.parent.insertBefore(zoomedCloud, cloudHome.next);
    cloudBg.remove();
    zoomedCloud = cloudHome = cloudBg = null;
  }

  function enlargeCloud(cloud) {
    shrinkCloud();
    cloudHome = { parent: cloud.parentNode, next: cloud.nextSibling };
    zoomedCloud = cloud;
    cloudBg = document.createElement('div');
    cloudBg.className = 'zoom-bg';
    cloudBg.addEventListener('click', shrinkCloud);
    document.body.append(cloudBg, cloud);
    cloud.classList.add('zoom');
  }

  $$('.denkwolk').forEach(cloud => {
    cloud.addEventListener('click', e => {
      e.stopPropagation();
      if (cloud.classList.contains('zoom')) shrinkCloud();
      else enlargeCloud(cloud);
    });
  });


  /* ---------- 5. KOFFER: KAARTJE PER ICOON ---------- */

  const tipPop = $('#tipPop');

  // Achtergrond van het kaartje alvast laden, zodat hij er meteen staat bij de eerste tik
  new Image().src = 'img/ui/tip-frame.webp';

  function openTip(li) {
    $('#tipIco').src = $('img', li).getAttribute('src');
    $('#tipTitle').textContent = li.dataset.title;
    $('#tipText').textContent = li.dataset.text;
    tipPop.classList.add('on');
  }

  $$('.tips li').forEach(li => {
    li.setAttribute('role', 'button');
    li.tabIndex = 0;
    li.addEventListener('click', () => {
      // bij elke tik een nieuwe kanteling, zoals bij de polaroids
      const ico = $('.ico', li);
      ico.style.setProperty('--tr', random(-4, 4).toFixed(1) + 'deg');
      ico.style.setProperty('--tx', random(-6, 6).toFixed(0) + 'px');
      openTip(li);
    });
    li.addEventListener('keydown', e => { if (e.key === 'Enter') openTip(li); });
  });

  tipPop.addEventListener('click', () => tipPop.classList.remove('on'));


  /* ---------- 6. POLAROIDS VAN DE DAGEN ---------- */

  let polaroidBg = null;

  function shrinkPolaroid() {
    $$('.polaroid.zoom').forEach(p => p.classList.remove('zoom'));
    if (polaroidBg) {
      polaroidBg.remove();
      polaroidBg = null;
    }
  }

  $$('.polaroid').forEach(pol => {
    pol.addEventListener('click', () => {
      if (pol.classList.contains('zoom')) {
        shrinkPolaroid();
        return;
      }
      shrinkPolaroid();
      polaroidBg = document.createElement('div');
      polaroidBg.className = 'zoom-bg';
      polaroidBg.addEventListener('click', shrinkPolaroid);
      document.body.appendChild(polaroidBg);
      pol.classList.add('zoom');
    });
  });


  /* ---------- 7. HERINNERINGEN: VERGROTE FOTO ---------- */

  const lb = $('#lb');
  const lbBg = $('#lbBg');
  const lbCard = $('#lbCard');
  let openedPic = null;

  const tiltOf = el => el.style.getPropertyValue('--r') || '0deg';

  function placeCard(rect, tilt) {
    Object.assign(lbCard.style, {
      left: rect.left + 'px',
      top: rect.top + 'px',
      width: rect.width + 'px',
      height: rect.height + 'px',
      transform: `rotate(${tilt})`
    });
  }

  function openPic(pic) {
    openedPic = pic;
    $('#lbPh').innerHTML = `<img src="img/icons/icon-${pic.dataset.icon}.webp" alt="">`;
    $('#lbCap').textContent = pic.dataset.caption;

    // de kaart begint precies op de plek van de polaroid...
    lb.hidden = false;
    lbBg.classList.remove('on');
    lbCard.style.transition = 'none';
    placeCard(pic.getBoundingClientRect(), tiltOf(pic));
    void lbCard.offsetWidth;
    lbCard.style.transition = '';

    // ...en groeit naar het midden van het scherm, met een nieuwe kanteling
    requestAnimationFrame(() => {
      lbBg.classList.add('on');
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const h = Math.min(vh * 0.8, vw * 0.9 * 1.25);
      const w = Math.min(vw * 0.9, h / 1.25);
      placeCard({ left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h },
                random(-6, 6).toFixed(1) + 'deg');
    });
  }

  function closePic() {
    if (!openedPic) {
      lb.hidden = true;
      return;
    }
    lbBg.classList.remove('on');
    placeCard(openedPic.getBoundingClientRect(), tiltOf(openedPic));
    setTimeout(() => {
      if (lbBg.classList.contains('on')) return; // alweer een andere foto geopend
      lb.hidden = true;
      openedPic = null;
    }, 620);
  }

  $$('.mem-grid .pic').forEach(pic => {
    pic.addEventListener('click', () => openPic(pic));
    pic.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPic(pic);
      }
    });
  });

  lbCard.addEventListener('click', closePic);
  lbBg.addEventListener('click', closePic);
  $('#lbClose').addEventListener('click', e => {
    e.stopPropagation();
    closePic();
  });

  // De pagina scrollt niet mee zolang de foto open staat
  lb.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  lb.addEventListener('touchmove', e => e.preventDefault(), { passive: false });


  /* ---------- 8. ESCAPE SLUIT ALLES ---------- */

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    tipPop.classList.remove('on');
    shrinkPolaroid();
    shrinkCloud();
    if (!lb.hidden) closePic();
  });

})();
