/* global window */

(function () {
  function escapeHtml (str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;')
  }

  function formatDate (dateString) {
    if (!dateString) return '未公开'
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
        note: '官网未公布固定截止，通常招满即止。'
      }]
    }
    return []
  }

  function summarize (deadline) {
    if (!deadline) return '数据缺失'
    const rounds = inferRounds(deadline)
    const ends = rounds.map((item) => item && item.end).filter(Boolean).sort()
    let summary = '数据缺失'

    if (ends.length) {
      summary = ends[ends.length - 1]
    } else if (/rolling/i.test(deadline?.cycle_label || '') || /rolling/i.test(deadline?.note || '')) {
      summary = 'Rolling / 招满即止'
    }

    if (deadline?.is_fallback && summary !== '数据缺失') {
      return `参考 ${summary}`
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
    const urls = uniqUrls(deadline)
    if (!urls.length) {
      return '<div class="text-[13px] text-ink-600">官方来源链接：数据缺失</div>'
    }

    return `
      <div class="space-y-1">
        ${urls.map((url, index) => `
          <div class="text-[13px]">
            <a class="break-all text-brand-600 hover:underline" href="${escapeHtml(url)}" target="_blank" rel="noreferrer">官方来源 ${index + 1}</a>
          </div>
        `).join('')}
      </div>
    `
  }

  function renderRoundsTable (rounds, primarySource) {
    if (!rounds.length) {
      return `
        <div class="mt-3 rounded-[4px] border border-paper-200 bg-ivory px-3.5 py-3 text-[13px] text-ink-700">
          官方暂未公开可核对的轮次时间；请直接查看招生官网。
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
                <th class="sticky-key-col sticky-key-col--head border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">轮次</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">开放时间</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">截止时间</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">备注</th>
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-2.5 whitespace-nowrap">来源</th>
              </tr>
            </thead>
            <tbody class="bg-ivory">
              ${rounds.map((round) => `
                <tr class="align-top">
                  <td class="sticky-key-col border-b border-paper-200 px-3.5 py-2.5 font-medium text-ink-950">${escapeHtml(round.name || '轮次')}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 whitespace-nowrap font-mono-num text-ink-700">${formatDate(round.start)}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 whitespace-nowrap font-mono-num text-ink-700">${formatDate(round.end)}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 text-ink-700">${escapeHtml(round.note || '—')}</td>
                  <td class="border-b border-paper-200 px-3.5 py-2.5 text-[13px] text-ink-600">
                    ${primarySource ? `<a class="text-brand-600 hover:underline" href="${escapeHtml(primarySource)}" target="_blank" rel="noreferrer">查看官网</a>` : '数据缺失'}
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
    const rounds = inferRounds(deadline)
    const primarySource = deadline?.source_url || uniqUrls(deadline)[0] || null
    const badges = []

    if (deadline?.cycle_label && deadline.cycle_label !== 'unknown') {
      badges.push(renderBadge(`申请周期：${deadline.cycle_label}`, 'brand'))
    }
    if (deadline?.is_fallback) {
      badges.push(renderBadge('参考上一公开周期', 'warn'))
    } else {
      badges.push(renderBadge('以官网为准', 'warn'))
    }

    const fallbackHtml = deadline?.fallback_note
      ? `<div class="mt-3 rounded-[4px] border border-[#DFCEAE] bg-[#F6EFE0] px-3.5 py-2.5 text-[13px] text-[#7A561E]">${escapeHtml(deadline.fallback_note)}</div>`
      : ''

    const noteHtml = deadline?.note
      ? `<div class="mt-3 rounded-[4px] border border-paper-200 bg-ivory px-3.5 py-2.5 text-[13px] text-ink-700">${escapeHtml(deadline.note)}</div>`
      : ''

    const verifiedText = deadline?.last_verified ? `轮次核对日期：${escapeHtml(deadline.last_verified)}` : '轮次核对日期：数据缺失'

    return `
      <section class="space-y-3">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h4 class="text-[15px] font-semibold text-ink-950">申请轮次 / Deadline</h4>
            <p class="mt-0.5 text-[13px] text-ink-600">开放与截止时间均以学校官方招生页为准；申请前请再次复核。</p>
          </div>
          <div class="flex flex-wrap gap-1.5">${badges.join('')}</div>
        </div>

        ${renderRoundsTable(rounds, primarySource)}
        ${fallbackHtml}
        ${noteHtml}

        <div class="rounded-[4px] border border-paper-200 bg-ivory p-3.5">
          <div class="text-[13px] font-semibold text-ink-800">复核提醒</div>
          <div class="mt-1 text-[13px] text-ink-600">若官网尚未公布下一申请周期，本页会明确标注为“参考上一公开周期数据”。</div>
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
