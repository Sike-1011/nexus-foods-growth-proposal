/*
 * Proposal page behaviour: tabs, section nav, plan rendering and the
 * Live Status tab (drawn from data/status.js + assets/js/plan.js).
 * No dependencies.
 */
(function () {
  'use strict';

  var PLAN = window.PLAN;
  var DAY = 86400000;

  /* ---------- helpers ---------------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function list(a) { return Array.isArray(a) ? a.filter(function (x) { return x != null && String(x).trim() !== ''; }) : []; }

  function parseDate(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  var fmtDM = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
  var fmtDMY = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  function fmtShort(d) { return d ? fmtDM.format(d) : ''; }
  function fmtLong(d) { return d ? fmtDMY.format(d) : ''; }
  function fmtRange(a, b) {
    if (a.getMonth() === b.getMonth()) return a.getDate() + '–' + fmtDM.format(b);
    return fmtDM.format(a) + ' – ' + fmtDM.format(b);
  }

  function phaseOf(week) {
    for (var i = 0; i < PLAN.phases.length; i++) {
      var p = PLAN.phases[i];
      if (week >= p.weeks[0] && week <= p.weeks[1]) return p;
    }
    return PLAN.phases[PLAN.phases.length - 1];
  }

  /* ---------- status vocab ----------------------------------------- */
  var STATUS = {
    done: { label: 'Done', icon: 'done' },
    progress: { label: 'In progress', icon: 'progress' },
    blocked: { label: 'Blocked', icon: 'blocked' },
    upcoming: { label: 'Upcoming', icon: 'upcoming' }
  };
  function normTask(v) {
    var s = String(v || '').toLowerCase().trim().replace(/[\s_]+/g, '-');
    if (/^(done|complete|completed|finished)$/.test(s)) return 'done';
    if (/^(in-progress|inprogress|progress|doing|wip|started|ongoing)$/.test(s)) return 'progress';
    if (/^(blocked|stuck|waiting|on-hold|hold)$/.test(s)) return 'blocked';
    return 'upcoming';
  }
  function chip(st) { var m = STATUS[st]; return '<span class="sc sc--' + st + '">' + icon(m.icon) + m.label + '</span>'; }

  var STATES = {
    'awaiting-signature': { label: 'Awaiting sign-off', cls: 'awaiting', icon: 'pen', dot: '' },
    'in-progress': { label: 'In progress', cls: 'progress', icon: 'progress', dot: 'progress' },
    'on-hold': { label: 'On hold', cls: 'hold', icon: 'blocked', dot: 'hold' },
    'completed': { label: 'Completed', cls: 'done', icon: 'done', dot: 'done' }
  };
  function normState(v) {
    var s = String(v || '').toLowerCase().trim().replace(/[\s_]+/g, '-');
    if (/^(awaiting|awaiting-sign-off|awaiting-signoff|pending|not-started)$/.test(s)) s = 'awaiting-signature';
    if (/^(active|ongoing|started)$/.test(s)) s = 'in-progress';
    if (/^(done|complete|finished)$/.test(s)) s = 'completed';
    if (/^(hold|paused)$/.test(s)) s = 'on-hold';
    return STATES[s] ? s : 'awaiting-signature';
  }

  /* ---------- tables: labels for the stacked mobile layout ---------- */
  $$('table.table').forEach(function (tbl) {
    var heads = $$('thead th', tbl).map(function (th) { return th.textContent.trim(); });
    $$('tbody tr, tfoot tr', tbl).forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (cell, i) {
        if (cell.tagName === 'TD' && heads[i]) cell.setAttribute('data-label', heads[i]);
      });
    });
  });

  /* ---------- plan (proposal tab) ----------------------------------- */
  function renderPhaseCards() {
    var root = $('#phase-cards');
    if (!root) return;
    root.innerHTML = PLAN.phases.map(function (p) {
      return '<article class="pcard pcard--' + p.id + '">' +
        '<div class="pcard__top"><span>' + esc(p.month) + '</span><span>Weeks ' + p.weeks[0] + '–' + p.weeks[1] + '</span></div>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p class="pcard__tag">' + esc(p.tagline) + '</p>' +
        '<ul>' + p.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '</article>';
    }).join('');
  }

  function renderRoadmap() {
    var root = $('#roadmap');
    if (!root) return;
    var W = PLAN.totalWeeks;
    var rows = PLAN.workstreams;
    var end = 3 + rows.length; // grid line after the last row
    var h = '';
    var mid = PLAN.phases[1];
    h += '<div class="rm-band" style="grid-column:' + (mid.weeks[0] + 1) + ' / ' + (mid.weeks[1] + 2) + ';grid-row:1 / ' + end + '"></div>';
    for (var g = 2; g <= W; g++) {
      h += '<div class="rm-grid" style="grid-column:' + (g + 1) + ';grid-row:2 / ' + end + '"></div>';
    }
    PLAN.phases.forEach(function (p) {
      h += '<div class="rm-month" style="grid-column:' + (p.weeks[0] + 1) + ' / ' + (p.weeks[1] + 2) + '">' + esc(p.month) + ' · ' + esc(p.name) + '</div>';
    });
    for (var w = 1; w <= W; w++) {
      h += '<div class="rm-week" style="grid-column:' + (w + 1) + '">W' + w + '</div>';
    }
    rows.forEach(function (r, i) {
      var row = 3 + i;
      var span = r.from === r.to ? 'Week ' + r.from : 'Weeks ' + r.from + '–' + r.to;
      h += '<div class="rm-label" style="grid-column:1;grid-row:' + row + '">' + esc(r.name) + '</div>';
      h += '<div class="rm-bar" tabindex="0" role="img" aria-label="' + esc(r.name + ': ' + span) + '" data-tip="' + esc(r.name + ' · ' + span) + '" style="grid-column:' + (r.from + 1) + ' / ' + (r.to + 2) + ';grid-row:' + row + '"></div>';
    });
    h += '<div class="rm-launch" style="grid-column:' + (PLAN.launchWeek + 1) + ';grid-row:1 / ' + end + '"><span>Launch</span></div>';
    root.innerHTML = h;

    // phone version: one row per workstream, label above a 12-week track
    var mob = $('#roadmap-mobile');
    if (!mob) return;
    mob.innerHTML = '<div class="rmm-months" aria-hidden="true">' + PLAN.phases.map(function (p) {
        return '<span>' + esc(p.month) + '</span>';
      }).join('') + '</div>' +
      '<ol class="rmm-list">' + rows.map(function (r) {
        var span = r.from === r.to ? 'Week ' + r.from : 'Weeks ' + r.from + '–' + r.to;
        return '<li><div class="rmm-top"><b>' + esc(r.name) + '</b><span>' + esc(span) + '</span></div>' +
          '<div class="rmm-track" aria-hidden="true"><i style="grid-column:' + r.from + ' / ' + (r.to + 1) + '"></i>' +
          '<em style="grid-column:' + PLAN.launchWeek + '"></em></div></li>';
      }).join('') + '</ol>' +
      '<p class="rmm-key"><span aria-hidden="true"></span>Public launch, start of Week ' + PLAN.launchWeek + '</p>';
  }

  function renderPlanMilestones() {
    var root = $('#plan-milestones');
    if (!root) return;
    root.innerHTML = PLAN.milestones.map(function (m) {
      var launch = m.week === PLAN.launchWeek;
      return '<li' + (launch ? ' class="is-launch"' : '') + '><span class="ms__week">Week ' + m.week + '</span><span class="ms__title">' + esc(m.title) + '</span></li>';
    }).join('');
  }

  function renderPlanWeeks() {
    var root = $('#plan-weeks');
    if (!root) return;
    root.innerHTML = PLAN.phases.map(function (p) {
      var weeks = PLAN.weeks.filter(function (w) { return w.n >= p.weeks[0] && w.n <= p.weeks[1]; });
      return '<div class="plan-phase reveal">' +
        '<div class="plan-phase__head"><span class="plan-phase__tag">' + esc(p.month) + '</span>' +
        '<span class="plan-phase__name">' + esc(p.name) + '</span>' +
        '<span class="plan-phase__weeks">Weeks ' + p.weeks[0] + '–' + p.weeks[1] + ' · ' + esc(p.tagline) + '</span></div>' +
        '<div class="weeks">' + weeks.map(function (w) {
          var launch = w.n === PLAN.launchWeek;
          return '<article class="week' + (launch ? ' week--launch' : '') + '">' +
            '<div class="week__head"><span class="week__n">Week ' + w.n + '</span><h4 class="week__title">' + esc(w.title) + '</h4>' +
            (launch ? '<span class="week__flag">Launch</span>' : '') + '</div>' +
            '<ul class="week__tasks">' + w.tasks.map(function (t) {
              return '<li><span class="tid">' + esc(t.id) + '</span><span>' + esc(t.text) + '</span></li>';
            }).join('') + '</ul>' +
            '<p class="week__deliv">' + icon('done') + '<span>' + esc(w.deliverable) + '</span></p>' +
            '</article>';
        }).join('') + '</div></div>';
    }).join('');
  }

  if (PLAN) {
    renderPhaseCards();
    renderRoadmap();
    renderPlanMilestones();
    renderPlanWeeks();
  }

  /* ---------- reveal on scroll -------------------------------------- */
  var revealIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }) : null;
  function refreshReveal() {
    $$('.reveal:not(.is-in)').forEach(function (el) {
      if (revealIO) revealIO.observe(el); else el.classList.add('is-in');
    });
  }
  function revealAll() { $$('.reveal').forEach(function (el) { el.classList.add('is-in'); }); }

  /* ---------- tabs & routing ---------------------------------------- */
  var views = { proposal: $('#view-proposal'), status: $('#view-status') };
  var tabs = { proposal: $('#tab-proposal'), status: $('#tab-status') };
  var current = 'proposal';
  var baseTitle = document.title;

  function showTab(name, opts) {
    opts = opts || {};
    if (!views[name]) name = 'proposal';
    current = name;
    Object.keys(views).forEach(function (k) {
      var on = k === name;
      views[k].hidden = !on;
      tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[k].tabIndex = on ? 0 : -1;
    });
    document.title = name === 'status' ? 'Live status — Nexus Foods × Tea Amó' : baseTitle;
    if (opts.scroll !== false) window.scrollTo(0, 0);
    if (name === 'proposal') { refreshReveal(); updateActive(); }
  }

  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (h === 'status') { if (current !== 'status') showTab('status'); return; }
    var fromStatus = current === 'status';
    if (fromStatus) showTab('proposal', { scroll: false });
    if (fromStatus) {
      var t = h && document.getElementById(h);
      if (t) t.scrollIntoView(); else window.scrollTo(0, 0);
    }
  }

  tabs.proposal.addEventListener('click', function () {
    if (current === 'proposal') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    history.pushState(null, '', location.pathname + location.search);
    showTab('proposal');
  });
  tabs.status.addEventListener('click', function () {
    if (current !== 'status') location.hash = 'status';
  });
  $('.tabs').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var next = current === 'proposal' ? tabs.status : tabs.proposal;
    next.focus();
    next.click();
    e.preventDefault();
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('popstate', route);

  /* ---------- section nav highlight --------------------------------- */
  var navLinks = $$('.secnav a');
  var navTargets = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var lastIdx = -1;
  var ticking = false;
  function updateActive() {
    if (current !== 'proposal' || !navLinks.length) return;
    var line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')) || 64) + 80;
    var idx = -1;
    navTargets.forEach(function (el, i) {
      if (el && el.getBoundingClientRect().top <= line) idx = i;
    });
    if (idx === lastIdx) return;
    lastIdx = idx;
    navLinks.forEach(function (a, i) {
      a.classList.toggle('is-active', i === idx);
      if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (idx > -1) {
      var a = navLinks[idx];
      var track = a.parentNode;
      track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
    }
  }
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; updateActive(); });
  }, { passive: true });

  /* ---------- tooltip ------------------------------------------------ */
  var tip = $('#tooltip');
  function showTip(t) {
    var text = t.getAttribute('data-tip');
    if (!text || !tip) return;
    tip.textContent = text;
    tip.hidden = false;
    var r = t.getBoundingClientRect();
    var tw = tip.offsetWidth;
    var th = tip.offsetHeight;
    var x = Math.min(window.innerWidth - tw - 8, Math.max(8, r.left + r.width / 2 - tw / 2));
    var y = r.top - th - 8;
    if (y < 8) y = r.bottom + 8;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function hideTip() { if (tip) tip.hidden = true; }
  function tipTarget(e) { return e.target && e.target.closest ? e.target.closest('[data-tip]') : null; }
  document.addEventListener('mouseover', function (e) { var t = tipTarget(e); if (t) showTip(t); });
  document.addEventListener('mouseout', function (e) { var t = tipTarget(e); if (t && !t.contains(e.relatedTarget)) hideTip(); });
  document.addEventListener('focusin', function (e) { var t = tipTarget(e); if (t) showTip(t); });
  document.addEventListener('focusout', hideTip);
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- print -------------------------------------------------- */
  $$('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (current !== 'proposal') {
        history.pushState(null, '', location.pathname + location.search);
        showTab('proposal', { scroll: false });
      }
      revealAll();
      setTimeout(function () { window.print(); }, 80);
    });
  });
  window.addEventListener('beforeprint', revealAll);

  /* ---------- live status -------------------------------------------- */
  function statusError(msg) {
    $('#status-root').innerHTML = '<div class="status-error"><b>Status couldn’t be loaded.</b> ' + esc(msg || 'Check data/status.js for a typo (a missing comma or quote), then push again.') + '</div>';
  }

  function renderStatus(S) {
    var state = normState(S.state);
    var meta = STATES[state];
    var kickoff = parseDate(S.kickoffDate);
    var updated = parseDate(S.lastUpdated);
    var now = today();
    var W = PLAN.totalWeeks;

    // current week
    var cw = 0;
    if (S.currentWeek != null && String(S.currentWeek).trim() !== '' && !isNaN(+S.currentWeek)) {
      cw = Math.max(0, Math.min(W, Math.round(+S.currentWeek)));
    } else if (state === 'completed') {
      cw = W;
    } else if (kickoff && state !== 'awaiting-signature') {
      var days = Math.round((now - kickoff) / DAY);
      cw = days < 0 ? 0 : Math.min(W, Math.floor(days / 7) + 1);
    }

    function weekStart(n) { return kickoff ? addDays(kickoff, (n - 1) * 7) : null; }
    function weekEnd(n) { return kickoff ? addDays(kickoff, n * 7 - 1) : null; }
    function weekDates(n) { return kickoff ? fmtRange(weekStart(n), weekEnd(n)) : ''; }

    // tasks
    var marks = S.tasks || {};
    var tasks = [];
    PLAN.weeks.forEach(function (w) {
      w.tasks.forEach(function (t) {
        var st = normTask(marks[t.id]);
        if (state === 'completed' && st === 'upcoming') st = 'done';
        tasks.push({ id: t.id, text: t.text, week: w.n, st: st });
      });
    });
    function score(ts) {
      if (!ts.length) return 0;
      var s = 0;
      ts.forEach(function (t) { s += t.st === 'done' ? 1 : t.st === 'progress' ? 0.5 : 0; });
      return s / ts.length;
    }
    function tasksOf(n) { return tasks.filter(function (t) { return t.week === n; }); }
    function weekStatus(n) {
      var ts = tasksOf(n);
      if (ts.every(function (t) { return t.st === 'done'; })) return 'done';
      if (ts.some(function (t) { return t.st === 'blocked'; })) return 'blocked';
      if (ts.some(function (t) { return t.st === 'done' || t.st === 'progress'; })) return 'progress';
      return 'upcoming';
    }
    var msMarks = S.milestones || {};
    function msStatus(m) { return msMarks[m.id] ? normTask(msMarks[m.id]) : weekStatus(m.week); }

    var overall = score(tasks);
    var doneCount = tasks.filter(function (t) { return t.st === 'done'; }).length;
    var pct = Math.round(overall * 100);
    var nextMs = null;
    PLAN.milestones.some(function (m) { if (msStatus(m) !== 'done') { nextMs = m; return true; } return false; });

    // header
    var head = '<span class="state-pill state-pill--' + meta.cls + '">' + icon(meta.icon) + meta.label + '</span>';
    if (cw > 0 && state !== 'completed') head += '<span class="meta-item">' + icon('calendar') + 'Week ' + cw + ' of ' + W + '</span>';
    if (kickoff) head += '<span class="meta-item">' + icon('rocket') + 'Kickoff ' + esc(fmtLong(kickoff)) + '</span>';
    if (updated) head += '<span class="meta-item">' + icon('clock') + 'Updated ' + esc(fmtLong(updated)) + '</span>';
    if (S.headline) head += '<p class="status-headline">' + esc(S.headline) + '</p>';
    $('#status-header').innerHTML = head;
    var dot = $('#tab-status-dot');
    if (dot) dot.className = 'tab__dot' + (meta.dot ? ' tab__dot--' + meta.dot : '');

    var out = '';

    // awaiting banner
    if (state === 'awaiting-signature') {
      out += '<div class="banner">' +
        '<span class="banner__icon">' + icon('pen') + '</span>' +
        '<div><h2>Work starts the week the proposal is signed</h2>' +
        '<p>From kickoff, this page is updated every week with tasks completed, what’s next and anything we need from you. Dates fill in automatically.</p></div>' +
        '<a class="btn btn--gold" href="#sign-off">Review &amp; sign ' + icon('arrow') + '</a>' +
        '</div>';
    }

    // KPI row
    var cwLabel = cw > 0 ? 'Week ' + cw : (state === 'awaiting-signature' ? 'Not started' : 'Starting soon');
    var cwSub = cw > 0
      ? esc(phaseOf(cw).month + ' · ' + phaseOf(cw).name) + (kickoff ? ' · ' + esc(weekDates(cw)) : '')
      : (kickoff ? 'Kickoff on ' + esc(fmtLong(kickoff)) : 'Begins after sign-off');
    var msValue = nextMs ? (kickoff ? fmtShort(weekEnd(nextMs.week)) : 'Week ' + nextMs.week) : 'All done';
    var msNote = '';
    if (nextMs && state === 'in-progress') {
      if (msStatus(nextMs) === 'blocked') msNote = ' · blocked';
      else if (kickoff && weekEnd(nextMs.week) < now) msNote = ' · running late';
    }
    var msSub = nextMs ? esc(nextMs.title) + (kickoff ? ' · Week ' + nextMs.week : '') + msNote : 'Every milestone reached';
    var launchStart = weekStart(PLAN.launchWeek);
    var launchValue, launchSub;
    var launchDone = PLAN.milestones.some(function (m) { return m.week === PLAN.launchWeek && msStatus(m) === 'done'; });
    if (launchDone || state === 'completed') { launchValue = 'Live'; launchSub = 'Tea Amó store is live'; }
    else if (launchStart) {
      var dl = Math.round((launchStart - now) / DAY);
      launchValue = fmtShort(launchStart);
      launchSub = dl > 0 ? 'Week ' + PLAN.launchWeek + ' · in ' + dl + ' day' + (dl === 1 ? '' : 's') : 'Week ' + PLAN.launchWeek + ' · launch week';
    } else { launchValue = 'Week ' + PLAN.launchWeek; launchSub = 'Public launch, after a Week 8 soft launch'; }

    out += '<div class="status-grid status-grid--kpis">' +
      '<div class="kpi kpi--hero"><span class="kpi__label">Overall progress</span>' +
      '<span class="kpi__value">' + pct + '<small>%</small></span>' +
      '<div class="meter" role="progressbar" aria-label="Overall progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div class="meter__fill" style="width:' + pct + '%"></div></div>' +
      '<span class="kpi__sub" style="margin-top:10px">' + doneCount + ' of ' + tasks.length + ' tasks done</span></div>' +
      '<div class="kpi"><span class="kpi__label">Current week</span><span class="kpi__value">' + esc(cwLabel) + '</span><span class="kpi__sub">' + cwSub + '</span></div>' +
      '<div class="kpi"><span class="kpi__label">Next milestone</span><span class="kpi__value">' + esc(msValue) + '</span><span class="kpi__sub">' + msSub + '</span></div>' +
      '<div class="kpi"><span class="kpi__label">Public launch</span><span class="kpi__value">' + esc(launchValue) + '</span><span class="kpi__sub">' + esc(launchSub) + '</span></div>' +
      '</div>';

    // latest update
    var updates = Array.isArray(S.updates) ? S.updates.filter(Boolean) : [];
    var latest = updates[0];
    if (latest) {
      var lDate = parseDate(latest.date);
      var need = list(latest.needFromYou || latest.need || latest.needs);
      var col = function (cls, ic, title, items, empty) {
        return '<div class="update__col update__col--' + cls + '"><h3>' + icon(ic) + title + '</h3>' +
          (items.length ? '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="none">' + empty + '</p>') +
          '</div>';
      };
      out += '<section class="panel" aria-labelledby="latest-title">' +
        '<p class="panel__title">' + icon('clock') + 'Latest update</p>' +
        '<div class="update__meta">' + (lDate ? '<span>' + esc(fmtLong(lDate)) + '</span>' : '') +
        (latest.week ? '<span>Week ' + esc(latest.week) + '</span>' : '<span>Before kickoff</span>') + '</div>' +
        '<h2 class="update__title" id="latest-title">' + esc(latest.title || 'Weekly update') + '</h2>' +
        (latest.summary ? '<p class="update__summary">' + esc(latest.summary) + '</p>' : '') +
        '<div class="update__cols">' +
        col('done', 'done', 'Done', list(latest.done), 'Nothing yet.') +
        col('next', 'arrow', 'Up next', list(latest.next), 'To be planned.') +
        col('need', 'blocked', 'Needed from you', need, 'Nothing right now.') +
        '</div></section>';
    }

    // phases + strip | milestones
    var phaseRows = PLAN.phases.map(function (p) {
      var ts = tasks.filter(function (t) { return t.week >= p.weeks[0] && t.week <= p.weeks[1]; });
      var v = Math.round(score(ts) * 100);
      return '<li><span class="mlist__name"><b>' + esc(p.month + ': ' + p.name) + '</b><span>Weeks ' + p.weeks[0] + '–' + p.weeks[1] + '</span></span>' +
        '<div class="meter" role="progressbar" aria-label="' + esc(p.name) + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + v + '"><div class="meter__fill" style="width:' + v + '%"></div></div>' +
        '<span class="mlist__val">' + v + '%</span></li>';
    }).join('');

    var strip = '';
    // when "Now" sits next to "Launch", drop the launch tag below the strip so they don't collide
    var tagBelow = state !== 'completed' && cw > 0 && Math.abs(cw - PLAN.launchWeek) === 1;
    for (var n = 1; n <= W; n++) {
      var ws = weekStatus(n);
      var wk = PLAN.weeks[n - 1];
      var doneN = tasksOf(n).filter(function (t) { return t.st === 'done'; }).length;
      var isNow = n === cw && state !== 'completed';
      var tag = '';
      if (isNow && n === PLAN.launchWeek) tag = '<span class="wcell__tag wcell__tag--launch">Launch week</span>';
      else if (isNow) tag = '<span class="wcell__tag wcell__tag--now">Now</span>';
      else if (n === PLAN.launchWeek) tag = '<span class="wcell__tag wcell__tag--launch' + (tagBelow ? ' wcell__tag--below' : '') + '">Launch</span>';
      var tipText = 'Week ' + n + ' · ' + wk.title + ' · ' + STATUS[ws].label + ' · ' + doneN + '/' + wk.tasks.length + ' tasks done' + (kickoff ? ' · ' + weekDates(n) : '');
      strip += '<div class="wcell wcell--' + ws + (isNow ? ' wcell--now' : '') + '" tabindex="0" role="img" aria-label="' + esc(tipText) + '" data-tip="' + esc(tipText) + '">' +
        tag + (ws === 'upcoming' ? '' : icon(STATUS[ws].icon)) + '<span><span class="wcell__w">W</span>' + n + '</span></div>';
    }

    var msList = PLAN.milestones.map(function (m) {
      var st = msStatus(m);
      var when = 'Week ' + m.week + (kickoff ? ' · by ' + fmtShort(weekEnd(m.week)) : '');
      return '<li><span class="mstat__title">' + esc(m.title) + '</span><span class="mstat__when">' + esc(when) + '</span>' + chip(st) + '</li>';
    }).join('');

    var M = S.metrics || {};
    var items = list(M.items);
    var hasNumbers = items.some(function (m) { return String(m.value || '').trim() !== ''; });
    var asOf = parseDate(M.asOf);
    var metrics = '<ul class="metrics">' + items.map(function (m) {
      var v = String(m.value || '').trim();
      return '<li><span class="m__label">' + esc(m.label) + '</span><span class="m__value' + (v ? '' : ' m__value--empty') + '">' + (v ? esc(v) : '—') + '</span></li>';
    }).join('') + '</ul>' +
      '<p class="metrics-note">' + (hasNumbers ? (asOf ? 'As of ' + esc(fmtLong(asOf)) + '.' : '') : 'Numbers appear here after the public launch in Week ' + PLAN.launchWeek + '.') + '</p>';

    // progress + launch numbers | milestones
    out += '<div class="status-grid status-grid--two">' +
      '<div class="status-grid">' +
      '<section class="panel"><p class="panel__title">' + icon('chart') + 'Progress by phase</p>' +
      '<ul class="mlist">' + phaseRows + '</ul>' +
      '<div class="wstrip' + (tagBelow ? ' wstrip--tag-below' : '') + '" aria-label="Week-by-week status">' + strip + '</div>' +
      '<div class="wstrip-legend">' + chip('done') + chip('progress') + chip('blocked') + chip('upcoming') + '</div>' +
      '</section>' +
      '<section class="panel"><p class="panel__title">' + icon('chart') + 'Launch numbers</p>' + metrics + '</section>' +
      '</div>' +
      '<section class="panel"><p class="panel__title">' + icon('rocket') + 'Milestones</p><ul class="mstat">' + msList + '</ul></section>' +
      '</div>';

    // week-by-week tracker
    var openWeek = cw > 0 ? cw : 1;
    var tracker = PLAN.weeks.map(function (w) {
      var ws = weekStatus(w.n);
      var ts = tasksOf(w.n);
      var doneN = ts.filter(function (t) { return t.st === 'done'; }).length;
      var p = phaseOf(w.n);
      var isNow = w.n === cw && state !== 'completed';
      return '<details class="wk' + (isNow ? ' wk--now' : '') + '"' + (w.n === openWeek ? ' open' : '') + '>' +
        '<summary><span class="wk__n">Week ' + w.n + (kickoff ? '<small>' + esc(weekDates(w.n)) + '</small>' : '') + '</span>' +
        '<span class="wk__title">' + esc(w.title) + '<span>' + esc(p.month + ' · ' + p.name) + (isNow ? ' · this week' : '') + '</span></span>' +
        '<span class="wk__count">' + doneN + '/' + ts.length + '</span>' + chip(ws) + '</summary>' +
        '<div class="wk__body"><ul class="wk__tasks">' + ts.map(function (t) {
          return '<li><span><span class="tid">' + esc(t.id) + '</span>' + esc(t.text) + '</span>' + chip(t.st) + '</li>';
        }).join('') + '</ul><p class="wk__deliv">Deliverable: ' + esc(w.deliverable) + '</p></div></details>';
    }).join('');
    out += '<section class="panel"><p class="panel__title">' + icon('calendar') + 'Week by week<small>Tap a week to see its tasks</small></p>' + tracker + '</section>';

    // history | links
    var older = updates.slice(1);
    var hist = older.length
      ? '<ol class="history">' + older.map(function (u) {
          var d = parseDate(u.date);
          return '<li><time>' + esc(d ? fmtLong(d) : '') + (u.week ? ' · Week ' + esc(u.week) : '') + '</time><b>' + esc(u.title || 'Weekly update') + '</b>' +
            (u.summary ? '<p>' + esc(u.summary) + '</p>' : '') + '</li>';
        }).join('') + '</ol>'
      : '<p class="metrics-note" style="margin:0">Earlier weekly updates will be listed here.</p>';

    var links = list(S.links).map(function (l) {
      var url = String(l.url || '').trim();
      var ok = url && /^(https?:\/\/|\.?\/|[\w-]+\/)/i.test(url) && !/^\s*(javascript|data|vbscript):/i.test(url);
      var note = l.note ? '<small>' + esc(l.note) + '</small>' : '';
      return ok
        ? '<li><a href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('link') + esc(l.label) + '<small>Open</small></a></li>'
        : '<li><span class="link-off">' + icon('clock') + esc(l.label) + note + '</span></li>';
    }).join('');

    out += '<div class="status-grid status-grid--two">' +
      '<section class="panel"><p class="panel__title">' + icon('repeat') + 'Update history</p>' + hist + '</section>' +
      '<section class="panel"><p class="panel__title">' + icon('link') + 'Links</p><ul class="links">' + (links || '<li><span class="link-off">Links will appear as work progresses</span></li>') + '</ul></section>' +
      '</div>';

    out += '<p class="status-foot">Updated weekly by Axiomate' + (updated ? ' · last update ' + esc(fmtLong(updated)) : '') + '.</p>';

    $('#status-root').innerHTML = out;
  }

  function loadStatus() {
    var s = document.createElement('script');
    s.src = 'data/status.js?v=' + Date.now();
    s.onload = function () {
      if (!window.PROJECT_STATUS) { statusError(); return; }
      try { renderStatus(window.PROJECT_STATUS); } catch (err) { statusError('Something in data/status.js doesn’t match the expected format.'); if (window.console) console.error(err); }
    };
    s.onerror = function () { statusError('data/status.js could not be found.'); };
    document.body.appendChild(s);
  }

  /* ---------- init --------------------------------------------------- */
  route();
  if (current === 'proposal') { refreshReveal(); updateActive(); }
  if (PLAN) loadStatus(); else statusError('assets/js/plan.js did not load.');
})();
