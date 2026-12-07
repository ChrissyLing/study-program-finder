/* global window */

(function () {
  function isEn () {
    return window.SPF_I18N?.getLang?.() === 'en'
  }

  function hasCjk (str) {
    return /[\u4e00-\u9fff]/.test(String(str || ''))
  }

  function escapeHtml (str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;')
  }

  function formatDate (dateString) {
    if (!dateString) return isEn() ? 'Not Published' : '未公开'
    const match = String(dateString).match(/^(\d{4})-(\d{2})-(\d{2})$/)
    if (!match) return escapeHtml(String(dateString))
    return `${match[1]}-${match[2]}-${match[3]}`
  }

  function uniqUrls (deadline) {
    const seen = new Set()
    const urls = []
    const candidates = []
    if (deadline?.source_url) candidates.push(deadline.source_url)
    if (Array.isArray(deadline?.source_urls)) candidates.push(...deadline.source_urls)

    candidates.forEach((url) => {
      if (!url || typeof url !== 'string') return
      const trimmed = url.trim()
      if (!trimmed || seen.has(trimmed)) return
      seen.add(trimmed)
      urls.push(trimmed)
    })

    return urls
  }

  function inferRounds (deadline) {
    if (Array.isArray(deadline?.rounds) && deadline.rounds.length) {
      return deadline.rounds
    }
    if (/rolling/i.test(deadline?.cycle_label || '') || /rolling/i.test(deadline?.note || '')) {
      return [{
        name: 'Rolling Admissions',
        start: null,
        end: null,
        note: isEn()
          ? 'No fixed deadline published; usually reviewed until seats are filled.'
          : '官网未公布固定截止，通常招满即止。'
      }]
    }
    return []
  }

  function summarize (deadline) {
    const en = isEn()
    if (!deadline) return en ? 'TBD' : '数据缺失'
    const rounds = inferRounds(deadline)
    const ends = rounds.map((item) => item && item.end).filter(Boolean).sort()
    let summary = en ? 'TBD' : '数据缺失'

    if (ends.length) {
      summary = ends[ends.length - 1]
    } else if (/rolling/i.test(deadline?.cycle_label || '') || /rolling/i.test(deadline?.note || '')) {
      summary = en ? 'Rolling' : 'Rolling / 招满即止'
    }

    if (deadline?.is_fallback && summary !== (en ? 'TBD' : '数据缺失')) {
      return en ? `Ref. ${summary}` : `参考 ${summary}`
    }
    return summary
  }

  function renderBadge (text, tone) {
    const toneMap = {
      neutral: 'border-paper-200 bg-paper-100 text-ink-700',
      warn: 'border-[#DFCEAE] bg-[#F6EFE0] text-[#7A561E]',
      brand: 'border-brand-100 bg-brand-50 text-brand-700'
    }
    const cls = toneMap[tone] || toneMap.neutral
    return `<span class="inline-flex items-center rounded-[3px] border px-2.5 py-0.5 text-[12px] font-medium ${cls}">${escapeHtml(text)}</span>`
  }

  function renderSourceLinks (deadline) {
    const en = isEn()
    const urls = uniqUrls(deadline)
    if (!urls.length) {
      return `<div class="text-[13px] text-ink-600">${en ? 'Official source URLs: TBD' : '官方来源链接：数据缺失'}</div>`
    }

    return `
      <div class="space-y-1">
        ${urls.map((url, index) => `
          <div class="text-[13px]">
            <a class="break-all text-brand-600 hover:underline" href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${en ? `Official Source ${index + 1}` : `官方来源 ${index + 1}`}</a>
          </div>
        `).join('')}
      </div>
    `
  }

  function formatRoundNote (note) {
    if (!note) return '—'
    if (isEn() && hasCjk(note)) {
      if (/rolling/i.test(note)) return 'Rolling admissions; closes when full.'
      return 'See official admissions page for round details.'
    }
    return note
  }

  function renderRoundsTable (rounds, primarySource) {
    const en = isEn()
    if (!rounds.length) {
      return `
        <div class="mt-3 rounded-[4px] border border-paper-200 bg-ivory px-3.5 py-3 text-[13px] text-ink-700">
          ${en
            ? 'No verifiable round dates published yet; please check the official admissions page.'
            : '官方暂未公开可核对的轮次时间；请直接查看招生官网。'}
        </div>
      `
    }

    return `
      <div class="scroll-shell mt-3 rounded-[4px] border border-paper-200 bg-ivory overflow-hidden" data-scroll-shell>
        <div class="scroll-shell__fade scroll-shell__fade--left"></div>
        <div class="scroll-shell__fade scroll-shell__fade--right"></div>
        <div class="overflow-x-auto nice-scrollbar smooth-x-scroll" data-scroll-area>
          <table class="min-w-[740px] w-full border-separate border-spacing-0 text-[13px]">
            <thead class="bg-paper-100">
              <tr class="text-left text-[12px] font-semibold text-ink-700">
                <th class="sticky-key-col sticky-key-col--head border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">${en ? 'Round' : '轮次'}</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">${en ? 'Opens' : '开放时间'}</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">${en ? 'Deadline' : '截止时间'}</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">${en ? 'Notes' : '备注'}</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">${en ? 'Source' : '来源'}</th>
              </tr>
            </thead>
            <tbody class="bg-ivory">
              ${rounds.map((round) => `
                <tr class="align-top">
                  <td class="sticky-key-col border-b border-paper-200 px-3.5 py-2.5 font-medium text-ink-950">${escapeHtml(round.name || (en ? 'Round' : '轮次'))}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 whitespace-nowrap font-mono-num text-ink-700">${formatDate(round.start)}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 whitespace-nowrap font-mono-num text-ink-700">${formatDate(round.end)}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 text-ink-700">${escapeHtml(formatRoundNote(round.note))}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 text-[13px] text-ink-600">
                    ${primarySource ? `<a class="text-brand-600 hover:underline" href="${escapeHtml(primarySource)}" target="_blank" rel="noreferrer">${en ? 'Official Page' : '查看官网'}</a>` : (en ? 'TBD' : '数据缺失')}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `
  }

  function renderDeadlineSection (deadline) {
    const en = isEn()
    const rounds = inferRounds(deadline)
    const primarySource = deadline?.source_url || uniqUrls(deadline)[0] || null
    const badges = []

    if (deadline?.cycle_label && deadline.cycle_label !== 'unknown') {
      badges.push(renderBadge(en ? `Cycle: ${deadline.cycle_label}` : `申请周期：${deadline.cycle_label}`, 'brand'))
    }
    if (deadline?.is_fallback) {
      badges.push(renderBadge(en ? 'Prior Cycle Ref.' : '参考上一公开周期', 'warn'))
    } else {
      badges.push(renderBadge(en ? 'Verify on Official Site' : '以官网为准', 'warn'))
    }

    const fallbackText = deadline?.fallback_note
      ? (en && hasCjk(deadline.fallback_note)
          ? 'Using prior-cycle dates as reference until the official new cycle schedule is released.'
          : deadline.fallback_note)
      : ''
    const fallbackHtml = fallbackText
      ? `<div class="mt-3 rounded-[4px] border border-[#DFCEAE] bg-[#F6EFE0] px-3.5 py-2.5 text-[13px] text-[#7A561E]">${escapeHtml(fallbackText)}</div>`
      : ''

    const noteText = deadline?.note && !(en && hasCjk(deadline.note)) ? deadline.note : ''
    const noteHtml = noteText
      ? `<div class="mt-3 rounded-[4px] border border-paper-200 bg-ivory px-3.5 py-2.5 text-[13px] text-ink-700">${escapeHtml(noteText)}</div>`
      : ''

    const verifiedText = deadline?.last_verified
      ? (en ? `Last verified: ${escapeHtml(deadline.last_verified)}` : `轮次核对日期：${escapeHtml(deadline.last_verified)}`)
      : (en ? 'Last verified: TBD' : '轮次核对日期：数据缺失')

    return `
      <section class="space-y-3">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h4 class="text-[15px] font-semibold text-ink-950">${en ? 'Application Rounds & Deadlines' : '申请轮次 / Deadline'}</h4>
            <p class="mt-0.5 text-[13px] text-ink-600">${en ? 'Opening and deadline dates follow the official admissions page; verify before applying.' : '开放与截止时间均以学校官方招生页为准；申请前请再次复核。'}</p>
          </div>
          <div class="flex flex-wrap gap-1.5">${badges.join('')}</div>
        </div>

        ${renderRoundsTable(rounds, primarySource)}
        ${fallbackHtml}
        ${noteHtml}

        <div class="rounded-[4px] border border-paper-200 bg-ivory p-3.5">
          <div class="text-[13px] font-semibold text-ink-800">${en ? 'Verification Reminder' : '复核提醒'}</div>
          <div class="mt-1 text-[13px] text-ink-600">${en ? 'If the next cycle has not been published yet, prior-cycle reference dates are labeled explicitly.' : '若官网尚未公布下一申请周期，本页会明确标注为“参考上一公开周期数据”。'}</div>
          <div class="mt-1.5 font-mono-num text-[12px] text-ink-500">${verifiedText}</div>
          <div class="mt-2.5">${renderSourceLinks(deadline)}</div>
        </div>
      </section>
    `
  }

  window.DeadlineUI = {
    summarize,
    renderDeadlineSection
  }
})()
