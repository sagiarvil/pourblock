(function () {
  'use strict';
  const cfg = window.PB_CK_CONFIG;
  if (!cfg) return;

  const isEn = cfg.lang === 'en';
  const base = document.body?.dataset?.base || '';
  const $ = id => document.getElementById(id);
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  const pad = n => String(n).padStart(2, '0');

  function tint(d, w, h, stride, key, view, hex) {
    const target = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const top = Math.max(...target), bot = Math.min(...target), mid = (top + bot) / 2;
    const span = Math.max(1, top - bot);
    const shape = target.map(a => (a - mid) / span);
    const sat = (top - bot) / Math.max(1, 2 * mid);
    const red = key === 'addis' || key === 'paris';
    const green = key === 'milano' || key === 'rio';
    const jade = key === 'cairo' || key === 'kiosk';
    const center = red ? 356 : green ? 124 : jade ? 173 : 218;
    const inner = red ? 8 : green ? 36 : 25;
    const outer = red ? 17 : green ? 61 : 46;
    const boxes = (cfg.areas[key]?.[view] || []).map(a => a.map((n, j) => Math.round(n * (j % 2 ? h / 225 : w / 400))));
    for (let y = 0; y < h; y++) {
      const spans = boxes.filter(a => y >= a[1] && y < a[3]).sort((a, b) => a[0] - b[0]);
      let prev = 0;
      for (const box of spans) {
        const start = Math.max(box[0], prev), end = box[2];
        prev = Math.max(end, prev);
        for (let x = start, p = (y * w + x) * stride; x < end; x++, p += stride) {
          const r = d[p], g = d[p + 1], b = d[p + 2];
          const mx = Math.max(r, g, b), mn = Math.min(r, g, b), q = mx - mn;
          if (q < 7 || mx + mn > 485) continue;
          const hue = (60 * (mx === r ? (g - b) / q : mx === g ? 2 + (b - r) / q : 4 + (r - g) / q) + 360) % 360;
          let dist = Math.abs(hue - center);
          if (dist > 180) dist = 360 - dist;
          if (dist >= outer) continue;
          let alpha = Math.min(1, (outer - dist) / (outer - inner), (q - 6) / 14, q / Math.max(1, mx * 0.23));
          alpha = alpha * alpha * (3 - 2 * alpha);
          const l = (mx + mn) * 0.5, k = Math.max(1, Math.min(l, 255 - l));
          const light = l + (Math.min(1, Math.max(-0.35, (mid - 62) / 75)) * 0.4 * k);
          const delta = Math.min(light, 255 - light) * Math.min(1.8, 0.52 * q / k + 0.96 * sat);
          d[p] = Math.round(r + alpha * (light + shape[0] * delta - r));
          d[p + 1] = Math.round(g + alpha * (light + shape[1] * delta - g));
          d[p + 2] = Math.round(b + alpha * (light + shape[2] * delta - b));
        }
      }
    }
  }

  const cache = new Map();
  const versions = new WeakMap();

  function loadImg(url) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      if (url.startsWith('http')) im.crossOrigin = 'anonymous';
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = url;
    });
  }

  function sourceFor(key, view, colorIdx, url, hex) {
    const cKey = [key, view, colorIdx].join('_');
    if (cache.has(cKey)) return cache.get(cKey);
    const task = (async () => {
      const img = await loadImg(url);
      if (!colorIdx) return img;
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d', { willReadFrequently: true, alpha: false });
      ctx.drawImage(img, 0, 0);
      const rgba = ctx.getImageData(0, 0, c.width, c.height);
      tint(rgba.data, c.width, c.height, 4, key, view, hex);
      ctx.putImageData(rgba, 0, 0);
      return c;
    })();
    cache.set(cKey, task);
    if (cache.size > 8) cache.delete(cache.keys().next().value);
    task.catch(() => cache.delete(cKey));
    return task;
  }

  async function renderStage(el, key, view, colorIdx, url, hex, altText, small) {
    if (!el) return;
    const img = el.querySelector('img'), canvas = el.querySelector('canvas');
    if (!img || !canvas) return;
    const marker = [key, view, colorIdx].join('_');
    if (versions.get(el) === marker) return;
    versions.set(el, marker);
    if (img.getAttribute('src') !== url) img.src = url;
    img.alt = altText;
    canvas.hidden = true;
    canvas.setAttribute('aria-hidden', 'true');
    img.hidden = false;
    if (!colorIdx) return;
    try {
      const surf = await sourceFor(key, view, colorIdx, url, hex);
      if (versions.get(el) !== marker) return;
      canvas.width = small ? 836 : surf.width;
      canvas.height = small ? Math.round(canvas.width * surf.height / surf.width) : surf.height;
      canvas.getContext('2d', { alpha: false }).drawImage(surf, 0, 0, canvas.width, canvas.height);
      canvas.removeAttribute('aria-hidden');
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', altText);
      canvas.hidden = false;
      img.hidden = true;
    } catch {
      if (versions.get(el) === marker) {
        canvas.hidden = true;
        canvas.setAttribute('aria-hidden', 'true');
        img.hidden = false;
      }
    }
  }

  function submitLead(kind, payload) {
    if (!location.protocol.startsWith('http') || /^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return;
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, lang: cfg.lang, ...payload, pageUrl: location.href }),
      keepalive: true
    }).catch(() => {});
  }

  // Modal helpers
  const lightbox = $('pbLightbox');
  const drawModal = $('pbDrawModal');
  function openLightbox(key, view, colorIdx, url, hex, titleTxt, capTxt, altTxt) {
    if (!lightbox) return;
    const stage = $('pbLightboxStage');
    stage.innerHTML = `<img width="${key === 'kiosk' ? 1448 : 1672}" height="${key === 'kiosk' ? 1086 : 941}" alt=""><canvas hidden></canvas>`;
    $('pbLightboxTitle').textContent = titleTxt;
    $('pbLightboxCap').textContent = capTxt;
    renderStage(stage, key, view, colorIdx, url, hex, altTxt, false);
    lightbox.showModal();
  }
  if (lightbox) {
    $('pbLightboxClose').onclick = () => lightbox.close();
    lightbox.onclick = e => { if (e.target === lightbox) lightbox.close(); };
  }
  if (drawModal) {
    $('pbDrawClose').onclick = () => drawModal.close();
    drawModal.onclick = e => { if (e.target === drawModal) drawModal.close(); };
    $('pbDrawZoom').onclick = () => {
      const on = $('pbDrawArea').classList.toggle('zoomed');
      $('pbDrawZoom').setAttribute('aria-pressed', String(on));
      $('pbDrawZoom').textContent = on ? (isEn ? 'Fit' : 'Sığdır') : (isEn ? 'Zoom' : 'Yakınlaştır');
    };
  }
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-drawing]');
    if (!btn || !drawModal) return;
    const svg = btn.closest('.pbCardSheet, .pbElevBox')?.querySelector('svg');
    if (!svg) return;
    $('pbDrawTitle').textContent = svg.getAttribute('aria-label') || '';
    $('pbDrawArea').classList.remove('zoomed');
    $('pbDrawArea').replaceChildren(svg.cloneNode(true));
    $('pbDrawZoom').setAttribute('aria-pressed', 'false');
    $('pbDrawZoom').textContent = isEn ? 'Zoom' : 'Yakınlaştır';
    drawModal.showModal();
  });

  // Read-all accordions
  all('[data-readall]').forEach(btn => {
    btn.onclick = () => {
      const wrap = btn.closest('.pbArticle, #pbKioskGuide');
      const items = all('details', wrap);
      const openAll = !items.every(d => d.open);
      items.forEach(d => { d.open = openAll; });
      btn.textContent = openAll ? (isEn ? 'Collapse all' : 'Tüm başlıkları kapat') : (isEn ? 'Expand all' : 'Tüm başlıkları aç');
    };
  });

  // MODE 1: CAFE CONCEPTS PAGE
  if (cfg.mode === 'concepts') {
    const items = cfg.concepts;
    const byKey = Object.fromEntries(items.map(c => [c.key, c]));
    const state = Object.fromEntries(items.map(c => [c.key, { view: 0, color: 0, plan: -1 }]));
    const viewsLabel = isEn ? ['Overview', 'Counter elevation', 'Seating area'] : ['Genel görünüm', 'Banko cephesi', 'Oturma alanı'];
    let active = items[0].key;
    let customMode = false;

    const conceptImgUrl = (k, v) => `${base}media/concepts/${k}-${v}.webp`;
    const conceptThumbUrl = k => `${base}media/concepts/${k}-thumb.webp`;

    function syncConcepts() {
      const c = byKey[active], st = state[active], col = c.colors[st.color];
      $('pbGeo').textContent = c.country;
      $('pbCity').textContent = c.city;
      $('pbTagline').textContent = c.tagline;
      $('pbCounter').textContent = `${isEn ? 'CONCEPT' : 'KONSEPT'} ${pad(c.index + 1)} / 09`;
      $('pbViewCounter').textContent = `${pad(st.view + 1)} / 03`;
      $('pbAngle').textContent = viewsLabel[st.view];
      $('pbToneName').textContent = col.name;
      $('pbHint').textContent = st.color
        ? (isEn ? 'Colour preview · Final tones verified with physical sample.' : 'Renk simülasyonu · Nihai seçim numuneyle yapılır.')
        : (isEn ? 'Architectural concept visual · Four finishes available.' : 'Konsept görünümü · Dört farklı renk seçeneğiyle.');

      // Swatches
      $('pbHeroSwatches').innerHTML = c.colors.map((cl, i) =>
        `<button type="button" class="pbSwatchBtn" data-swatch="${i}" aria-pressed="${i === st.color}" title="${cl.name}" aria-label="${cl.name}" style="--tone:${cl.hex}"><i></i></button>`
      ).join('');

      // Material tags
      $('pbMats').innerHTML = c.mats.map(m => `<span>${m}</span>`).join('');

      // Main stage & thumbs
      const altTxt = `${c.alts[st.view]}${st.color ? ' · ' + col.name : ''}`;
      renderStage($('pbMainStage'), active, st.view, st.color, conceptImgUrl(active, st.view), col.hex, altTxt, false);
      all('[data-view-btn]').forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === st.view));
        renderStage(b, active, i, st.color, conceptImgUrl(active, i), col.hex, `${c.alts[i]}`, true);
      });

      // Project panels
      all('[data-project]').forEach(el => {
        const show = el.dataset.project === active;
        el.hidden = !show;
        if (show) {
          all('[data-plan]', el).forEach(b => {
            const on = Number(b.dataset.plan) === st.plan;
            b.setAttribute('aria-pressed', String(on));
            b.textContent = on ? (isEn ? 'Selected for brief' : 'Proje talebine eklendi') : (isEn ? 'Select this layout' : 'Bu planı seç');
          });
        }
      });

      // Sync tiles preview
      all('[data-tile]').forEach(tile => {
        const tk = tile.dataset.tile, tc = byKey[tk], ts = state[tk];
        const preview = tile.querySelector('.pbTilePreview');
        if (ts.color) {
          renderStage(preview, tk, 0, ts.color, conceptImgUrl(tk, 0), tc.colors[ts.color].hex, tc.alts[0], true);
        } else {
          const im = preview.querySelector('img'), cv = preview.querySelector('canvas');
          im.src = conceptThumbUrl(tk); cv.hidden = true; im.hidden = false;
        }
      });

      // Sync form
      $('pbPreset').value = customMode ? 'custom' : active;
      $('pbFormColor').innerHTML = c.colors.map((cl, i) => `<option value="${i}">${cl.name}</option>`).join('');
      $('pbFormColor').value = String(st.color);
      $('pbFormColor').disabled = customMode;
      $('pbFormLayout').innerHTML = [
        `<option value="-1">${isEn ? 'Decide together' : 'Birlikte belirleyelim'}</option>`,
        `<option value="0">A · ${c.planATitle}</option>`,
        `<option value="1">B · ${c.planBTitle}</option>`
      ].join('');
      $('pbFormLayout').value = String(st.plan);
      $('pbFormLayout').disabled = customMode;
      $('pbBriefPreview').hidden = customMode;
      if (!customMode) {
        renderStage($('pbBriefPreview'), active, st.view, st.color, conceptImgUrl(active, st.view), col.hex, altTxt, true);
      }
      $('pbChoiceSummary').textContent = customMode
        ? (isEn ? 'Describe your custom concept inspiration in the notes below.' : 'Kendi fikriniz için ilham aldığınız detayları not bölümüne ekleyebilirsiniz.')
        : [c.city, col.name, viewsLabel[st.view], st.plan < 0 ? '' : (st.plan ? 'B · ' + c.planBTitle : 'A · ' + c.planATitle)].filter(Boolean).join(' / ');
    }

    $('pbHeroSwatches').onclick = e => {
      const b = e.target.closest('[data-swatch]');
      if (!b) return;
      state[active].color = Number(b.dataset.swatch);
      customMode = false;
      syncConcepts();
    };
    all('[data-view-btn]').forEach(b => { b.onclick = () => { state[active].view = Number(b.dataset.viewBtn); syncConcepts(); }; });
    all('[data-shift]').forEach(b => { b.onclick = () => { state[active].view = (state[active].view + Number(b.dataset.shift) + 3) % 3; syncConcepts(); }; });
    all('[data-move-concept]').forEach(b => {
      b.onclick = () => {
        const idx = items.findIndex(x => x.key === active);
        active = items[(idx + Number(b.dataset.moveConcept) + items.length) % items.length].key;
        customMode = false;
        syncConcepts();
      };
    });
    document.addEventListener('click', e => {
      const ch = e.target.closest('[data-choose]');
      if (ch) {
        e.preventDefault();
        active = ch.dataset.choose;
        customMode = false;
        syncConcepts();
        $('pbConceptStage').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const pl = e.target.closest('[data-plan]');
      if (pl) {
        const v = Number(pl.dataset.plan);
        state[active].plan = state[active].plan === v ? -1 : v;
        customMode = false;
        syncConcepts();
      }
      const flt = e.target.closest('[data-filter]');
      if (flt) {
        all('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === flt)));
        const grp = flt.dataset.filter;
        let vis = 0;
        all('[data-tile]').forEach(t => {
          const hide = grp !== 'all' && t.dataset.group !== grp;
          t.hidden = hide;
          if (!hide) vis++;
        });
        $('pbFilterCount').textContent = `${vis} ${isEn ? 'concepts' : 'konsept'}`;
      }
    });
    $('pbStageExpand').onclick = () => {
      const c = byKey[active], st = state[active], col = c.colors[st.color];
      openLightbox(active, st.view, st.color, conceptImgUrl(active, st.view), col.hex, `${c.city} / ${viewsLabel[st.view]}`, `${col.name} · ${pad(st.view + 1)} / 03`, c.alts[st.view]);
    };
    $('pbPreset').onchange = e => {
      customMode = e.target.value === 'custom';
      if (!customMode) active = e.target.value;
      syncConcepts();
    };
    $('pbFormColor').onchange = e => { state[active].color = Number(e.target.value); syncConcepts(); };
    $('pbFormLayout').onchange = e => { state[active].plan = Number(e.target.value); syncConcepts(); };

    const briefMsg = () => {
      const fd = new FormData($('pbBriefForm')), v = k => String(fd.get(k) || '').trim();
      const c = byKey[active], st = state[active];
      return [
        isEn ? 'Hello POURBLOCK, I would like to schedule a cafe concept consultation.' : 'Merhaba POURBLOCK, anahtar teslim kafe projem için görüşmek istiyorum.',
        v('person') && `${isEn ? 'Name / Company' : 'Ad / Firma'}: ${v('person')}`,
        v('town') && `${isEn ? 'City' : 'Konum'}: ${v('town')}`,
        customMode
          ? `${isEn ? 'Concept' : 'Konsept'}: ${isEn ? 'Custom cafe brief' : 'Özel konsept'}`
          : `${isEn ? 'Concept' : 'Konsept'}: ${c.city} · ${c.colors[st.color].name} · ${viewsLabel[st.view]}${st.plan >= 0 ? ' · ' + (st.plan ? c.planBTitle : c.planATitle) : ''}`,
        `${isEn ? 'Area' : 'Alan'}: ${v('size')}`,
        `${isEn ? 'Site status' : 'Mekân durumu'}: ${v('phase')}`,
        `${isEn ? 'Scope' : 'Talep'}: ${v('scope')}`,
        v('notes') && `${isEn ? 'Notes' : 'Not'}: ${v('notes')}`
      ].filter(Boolean).join('\n');
    };
    $('pbBriefForm').onsubmit = e => {
      e.preventDefault();
      const msg = briefMsg();
      const fd = new FormData($('pbBriefForm'));
      submitLead('cafe_concept', {
        company: String(fd.get('person') || ''),
        city: String(fd.get('town') || ''),
        notes: msg
      });
      window.open(`https://wa.me/905393333303?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      $('pbFormStatus').hidden = false;
      $('pbFormStatus').textContent = isEn
        ? 'Your brief has been formatted for WhatsApp. Confirm sending in the opened tab.'
        : 'Talebiniz WhatsApp için hazırlandı. Açılan pencerede gönderimi onaylayabilirsiniz.';
    };
    $('pbCopyBrief').onclick = async () => {
      const txt = briefMsg();
      try { await navigator.clipboard.writeText(txt); } catch {}
      $('pbFormStatus').hidden = false;
      $('pbFormStatus').textContent = isEn ? 'Brief copied to clipboard.' : 'Talep metni panoya kopyalandı.';
    };
    $('pbMailBrief').onclick = e => {
      e.currentTarget.href = `mailto:info@pourblock.com?subject=${encodeURIComponent(isEn ? 'POURBLOCK Cafe Concept Brief' : 'POURBLOCK Kafe Konsepti Görüşmesi')}&body=${encodeURIComponent(briefMsg())}`;
    };

    if (location.hash) {
      const frag = location.hash.slice(1);
      const found = items.find(x => x.slug === frag);
      if (found) active = found.key;
    }
    syncConcepts();
  }

  // MODE 2: KIOSK 180 PAGE
  if (cfg.mode === 'kiosk') {
    const k = cfg.kiosk;
    let kView = 0, kColor = 0;
    const kImgUrl = v => `${base}media/kiosk/PB-KS-03-${v}.webp`;

    function syncKiosk() {
      const col = k.colors[kColor], altTxt = `${k.alts[kView]}${kColor ? ' · ' + col.name : ''}`;
      $('pbKName').textContent = col.name;
      $('pbKCaption').textContent = `${pad(kView + 1)} / 04 · ${k.views[kView]} · ${k.alts[kView]}`;
      $('pbKHint').textContent = kColor
        ? (isEn ? 'Colour preview · Final laminate/lacquer verified with physical sample.' : 'Renk simülasyonu · Yüzey seçimi numuneyle kesinleşir.')
        : (isEn ? 'Studio/interior render · Four colourways available.' : 'Ürün görseli · Dört yüzey rengiyle uyarlanır.');
      all('#pbKSwatches [data-kcolor]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.kcolor) === kColor)));
      all('[data-kview]').forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === kView));
        renderStage(b, 'kiosk', i, kColor, kImgUrl(i), col.hex, k.alts[i], true);
      });
      renderStage($('pbKStage'), 'kiosk', kView, kColor, kImgUrl(kView), col.hex, altTxt, false);
      renderStage($('pbKPreview'), 'kiosk', kView, kColor, kImgUrl(kView), col.hex, altTxt, true);
      $('pbKFormFinish').selectedIndex = kColor;
      $('pbKSummary').textContent = `${isEn ? '180 cm sample unit' : '180 cm örnek model'} · ${col.name} · ${k.views[kView]}`;
    }

    $('pbKSwatches').onclick = e => {
      const b = e.target.closest('[data-kcolor]');
      if (!b) return;
      kColor = Number(b.dataset.kcolor);
      syncKiosk();
    };
    all('[data-kview]').forEach(b => { b.onclick = () => { kView = Number(b.dataset.kview); syncKiosk(); }; });
    all('[data-kshift]').forEach(b => { b.onclick = () => { kView = (kView + Number(b.dataset.kshift) + 4) % 4; syncKiosk(); }; });
    $('pbKFormFinish').onchange = e => { kColor = e.target.selectedIndex; syncKiosk(); };
    $('pbKStageExpand').onclick = () => {
      const col = k.colors[kColor];
      openLightbox('kiosk', kView, kColor, kImgUrl(kView), col.hex, `${k.title} / ${k.views[kView]}`, `${col.name} · ${pad(kView + 1)} / 04`, k.alts[kView]);
    };

    const kMsg = () => {
      const fd = new FormData($('pbKForm')), v = x => String(fd.get(x) || '').trim();
      return [
        isEn ? 'Hello POURBLOCK, I would like a quotation for Self-Service Coffee Kiosk 180 (PB-KS-03).' : 'Merhaba POURBLOCK, Self Servis Kahve Kiosku 180 (PB-KS-03) için teklif almak istiyorum.',
        `${isEn ? 'Width' : 'Genişlik'}: ${v('kwidth')}`,
        `${isEn ? 'Colour' : 'Yüzey'}: ${k.colors[kColor].name}`,
        `${isEn ? 'View' : 'Görsel'}: ${k.views[kView]}`,
        `${isEn ? 'Mode' : 'Kullanım'}: ${v('kmode')}`,
        `${isEn ? 'Water' : 'Su'}: ${v('kwater')}`,
        `${isEn ? 'Equipment' : 'Cihazlar'}: ${v('kdevices')}`,
        v('kplace') && `${isEn ? 'Location' : 'Yer'}: ${v('kplace')}`,
        v('knote') && `${isEn ? 'Notes' : 'Not'}: ${v('knote')}`
      ].filter(Boolean).join('\n');
    };
    $('pbKForm').onsubmit = e => {
      e.preventDefault();
      const msg = kMsg(), fd = new FormData($('pbKForm'));
      submitLead('kiosk_180', { city: String(fd.get('kplace') || ''), notes: msg });
      window.open(`https://wa.me/905393333303?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      $('pbKStatus').hidden = false;
      $('pbKStatus').textContent = isEn
        ? 'Your kiosk request is ready in WhatsApp. Confirm sending in the opened window.'
        : 'Kiosk talebiniz WhatsApp için hazırlandı. Açılan pencerede gönderimi tamamlayabilirsiniz.';
    };
    $('pbKCopy').onclick = async () => {
      const txt = kMsg();
      try { await navigator.clipboard.writeText(txt); } catch {}
      $('pbKStatus').hidden = false;
      $('pbKStatus').textContent = isEn ? 'Kiosk specification copied to clipboard.' : 'Kiosk talebi panoya kopyalandı.';
    };
    $('pbKMail').onclick = e => {
      e.currentTarget.href = `mailto:info@pourblock.com?subject=${encodeURIComponent(isEn ? 'POURBLOCK Coffee Kiosk 180 Quote' : 'POURBLOCK Kahve Kiosku 180 Teklifi')}&body=${encodeURIComponent(kMsg())}`;
    };
    syncKiosk();
  }
})();
