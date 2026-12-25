/* AMICO 5 — Logica Guida Operativa Interattiva Offline (file:/// compatibile, UTF-8 senza BOM) */
(function () {
  const tutorials = Array.isArray(window.AMICO5_TUTORIALS) ? window.AMICO5_TUTORIALS : []
  const meta = window.AMICO5_TUTORIALS_META || { total: tutorials.length, readyCount: 0 }

  const MODULE_META = [
    { id: 'all', label: 'Tutti', icon: '../_shared-ui/icons/beos/BeOS_Help_book_red-128X128.png' },
    { id: 'amico5-editor', label: 'Author', icon: '../_shared-ui/icons/beos/BeOS-Icons_Author.png' },
    { id: 'amico5-paint', label: 'Paint', icon: '../_shared-ui/icons/beos/BeOS-Icons_Paint.png' },
    { id: 'amico5-sound', label: 'Sound', icon: '../_shared-ui/icons/beos/GUIDA.png' },
    { id: 'amico5-motion', label: 'Motion', icon: '../_shared-ui/icons/beos/BeOS-Icons_Motion.png' },
    { id: 'amico5-music', label: 'Music', icon: '../_shared-ui/icons/beos/BeOS-Icons-09_MUSIC.png' },
    { id: 'amico5-map', label: 'Map', icon: '../_shared-ui/icons/beos/BeOS-Icons-MAP_Editor.png' },
    { id: 'amico5-suite', label: 'Suite', icon: '../_shared-ui/icons/beos/BeOS_Desktop-48x48.png' }
  ]

  const state = {
    selectedModule: 'all',
    query: '',
    mode: 'child', // 'child' | 'teacher'
    selectedId: (tutorials.find((t) => t.status === 'ready') || tutorials[0])?.id || null
  }

  const els = {
    counterBadge: document.getElementById('bundle-counter-badge'),
    moduleFilters: document.getElementById('module-filters'),
    searchInput: document.getElementById('search-input'),
    filteredCount: document.getElementById('filtered-count'),
    cardsList: document.getElementById('cards-list'),
    cardViewer: document.getElementById('card-viewer'),
    printSheet: document.getElementById('print-a4-sheet'),
    btnChild: document.getElementById('btn-mode-child'),
    btnTeacher: document.getElementById('btn-mode-teacher'),
    btnPrint: document.getElementById('btn-print-card')
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function getChallengeKey(id) {
    return `amico5_tut_challenge_${id}`
  }

  function loadChallengeState(id) {
    try {
      const raw = localStorage.getItem(getChallengeKey(id))
      return raw ? JSON.parse(raw) : [false, false, false]
    } catch {
      return [false, false, false]
    }
  }

  function saveChallengeState(id, arr) {
    try {
      localStorage.setItem(getChallengeKey(id), JSON.stringify(arr))
    } catch {}
  }

  function getFilteredTutorials() {
    const q = state.query.trim().toLowerCase()
    return tutorials.filter((t) => {
      if (state.selectedModule !== 'all' && t.module !== state.selectedModule) return false
      if (!q) return true
      const stepsHay = (t.steps || []).map((s) => `${s.title} ${s.textChild} ${s.screenDesc || ''}`).join(' ')
      const hay = `${t.id} ${t.module} ${t.titleChild} ${t.titleTeacher} ${t.goalChild} ${t.beosTip || ''} ${stepsHay}`.toLowerCase()
      return hay.includes(q)
    })
  }

  function getModuleCountLabel(modId) {
    if (modId === 'all') {
      return `${meta.readyCount || tutorials.length}/${meta.total || tutorials.length}`
    }
    const stat = meta.byModule && meta.byModule[modId]
    if (stat) return `${stat.ready}/${stat.total}`
    const n = tutorials.filter((t) => t.module === modId).length
    return `${n}/${n}`
  }

  function renderModuleFilters() {
    els.moduleFilters.innerHTML = MODULE_META.map((m) => `
      <button type="button" class="mod-filter-btn ${state.selectedModule === m.id ? 'is-active' : ''}" data-mod="${esc(m.id)}">
        <img src="${esc(m.icon)}" alt="" onerror="this.style.display='none'" />
        <span>${esc(m.label)}</span>
        <span class="mod-count-pill">${esc(getModuleCountLabel(m.id))}</span>
      </button>
    `).join('')

    els.moduleFilters.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedModule = btn.dataset.mod
        renderAll()
      })
    })
  }

  function renderCardsList(list) {
    els.filteredCount.textContent = String(list.length)
    if (list.length > 0 && !list.some((t) => t.id === state.selectedId)) {
      state.selectedId = list[0].id
    }

    els.cardsList.innerHTML = list.map((t) => `
      <li>
        <button type="button" class="card-list-item ${t.id === state.selectedId ? 'is-selected' : ''}" data-id="${esc(t.id)}">
          <div class="card-item-top">
            <span class="card-id-badge">${esc(t.id)}</span>
            <span class="card-status-tag ${t.status === 'ready' ? 'is-ready' : ''}">
              ${t.status === 'ready' ? 'PRONTA' : 'PIANIFICATA'}
            </span>
          </div>
          <span class="card-item-title">${esc(t.titleChild)}</span>
        </button>
      </li>
    `).join('')

    els.cardsList.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedId = btn.dataset.id
        renderAll()
      })
    })
  }

  function buildVoiceboxText(card) {
    return (card.voiceboxScript || [])
      .map((s) => `[${s.scene}${s.durationSec ? ` — ${s.durationSec}s` : ''}]\n${s.text}`)
      .join('\n\n')
  }

  function renderCardDetail(card) {
    if (!card) {
      els.cardViewer.innerHTML = '<div class="card-hero"><p>Nessuna scheda trovata per il filtro corrente.</p></div>'
      return
    }

    const challengeChecks = loadChallengeState(card.id)
    const isTeacher = state.mode === 'teacher'

    const resolveShotSrc = (st) => {
      if (st.screenshot) return `./${st.screenshot.replace(/^\.?\//, '')}`
      if (st.screenshotRef) {
        const base = st.screenshotRef.split('/').pop()
        return `./screenshots/${base}`
      }
      return ''
    }

    const stepsHtml = (card.steps || []).map((st) => {
      const imgSrc = resolveShotSrc(st)
      return `
      <article class="step-card">
        <div class="step-header">
          <span class="step-num-badge">${st.stepNumber}</span>
          <span class="step-title">${esc(st.title)}</span>
        </div>
        <div class="step-screen-box" data-zoom-src="${esc(imgSrc)}" data-zoom-title="Passo ${st.stepNumber}: ${esc(st.title)}" data-zoom-desc="${esc(st.screenDesc || '')}">
          <img
            src="${esc(imgSrc)}"
            alt="${esc(st.title)}"
            class="step-zoomable-img"
            title="Clicca per ingrandire a schermo intero"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'; this.parentElement.classList.add('is-fallback');"
          />
          <div class="screen-placeholder" style="display:none;">
            <span class="screen-ph-badge">SCHERMO PASSO ${st.stepNumber}</span>
            <p class="screen-ph-text">${esc(st.screenDesc || st.highlightBox?.label || st.title)}</p>
          </div>
          <span class="zoom-hint-badge">Ingrandisci</span>
        </div>
        ${st.screenDesc ? `<p class="step-screen-caption">${esc(st.screenDesc)}</p>` : ''}
        <p class="step-text-child">${esc(st.textChild)}</p>
        ${isTeacher ? `<p class="step-teacher-note"><strong>Nota Docente / UI Adulto:</strong> ${esc(st.teacherNoteAdult)}</p>` : ''}
      </article>
    `
    }).join('')

    const challengeHtml = (card.flashChallenge || []).map((move, idx) => `
      <li class="challenge-item ${challengeChecks[idx] ? 'is-done' : ''}">
        <label>
          <input type="checkbox" data-challenge-idx="${idx}" ${challengeChecks[idx] ? 'checked' : ''} />
          <span><strong>Mossa ${idx + 1}:</strong> ${esc(move)}</span>
        </label>
      </li>
    `).join('')

    const voiceText = buildVoiceboxText(card)

    const teacherHtml = isTeacher ? `
      <section class="teacher-panel">
        <h3>SCHEDA DOCENTE / LIM &amp; UDL</h3>
        <div class="teacher-meta-grid">
          <div>
            <strong>Obiettivo Didattico:</strong>
            <p>${esc(card.teacherSheet?.learningObjective || '')}</p>
            <strong>Prerequisiti:</strong>
            <ul>${(card.teacherSheet?.prerequisites || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          </div>
          <div>
            <strong>Checklist d'Aula (3 punti):</strong>
            <ul>${(card.teacherSheet?.classroomChecklist || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
            <strong>Collegamenti .amico:</strong>
            <p>${(card.teacherSheet?.crossModuleLinks || []).length > 0 ? card.teacherSheet.crossModuleLinks.map(esc).join(', ') : 'Nessuno'}</p>
          </div>
        </div>

        <div class="voicebox-box">
          <div class="voicebox-header">
            <strong>COPIONE VOICEBOX (con marker [PAUSA])</strong>
            <button type="button" id="btn-copy-voicebox" class="beos-btn beos-btn-yellow">
              Copia testo per Teleprompter
            </button>
          </div>
          <pre class="voicebox-pre" id="voicebox-pre">${esc(voiceText)}</pre>
        </div>
      </section>
    ` : ''

    els.cardViewer.innerHTML = `
      <div class="card-hero">
        <div class="card-hero-top">
          <span class="hero-id-pill">ID: ${esc(card.id)} • ${esc(card.module)}</span>
          <span class="card-status-tag ${card.status === 'ready' ? 'is-ready' : ''}">
            ${card.status === 'ready' ? 'SCHEDA PRONTA' : 'SEGNAPOSTO IN CATALOGO'}
          </span>
        </div>
        <h1 class="hero-title">${esc(card.titleChild)}</h1>
        <p class="hero-goal"><strong>Obiettivo:</strong> ${esc(card.goalChild)}</p>
        ${isTeacher ? `<p style="margin:6px 0 0; font-size:14px; color:#333;"><strong>Titolo Docente:</strong> ${esc(card.titleTeacher)}</p>` : ''}
      </div>

      <div class="steps-grid">${stepsHtml}</div>

      <div class="extras-grid">
        <section class="beos-tip-box">
          <h3>TRUCCO DA ESPLORATORE BEOS</h3>
          <p style="margin:0;">${esc(card.beosTip)}</p>
        </section>
        <section class="challenge-box">
          <h3>SFIDA LAMPO PER TE! (3 MOSSE)</h3>
          <ul class="challenge-list">${challengeHtml}</ul>
        </section>
      </div>

      ${teacherHtml}
    `

    // Eventi checkbox sfida lampo
    els.cardViewer.querySelectorAll('input[data-challenge-idx]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const idx = Number(chk.dataset.challengeIdx)
        const next = loadChallengeState(card.id)
        next[idx] = chk.checked
        saveChallengeState(card.id, next)
        chk.closest('li')?.classList.toggle('is-done', chk.checked)
      })
    })

    // Copia testo per Teleprompter
    const copyBtn = document.getElementById('btn-copy-voicebox')
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(voiceText)
          copyBtn.textContent = 'Copiato negli appunti!'
          setTimeout(() => { copyBtn.textContent = 'Copia testo per Teleprompter' }, 1800)
        } catch {
          copyBtn.textContent = 'Seleziona il testo qui sotto'
        }
      })
    }

    // Click-to-zoom a schermo intero per gli screenshot reali
    els.cardViewer.querySelectorAll('.step-screen-box').forEach((box) => {
      box.addEventListener('click', () => {
        if (box.classList.contains('is-fallback')) return
        openLightbox(box.dataset.zoomSrc, box.dataset.zoomTitle, box.dataset.zoomDesc)
      })
    })

    renderPrintA4Sheet(card)
  }

  function openLightbox(src, title, desc) {
    let lb = document.getElementById('amico5-lightbox')
    if (!lb) {
      lb = document.createElement('div')
      lb.id = 'amico5-lightbox'
      lb.className = 'beos-lightbox'
      lb.innerHTML = `
        <div class="beos-lightbox-window" role="dialog" aria-modal="true">
          <div class="beos-lightbox-bar">
            <span id="lb-title"></span>
            <button type="button" id="lb-close" class="beos-btn beos-btn-yellow">Chiudi (ESC)</button>
          </div>
          <div class="beos-lightbox-body">
            <img id="lb-img" alt="" />
            <p id="lb-desc"></p>
          </div>
        </div>
      `
      lb.addEventListener('click', (e) => {
        if (e.target === lb) lb.classList.remove('is-open')
      })
      lb.querySelector('#lb-close').addEventListener('click', () => {
        lb.classList.remove('is-open')
      })
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') lb.classList.remove('is-open')
      })
      document.body.appendChild(lb)
    }
    lb.querySelector('#lb-title').textContent = title || 'Schermata AMICO 5'
    lb.querySelector('#lb-img').src = src
    lb.querySelector('#lb-desc').textContent = desc || ''
    lb.classList.add('is-open')
  }

  function renderPrintA4Sheet(card) {
    const frontSteps = (card.steps || []).slice(0, 4)
    const backSteps = (card.steps || []).slice(4, 6)

    const renderPrintStep = (st) => {
      const imgSrc = st.screenshot
        ? `./${st.screenshot.replace(/^\.?\//, '')}`
        : `./screenshots/${(st.screenshotRef || '').split('/').pop()}`
      return `
      <div class="a4-step">
        <div class="a4-step-title">${st.stepNumber}. ${esc(st.title)}</div>
        <div class="a4-screen">
          <img src="${esc(imgSrc)}" alt="" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="a4-screen-ph" style="display:none;">
            <strong>SCHERMO PASSO ${st.stepNumber}</strong>
            <span>${esc(st.screenDesc || st.highlightBox?.label || st.title)}</span>
          </div>
        </div>
        <p class="a4-step-text">${esc(st.textChild)}</p>
      </div>
    `
    }

    els.printSheet.innerHTML = `
      <section class="a4-page">
        <div>
          <div class="a4-header">
            <div class="a4-yellow-strip">
              <span>AMICO 5 • FRONTE — SCOPRI &amp; IMPARA</span>
              <span>ID: ${esc(card.id)}</span>
            </div>
            <div class="a4-title-block">
              <h1>${esc(card.titleChild)}</h1>
              <p><strong>Obiettivo:</strong> ${esc(card.goalChild)}</p>
            </div>
          </div>
          <div class="a4-steps-2x2">
            ${frontSteps.map(renderPrintStep).join('')}
          </div>
        </div>
        <div class="a4-footer">
          <span>AMICO 5 Creative Suite — Scheda Plastificabile A4 (Fronte 1/2)</span>
          <span>ID: ${esc(card.id)} | ${esc(card.module)}</span>
        </div>
      </section>

      <section class="a4-page">
        <div>
          <div class="a4-header">
            <div class="a4-yellow-strip">
              <span>AMICO 5 • RETRO — COMPLETA &amp; PROVA TU!</span>
              <span>ID: ${esc(card.id)}</span>
            </div>
          </div>
          <div class="a4-steps-2x2">
            ${backSteps.map(renderPrintStep).join('')}
          </div>
          <div class="a4-tip">
            <strong>TRUCCO DA ESPLORATORE BEOS:</strong> ${esc(card.beosTip)}
          </div>
          <div class="a4-challenge">
            <strong>SFIDA LAMPO PER TE! (3 MOSSE):</strong>
            <ol style="margin:2mm 0 0 5mm; padding:0;">
              ${(card.flashChallenge || []).map((m) => `<li>${esc(m)}</li>`).join('')}
            </ol>
          </div>
        </div>
        <div class="a4-footer">
          <span>AMICO 5 Creative Suite — Scheda Plastificabile A4 (Retro 2/2)</span>
          <span>ID: ${esc(card.id)} | ${esc(card.module)}</span>
        </div>
      </section>
    `
  }

  function renderAll() {
    els.counterBadge.textContent = `${meta.total} Schede (${meta.readyCount} pronte)`
    els.btnChild.classList.toggle('is-active', state.mode === 'child')
    els.btnTeacher.classList.toggle('is-active', state.mode === 'teacher')
    renderModuleFilters()
    const filtered = getFilteredTutorials()
    renderCardsList(filtered)
    const active = filtered.find((t) => t.id === state.selectedId) || filtered[0] || null
    renderCardDetail(active)
  }

  els.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value
    renderAll()
  })

  els.btnChild.addEventListener('click', () => {
    state.mode = 'child'
    renderAll()
  })

  els.btnTeacher.addEventListener('click', () => {
    state.mode = 'teacher'
    renderAll()
  })

  els.btnPrint.addEventListener('click', () => {
    window.print()
  })

  renderAll()
})()
