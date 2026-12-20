/* ==========================================================================
   DBMS Interactive Learning Ecosystem — Shared Assessment & Simulator Engine
   Zero external dependencies · 100% compatible with all 6 Chapter Master Hubs
   ========================================================================== */
(function () {
  'use strict';

  let cfg = null;
  let totalQuestions = 0;
  let state = {
    studentId: '',
    studentName: '',
    unlockedUntil: 1,
    unlockedStage: 1,
    completedStages: [],
    answers: {},
    scores: {}
  };

  function countQuestions(stages) {
    let n = 0;
    (stages || []).forEach(function (s) {
      n += (s.questions || []).length;
    });
    return n;
  }

  function loadState() {
    try {
      let saved = localStorage.getItem(cfg.storageKey);
      if (!saved && Array.isArray(cfg.oldKeys)) {
        for (let i = 0; i < cfg.oldKeys.length; i++) {
          saved = localStorage.getItem(cfg.oldKeys[i]);
          if (saved) break;
        }
      }
      if (saved) {
        const parsed = JSON.parse(saved);
        state = Object.assign(state, parsed);
        if (parsed.unlockedStage && !parsed.unlockedUntil) {
          state.unlockedUntil = parsed.unlockedStage;
        }
        if (parsed.unlockedUntil) {
          state.unlockedStage = parsed.unlockedUntil;
        }
      }
      const sharedId = localStorage.getItem('dbms_student_id');
      const sharedName = localStorage.getItem('dbms_student_name');
      if (sharedId && !state.studentId) state.studentId = sharedId;
      if (sharedName && !state.studentName) state.studentName = sharedName;
    } catch (e) {
      console.warn('DBMSInteractive: localStorage unavailable', e);
    }

    const idEl = document.getElementById('studentId');
    const nameEl = document.getElementById('studentName');
    if (idEl) idEl.value = state.studentId || '';
    if (nameEl) nameEl.value = state.studentName || '';
  }

  function saveState() {
    try {
      const idEl = document.getElementById('studentId');
      const nameEl = document.getElementById('studentName');
      if (idEl) state.studentId = idEl.value.trim();
      if (nameEl) state.studentName = nameEl.value.trim();
      state.unlockedStage = state.unlockedUntil;

      if (state.studentId) localStorage.setItem('dbms_student_id', state.studentId);
      if (state.studentName) localStorage.setItem('dbms_student_name', state.studentName);
      localStorage.setItem(cfg.storageKey, JSON.stringify(state));
    } catch (e) {}
  }

  function calculateTotalScore() {
    let correct = 0;
    (cfg.stages || []).forEach(function (s) {
      (s.questions || []).forEach(function (q) {
        if (state.scores[q.qid] === true) correct++;
      });
    });
    return correct;
  }

  function scrollToStage(stageNum) {
    const el = document.getElementById('stage-' + stageNum);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderStageNav() {
    const nav = document.getElementById('stageNav');
    if (!nav) return;
    nav.innerHTML = '';
    (cfg.stages || []).forEach(function (s) {
      const pill = document.createElement('div');
      const isCompleted = state.completedStages.indexOf(s.num) !== -1;
      const isUnlocked = s.num <= state.unlockedUntil;
      const isActive = s.num === state.unlockedUntil && !isCompleted;

      let cls = 'nav-pill';
      if (isCompleted) cls += ' completed';
      else if (isActive) cls += ' active';
      else if (!isUnlocked) cls += ' locked';

      pill.className = cls;
      pill.textContent = (isCompleted ? '✓ ' : (isUnlocked ? '● ' : '🔒 ')) + 'Chặng ' + s.num;
      if (isUnlocked) {
        pill.onclick = function () { scrollToStage(s.num); };
      }
      nav.appendChild(pill);
    });
  }

  function updateScorecard() {
    const completedCount = state.completedStages.length;
    const totalStages = (cfg.stages || []).length;
    const correctScore = calculateTotalScore();

    const stageStat = document.getElementById('stageStat');
    if (stageStat) {
      stageStat.textContent = 'Chặng: ' + completedCount + ' / ' + totalStages;
      stageStat.className = 'stat-pill' + (completedCount === totalStages ? ' success' : '');
    }

    const pct = totalStages > 0 ? Math.round((completedCount / totalStages) * 100) : 0;
    const scorePct = totalQuestions > 0 ? Math.round((correctScore / totalQuestions) * 100) : 0;

    const scoreStat = document.getElementById('scoreStat');
    if (scoreStat) {
      scoreStat.textContent = 'Điểm: ' + correctScore + ' / ' + totalQuestions + ' (' + scorePct + '%)';
      scoreStat.className = 'stat-pill' + (correctScore === totalQuestions && totalQuestions > 0 ? ' success' : '');
    }

    const bar = document.getElementById('progressBar');
    if (bar) bar.style.width = pct + '%';

    const congrats = document.getElementById('congratsCard');
    if (congrats) {
      if (completedCount === totalStages && totalStages > 0) congrats.classList.add('show');
      else congrats.classList.remove('show');
    }

    renderStageNav();
  }

  function getFeedbackMessage(q, userAns, isCor) {
    if (!isCor && Array.isArray(q.optionFeedback) && q.optionFeedback[userAns]) {
      return '✕ ' + q.optionFeedback[userAns];
    }
    return (isCor ? '✓ ' : '✕ ') + q.explanation;
  }

  function renderStages() {
    const container = document.getElementById('stagesContainer');
    if (!container) return;
    container.innerHTML = '';

    (cfg.stages || []).forEach(function (s) {
      const isCompleted = state.completedStages.indexOf(s.num) !== -1;
      const isUnlocked = s.num <= state.unlockedUntil;
      const isActive = s.num === state.unlockedUntil && !isCompleted;

      const stageEl = document.createElement('section');
      stageEl.id = 'stage-' + s.num;
      stageEl.className = 'stage ' + (isCompleted ? 'completed' : (isActive ? 'active' : 'locked'));

      let badgeText = 'Đang khóa 🔒';
      let badgeClass = 'stage-badge locked';
      if (isCompleted) {
        badgeText = '✓ Đã hoàn thành';
        badgeClass = 'stage-badge done';
      } else if (isUnlocked) {
        badgeText = '● Đang thực hiện';
        badgeClass = 'stage-badge in-progress';
      }

      const mdHref = cfg.mdPath ? (cfg.mdPath + (s.mdAnchor ? '#' + s.mdAnchor : '')) : '';
      const mdLinkHtml = mdHref
        ? '<a class="deep-link-md" href="' + mdHref + '">📖 Tra cứu giáo trình: ' + (s.mdSectionLabel || 'Bản Markdown') + '</a>'
        : '';

      const bulletsHtml = (s.cheatSheet || []).map(function (b) {
        return '<li>' + b + '</li>';
      }).join('');

      const figureHtml = s.figure
        ? '<figure class="stage-figure"><img class="stage-img" src="' + s.figure.src + '" alt="' + (s.figure.alt || '') + '"><figcaption>📊 ' + (s.figure.caption || '') + '</figcaption></figure>'
        : '';

      const widgetSlotHtml = s.widgetId
        ? '<div class="stage-widget-slot" id="widget_slot_' + s.num + '"></div>'
        : '';

      let questionsHtml = '';
      (s.questions || []).forEach(function (q) {
        const userAns = state.answers[q.qid];
        const isAnswered = typeof userAns !== 'undefined' && typeof state.scores[q.qid] !== 'undefined';
        const isCorrect = state.scores[q.qid] === true;

        let optionsHtml = '';
        (q.options || []).forEach(function (opt, optIdx) {
          let optCls = 'option-label';
          if (userAns === optIdx) optCls += ' selected';
          if (isAnswered) {
            if (optIdx === q.correct) optCls += ' is-correct';
            else if (userAns === optIdx) optCls += ' is-wrong';
          }
          const checked = userAns === optIdx ? 'checked' : '';
          const disabled = !isUnlocked ? 'disabled' : '';
          optionsHtml +=
            '<label class="' + optCls + '" data-qid="' + q.qid + '" data-idx="' + optIdx + '" onclick="DBMSInteractive.selectOption(\'' + q.qid + '\', ' + optIdx + ')">' +
              '<input type="radio" name="radio_' + q.qid + '" value="' + optIdx + '" ' + checked + ' ' + disabled + '>' +
              '<span>' + opt + '</span>' +
            '</label>';
        });

        let fbCls = 'feedback-box';
        let fbText = '';
        if (isAnswered) {
          fbCls += ' show ' + (isCorrect ? 'correct' : 'incorrect');
          fbText = getFeedbackMessage(q, userAns, isCorrect);
        }

        questionsHtml +=
          '<div class="question-item" id="qitem_' + q.qid + '">' +
            '<div class="q-text">' + q.text + '</div>' +
            '<div class="options-list">' + optionsHtml + '</div>' +
            '<div class="' + fbCls + '" id="fb_' + q.qid + '">' + fbText + '</div>' +
          '</div>';
      });

      stageEl.innerHTML =
        '<div class="stage-lock-banner">' +
          '<div class="lock-icon">🔒</div>' +
          '<h3>Nội dung chặng này chưa mở</h3>' +
          '<p>Vui lòng hoàn thành các câu hỏi đánh giá ở <b>Chặng ' + (s.num - 1) + '</b> để tiếp tục học chặng này.</p>' +
        '</div>' +
        '<div class="stage-content">' +
          '<div class="stage-head">' +
            '<h2>' + s.title + '</h2>' +
            '<span class="' + badgeClass + '" id="badge_s_' + s.num + '">' + badgeText + '</span>' +
          '</div>' +
          '<div class="cheat-sheet-box">' +
            '<div class="cheat-sheet-top">' +
              '<span class="cheat-sheet-label">Tóm tắt Kiến thức Trọng tâm</span>' +
              mdLinkHtml +
            '</div>' +
            '<ul class="cheat-sheet-list">' + bulletsHtml + '</ul>' +
          '</div>' +
          figureHtml +
          widgetSlotHtml +
          '<div class="checkpoint-box ' + (isCompleted ? 'passed' : '') + '" id="cp_box_' + s.num + '">' +
            '<div class="checkpoint-title">' +
              '<h3>Câu hỏi Phân tích &amp; Vận dụng (' + (s.questions || []).length + ' câu)</h3>' +
              '<span style="font-size:12.5px;color:var(--muted)">Hoàn thành chính xác để mở chặng kế tiếp</span>' +
            '</div>' +
            questionsHtml +
          '</div>' +
          '<div class="stage-actions">' +
            '<button class="btn-primary" type="button" id="btn_check_' + s.num + '" onclick="DBMSInteractive.checkStage(' + s.num + ')" ' + (!isUnlocked ? 'disabled' : '') + '>' +
              (isCompleted ? 'Kiểm tra lại chặng này' : 'Kiểm tra &amp; Mở khóa chặng tiếp ➔') +
            '</button>' +
          '</div>' +
        '</div>';

      container.appendChild(stageEl);

      if (s.widgetId && cfg.widgets && typeof cfg.widgets[s.widgetId] === 'function') {
        const slot = document.getElementById('widget_slot_' + s.num);
        if (slot) cfg.widgets[s.widgetId](slot, s);
      }
    });
  }

  function selectOption(qid, optIndex) {
    state.answers[qid] = optIndex;
    saveState();

    const qItem = document.getElementById('qitem_' + qid);
    if (qItem) {
      qItem.querySelectorAll('.option-label').forEach(function (el) {
        const idx = parseInt(el.getAttribute('data-idx'), 10);
        if (idx === optIndex) el.classList.add('selected');
        else el.classList.remove('selected');
      });
    }
  }

  function checkStage(stageNum) {
    const stage = (cfg.stages || []).find(function (s) { return s.num === stageNum; });
    if (!stage) return;

    let allAnswered = true;
    let allCorrect = true;

    (stage.questions || []).forEach(function (q) {
      const userAns = state.answers[q.qid];
      const fb = document.getElementById('fb_' + q.qid);
      const qItem = document.getElementById('qitem_' + q.qid);

      if (typeof userAns === 'undefined') {
        allAnswered = false;
        allCorrect = false;
        if (fb) {
          fb.className = 'feedback-box show incorrect';
          fb.textContent = 'Vui lòng chọn một phương án trả lời trước khi kiểm tra.';
        }
        return;
      }

      const isCor = userAns === q.correct;
      state.scores[q.qid] = isCor;
      if (!isCor) allCorrect = false;

      if (fb && qItem) {
        fb.className = 'feedback-box show ' + (isCor ? 'correct' : 'incorrect');
        fb.textContent = getFeedbackMessage(q, userAns, isCor);

        qItem.querySelectorAll('.option-label').forEach(function (lbl) {
          const idx = parseInt(lbl.getAttribute('data-idx'), 10);
          lbl.classList.remove('is-correct', 'is-wrong');
          if (idx === q.correct) lbl.classList.add('is-correct');
          else if (idx === userAns) lbl.classList.add('is-wrong');
        });
      }
    });

    if (!allAnswered) return;

    if (allCorrect) {
      if (state.completedStages.indexOf(stageNum) === -1) {
        state.completedStages.push(stageNum);
      }
      if (state.unlockedUntil <= stageNum && stageNum < cfg.stages.length) {
        state.unlockedUntil = stageNum + 1;
      }
      saveState();
      renderStages();
      updateScorecard();

      if (stageNum < cfg.stages.length) {
        setTimeout(function () { scrollToStage(stageNum + 1); }, 300);
      } else {
        setTimeout(function () {
          const congrats = document.getElementById('congratsCard');
          if (congrats) congrats.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    } else {
      saveState();
      updateScorecard();
    }
  }

  function resetProgress() {
    if (confirm('Bạn có chắc chắn muốn xóa tiến trình bài này để làm lại từ đầu?')) {
      try { localStorage.removeItem(cfg.storageKey); } catch (e) {}
      state = {
        studentId: (document.getElementById('studentId')?.value || '').trim(),
        studentName: (document.getElementById('studentName')?.value || '').trim(),
        unlockedUntil: 1,
        unlockedStage: 1,
        completedStages: [],
        answers: {},
        scores: {}
      };
      saveState();
      renderStages();
      updateScorecard();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function exportScoreCSV() {
    saveState();
    const mssv = state.studentId;
    const name = state.studentName;
    const rows = [
      ['MSSV', 'HoTen', 'BaiHoc', 'ChangSo', 'TenChang', 'CauHoiID', 'TrangThai', 'Diem']
    ];
    (cfg.stages || []).forEach(function (s) {
      (s.questions || []).forEach(function (q) {
        const isCor = state.scores[q.qid] === true;
        rows.push([
          mssv,
          name,
          cfg.lessonTitle,
          String(s.num),
          s.title,
          q.qid,
          isCor ? 'Dung' : 'ChuaDung',
          isCor ? '1' : '0'
        ]);
      });
    });

    const csvContent = '\uFEFF' + rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'diem_' + (cfg.lessonCode || 'lesson') + '_' + (mssv || 'sv') + '.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function drawRoundedRect(c, x, y, w, h, r, fillColor, strokeColor, lineWidth) {
    c.save();
    c.beginPath();
    const radii = typeof r === 'number' ? [r, r, r, r] : (r || [0, 0, 0, 0]);
    const tl = radii[0], tr = radii[1], br = radii[2], bl = radii[3];
    c.moveTo(x + tl, y);
    c.lineTo(x + w - tr, y);
    if (tr > 0) c.quadraticCurveTo(x + w, y, x + w, y + tr);
    c.lineTo(x + w, y + h - br);
    if (br > 0) c.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    c.lineTo(x + bl, y + h);
    if (bl > 0) c.quadraticCurveTo(x, y + h, x, y + h - bl);
    c.lineTo(x, y + tl);
    if (tl > 0) c.quadraticCurveTo(x, y, x + tl, y);
    c.closePath();
    if (fillColor) { c.fillStyle = fillColor; c.fill(); }
    if (strokeColor) { c.strokeStyle = strokeColor; c.lineWidth = lineWidth || 1; c.stroke(); }
    c.restore();
  }

  function exportScorePNG() {
    saveState();
    const mssv = state.studentId || '(Chưa điền)';
    const name = state.studentName || '(Chưa điền)';
    const score = calculateTotalScore();
    const total = totalQuestions;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const stages = cfg.stages || [];
    const completedParts = state.completedStages.length;
    const totalParts = stages.length;
    const dateStr = new Date().toLocaleString('vi-VN');

    const W = 880;
    const rowH = 46;
    const rowGap = 8;
    const H = 340 + (stages.length * (rowH + rowGap)) + 40;

    const canvas = document.createElement('canvas');
    canvas.width = W * 2;
    canvas.height = H * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);

    ctx.fillStyle = '#f6f8fc';
    ctx.fillRect(0, 0, W, H);
    drawRoundedRect(ctx, 16, 16, W - 32, H - 32, 16, '#ffffff', '#dae3f0', 1.5);

    const grad = ctx.createLinearGradient(16, 16, W - 16, 16);
    grad.addColorStop(0, '#102c59');
    grad.addColorStop(1, '#235cba');
    drawRoundedRect(ctx, 16, 16, W - 32, 96, [16, 16, 0, 0], grad, null, 0);

    ctx.fillStyle = '#9cb8e8';
    ctx.font = '600 12px Arial, sans-serif';
    ctx.fillText('HỆ QUẢN TRỊ CƠ SỞ DỮ LIỆU (DBMS) · BÁO CÁO KẾT QUẢ THỰC HÀNH TƯƠNG TÁC', 40, 48);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 21px Arial, sans-serif';
    ctx.fillText(cfg.lessonTitle, 40, 80);

    const cardY = 132;
    drawRoundedRect(ctx, 40, cardY, 460, 115, 10, '#f8fafc', '#e2e8f0', 1);
    ctx.font = '13px Arial, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText('Họ và tên:', 56, cardY + 30);
    ctx.fillText('Mã số sinh viên (MSSV):', 56, cardY + 62);
    ctx.fillText('Thời gian xuất kết quả:', 56, cardY + 94);

    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(name, 220, cardY + 30);
    ctx.fillText(mssv, 220, cardY + 62);
    ctx.font = '13px Arial, sans-serif';
    ctx.fillStyle = '#334155';
    ctx.fillText(dateStr, 220, cardY + 94);

    const scoreBoxX = 520;
    const scoreBoxW = 320;
    const isDoneAll = completedParts === totalParts && totalParts > 0;
    drawRoundedRect(ctx, scoreBoxX, cardY, scoreBoxW, 115, 10, isDoneAll ? '#f0fdf4' : '#eff6ff', isDoneAll ? '#bbf7d0' : '#bfdbfe', 1);

    ctx.fillStyle = isDoneAll ? '#166534' : '#1e40af';
    ctx.font = 'bold 12px Arial, sans-serif';
    ctx.fillText('TIẾN ĐỘ HOÀN THÀNH TOÀN BÀI', scoreBoxX + 18, cardY + 28);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.fillText(completedParts + ' / ' + totalParts + ' chặng', scoreBoxX + 18, cardY + 58);

    ctx.font = 'bold 13px Arial, sans-serif';
    ctx.fillStyle = isDoneAll ? '#15803d' : '#2563eb';
    ctx.fillText('Tổng điểm: ' + score + ' / ' + total + ' câu (' + pct + '%)', scoreBoxX + 18, cardY + 80);

    drawRoundedRect(ctx, scoreBoxX + 18, cardY + 92, scoreBoxW - 36, 10, 5, '#cbd5e1', null, 0);
    if (completedParts > 0 && totalParts > 0) {
      const fillW = Math.max(10, (scoreBoxW - 36) * (completedParts / totalParts));
      drawRoundedRect(ctx, scoreBoxX + 18, cardY + 92, fillW, 10, 5, isDoneAll ? '#16a34a' : '#2563eb', null, 0);
    }

    let y = 274;
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 15px Arial, sans-serif';
    ctx.fillText('Chi tiết kết quả theo từng chặng (' + stages.length + ' chặng):', 40, y);
    y += 18;

    stages.forEach(function (s) {
      const isStageDone = state.completedStages.indexOf(s.num) !== -1;
      const qCount = (s.questions || []).length;
      let sCorrect = 0;
      (s.questions || []).forEach(function (q) { if (state.scores[q.qid]) sCorrect++; });

      drawRoundedRect(ctx, 40, y, W - 80, rowH, 8, '#ffffff', isStageDone ? '#bbf7d0' : '#e2e8f0', isStageDone ? 1.5 : 1);
      ctx.save();
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 13.5px Arial, sans-serif';
      const label = s.title.length > 56 ? s.title.slice(0, 55) + '…' : s.title;
      ctx.fillText(label, 56, y + 28);

      ctx.textAlign = 'right';
      ctx.fillStyle = isStageDone ? '#16a34a' : '#64748b';
      ctx.font = 'bold 12.5px Arial, sans-serif';
      ctx.fillText((isStageDone ? '✓ ĐÃ HOÀN THÀNH' : '⏳ CHƯA HOÀN THÀNH') + '  ·  Điểm: ' + sCorrect + '/' + qCount, W - 56, y + 28);
      ctx.restore();
      y += rowH + rowGap;
    });

    y += 14;
    ctx.save();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11.5px Arial, sans-serif';
    ctx.fillText('Báo cáo kết quả thực hành DBMS · Xác thực tự động trên thiết bị người học.', 40, y);
    ctx.textAlign = 'right';
    ctx.fillText('DBMS Course Ecosystem', W - 40, y);
    ctx.restore();

    const a = document.createElement('a');
    const safeMssv = (mssv !== '(Chưa điền)' ? mssv : 'sv').replace(/[^a-zA-Z0-9_-]+/g, '_');
    a.download = 'bao_cao_' + (cfg.lessonCode || 'lesson') + '_' + safeMssv + '.png';
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function init(configObj) {
    cfg = configObj || window.DBMS_LESSON_CONFIG;
    if (!cfg) return;
    totalQuestions = countQuestions(cfg.stages);
    loadState();
    renderStages();
    updateScorecard();

    document.getElementById('exportPng')?.addEventListener('click', exportScorePNG);
    document.getElementById('exportCsv')?.addEventListener('click', exportScoreCSV);
    document.getElementById('resetProg')?.addEventListener('click', resetProgress);
    document.getElementById('studentId')?.addEventListener('input', saveState);
    document.getElementById('studentName')?.addEventListener('input', saveState);
  }

  window.DBMSInteractive = {
    init: init,
    selectOption: selectOption,
    checkStage: checkStage,
    resetProgress: resetProgress,
    exportScoreCSV: exportScoreCSV,
    exportScorePNG: exportScorePNG
  };

  window.addEventListener('DOMContentLoaded', function () {
    if (window.DBMS_LESSON_CONFIG) {
      init(window.DBMS_LESSON_CONFIG);
    }
  });
})();
