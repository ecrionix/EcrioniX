/* =============================================================================
   EcrioniX Digital Logic & AOI Practice Lab
   100% Client-Side, Zero PII, Conventional IEEE/ANSI Gate Symbols
   ============================================================================= */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function themeColors() {
    var dark = isDark();
    return {
      gateFill: dark ? '#0f172a' : '#ffffff',
      gateStroke: dark ? '#94a3b8' : '#334155',
      text: dark ? '#f8fafc' : '#0f172a',
      muted: dark ? '#94a3b8' : '#475569',
      hi: dark ? '#22c55e' : '#16a34a',
      lo: dark ? '#475569' : '#94a3b8',
      wireLo: dark ? '#334155' : '#cbd5e1',
      accent: dark ? '#38bdf8' : '#0284c7',
      ledOff: dark ? '#1e293b' : '#cbd5e1'
    };
  }

  function elSvg(tag, attrs, text) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // ===========================================================================
  // Conventional IEEE / ANSI SVG Gate Symbol Drawing Helper
  // Bounding size: width ~58px (64 with bubble), height 44px centered around (cx, cy)
  // ===========================================================================
  function drawGateSymbol(parent, type, cx, cy, outVal, tagText, hideLabel) {
    var c = themeColors();
    var w = 52;
    var h = 44;
    var x = cx - w / 2;
    var y = cy - h / 2;
    var stroke = outVal ? c.hi : c.gateStroke;
    var g = elSvg('g', { transform: 'translate(' + x + ',' + y + ')' });

    if (type === 'AND' || type === 'NAND') {
      var bodyEnd = type === 'NAND' ? 20 : 28;
      g.appendChild(elSvg('path', {
        d: 'M 0 0 L ' + bodyEnd + ' 0 A 22 22 0 0 1 ' + bodyEnd + ' 44 L 0 44 Z',
        fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2', 'stroke-linejoin': 'round'
      }));
      if (type === 'NAND') {
        g.appendChild(elSvg('circle', {
          cx: 47, cy: 22, r: 4.5, fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2'
        }));
      }
      if (!hideLabel) {
        g.appendChild(elSvg('text', {
          x: bodyEnd - 2, y: 26, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '800',
          fill: c.muted, 'font-family': 'JetBrains Mono, monospace'
        }, type));
      }
    } else if (type === 'OR' || type === 'NOR') {
      g.appendChild(elSvg('path', {
        d: 'M 0 11 L 6 11 M 0 33 L 6 33',
        fill: 'none', stroke: stroke, 'stroke-width': '2.2', 'stroke-linecap': 'round'
      }));
      var orEnd = type === 'NOR' ? 43 : 52;
      g.appendChild(elSvg('path', {
        d: 'M 0 0 Q 13 22 0 44 L 18 44 Q 36 44 ' + orEnd + ' 22 Q 36 0 18 0 Z',
        fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2', 'stroke-linejoin': 'round'
      }));
      if (type === 'NOR') {
        g.appendChild(elSvg('circle', {
          cx: 47.5, cy: 22, r: 4.5, fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2'
        }));
      }
      if (!hideLabel) {
        g.appendChild(elSvg('text', {
          x: orEnd * 0.48, y: 26, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '800',
          fill: c.muted, 'font-family': 'JetBrains Mono, monospace'
        }, type));
      }
    } else if (type === 'XOR' || type === 'XNOR') {
      g.appendChild(elSvg('path', {
        d: 'M 0 11 L 7 11 M 0 33 L 7 33',
        fill: 'none', stroke: stroke, 'stroke-width': '2.2', 'stroke-linecap': 'round'
      }));
      g.appendChild(elSvg('path', {
        d: 'M -3 0 Q 9 22 -3 44',
        fill: 'none', stroke: stroke, 'stroke-width': '2.2', 'stroke-linecap': 'round'
      }));
      var xEnd = type === 'XNOR' ? 43 : 52;
      g.appendChild(elSvg('path', {
        d: 'M 3 0 Q 15 22 3 44 L 19 44 Q 36 44 ' + xEnd + ' 22 Q 36 0 19 0 Z',
        fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2', 'stroke-linejoin': 'round'
      }));
      if (type === 'XNOR') {
        g.appendChild(elSvg('circle', {
          cx: 47.5, cy: 22, r: 4.5, fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2'
        }));
      }
      if (!hideLabel) {
        g.appendChild(elSvg('text', {
          x: xEnd * 0.52, y: 26, 'text-anchor': 'middle', 'font-size': '9.5px', 'font-weight': '800',
          fill: c.muted, 'font-family': 'JetBrains Mono, monospace'
        }, type));
      }
    } else if (type === 'NOT') {
      g.appendChild(elSvg('path', {
        d: 'M 0 22 L 7 22 M 48 22 L 52 22',
        fill: 'none', stroke: stroke, 'stroke-width': '2.2', 'stroke-linecap': 'round'
      }));
      g.appendChild(elSvg('path', {
        d: 'M 7 6 L 39 22 L 7 38 Z',
        fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2', 'stroke-linejoin': 'round'
      }));
      g.appendChild(elSvg('circle', {
        cx: 43.5, cy: 22, r: 4.5, fill: c.gateFill, stroke: stroke, 'stroke-width': '2.2'
      }));
      if (!hideLabel) {
        g.appendChild(elSvg('text', {
          x: 20, y: 25, 'text-anchor': 'middle', 'font-size': '8.5px', 'font-weight': '800',
          fill: c.muted, 'font-family': 'JetBrains Mono, monospace'
        }, 'NOT'));
      }
    }

    if (tagText) {
      g.appendChild(elSvg('text', {
        x: 26, y: -6, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '700',
        fill: c.muted, 'font-family': 'JetBrains Mono, monospace'
      }, tagText));
    }
    parent.appendChild(g);
  }

  function drawWire(parent, points, bitVal) {
    var c = themeColors();
    var d = 'M ' + points[0][0] + ' ' + points[0][1];
    for (var i = 1; i < points.length; i++) {
      d += ' L ' + points[i][0] + ' ' + points[i][1];
    }
    parent.appendChild(elSvg('path', {
      d: d,
      fill: 'none',
      stroke: bitVal ? c.hi : c.wireLo,
      'stroke-width': bitVal ? '3' : '2.2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }));
  }

  function drawPinBadge(parent, x, y, label, val) {
    var c = themeColors();
    var isClk = (val === 'clk');
    var isNeutral = (val === null || val === undefined);
    var on = !isNeutral && !isClk && !!val;
    var txt = isClk ? String(label) : (isNeutral ? String(label) : (label + '=' + (on ? '1' : '0')));
    var w = Math.max(42, Math.round(txt.length * 7.6 + 14));
    parent.appendChild(elSvg('rect', {
      x: x - w / 2, y: y - 13, width: w, height: 26, rx: 6,
      fill: isClk ? (isDark() ? 'rgba(14,165,233,0.16)' : '#e0f2fe') : (on ? (isDark() ? '#14532d' : '#dcfce7') : c.gateFill),
      stroke: isClk ? c.accent : (on ? c.hi : c.gateStroke), 'stroke-width': '1.8'
    }));
    parent.appendChild(elSvg('text', {
      x: x, y: y + 4, 'text-anchor': 'middle',
      'font-size': '11.5px', 'font-weight': '800',
      'font-family': 'JetBrains Mono, monospace',
      fill: isClk ? c.accent : (on ? c.hi : c.text)
    }, txt));
  }

  function evalGateOp(op, a, b) {
    if (op === 'AND') return (a && b) ? 1 : 0;
    if (op === 'OR') return (a || b) ? 1 : 0;
    if (op === 'NOT') return a ? 0 : 1;
    if (op === 'NAND') return (a && b) ? 0 : 1;
    if (op === 'NOR') return (a || b) ? 0 : 1;
    if (op === 'XOR') return (a !== b) ? 1 : 0;
    if (op === 'XNOR') return (a === b) ? 1 : 0;
    return 0;
  }

  // ===========================================================================
  // Safe Boolean Expression Parser (Zero eval(), handles AND, OR, NOT, XOR)
  // Supports: A, B, C, D0..D3, !A, ~A, A', A & B, A*B, A.B, AB, A + B, A | B, A ^ B
  // ===========================================================================
  function evaluateBooleanExpr(exprStr, varValues) {
    if (!exprStr || !exprStr.trim()) throw new Error('Enter a Boolean expression first.');
    var varNames = Object.keys(varValues).sort(function (a, b) { return b.length - a.length; });
    var pos = 0;
    var s = exprStr.replace(/·/g, '*').replace(/\u2295/g, '^').replace(/\u2032/g, "'");
    var tokens = [];

    while (pos < s.length) {
      var ch = s[pos];
      if (/\s/.test(ch)) { pos++; continue; }
      if ('()+*^|&!~\''.indexOf(ch) !== -1) {
        tokens.push({ type: ch });
        pos++;
        continue;
      }
      if (ch === '.') {
        tokens.push({ type: '*' });
        pos++;
        continue;
      }
      // Match variable identifier longest-first
      var matchedVar = null;
      for (var i = 0; i < varNames.length; i++) {
        var vn = varNames[i];
        if (s.slice(pos, pos + vn.length).toUpperCase() === vn.toUpperCase()) {
          // Ensure alphanumeric boundary after multi-char var
          var nextCh = s[pos + vn.length] || '';
          if (vn.length > 1 || !/[0-9]/.test(nextCh)) {
            matchedVar = vn;
            break;
          }
        }
      }
      if (matchedVar) {
        tokens.push({ type: 'VAR', name: matchedVar });
        pos += matchedVar.length;
        continue;
      }
      if (ch === '0' || ch === '1') {
        tokens.push({ type: 'CONST', val: ch === '1' ? 1 : 0 });
        pos++;
        continue;
      }
      throw new Error('Unknown token near "' + s.slice(pos, pos + 6) + '". Valid variables: ' + varNames.join(', '));
    }

    // Insert implicit AND where an operand end is followed by an operand start
    var expanded = [];
    for (var k = 0; k < tokens.length; k++) {
      var cur = tokens[k];
      expanded.push(cur);
      var next = tokens[k + 1];
      if (!next) break;
      var endsOperand = (cur.type === 'VAR' || cur.type === 'CONST' || cur.type === ')' || cur.type === '\'');
      var startsOperand = (next.type === 'VAR' || next.type === 'CONST' || next.type === '(' || next.type === '!' || next.type === '~');
      if (endsOperand && startsOperand) {
        expanded.push({ type: '*' });
      }
    }

    var idx = 0;
    function peek() { return expanded[idx]; }
    function consume() { return expanded[idx++]; }

    function parseOr() {
      var left = parseXor();
      while (peek() && (peek().type === '+' || peek().type === '|')) {
        consume();
        left = (left | parseXor()) ? 1 : 0;
      }
      return left;
    }
    function parseXor() {
      var left = parseAnd();
      while (peek() && peek().type === '^') {
        consume();
        left = (left ^ parseAnd()) ? 1 : 0;
      }
      return left;
    }
    function parseAnd() {
      var left = parseUnary();
      while (peek() && (peek().type === '*' || peek().type === '&')) {
        consume();
        left = (left & parseUnary()) ? 1 : 0;
      }
      return left;
    }
    function parseUnary() {
      if (peek() && (peek().type === '!' || peek().type === '~')) {
        consume();
        return parseUnary() ? 0 : 1;
      }
      var val = parsePrimary();
      while (peek() && peek().type === '\'') {
        consume();
        val = val ? 0 : 1;
      }
      return val;
    }
    function parsePrimary() {
      var t = peek();
      if (!t) throw new Error('Unexpected end of expression.');
      if (t.type === 'VAR') { consume(); return varValues[t.name] ? 1 : 0; }
      if (t.type === 'CONST') { consume(); return t.val; }
      if (t.type === '(') {
        consume();
        var inside = parseOr();
        if (!peek() || peek().type !== ')') throw new Error('Missing closing parenthesis ")".');
        consume();
        return inside;
      }
      throw new Error('Unexpected symbol "' + t.type + '".');
    }

    var res = parseOr();
    if (idx < expanded.length) {
      throw new Error('Unexpected trailing token "' + expanded[idx].type + '".');
    }
    return res;
  }

  // ===========================================================================
  // TAB 1: "Make it True" AOI Puzzles + Conventional Gate Symbol Challenge
  // ===========================================================================
  var AOI_PUZZLES = [
    {
      id: 1, title: '1. Basic AND', expr: 'Y = A · B', hint: 'Both inputs of an AND gate must be 1 for output Y to be 1.',
      inputs: ['A', 'B'], init: { A: 0, B: 0 },
      gates: [{ id: 'g1', op: 'AND', cx: 340, cy: 130, in1: 'A', in2: 'B' }],
      out: 'g1'
    },
    {
      id: 2, title: '2. Inverter + AND', expr: 'Y = A\' · B', hint: 'A passes through a NOT bubble before entering AND. Set A=0, B=1.',
      inputs: ['A', 'B'], init: { A: 1, B: 0 },
      gates: [
        { id: 'n1', op: 'NOT', cx: 215, cy: 95, in1: 'A' },
        { id: 'g1', op: 'AND', cx: 390, cy: 130, in1: 'n1', in2: 'B' }
      ],
      out: 'g1'
    },
    {
      id: 3, title: '3. Inverted OR Gate', expr: 'Y = A + B\'', hint: 'Make either A=1, OR set B=0 so the NOT gate outputs 1 into OR.',
      inputs: ['A', 'B'], init: { A: 0, B: 1 },
      gates: [
        { id: 'n1', op: 'NOT', cx: 215, cy: 165, in1: 'B' },
        { id: 'g1', op: 'OR', cx: 390, cy: 130, in1: 'A', in2: 'n1' }
      ],
      out: 'g1'
    },
    {
      id: 4, title: '4. Active-Low Pair (NOR)', expr: 'Y = (A + B)\'', hint: 'Notice the inverter after OR makes NOR! Only A=0, B=0 outputs 1.',
      inputs: ['A', 'B'], init: { A: 1, B: 0 },
      gates: [
        { id: 'g1', op: 'OR', cx: 255, cy: 130, in1: 'A', in2: 'B' },
        { id: 'n1', op: 'NOT', cx: 410, cy: 130, in1: 'g1' }
      ],
      out: 'n1'
    },
    {
      id: 5, title: '5. Enable + Choice (AOI)', expr: 'Y = (A + B) · C', hint: 'Turn C=1 to enable the final AND gate, and set A or B to 1.',
      inputs: ['A', 'B', 'C'], init: { A: 0, B: 0, C: 0 },
      gates: [
        { id: 'g1', op: 'OR', cx: 255, cy: 100, in1: 'A', in2: 'B' },
        { id: 'g2', op: 'AND', cx: 430, cy: 135, in1: 'g1', in2: 'C' }
      ],
      out: 'g2'
    },
    {
      id: 6, title: '6. DeMorgan Mirror', expr: 'Y = (A · B)\' · C', hint: 'Avoid having both A=1 and B=1 at the same time, while keeping C=1.',
      inputs: ['A', 'B', 'C'], init: { A: 1, B: 1, C: 0 },
      gates: [
        { id: 'g1', op: 'AND', cx: 225, cy: 95, in1: 'A', in2: 'B' },
        { id: 'n1', op: 'NOT', cx: 340, cy: 95, in1: 'g1' },
        { id: 'g2', op: 'AND', cx: 465, cy: 135, in1: 'n1', in2: 'C' }
      ],
      out: 'g2'
    },
    {
      id: 7, title: '7. Selector (SOP AOI)', expr: 'Y = (A · B) + (B\' · C)', hint: 'Try matching either minterm: A=1,B=1 OR B=0,C=1.',
      inputs: ['A', 'B', 'C'], init: { A: 0, B: 1, C: 0 },
      gates: [
        { id: 'g1', op: 'AND', cx: 265, cy: 85, in1: 'A', in2: 'B' },
        { id: 'n1', op: 'NOT', cx: 205, cy: 168, in1: 'B' },
        { id: 'g2', op: 'AND', cx: 335, cy: 182, in1: 'n1', in2: 'C' },
        { id: 'g3', op: 'OR', cx: 475, cy: 132, in1: 'g1', in2: 'g2' }
      ],
      out: 'g3'
    },
    {
      id: 8, title: '8. Dual Guard Logic', expr: 'Y = (A\' · B\') · C', hint: 'Both A and B must stay 0 so the final AND succeeds when C=1.',
      inputs: ['A', 'B', 'C'], init: { A: 1, B: 0, C: 1 },
      gates: [
        { id: 'n1', op: 'NOT', cx: 200, cy: 80, in1: 'A' },
        { id: 'n2', op: 'NOT', cx: 200, cy: 145, in1: 'B' },
        { id: 'g1', op: 'AND', cx: 330, cy: 112, in1: 'n1', in2: 'n2' },
        { id: 'g2', op: 'AND', cx: 470, cy: 145, in1: 'g1', in2: 'C' }
      ],
      out: 'g2'
    },
    {
      id: 9, title: '9. 4-Input Ladder', expr: 'Y = (A · B) · (C + D)\'', hint: 'Wait for the inverted OR! We need A=1, B=1 AND (C+D)\'=1 so C=0, D=0.',
      inputs: ['A', 'B', 'C', 'D'], init: { A: 0, B: 0, C: 1, D: 0 },
      gates: [
        { id: 'g1', op: 'AND', cx: 245, cy: 85, in1: 'A', in2: 'B' },
        { id: 'g2', op: 'OR', cx: 245, cy: 195, in1: 'C', in2: 'D' },
        { id: 'n1', op: 'NOT', cx: 355, cy: 195, in1: 'g2' },
        { id: 'g3', op: 'AND', cx: 480, cy: 140, in1: 'g1', in2: 'n1' }
      ],
      out: 'g3'
    },
    {
      id: 10, title: '10. Passcode & Safety Lock', expr: 'Y = ((A · B\') + (C\' · D)) · (A + D)', hint: 'Try A=1, B=0 or C=0, D=1 so both sides of the final AND become 1.',
      inputs: ['A', 'B', 'C', 'D'], init: { A: 0, B: 1, C: 1, D: 0 },
      gates: [
        { id: 'nb', op: 'NOT', cx: 195, cy: 102, in1: 'B' },
        { id: 'g1', op: 'AND', cx: 295, cy: 84, in1: 'A', in2: 'nb' },
        { id: 'nc', op: 'NOT', cx: 195, cy: 162, in1: 'C' },
        { id: 'g2', op: 'AND', cx: 295, cy: 178, in1: 'nc', in2: 'D' },
        { id: 'g3', op: 'OR', cx: 395, cy: 130, in1: 'g1', in2: 'g2' },
        { id: 'g4', op: 'OR', cx: 295, cy: 240, in1: 'A', in2: 'D' },
        { id: 'g5', op: 'AND', cx: 515, cy: 170, in1: 'g3', in2: 'g4' }
      ],
      out: 'g5'
    }
  ];

  var SYMBOL_DRILLS = [
    { gate: 'AND', title: 'Outputs 1 ONLY when ALL inputs are 1', tt: '00→0, 01→0, 10→0, 11→1' },
    { gate: 'OR', title: 'Outputs 1 whenever AT LEAST ONE input is 1', tt: '00→0, 01→1, 10→1, 11→1' },
    { gate: 'NOT', title: 'Inverts the single input bit (0↔1)', tt: '0→1, 1→0' },
    { gate: 'NAND', title: 'Universal gate: AND followed by an inversion bubble', tt: '00→1, 01→1, 10→1, 11→0' },
    { gate: 'NOR', title: 'Universal gate: OR followed by an inversion bubble', tt: '00→1, 01→0, 10→0, 11→0' },
    { gate: 'XOR', title: 'Outputs 1 when inputs are DIFFERENT (inequality)', tt: '00→0, 01→1, 10→1, 11→0' }
  ];

  function evaluatePuzzle(puzzle, inputMap) {
    var vals = Object.assign({}, inputMap);
    puzzle.gates.forEach(function (g) {
      var a = vals[g.in1] ? 1 : 0;
      var b = g.in2 ? (vals[g.in2] ? 1 : 0) : 0;
      vals[g.id] = evalGateOp(g.op, a, b);
    });
    return vals;
  }

  var aoiState = {
    idx: 0,
    subMode: 'puzzle', // 'puzzle' or 'symbol'
    inputs: Object.assign({}, AOI_PUZZLES[0].init),
    solved: {},
    showTruthTable: false,
    symIdx: 0,
    symChoice: null
  };

  function renderAoiTab() {
    var mount = document.getElementById('aoiPuzzleMount');
    if (!mount) return;
    var p = AOI_PUZZLES[aoiState.idx];
    var vals = evaluatePuzzle(p, aoiState.inputs);
    var outBit = vals[p.out] ? 1 : 0;
    if (outBit === 1 && aoiState.subMode === 'puzzle') {
      aoiState.solved[p.id] = true;
    }
    var solvedCount = Object.keys(aoiState.solved).length;
    var statSolved = document.getElementById('labStatSolved');
    if (statSolved) statSolved.textContent = solvedCount + ' / ' + AOI_PUZZLES.length;

    var html = '<div class="lab-card">';
    html += '<div class="lab-subbar">';
    html += '<div class="lab-chip-group">';
    html += '<button type="button" class="lab-chip ' + (aoiState.subMode === 'puzzle' ? 'is-active' : '') + '" id="aoiSubPuzzle">&#9889; Solve Output = 1 (Make it True)</button>';
    html += '<button type="button" class="lab-chip ' + (aoiState.subMode === 'symbol' ? 'is-active' : '') + '" id="aoiSubSymbol">&#128269; Identify Gate Symbols</button>';
    html += '</div>';
    if (aoiState.subMode === 'puzzle') {
      html += '<button type="button" class="lab-btn-sm" id="btnToggleAoiTT">' + (aoiState.showTruthTable ? 'Hide Truth Table' : 'Show Truth Table') + '</button>';
    }
    html += '</div>';

    if (aoiState.subMode === 'symbol') {
      var dr = SYMBOL_DRILLS[aoiState.symIdx];
      html += '<div class="lab-split">';
      html += '<div>';
      html += '<h3 style="margin-bottom:0.35rem;color:var(--text-heading);">Identify This Conventional IEEE/ANSI Gate Symbol</h3>';
      html += '<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:0.75rem;">Look at the symbol shape (flat back vs curved back, inversion bubble, double input arc) and choose its name:</p>';
      html += '<div class="lab-schematic-box"><svg id="symQuizSvg" class="lab-svg" viewBox="0 0 360 150"></svg></div>';
      html += '</div>';
      html += '<div>';
      html += '<div class="lab-chip-group" style="margin-bottom:0.85rem;">';
      ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'].forEach(function (opt) {
        var sel = aoiState.symChoice === opt;
        html += '<button type="button" class="lab-btn-sm ' + (sel ? 'primary' : '') + '" data-sym-opt="' + opt + '">' + opt + '</button>';
      });
      html += '</div>';
      if (aoiState.symChoice) {
        var ok = aoiState.symChoice === dr.gate;
        html += '<div class="lab-status-banner ' + (ok ? 'is-pass' : '') + '">';
        html += '<div><strong>' + (ok ? '&#9989; Correct! That is a ' + dr.gate + ' gate.' : 'Not quite — try checking the back edge / bubble!') + '</strong>';
        if (ok) {
          html += '<div style="font-size:0.8rem;margin-top:0.25rem;">' + dr.title + ' (' + dr.tt + ')</div>';
        }
        html += '</div>';
        if (ok) {
          html += '<button type="button" class="lab-btn-sm primary" id="btnNextSymQuiz">Next Symbol &rarr;</button>';
        }
        html += '</div>';
      } else {
        html += '<div class="lab-status-banner">Select one of the 6 standard gate types above.</div>';
      }
      html += '</div></div>';
    } else {
      // Puzzle Selector Strip
      html += '<div class="lab-chip-group" style="margin-bottom:1rem;">';
      AOI_PUZZLES.forEach(function (pz, i) {
        var cls = 'lab-chip' + (i === aoiState.idx ? ' is-active' : '') + (aoiState.solved[pz.id] ? ' is-solved' : '');
        html += '<button type="button" class="' + cls + '" data-aoi-idx="' + i + '">' + (aoiState.solved[pz.id] ? '✓ ' : '') + pz.title + '</button>';
      });
      html += '</div>';

      html += '<div class="lab-split">';
      html += '<div>';
      html += '<div class="lab-schematic-box"><svg id="aoiSvg" class="lab-svg" viewBox="0 0 650 280"></svg></div>';
      html += '<div class="lab-switch-bar"><span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Toggle Inputs:</span>';
      p.inputs.forEach(function (inp) {
        var v = aoiState.inputs[inp] ? 1 : 0;
        html += '<button type="button" class="lab-switch-btn ' + (v ? 'is-on' : '') + '" data-aoi-inp="' + inp + '">';
        html += '<span>' + inp + '</span><span class="lab-switch-bit">' + v + '</span></button>';
      });
      html += '</div></div>';

      // Right Info & Expression
      html += '<div>';
      html += '<div class="lab-formula" style="margin-bottom:0.75rem;">Boolean Expression: ' + p.expr + '</div>';
      html += '<div class="lab-status-banner ' + (outBit ? 'is-pass' : '') + '" style="margin-top:0;">';
      html += '<div><strong>' + (outBit ? '&#9989; Y = 1 (TRUE) — Circuit Solved!' : 'Output Y = 0 (FALSE) — Make Y = 1') + '</strong>';
      html += '<div style="font-size:0.8rem;margin-top:0.25rem;opacity:0.9;">Hint: ' + p.hint + '</div></div>';
      if (outBit && aoiState.idx < AOI_PUZZLES.length - 1) {
        html += '<button type="button" class="lab-btn-sm primary" id="btnNextAoi">Next Puzzle &rarr;</button>';
      }
      html += '</div>';

      if (aoiState.showTruthTable) {
        var nRows = 1 << p.inputs.length;
        html += '<div class="lab-tt-wrap" style="margin-top:0.85rem;max-height:220px;"><table class="lab-tt"><thead><tr>';
        p.inputs.forEach(function (inp) { html += '<th>' + inp + '</th>'; });
        html += '<th class="lab-out-col">Y</th></tr></thead><tbody>';
        for (var r = 0; r < nRows; r++) {
          var rowIn = {};
          var match = true;
          p.inputs.forEach(function (inp, bIdx) {
            var bit = (r >> (p.inputs.length - 1 - bIdx)) & 1;
            rowIn[inp] = bit;
            if ((aoiState.inputs[inp] ? 1 : 0) !== bit) match = false;
          });
          var rowVals = evaluatePuzzle(p, rowIn);
          var ry = rowVals[p.out] ? 1 : 0;
          html += '<tr class="' + (match ? 'is-cur-row' : '') + '">';
          p.inputs.forEach(function (inp) { html += '<td>' + rowIn[inp] + '</td>'; });
          html += '<td class="lab-out-col ' + (ry ? 'lab-bit-hi' : '') + '">' + ry + '</td></tr>';
        }
        html += '</tbody></table></div>';
      }
      html += '</div></div>';
    }

    // Standard IEEE/ANSI Reference Strip (shown during AOI puzzle mode, hidden during symbol quiz)
    if (aoiState.subMode === 'puzzle') {
      html += '<div class="lab-sym-ref">';
      ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'].forEach(function (gt) {
        var ops = { AND: 'A · B', OR: 'A + B', NOT: 'A\'', NAND: '(A · B)\'', NOR: '(A + B)\'', XOR: 'A ⊕ B' };
        html += '<div class="lab-sym-card"><svg class="lab-ref-svg" data-ref-gate="' + gt + '" viewBox="0 0 90 54" width="76" height="44"></svg><strong>' + gt + '</strong><span>' + ops[gt] + '</span></div>';
      });
      html += '</div>';
    }
    html += '</div>';

    mount.innerHTML = html;

    // Draw SVGs
    if (aoiState.subMode === 'puzzle') {
      drawAoiCircuitSvg(p, vals);
    } else {
      var curGate = SYMBOL_DRILLS[aoiState.symIdx].gate;
      drawSymbolQuizSvg(curGate, aoiState.symChoice === curGate);
    }
    mount.querySelectorAll('.lab-ref-svg').forEach(function (el) {
      var gType = el.getAttribute('data-ref-gate');
      drawWire(el, [[4, gType === 'NOT' ? 27 : 16], [19, gType === 'NOT' ? 27 : 16]], 0);
      if (gType !== 'NOT') drawWire(el, [[4, 38], [19, 38]], 0);
      drawWire(el, [[71, 27], [86, 27]], 0);
      drawGateSymbol(el, gType, 45, 27, 0);
    });

    // Attach listeners
    var subP = document.getElementById('aoiSubPuzzle');
    var subS = document.getElementById('aoiSubSymbol');
    if (subP) subP.addEventListener('click', function () { aoiState.subMode = 'puzzle'; renderAoiTab(); });
    if (subS) subS.addEventListener('click', function () { aoiState.subMode = 'symbol'; renderAoiTab(); });
    var ttBtn = document.getElementById('btnToggleAoiTT');
    if (ttBtn) ttBtn.addEventListener('click', function () { aoiState.showTruthTable = !aoiState.showTruthTable; renderAoiTab(); });

    mount.querySelectorAll('[data-aoi-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        aoiState.idx = parseInt(btn.getAttribute('data-aoi-idx'), 10);
        aoiState.inputs = Object.assign({}, AOI_PUZZLES[aoiState.idx].init);
        renderAoiTab();
      });
    });
    mount.querySelectorAll('[data-aoi-inp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var inp = btn.getAttribute('data-aoi-inp');
        aoiState.inputs[inp] = aoiState.inputs[inp] ? 0 : 1;
        renderAoiTab();
      });
    });
    var nextAoi = document.getElementById('btnNextAoi');
    if (nextAoi) {
      nextAoi.addEventListener('click', function () {
        aoiState.idx = Math.min(AOI_PUZZLES.length - 1, aoiState.idx + 1);
        aoiState.inputs = Object.assign({}, AOI_PUZZLES[aoiState.idx].init);
        renderAoiTab();
      });
    }
    mount.querySelectorAll('[data-sym-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        aoiState.symChoice = btn.getAttribute('data-sym-opt');
        renderAoiTab();
      });
    });
    var nextSym = document.getElementById('btnNextSymQuiz');
    if (nextSym) {
      nextSym.addEventListener('click', function () {
        aoiState.symIdx = (aoiState.symIdx + 1) % SYMBOL_DRILLS.length;
        aoiState.symChoice = null;
        renderAoiTab();
      });
    }
  }

  function drawSymbolQuizSvg(gateType, showName) {
    var svg = document.getElementById('symQuizSvg');
    if (!svg) return;
    svg.innerHTML = '';
    if (gateType === 'NOT') {
      drawWire(svg, [[64, 75], [154, 75]], 0);
    } else {
      drawWire(svg, [[64, 44], [112, 44], [112, 64], [154, 64]], 0);
      drawWire(svg, [[64, 106], [112, 106], [112, 86], [154, 86]], 0);
    }
    drawWire(svg, [[206, 75], [295, 75]], 0);
    drawGateSymbol(svg, gateType, 180, 75, 0, '', !showName);
    drawPinBadge(svg, 46, gateType === 'NOT' ? 75 : 44, 'IN A', null);
    if (gateType !== 'NOT') drawPinBadge(svg, 46, 106, 'IN B', null);
    drawPinBadge(svg, 312, 75, 'OUT', null);
  }

  function drawAoiCircuitSvg(puzzle, vals) {
    var svg = document.getElementById('aoiSvg');
    if (!svg) return;
    svg.innerHTML = '';
    var coords = {};
    var n = puzzle.inputs.length;
    var spacing = n <= 2 ? 90 : (n === 3 ? 72 : 58);
    var startY = 140 - ((n - 1) * spacing) / 2;

    puzzle.inputs.forEach(function (inp, idx) {
      var iy = startY + idx * spacing;
      coords[inp] = { x: 75, y: iy };
    });
    puzzle.gates.forEach(function (g) {
      coords[g.id] = { x: g.cx + 28, y: g.cy };
    });

    // Draw Wires first
    puzzle.gates.forEach(function (g) {
      var isUnary = (g.op === 'NOT');
      var inOffset = isUnary ? 0 : 11;
      var gateInX = g.cx - 26;
      var s1 = coords[g.in1];
      var s2 = g.in2 ? coords[g.in2] : null;
      var midX1 = (s1.x + gateInX) / 2;
      drawWire(svg, [[s1.x, s1.y], [midX1, s1.y], [midX1, g.cy - inOffset], [gateInX, g.cy - inOffset]], vals[g.in1]);
      if (s2) {
        var midX2 = (s2.x + gateInX) / 2 - 8;
        drawWire(svg, [[s2.x, s2.y], [midX2, s2.y], [midX2, g.cy + inOffset], [gateInX, g.cy + inOffset]], vals[g.in2]);
      }
    });

    // Final Output Wire & Y LED
    var last = coords[puzzle.out];
    var outVal = vals[puzzle.out];
    drawWire(svg, [[last.x, last.y], [595, last.y]], outVal);
    drawPinBadge(svg, 608, last.y, 'Y', outVal);

    // Draw Gates & Input Toggle Badges (clickable directly in SVG!)
    puzzle.gates.forEach(function (g) {
      drawGateSymbol(svg, g.op, g.cx, g.cy, vals[g.id]);
    });
    puzzle.inputs.forEach(function (inp, idx) {
      var iy = startY + idx * spacing;
      var gWrap = elSvg('g', { style: 'cursor:pointer;' });
      drawPinBadge(gWrap, 52, iy, inp, vals[inp]);
      gWrap.addEventListener('click', function () {
        aoiState.inputs[inp] = aoiState.inputs[inp] ? 0 : 1;
        renderAoiTab();
      });
      svg.appendChild(gWrap);
    });
  }

  // ===========================================================================
  // TAB 2: Combinational Truth Table -> Boolean Logic & Real Applications
  // ===========================================================================
  var SEVEN_SEG_DIGITS = [
    [1,1,1,1,1,1,0], // 0
    [0,1,1,0,0,0,0], // 1
    [1,1,0,1,1,0,1], // 2
    [1,1,1,1,0,0,1], // 3
    [0,1,1,0,0,1,1], // 4
    [1,0,1,1,0,1,1], // 5
    [1,0,1,1,1,1,1], // 6
    [1,1,1,0,0,0,0], // 7
    [1,1,1,1,1,1,1], // 8
    [1,1,1,1,0,1,1]  // 9
  ];
  var SEVEN_SEG_EQS = {
    a: 'D3 + D1 + (D2 · D0) + (D2\' · D0\')',
    b: 'D2\' + (D1\' · D0\') + (D1 · D0)',
    c: 'D2 + D1\' + D0',
    d: 'D3 + (D2\' · D0\') + (D2\' · D1) + (D1 · D0\') + (D2 · D1\' · D0)',
    e: '(D2\' · D0\') + (D1 · D0\')',
    f: 'D3 + (D1\' · D0\') + (D2 · D1\') + (D2 · D0\')',
    g: 'D3 + (D2\' · D1) + (D2 · D1\') + (D1 · D0\')'
  };

  var comboState = {
    app: 'mux',
    inputs: { S: 0, A: 1, B: 0, Cin: 0, D3: 0, D2: 0, D1: 1, D0: 0, B2: 1, B1: 0, B0: 1, K3: 1, K2: 0, K1: 1, K0: 0 },
    lockCode: [1, 0, 1, 0],
    segFocus: 'a',
    exprText: '',
    exprResult: null
  };

  var COMBO_DEFS = {
    mux: {
      title: '2:1 Multiplexer (MUX)',
      desc: 'Selects input A when S=0, or B when S=1. Core building block of datapath routing.',
      vars: ['S', 'A', 'B'],
      outputs: ['Y'],
      evalFn: function (v) { return { Y: v.S ? v.B : v.A }; },
      equations: ['Y = (S\' · A) + (S · B)'],
      sampleExpr: "S' * A + S * B"
    },
    adder: {
      title: '1-Bit Full Adder',
      desc: 'Adds two operands A, B plus Carry-In (Cin) to produce Sum and Carry-Out (Cout).',
      vars: ['A', 'B', 'Cin'],
      outputs: ['Cout', 'Sum'],
      evalFn: function (v) {
        var sum = (v.A ? 1 : 0) + (v.B ? 1 : 0) + (v.Cin ? 1 : 0);
        return { Cout: sum >= 2 ? 1 : 0, Sum: sum & 1 };
      },
      equations: ['Sum = A ⊕ B ⊕ Cin', 'Cout = (A · B) + (Cin · (A ⊕ B))'],
      sampleExpr: 'A ^ B ^ Cin'
    },
    seven_seg: {
      title: '7-Segment BCD Display Driver (0–9)',
      desc: 'Decodes 4-bit BCD (D3..D0) into 7 LED segments (a–g). Click any segment (a–g) or row to inspect.',
      vars: ['D3', 'D2', 'D1', 'D0'],
      outputs: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
      maxVal: 9,
      evalFn: function (v) {
        var val = (v.D3 << 3) | (v.D2 << 2) | (v.D1 << 1) | v.D0;
        var segs = val <= 9 ? SEVEN_SEG_DIGITS[val] : [0,0,0,0,0,0,0];
        return { a: segs[0], b: segs[1], c: segs[2], d: segs[3], e: segs[4], f: segs[5], g: segs[6] };
      },
      equations: [],
      sampleExpr: 'D2 + !D1 + D0'
    },
    dice: {
      title: 'Electronic Dice Display Driver (1–6)',
      desc: 'Converts 3-bit binary roll D2 D1 D0 (1..6) into 7 die pips using compact AOI symmetry.',
      vars: ['D2', 'D1', 'D0'],
      outputs: ['Ctr', 'DiagA', 'DiagB', 'Sides'],
      minVal: 1, maxVal: 6,
      evalFn: function (v) {
        var num = (v.D2 << 2) | (v.D1 << 1) | v.D0;
        if (num < 1 || num > 6) return { Ctr: 0, DiagA: 0, DiagB: 0, Sides: 0 };
        return {
          Ctr: v.D0 ? 1 : 0,
          DiagA: (v.D2 || v.D1) ? 1 : 0,
          DiagB: v.D2 ? 1 : 0,
          Sides: (v.D2 && v.D1 && !v.D0) ? 1 : 0
        };
      },
      equations: ['Center = D0', 'TL & BR = D2 + D1', 'TR & BL = D2', 'ML & MR = D2 · D1 · D0\''],
      sampleExpr: 'D2 + D1'
    },
    thermo: {
      title: 'Thermometer Code Bar Display (0–7)',
      desc: 'Lights outputs T1..Tk whenever the 3-bit binary level >= k (monotone stepped LED gauge).',
      vars: ['B2', 'B1', 'B0'],
      outputs: ['T7', 'T6', 'T5', 'T4', 'T3', 'T2', 'T1'],
      evalFn: function (v) {
        var val = (v.B2 << 2) | (v.B1 << 1) | v.B0;
        return {
          T1: val >= 1 ? 1 : 0, T2: val >= 2 ? 1 : 0, T3: val >= 3 ? 1 : 0,
          T4: val >= 4 ? 1 : 0, T5: val >= 5 ? 1 : 0, T6: val >= 6 ? 1 : 0, T7: val >= 7 ? 1 : 0
        };
      },
      equations: [
        'T1 = B2 + B1 + B0', 'T2 = B2 + B1', 'T3 = B2 + (B1 · B0)', 'T4 = B2',
        'T5 = B2 · (B1 + B0)', 'T6 = B2 · B1', 'T7 = B2 · B1 · B0'
      ],
      sampleExpr: 'B2 + (B1 * B0)'
    },
    lock: {
      title: '4-Bit Digital Combination Lock',
      desc: 'Unlocks ONLY when all 4 switches K3..K0 match the programmed passcode (minterm detector).',
      vars: ['K3', 'K2', 'K1', 'K0'],
      outputs: ['UNLOCK'],
      evalFn: function (v) {
        var ok = (v.K3 === comboState.lockCode[0] && v.K2 === comboState.lockCode[1] &&
                  v.K1 === comboState.lockCode[2] && v.K0 === comboState.lockCode[3]) ? 1 : 0;
        return { UNLOCK: ok };
      },
      equations: [],
      sampleExpr: ''
    }
  };

  function renderComboTab() {
    var mount = document.getElementById('comboLabMount');
    if (!mount) return;
    var app = COMBO_DEFS[comboState.app];
    var curIn = {};
    app.vars.forEach(function (vn) { curIn[vn] = comboState.inputs[vn] ? 1 : 0; });
    var curOut = app.evalFn(curIn);

    if (comboState.app === 'lock') {
      var parts = ['K3', 'K2', 'K1', 'K0'].map(function (k, i) {
        return comboState.lockCode[i] ? k : (k + '\'');
      });
      app.equations = ['UNLOCK = ' + parts.join(' · ') + '   (Target Code: ' + comboState.lockCode.join('') + ')'];
      app.sampleExpr = parts.join(' * ');
    }

    var html = '<div class="lab-card">';
    html += '<div class="lab-subbar"><div class="lab-chip-group">';
    [
      ['mux', '2:1 MUX'], ['adder', 'Full Adder'], ['seven_seg', '7-Segment LED'],
      ['dice', 'Electronic Dice'], ['thermo', 'Thermometer Code'], ['lock', 'Combination Lock']
    ].forEach(function (item) {
      html += '<button type="button" class="lab-chip ' + (comboState.app === item[0] ? 'is-active' : '') + '" data-combo-app="' + item[0] + '">' + item[1] + '</button>';
    });
    html += '</div></div>';

    html += '<div class="lab-split">';
    // Left Column: Interactive Visual Display / Schematic + Switches
    html += '<div>';
    html += '<h3 style="color:var(--text-heading);margin-bottom:0.25rem;">' + app.title + '</h3>';
    html += '<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:0.85rem;">' + app.desc + '</p>';

    // App-specific hardware widget + IEEE schematic
    if (comboState.app === 'mux' || comboState.app === 'adder' || comboState.app === 'lock') {
      html += '<div class="lab-schematic-box"><svg id="comboSvg" class="lab-svg" viewBox="0 0 600 230"></svg></div>';
    }
    if (comboState.app === 'seven_seg') {
      var bcdVal = (curIn.D3 << 3) | (curIn.D2 << 2) | (curIn.D1 << 1) | curIn.D0;
      html += '<div class="lab-display-stage"><svg id="sevenSegSvg" width="120" height="175" viewBox="0 0 120 175"></svg>';
      html += '<div style="margin-top:0.5rem;font-size:0.82rem;font-weight:700;font-family:JetBrains Mono,monospace;">BCD = ' + bcdVal + (bcdVal > 9 ? ' (Blank / Unused)' : '') + '</div></div>';
    } else if (comboState.app === 'dice') {
      var diceVal = (curIn.D2 << 2) | (curIn.D1 << 1) | curIn.D0;
      var tl = curOut.DiagA || curOut.DiagB; // Note DiagB=D2 is subset of DiagA=D2+D1
      var pips = [
        curOut.DiagA, 0, curOut.DiagB,
        curOut.Sides, curOut.Ctr, curOut.Sides,
        curOut.DiagB, 0, curOut.DiagA
      ];
      html += '<div class="lab-display-stage"><div class="lab-dice-face">';
      pips.forEach(function (lit, idx) {
        var visible = [0,2,3,4,5,6,8].indexOf(idx) !== -1;
        html += visible ? ('<div class="lab-dice-pip ' + (lit ? 'is-lit' : '') + '"></div>') : '<div></div>';
      });
      html += '</div><div style="margin-top:0.6rem;font-size:0.82rem;font-weight:700;font-family:JetBrains Mono,monospace;">Roll Value: ' + (diceVal >= 1 && diceVal <= 6 ? diceVal : 'Invalid (1–6)') + '</div></div>';
    } else if (comboState.app === 'thermo') {
      var tVal = (curIn.B2 << 2) | (curIn.B1 << 1) | curIn.B0;
      html += '<div class="lab-display-stage"><div class="lab-thermo-bar">';
      for (var t = 1; t <= 7; t++) {
        var tKey = 'T' + t;
        html += '<div class="lab-thermo-seg ' + (curOut[tKey] ? 'is-lit' : '') + '">' + tKey + '</div>';
      }
      html += '</div><div style="margin-top:0.55rem;font-size:0.82rem;font-weight:700;font-family:JetBrains Mono,monospace;">Level = ' + tVal + ' / 7</div></div>';
    } else if (comboState.app === 'lock') {
      html += '<div class="lab-display-stage" style="flex-direction:row;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">';
      html += '<div class="lab-lock-badge ' + (curOut.UNLOCK ? 'is-unlocked' : '') + '">' + (curOut.UNLOCK ? '&#128275; UNLOCKED (1)' : '&#128274; LOCKED (0)') + '</div>';
      html += '<button type="button" class="lab-btn-sm" id="btnRandomLock">Randomize Passcode (' + comboState.lockCode.join('') + ')</button>';
      html += '</div>';
    }

    // Switches bar
    html += '<div class="lab-switch-bar"><span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Inputs:</span>';
    app.vars.forEach(function (vn) {
      var bit = curIn[vn];
      html += '<button type="button" class="lab-switch-btn ' + (bit ? 'is-on' : '') + '" data-combo-inp="' + vn + '"><span>' + vn + '</span><span class="lab-switch-bit">' + bit + '</span></button>';
    });
    html += '</div>';

    // Derived Boolean Equations + Interactive Check Drill
    if (comboState.app === 'seven_seg') {
      html += '<div style="margin-top:0.85rem;"><div class="lab-chip-group" style="margin-bottom:0.45rem;">';
      ['a','b','c','d','e','f','g'].forEach(function (seg) {
        html += '<button type="button" class="lab-chip ' + (comboState.segFocus === seg ? 'is-active' : '') + '" data-seg-focus="' + seg + '">Seg ' + seg + '</button>';
      });
      html += '</div><div class="lab-formula">Seg ' + comboState.segFocus + ' = ' + SEVEN_SEG_EQS[comboState.segFocus] + '</div></div>';
    } else {
      html += '<div class="lab-formula" style="margin-top:0.85rem;">' + app.equations.join('<br>') + '</div>';
    }

    // Expression Checker Drill (excluding partial BCD invalid rows cleanly)
    var checkTarget = comboState.app === 'seven_seg' ? ('Seg ' + comboState.segFocus) : app.outputs[0];
    html += '<div class="lab-drill-box">';
    html += '<strong style="font-size:0.82rem;color:var(--text-heading);">Derive &amp; Check Boolean Expression for ' + checkTarget + ':</strong>';
    html += '<div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.15rem;">Syntax: <code>!A</code> or <code>A\'</code> (NOT), <code>*</code> / <code>AB</code> (AND), <code>+</code> (OR), <code>^</code> (XOR)</div>';
    html += '<div class="lab-drill-row">';
    html += '<input type="text" id="comboExprInput" class="form-input" style="flex:1;padding:0.45rem 0.7rem;font-family:JetBrains Mono,monospace;font-size:0.84rem;" placeholder="e.g. ' + (app.sampleExpr || 'A * B') + '" value="' + (comboState.exprText || '').replace(/"/g, '&quot;') + '">';
    html += '<button type="button" class="lab-btn-sm primary" id="btnCheckComboExpr">Test Truth Table</button>';
    html += '</div>';
    if (comboState.exprResult) {
      html += '<div class="lab-status-banner ' + (comboState.exprResult.ok ? 'is-pass' : '') + '" style="margin-top:0.55rem;padding:0.45rem 0.75rem;font-size:0.8rem;">' + comboState.exprResult.msg + '</div>';
    }
    html += '</div></div>';

    // Right Column: Live Truth Table
    html += '<div>';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">';
    html += '<strong style="font-size:0.86rem;color:var(--text-heading);">Truth Table (Click any row)</strong>';
    if (comboState.app === 'adder') {
      var aVal = curIn.A + curIn.B + curIn.Cin;
      html += '<span style="font-size:0.78rem;font-weight:700;font-family:JetBrains Mono,monospace;color:var(--accent);">' + curIn.A + ' + ' + curIn.B + ' + ' + curIn.Cin + ' = ' + aVal + '</span>';
    }
    html += '</div>';
    html += '<div class="lab-tt-wrap"><table class="lab-tt"><thead><tr>';
    app.vars.forEach(function (vn) { html += '<th>' + vn + '</th>'; });
    app.outputs.forEach(function (on) { html += '<th class="lab-out-col">' + on + '</th>'; });
    html += '</tr></thead><tbody>';

    var totalRows = 1 << app.vars.length;
    var minV = app.minVal || 0;
    var maxV = app.maxVal !== undefined ? app.maxVal : (totalRows - 1);
    for (var r = minV; r <= maxV; r++) {
      var rIn = {};
      var isCurrent = true;
      app.vars.forEach(function (vn, bi) {
        var b = (r >> (app.vars.length - 1 - bi)) & 1;
        rIn[vn] = b;
        if (curIn[vn] !== b) isCurrent = false;
      });
      var rOut = app.evalFn(rIn);
      html += '<tr class="' + (isCurrent ? 'is-cur-row' : '') + '" data-tt-row="' + r + '">';
      app.vars.forEach(function (vn) { html += '<td>' + rIn[vn] + '</td>'; });
      app.outputs.forEach(function (on) {
        var ov = rOut[on];
        html += '<td class="lab-out-col ' + (ov ? 'lab-bit-hi' : '') + '">' + ov + '</td>';
      });
      html += '</tr>';
    }
    html += '</tbody></table></div></div></div></div>';

    mount.innerHTML = html;

    if (comboState.app === 'mux') drawMuxSvg(curIn, curOut);
    else if (comboState.app === 'adder') drawAdderSvg(curIn, curOut);
    else if (comboState.app === 'lock') drawLockSvg(curIn, curOut);
    else if (comboState.app === 'seven_seg') drawSevenSegSvg(curOut);

    // Events
    mount.querySelectorAll('[data-combo-app]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        comboState.app = btn.getAttribute('data-combo-app');
        comboState.exprText = '';
        comboState.exprResult = null;
        if (comboState.app === 'dice') {
          var dv = (comboState.inputs.D2 << 2) | (comboState.inputs.D1 << 1) | comboState.inputs.D0;
          if (dv < 1 || dv > 6) { comboState.inputs.D2 = 1; comboState.inputs.D1 = 0; comboState.inputs.D0 = 1; }
        }
        renderComboTab();
      });
    });
    mount.querySelectorAll('[data-combo-inp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vn = btn.getAttribute('data-combo-inp');
        comboState.inputs[vn] = comboState.inputs[vn] ? 0 : 1;
        renderComboTab();
      });
    });
    mount.querySelectorAll('[data-tt-row]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        var rowVal = parseInt(tr.getAttribute('data-tt-row'), 10);
        app.vars.forEach(function (vn, bi) {
          comboState.inputs[vn] = (rowVal >> (app.vars.length - 1 - bi)) & 1;
        });
        renderComboTab();
      });
    });
    mount.querySelectorAll('[data-seg-focus]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        comboState.segFocus = btn.getAttribute('data-seg-focus');
        comboState.exprResult = null;
        renderComboTab();
      });
    });
    var rndLock = document.getElementById('btnRandomLock');
    if (rndLock) {
      rndLock.addEventListener('click', function () {
        comboState.lockCode = [0,1,2,3].map(function () { return Math.random() > 0.5 ? 1 : 0; });
        comboState.exprResult = null;
        renderComboTab();
      });
    }
    var exprInput = document.getElementById('comboExprInput');
    if (exprInput) {
      exprInput.addEventListener('input', function () { comboState.exprText = exprInput.value; });
    }
    var checkBtn = document.getElementById('btnCheckComboExpr');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        var txt = (exprInput ? exprInput.value : comboState.exprText).trim();
        comboState.exprText = txt;
        var targetKey = comboState.app === 'seven_seg' ? comboState.segFocus : app.outputs[0];
        var minC = app.minVal || 0;
        var maxC = app.maxVal !== undefined ? app.maxVal : ((1 << app.vars.length) - 1);
        var passed = 0;
        var total = maxC - minC + 1;
        var failRowDesc = '';
        try {
          for (var r = minC; r <= maxC; r++) {
            var rv = {};
            app.vars.forEach(function (vn, bi) { rv[vn] = (r >> (app.vars.length - 1 - bi)) & 1; });
            var expected = app.evalFn(rv)[targetKey];
            var actual = evaluateBooleanExpr(txt, rv);
            if (actual === expected) passed++;
            else if (!failRowDesc) {
              failRowDesc = app.vars.map(function (vn) { return vn + '=' + rv[vn]; }).join(', ') +
                ' → got ' + actual + ', expected ' + expected;
            }
          }
          comboState.exprResult = (passed === total)
            ? { ok: true, msg: '✅ Exact Match! ' + passed + '/' + total + ' valid truth table rows verified.' }
            : { ok: false, msg: passed + '/' + total + ' rows matched. Mismatch at ' + failRowDesc };
        } catch (err) {
          comboState.exprResult = { ok: false, msg: 'Parse Error: ' + err.message };
        }
        renderComboTab();
      });
    }
  }

  function drawMuxSvg(v, out) {
    var svg = document.getElementById('comboSvg');
    if (!svg) return;
    svg.innerHTML = '';
    var sNot = v.S ? 0 : 1;
    var topAnd = (sNot && v.A) ? 1 : 0;
    var botAnd = (v.S && v.B) ? 1 : 0;
    drawWire(svg, [[65, 44], [120, 44], [120, 149], [294, 149]], v.S); // S -> bottom AND top pin
    drawWire(svg, [[120, 44], [120, 60], [154, 60]], v.S); // S -> NOT
    drawWire(svg, [[206, 60], [294, 60], [294, 62]], sNot); // S' -> top AND
    drawWire(svg, [[65, 84], [294, 84]], v.A); // A -> top AND bottom pin
    drawWire(svg, [[65, 171], [294, 171]], v.B); // B -> bottom AND bottom pin
    drawWire(svg, [[346, 73], [400, 73], [400, 104], [444, 104]], topAnd);
    drawWire(svg, [[346, 160], [400, 160], [400, 126], [444, 126]], botAnd);
    drawWire(svg, [[496, 115], [548, 115]], out.Y);
    drawGateSymbol(svg, 'NOT', 180, 60, sNot);
    drawGateSymbol(svg, 'AND', 320, 73, topAnd);
    drawGateSymbol(svg, 'AND', 320, 160, botAnd);
    drawGateSymbol(svg, 'OR', 470, 115, out.Y);
    drawPinBadge(svg, 46, 44, 'S', v.S);
    drawPinBadge(svg, 46, 84, 'A', v.A);
    drawPinBadge(svg, 46, 171, 'B', v.B);
    drawPinBadge(svg, 560, 115, 'Y', out.Y);
  }

  function drawAdderSvg(v, out) {
    var svg = document.getElementById('comboSvg');
    if (!svg) return;
    svg.innerHTML = '';
    var axorb = v.A ^ v.B;
    var aandb = v.A & v.B;
    var cinaxorb = v.Cin & axorb;
    drawWire(svg, [[65, 46], [116, 46], [116, 64], [162, 64]], v.A);
    drawWire(svg, [[65, 92], [136, 92], [136, 86], [162, 86]], v.B);
    drawWire(svg, [[116, 64], [116, 175], [274, 175]], v.A);
    drawWire(svg, [[136, 92], [136, 197], [274, 197]], v.B);
    drawWire(svg, [[214, 75], [256, 75], [256, 45], [354, 45]], axorb);
    drawWire(svg, [[256, 75], [256, 111], [274, 111]], axorb);
    drawWire(svg, [[65, 148], [236, 148], [236, 133], [274, 133]], v.Cin);
    drawWire(svg, [[236, 133], [236, 67], [354, 67]], v.Cin);
    drawWire(svg, [[326, 122], [412, 122], [412, 143], [444, 143]], cinaxorb);
    drawWire(svg, [[326, 186], [412, 186], [412, 165], [444, 165]], aandb);
    drawWire(svg, [[406, 56], [542, 56]], out.Sum);
    drawWire(svg, [[496, 154], [542, 154]], out.Cout);
    drawGateSymbol(svg, 'XOR', 188, 75, axorb);
    drawGateSymbol(svg, 'XOR', 380, 56, out.Sum);
    drawGateSymbol(svg, 'AND', 300, 122, cinaxorb);
    drawGateSymbol(svg, 'AND', 300, 186, aandb);
    drawGateSymbol(svg, 'OR', 470, 154, out.Cout);
    drawPinBadge(svg, 45, 46, 'A', v.A);
    drawPinBadge(svg, 45, 92, 'B', v.B);
    drawPinBadge(svg, 45, 148, 'C', v.Cin);
    drawPinBadge(svg, 560, 56, 'S', out.Sum);
    drawPinBadge(svg, 560, 154, 'Co', out.Cout);
  }

  function drawLockSvg(v, out) {
    var svg = document.getElementById('comboSvg');
    if (!svg) return;
    svg.innerHTML = '';
    var ys = [46, 94, 142, 190];
    ['K3', 'K2', 'K1', 'K0'].forEach(function (k, idx) {
      var y = ys[idx];
      var expected = comboState.lockCode[idx];
      var sig = v[k];
      if (expected === 0) {
        drawWire(svg, [[66, y], [190, y]], sig);
        var inv = sig ? 0 : 1;
        drawWire(svg, [[236, y], [340, y], [340, 100 + idx * 12], [380, 100 + idx * 12]], inv);
        drawGateSymbol(svg, 'NOT', 210, y, inv);
      } else {
        drawWire(svg, [[66, y], [340, y], [340, 100 + idx * 12], [380, 100 + idx * 12]], sig);
      }
      drawPinBadge(svg, 48, y, k, sig);
    });
    drawWire(svg, [[432, 118], [526, 118]], out.UNLOCK);
    drawGateSymbol(svg, 'AND', 406, 118, out.UNLOCK, '4-IN');
    drawPinBadge(svg, 545, 118, 'OK', out.UNLOCK);
  }

  function drawSevenSegSvg(out) {
    var svg = document.getElementById('sevenSegSvg');
    if (!svg) return;
    svg.innerHTML = '';
    var c = themeColors();
    svg.appendChild(elSvg('rect', { x: 4, y: 4, width: 112, height: 167, rx: 12, fill: '#0f172a', stroke: '#334155', 'stroke-width': '2' }));
    var segCoords = {
      a: [26, 16, 68, 12], b: [92, 28, 12, 56], c: [92, 92, 12, 56],
      d: [26, 148, 68, 12], e: [16, 92, 12, 56], f: [16, 28, 12, 56], g: [26, 82, 68, 12]
    };
    Object.keys(segCoords).forEach(function (k) {
      var s = segCoords[k];
      var lit = !!out[k];
      var r = elSvg('rect', {
        x: s[0], y: s[1], width: s[2], height: s[3], rx: 5,
        fill: lit ? '#22c55e' : '#1e293b',
        stroke: comboState.segFocus === k ? c.accent : 'none',
        'stroke-width': comboState.segFocus === k ? '2.5' : '0',
        style: 'cursor:pointer;'
      });
      r.addEventListener('click', function () {
        comboState.segFocus = k;
        renderComboTab();
      });
      svg.appendChild(r);
    });
  }

  // ===========================================================================
  // TAB 3: Sequential Logic Preview — Clock Signals, D Flip-Flops & Counters
  // ===========================================================================
  var seqState = {
    mode: 'dff', // 'dff', 'bin3', 'decade', 'traffic', 'johnson'
    dInput: 1,
    emergOverride: false,
    q: [0, 0, 0, 0], // Q0..Q3
    autoRun: false,
    timer: null,
    clkCycle: 0,
    history: [{ cycle: 0, d: 1, q: [0, 0, 0, 0] }]
  };

  function getSeqNextBits() {
    var q0 = seqState.q[0], q1 = seqState.q[1], q2 = seqState.q[2], q3 = seqState.q[3];
    if (seqState.mode === 'dff') return [seqState.dInput, 0, 0, 0];
    if (seqState.mode === 'bin3') {
      return [q0 ^ 1, q1 ^ q0, q2 ^ (q1 & q0), 0];
    }
    if (seqState.mode === 'traffic') {
      // 2-Bit Mod-4 Counter driving Intersection Traffic Lights:
      // D0 = Q0', D1 = Q1 ^ Q0 (frozen if emergency override holds Q)
      if (seqState.emergOverride) return [q0, q1, 0, 0];
      return [q0 ^ 1, q1 ^ q0, 0, 0];
    }
    if (seqState.mode === 'johnson') {
      // 4-Bit Twisted-Ring (Johnson) Counter: D3 = Q0', D2 = Q3, D1 = Q2, D0 = Q1
      return [q1, q2, q3, q0 ? 0 : 1];
    }
    // Synchronous 4-bit Decade (BCD 0->9) Counter using D Flip-Flops:
    // D0 = Q0'
    // D1 = (Q1 ^ Q0) * Q3'
    // D2 = Q2 ^ (Q1 * Q0)
    // D3 = (Q3 * Q0') + (Q2 * Q1 * Q0)
    return [
      q0 ^ 1,
      (q1 ^ q0) & (q3 ? 0 : 1),
      q2 ^ (q1 & q0),
      ((q3 & (q0 ? 0 : 1)) | (q2 & q1 & q0)) ? 1 : 0
    ];
  }

  function stepSeqClock() {
    var nextQ = getSeqNextBits();
    seqState.q = nextQ;
    seqState.clkCycle++;
    if (seqState.history.length >= 16) seqState.history.shift();
    seqState.history.push({ cycle: seqState.clkCycle, d: seqState.dInput, q: seqState.q.slice() });
    renderSeqTab();
  }

  function resetSeqLab() {
    stopSeqAuto();
    seqState.q = [0, 0, 0, 0];
    seqState.emergOverride = false;
    seqState.clkCycle = 0;
    seqState.history = [{ cycle: 0, d: seqState.dInput, q: [0, 0, 0, 0] }];
    renderSeqTab();
  }

  function stopSeqAuto() {
    seqState.autoRun = false;
    if (seqState.timer) {
      clearInterval(seqState.timer);
      seqState.timer = null;
    }
  }

  function drawClockWire(parent, points) {
    var c = themeColors();
    var d = 'M ' + points[0][0] + ' ' + points[0][1];
    for (var i = 1; i < points.length; i++) {
      d += ' L ' + points[i][0] + ' ' + points[i][1];
    }
    parent.appendChild(elSvg('path', {
      d: d, fill: 'none', stroke: c.accent, 'stroke-width': '2',
      'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }));
  }

  function drawJunctionDot(parent, x, y, bitVal, isClock) {
    var c = themeColors();
    parent.appendChild(elSvg('circle', {
      cx: x, cy: y, r: 3.2,
      fill: isClock ? c.accent : (bitVal ? c.hi : c.gateStroke)
    }));
  }

  function drawMiniGate(parent, type, cx, cy, outVal) {
    var wrap = elSvg('g', {
      transform: 'translate(' + cx + ',' + cy + ') scale(0.72) translate(' + (-cx) + ',' + (-cy) + ')'
    });
    drawGateSymbol(wrap, type, cx, cy, outVal, '', false);
    parent.appendChild(wrap);
  }

  function drawDffBox(parent, x, y, label, dVal, qVal) {
    var c = themeColors();
    var g = elSvg('g', { transform: 'translate(' + x + ',' + y + ')' });
    g.appendChild(elSvg('rect', {
      x: 0, y: 0, width: 76, height: 86, rx: 8,
      fill: c.gateFill, stroke: qVal ? c.hi : c.gateStroke, 'stroke-width': '2.2'
    }));
    g.appendChild(elSvg('text', { x: 38, y: 18, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '800', fill: c.accent }, label));
    g.appendChild(elSvg('text', { x: 10, y: 36, 'font-size': '11px', 'font-weight': '700', 'font-family': 'JetBrains Mono,monospace', fill: dVal ? c.hi : c.text }, 'D=' + dVal));
    g.appendChild(elSvg('text', { x: 66, y: 36, 'text-anchor': 'end', 'font-size': '11px', 'font-weight': '800', 'font-family': 'JetBrains Mono,monospace', fill: qVal ? c.hi : c.text }, 'Q=' + qVal));
    g.appendChild(elSvg('text', { x: 66, y: 68, 'text-anchor': 'end', 'font-size': '10px', 'font-weight': '700', 'font-family': 'JetBrains Mono,monospace', fill: !qVal ? c.hi : c.muted }, 'Q\'=' + (qVal ? 0 : 1)));
    // Conventional rising-edge clock triangle
    g.appendChild(elSvg('path', { d: 'M 0 58 L 12 65 L 0 72 Z', fill: 'none', stroke: c.accent, 'stroke-width': '1.8' }));
    g.appendChild(elSvg('text', { x: 16, y: 69, 'font-size': '9px', 'font-weight': '700', fill: c.muted }, 'CLK'));
    parent.appendChild(g);
  }

  function renderSeqTab() {
    var mount = document.getElementById('seqLabMount');
    if (!mount) return;
    var nextQ = getSeqNextBits();
    var countBits = seqState.mode === 'dff' ? 1 : (seqState.mode === 'traffic' ? 2 : (seqState.mode === 'bin3' ? 3 : 4));
    var decVal = 0;
    for (var i = 0; i < countBits; i++) decVal += (seqState.q[i] << i);
    var JOHNSON_STATES = ['0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001'];

    var html = '<div class="lab-card">';
    html += '<div class="lab-subbar">';
    html += '<div class="lab-chip-group">';
    [
      ['dff', '1. Single D Flip-Flop'],
      ['bin3', '2. 3-Bit Binary (0–7)'],
      ['decade', '3. Decade Counter (0–9)'],
      ['traffic', '4. Traffic Light FSM'],
      ['johnson', '5. Johnson LED Chaser']
    ].forEach(function (item) {
      html += '<button type="button" class="lab-chip ' + (seqState.mode === item[0] ? 'is-active' : '') + '" data-seq-mode="' + item[0] + '">' + item[1] + '</button>';
    });
    html += '</div>';
    html += '<div class="lab-chip-group">';
    html += '<button type="button" class="lab-btn-sm primary" id="btnSeqStep">&#9197; Pulse CLK &uarr;</button>';
    html += '<button type="button" class="lab-btn-sm" id="btnSeqAuto">' + (seqState.autoRun ? '&#9208; Pause Clock' : '&#9654; Auto Clock (1 Hz)') + '</button>';
    html += '<button type="button" class="lab-btn-sm" id="btnSeqReset">Reset (Q=0)</button>';
    html += '</div></div>';

    html += '<div class="lab-split">';
    html += '<div>';
    html += '<div class="lab-schematic-box"><svg id="seqSvg" class="lab-svg" viewBox="0 0 600 200"></svg></div>';
    if (seqState.mode === 'dff') {
      html += '<div class="lab-switch-bar"><span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Set D before Rising Edge (&uarr;CLK):</span>';
      html += '<button type="button" class="lab-switch-btn ' + (seqState.dInput ? 'is-on' : '') + '" id="btnToggleD"><span>D Input</span><span class="lab-switch-bit">' + seqState.dInput + '</span></button>';
      html += '</div>';
      html += '<div class="lab-formula" style="margin-top:0.85rem;">Characteristic Equation: Q_next = D (sampled only on positive clock edge &uarr;)</div>';
    } else if (seqState.mode === 'bin3') {
      html += '<div class="lab-formula" style="margin-top:0.85rem;">D0 = Q0\' &nbsp;|&nbsp; D1 = Q1 ⊕ Q0 &nbsp;|&nbsp; D2 = Q2 ⊕ (Q1 · Q0)</div>';
    } else if (seqState.mode === 'traffic') {
      html += '<div class="lab-switch-bar"><span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Intersection Override:</span>';
      html += '<button type="button" class="lab-switch-btn ' + (seqState.emergOverride ? 'is-on' : '') + '" id="btnToggleEmerg"><span>All-Red Hold (E)</span><span class="lab-switch-bit">' + (seqState.emergOverride ? 1 : 0) + '</span></button>';
      html += '</div>';
      html += '<div class="lab-formula" style="margin-top:0.85rem;">Counter: D0 = Q0\', D1 = Q1 ⊕ Q0 &nbsp;|&nbsp; Decoders: NS_G = Q1\'·Q0\'·E\', NS_Y = Q1\'·Q0·E\', EW_G = Q1·Q0\'·E\', EW_Y = Q1·Q0·E\'</div>';
    } else if (seqState.mode === 'johnson') {
      html += '<div class="lab-formula" style="margin-top:0.85rem;">Twisted Ring Shift: D3 = Q0\' (Feedback) &nbsp;|&nbsp; D2 = Q3 &nbsp;|&nbsp; D1 = Q2 &nbsp;|&nbsp; D0 = Q1 &nbsp;(8 Glitch-Free States)</div>';
    } else {
      html += '<div class="lab-formula" style="margin-top:0.85rem;">D0 = Q0\' &nbsp;|&nbsp; D1 = (Q1 ⊕ Q0)·Q3\' &nbsp;|&nbsp; D2 = Q2 ⊕ (Q1·Q0) &nbsp;|&nbsp; D3 = Q3·Q0\' + Q2·Q1·Q0</div>';
    }
    html += '<div class="lab-wave-box"><canvas id="seqWaveCanvas" class="lab-wave-canvas"></canvas></div>';
    html += '</div>';

    // Right Column: Live Readout & State Transition Table
    html += '<div>';
    html += '<div class="lab-display-stage" style="gap:0.65rem;">';
    if (seqState.mode === 'decade') {
      html += '<svg id="seqSevenSeg" width="96" height="140" viewBox="0 0 120 175"></svg>';
    } else if (seqState.mode === 'traffic') {
      html += '<svg id="seqTrafficSvg" width="240" height="122" viewBox="0 0 260 132"></svg>';
    } else if (seqState.mode === 'johnson') {
      html += '<div class="lab-ring-leds">';
      for (var lIdx = 3; lIdx >= 0; lIdx--) {
        html += '<div class="lab-ring-led"><div class="lab-ring-dot ' + (seqState.q[lIdx] ? 'is-lit' : '') + '"></div><span class="lab-ring-lbl">Q' + lIdx + '</span></div>';
      }
      html += '</div>';
    }
    var curBitsStr = seqState.q.slice(0, countBits).reverse().join('');
    var jStepIdx = JOHNSON_STATES.indexOf(curBitsStr);
    if (seqState.mode === 'traffic') {
      var stNames = ['S0: NS Green / EW Red', 'S1: NS Yellow / EW Red', 'S2: NS Red / EW Green', 'S3: NS Red / EW Yellow'];
      html += '<div style="font-family:JetBrains Mono,monospace;font-size:0.92rem;font-weight:800;color:var(--text-heading);">' + (seqState.emergOverride ? 'EMERGENCY: ALL RED (HOLD)' : stNames[decVal]) + '</div>';
    } else if (seqState.mode === 'johnson') {
      html += '<div style="font-family:JetBrains Mono,monospace;font-size:0.92rem;font-weight:800;color:var(--text-heading);">Clock Edges: ' + seqState.clkCycle + ' &nbsp;|&nbsp; Step: ' + (jStepIdx >= 0 ? (jStepIdx + 1) + ' / 8' : curBitsStr) + '</div>';
    } else {
      html += '<div style="font-family:JetBrains Mono,monospace;font-size:0.95rem;font-weight:800;color:var(--text-heading);">Clock Edges: ' + seqState.clkCycle + ' &nbsp;|&nbsp; Value: ' + decVal + '</div>';
    }
    html += '<div style="font-family:JetBrains Mono,monospace;font-size:0.82rem;color:var(--accent);">';
    if (seqState.mode === 'dff') html += 'D = ' + seqState.dInput + ' → On &uarr;CLK, Q becomes ' + seqState.dInput;
    else {
      var nBits = nextQ.slice(0, countBits).reverse().join('');
      html += 'Present Q = ' + curBitsStr + ' → Next D = ' + nBits;
    }
    html += '</div></div>';

    if (seqState.mode === 'traffic') {
      var trRows = [
        ['00', '01', 'GREEN', 'RED'],
        ['01', '10', 'YELLOW', 'RED'],
        ['10', '11', 'RED', 'GREEN'],
        ['11', '00', 'RED', 'YELLOW']
      ];
      html += '<div class="lab-tt-wrap" style="max-height:270px;"><table class="lab-tt"><thead><tr><th>Q1Q0</th><th>Next D1D0</th><th>North-South</th><th class="lab-out-col">East-West</th></tr></thead><tbody>';
      trRows.forEach(function (rw, idx) {
        var isCur = idx === decVal;
        var nsTxt = seqState.emergOverride ? 'RED (Hold)' : rw[2];
        var ewTxt = seqState.emergOverride ? 'RED (Hold)' : rw[3];
        html += '<tr class="' + (isCur ? 'is-cur-row' : '') + '"><td>' + rw[0] + '</td><td>' + (seqState.emergOverride ? rw[0] : rw[1]) + '</td><td class="' + (nsTxt === 'GREEN' ? 'lab-bit-hi' : '') + '">' + nsTxt + '</td><td class="lab-out-col ' + (ewTxt === 'GREEN' ? 'lab-bit-hi' : '') + '">' + ewTxt + '</td></tr>';
      });
      html += '</tbody></table></div>';
    } else if (seqState.mode === 'johnson') {
      html += '<div class="lab-tt-wrap" style="max-height:270px;"><table class="lab-tt"><thead><tr><th>Step</th><th>Q3..Q0</th><th>Feedback Q0\'</th><th class="lab-out-col">Next D3..D0</th></tr></thead><tbody>';
      for (var js = 0; js < JOHNSON_STATES.length; js++) {
        var jCur = JOHNSON_STATES[js];
        var jNxt = JOHNSON_STATES[(js + 1) % JOHNSON_STATES.length];
        var q0Inv = jCur[3] === '0' ? '1' : '0';
        html += '<tr class="' + (jCur === curBitsStr ? 'is-cur-row' : '') + '"><td>' + (js + 1) + '</td><td>' + jCur + '</td><td>' + q0Inv + '</td><td class="lab-out-col lab-bit-hi">' + jNxt + '</td></tr>';
      }
      html += '</tbody></table></div>';
    } else if (seqState.mode !== 'dff') {
      var maxState = seqState.mode === 'bin3' ? 7 : 9;
      html += '<div class="lab-tt-wrap" style="max-height:270px;"><table class="lab-tt"><thead><tr><th>Present Q</th><th>Dec</th><th class="lab-out-col">Next D (→Q+)</th></tr></thead><tbody>';
      for (var st = 0; st <= maxState; st++) {
        var nxt = (st === maxState) ? 0 : st + 1;
        var pStr = st.toString(2).padStart(countBits, '0');
        var nStr = nxt.toString(2).padStart(countBits, '0');
        html += '<tr class="' + (st === decVal ? 'is-cur-row' : '') + '"><td>' + pStr + '</td><td>' + st + '</td><td class="lab-out-col lab-bit-hi">' + nStr + ' (' + nxt + ')</td></tr>';
      }
      html += '</tbody></table></div>';
    } else {
      html += '<div class="lab-tt-wrap"><table class="lab-tt"><thead><tr><th>CLK</th><th>D</th><th>Q (prev)</th><th class="lab-out-col">Q (next)</th></tr></thead><tbody>';
      html += '<tr><td>&uarr; Rise</td><td>0</td><td>0 / 1</td><td class="lab-out-col">0 (Reset)</td></tr>';
      html += '<tr><td>&uarr; Rise</td><td>1</td><td>0 / 1</td><td class="lab-out-col lab-bit-hi">1 (Set)</td></tr>';
      html += '<tr><td>Hold (0/1)</td><td>0 / 1</td><td>Q</td><td class="lab-out-col">Q (Hold)</td></tr>';
      html += '</tbody></table></div>';
    }
    html += '</div></div></div>';

    mount.innerHTML = html;

    // Draw SVGs & Waveform
    var svg = document.getElementById('seqSvg');
    if (svg) {
      svg.innerHTML = '';
      if (seqState.mode === 'dff') {
        svg.setAttribute('viewBox', '0 0 600 200');
        drawWire(svg, [[88, 82], [195, 82], [195, 88], [248, 88]], seqState.dInput);
        drawWire(svg, [[324, 88], [500, 88]], seqState.q[0]);
        drawClockWire(svg, [[92, 124], [195, 124], [195, 121], [248, 121]]);
        drawDffBox(svg, 248, 56, 'D-FF', seqState.dInput, seqState.q[0]);
        drawPinBadge(svg, 68, 82, 'D', seqState.dInput);
        drawPinBadge(svg, 68, 124, 'CLK ↑', 'clk');
        drawPinBadge(svg, 520, 88, 'Q', seqState.q[0]);
      } else if (seqState.mode === 'johnson') {
        svg.setAttribute('viewBox', '0 0 620 205');
        var jGap = 132;
        var jStart = 58;
        drawClockWire(svg, [[52, 170], [jStart + 3 * jGap - 16, 170]]); // Shared CLK bus
        // Inverted Q0' -> D3 feedback along top
        var q0Bar = seqState.q[0] ? 0 : 1;
        drawWire(svg, [[jStart + 3 * jGap + 76, 118], [604, 118], [604, 24], [32, 24], [32, 86], [jStart, 86]], q0Bar);
        svg.appendChild(elSvg('text', {
          x: 310, y: 15, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '700',
          'font-family': 'JetBrains Mono, monospace', fill: q0Bar ? themeColors().hi : themeColors().muted
        }, 'Twisted Feedback: Q0\' → D3 (Inverts Every Half Cycle)'));
        for (var jIdx = 0; jIdx < 4; jIdx++) {
          var bIdx = 3 - jIdx; // Q3 on left .. Q0 on right
          var jbx = jStart + jIdx * jGap;
          if (jIdx < 3) {
            drawWire(svg, [[jbx + 76, 86], [jbx + jGap, 86]], seqState.q[bIdx]);
          } else {
            drawWire(svg, [[jbx + 76, 86], [548, 86]], seqState.q[bIdx]);
          }
          drawClockWire(svg, [[jbx - 16, 170], [jbx - 16, 119], [jbx, 119]]);
          if (jIdx > 0 && jIdx < 3) drawJunctionDot(svg, jbx - 16, 170, 1, true);
          drawDffBox(svg, jbx, 54, 'FF' + bIdx, nextQ[bIdx], seqState.q[bIdx]);
        }
        drawPinBadge(svg, 34, 170, 'CLK ↑', 'clk');
        drawPinBadge(svg, 566, 86, 'Q0', seqState.q[0]);
      } else if (seqState.mode === 'bin3') {
        svg.setAttribute('viewBox', '0 0 680 255');
        var bq0 = seqState.q[0], bq1 = seqState.q[1], bq2 = seqState.q[2];
        var bq0Bar = bq0 ? 0 : 1;
        var bq1And0 = bq1 & bq0;
        var bBy = 54;
        var bx2 = 165, bx1 = 345, bx0 = 525;

        // Clock distribution (accent blue)
        drawClockWire(svg, [[56, 154], [bx0 - 16, 154]]);
        [bx2, bx1, bx0].forEach(function (bx, k) {
          drawClockWire(svg, [[bx - 16, 154], [bx - 16, 119], [bx, 119]]);
          if (k > 0 && k < 2) drawJunctionDot(svg, bx - 16, 154, 1, true);
        });

        // FF0: D0 = Q0'
        drawWire(svg, [[bx0 + 76, 118], [638, 118], [638, 170], [484, 170], [484, 86], [bx0, 86]], bq0Bar);
        // Q0 output + bottom bus y=220 -> XOR1 & AND1
        drawWire(svg, [[bx0 + 76, 86], [618, 86], [618, 22]], bq0);
        drawWire(svg, [[618, 86], [618, 220], [201, 220]], bq0);
        drawJunctionDot(svg, 618, 86, bq0, false);
        drawWire(svg, [[268, 220], [268, 94], [282, 94]], bq0);
        drawJunctionDot(svg, 268, 220, bq0, false);

        // Q1 output + bottom bus y=204 -> XOR1 & AND1
        drawWire(svg, [[bx1 + 76, 86], [438, 86], [438, 22]], bq1);
        drawWire(svg, [[438, 86], [438, 204], [201, 204]], bq1);
        drawJunctionDot(svg, 438, 86, bq1, false);
        drawWire(svg, [[278, 204], [278, 78], [282, 78]], bq1);
        drawJunctionDot(svg, 278, 204, bq1, false);

        // Q2 output + bus y=186 -> XOR2
        drawWire(svg, [[bx2 + 76, 86], [258, 86], [258, 22]], bq2);
        drawWire(svg, [[258, 86], [258, 186], [74, 186], [74, 78], [97, 78]], bq2);
        drawJunctionDot(svg, 258, 86, bq2, false);

        // AND1(Q1*Q0) -> XOR2
        drawWire(svg, [[239, 212], [252, 212], [252, 236], [84, 236], [84, 94], [97, 94]], bq1And0);
        // XOR2 -> FF2.D, XOR1 -> FF1.D
        drawWire(svg, [[135, 86], [bx2, 86]], nextQ[2]);
        drawWire(svg, [[319, 86], [bx1, 86]], nextQ[1]);

        drawMiniGate(svg, 'XOR', 116, 86, nextQ[2]);
        drawMiniGate(svg, 'XOR', 300, 86, nextQ[1]);
        drawMiniGate(svg, 'AND', 220, 212, bq1And0);
        drawDffBox(svg, bx2, bBy, 'FF2', nextQ[2], bq2);
        drawDffBox(svg, bx1, bBy, 'FF1', nextQ[1], bq1);
        drawDffBox(svg, bx0, bBy, 'FF0', nextQ[0], bq0);
        drawPinBadge(svg, 34, 154, 'CLK ↑', 'clk');
        drawPinBadge(svg, 258, 20, 'Q2', bq2);
        drawPinBadge(svg, 438, 20, 'Q1', bq1);
        drawPinBadge(svg, 618, 20, 'Q0', bq0);
      } else if (seqState.mode === 'traffic') {
        svg.setAttribute('viewBox', '0 0 650 232');
        var tq0 = seqState.q[0], tq1 = seqState.q[1];
        var tq0Bar = tq0 ? 0 : 1;
        var txorVal = tq1 ^ tq0;
        var tBy = 54, tx1 = 165, tx0 = 385;

        drawClockWire(svg, [[56, 152], [tx0 - 16, 152]]);
        [tx1, tx0].forEach(function (bx, k) {
          drawClockWire(svg, [[bx - 16, 152], [bx - 16, 119], [bx, 119]]);
          if (k === 0) drawJunctionDot(svg, bx - 16, 152, 1, true);
        });

        // FF0 Q' -> FF0 D (always alternates unless Emergency)
        drawWire(svg, [[tx0 + 76, 118], [480, 118], [480, 168], [352, 168], [352, 86], [tx0, 86]], tq0Bar);
        // FF1 Q -> Q1 badge + XOR top + Decoder
        drawWire(svg, [[tx1 + 76, 86], [262, 86], [262, 22]], tq1);
        drawWire(svg, [[262, 86], [262, 184], [74, 184], [74, 78], [97, 78]], tq1);
        drawWire(svg, [[262, 184], [516, 184], [516, 74], [536, 74]], tq1);
        drawJunctionDot(svg, 262, 86, tq1, false);
        drawJunctionDot(svg, 262, 184, tq1, false);

        // FF0 Q -> Q0 badge + Decoder + XOR bottom
        drawWire(svg, [[tx0 + 76, 86], [536, 86]], tq0);
        drawWire(svg, [[496, 86], [496, 22]], tq0);
        drawWire(svg, [[496, 86], [496, 202], [84, 202], [84, 94], [97, 94]], tq0);
        drawJunctionDot(svg, 496, 86, tq0, false);

        drawWire(svg, [[135, 86], [tx1, 86]], tq1 ^ tq0);
        drawMiniGate(svg, 'XOR', 116, 86, tq1 ^ tq0);
        drawDffBox(svg, tx1, tBy, 'FF1', nextQ[1], tq1);
        drawDffBox(svg, tx0, tBy, 'FF0', nextQ[0], tq0);

        // Combinational Decoder Box
        var dc = themeColors();
        var decBox = elSvg('g', { transform: 'translate(536,52)' });
        decBox.appendChild(elSvg('rect', {
          x: 0, y: 0, width: 102, height: 86, rx: 8,
          fill: dc.gateFill, stroke: seqState.emergOverride ? '#ef4444' : dc.accent, 'stroke-width': '2'
        }));
        decBox.appendChild(elSvg('text', { x: 51, y: 20, 'text-anchor': 'middle', 'font-size': '9.5px', 'font-weight': '800', fill: dc.accent }, 'DECODER'));
        decBox.appendChild(elSvg('text', { x: 8, y: 26, 'font-size': '9px', 'font-weight': '700', fill: dc.muted }, 'Q1'));
        decBox.appendChild(elSvg('text', { x: 8, y: 38, 'font-size': '9px', 'font-weight': '700', fill: dc.muted }, 'Q0'));
        decBox.appendChild(elSvg('text', { x: 51, y: 56, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '800', 'font-family': 'JetBrains Mono,monospace', fill: seqState.emergOverride ? '#ef4444' : dc.hi }, seqState.emergOverride ? 'ALL RED' : ('S' + decVal + ' LIGHTS')));
        decBox.appendChild(elSvg('text', { x: 51, y: 74, 'text-anchor': 'middle', 'font-size': '9px', 'font-weight': '700', fill: dc.muted }, 'N-S & E-W'));
        svg.appendChild(decBox);

        drawPinBadge(svg, 34, 152, 'CLK ↑', 'clk');
        drawPinBadge(svg, 262, 20, 'Q1', tq1);
        drawPinBadge(svg, 496, 20, 'Q0', tq0);
      } else {
        // Decade Counter (0-9): Complete connected next-state logic D3..D0
        svg.setAttribute('viewBox', '0 0 770 286');
        var q0 = seqState.q[0], q1 = seqState.q[1], q2 = seqState.q[2], q3 = seqState.q[3];
        var q0Bar = q0 ? 0 : 1;
        var q3Bar = q3 ? 0 : 1;
        var q1x0 = q1 ^ q0;
        var q1a0 = q1 & q0;
        var q3aq0b = q3 & q0Bar;
        var q2a1a0 = q2 & q1 & q0;
        var dBy = 48;
        var x3 = 142, x2 = 320, x1 = 508, x0 = 650;

        // Clock Distribution (accent blue) y=148
        drawClockWire(svg, [[54, 148], [x0 - 14, 148]]);
        [x3, x2, x1, x0].forEach(function (bx, k) {
          drawClockWire(svg, [[bx - 14, 148], [bx - 14, 113], [bx, 113]]);
          if (k > 0 && k < 3) drawJunctionDot(svg, bx - 14, 148, 1, true);
        });

        // Bus 1: Q0' (y=170) -> FF0.D & D3 AND_3A
        drawWire(svg, [[x0 + 76, 112], [754, 112], [754, 170], [16, 170], [16, 42], [35, 42]], q0Bar);
        drawWire(svg, [[620, 170], [620, 80], [x0, 80]], q0Bar);
        drawJunctionDot(svg, 620, 170, q0Bar, false);

        // Bus 2: Q0 (y=188) -> Q0 badge (centered over FF0), XOR_1(434,44), AND_2(252,44), AND_3B(54,104)
        drawWire(svg, [[x0 + 76, 80], [740, 80], [740, 18], [710, 18]], q0);
        drawWire(svg, [[740, 80], [740, 188], [32, 188], [32, 111], [35, 111]], q0);
        drawJunctionDot(svg, 740, 80, q0, false);
        drawWire(svg, [[411, 188], [411, 52], [415, 52]], q0); // to XOR_1 bot pin
        drawJunctionDot(svg, 411, 188, q0, false);
        drawWire(svg, [[232, 188], [232, 52], [234, 52]], q0); // to AND_2 bot pin
        drawJunctionDot(svg, 232, 188, q0, false);

        // Bus 3: Q1 (y=206) -> Q1 badge (centered over FF1), XOR_1, AND_2, AND_3B
        drawWire(svg, [[x1 + 76, 80], [596, 80], [596, 18], [568, 18]], q1);
        drawWire(svg, [[596, 80], [596, 206], [28, 206], [28, 104], [35, 104]], q1);
        drawJunctionDot(svg, 596, 80, q1, false);
        drawWire(svg, [[406, 206], [406, 36], [415, 36]], q1); // to XOR_1 top pin
        drawJunctionDot(svg, 406, 206, q1, false);
        drawWire(svg, [[228, 206], [228, 36], [234, 36]], q1); // to AND_2 top pin
        drawJunctionDot(svg, 228, 206, q1, false);

        // Bus 4: Q2 (y=224) -> Q2 badge (centered over FF2), XOR_2, AND_3B
        drawWire(svg, [[x2 + 76, 80], [400, 80], [400, 18], [380, 18]], q2);
        drawWire(svg, [[400, 80], [400, 224], [10, 224], [10, 97], [35, 97]], q2);
        drawJunctionDot(svg, 400, 80, q2, false);
        drawWire(svg, [[276, 224], [276, 88], [280, 88]], q2); // to XOR_2 bot pin
        drawJunctionDot(svg, 276, 224, q2, false);

        // Bus 5: Q3 (y=242) -> Q3 badge (centered over FF3), AND_3A
        drawWire(svg, [[x3 + 76, 80], [222, 80], [222, 18], [202, 18]], q3);
        drawWire(svg, [[222, 80], [222, 242], [22, 242], [22, 58], [35, 58]], q3);
        drawJunctionDot(svg, 222, 80, q3, false);

        // Bus 6: Q3' (y=260) -> AND_1 bottom
        drawWire(svg, [[x3 + 76, 112], [220, 112], [220, 260], [454, 260], [454, 88], [460, 88]], q3Bar);

        // Gate-to-gate & gate-to-D wires
        drawWire(svg, [[73, 50], [84, 50], [84, 72], [92, 72]], q3aq0b);
        drawWire(svg, [[73, 104], [84, 104], [84, 88], [92, 88]], q2a1a0);
        drawWire(svg, [[130, 80], [x3, 80]], nextQ[3]); // D3
        drawWire(svg, [[270, 44], [274, 44], [274, 72], [280, 72]], q1a0);
        drawWire(svg, [[318, 80], [x2, 80]], nextQ[2]); // D2
        drawWire(svg, [[453, 44], [456, 44], [456, 72], [460, 72]], q1x0);
        drawWire(svg, [[497, 80], [x1, 80]], nextQ[1]); // D1

        // Draw Logic Gates & Flip-Flops
        drawMiniGate(svg, 'AND', 54, 50, q3aq0b);
        drawMiniGate(svg, 'AND', 54, 104, q2a1a0);
        drawMiniGate(svg, 'OR', 111, 80, nextQ[3]);
        drawMiniGate(svg, 'AND', 252, 44, q1a0);
        drawMiniGate(svg, 'XOR', 299, 80, nextQ[2]);
        drawMiniGate(svg, 'XOR', 434, 44, q1x0);
        drawMiniGate(svg, 'AND', 478, 80, nextQ[1]);

        drawDffBox(svg, x3, dBy, 'FF3', nextQ[3], q3);
        drawDffBox(svg, x2, dBy, 'FF2', nextQ[2], q2);
        drawDffBox(svg, x1, dBy, 'FF1', nextQ[1], q1);
        drawDffBox(svg, x0, dBy, 'FF0', nextQ[0], q0);

        drawPinBadge(svg, 32, 148, 'CLK ↑', 'clk');
        drawPinBadge(svg, x3 + 38, 18, 'Q3', q3);
        drawPinBadge(svg, x2 + 38, 18, 'Q2', q2);
        drawPinBadge(svg, x1 + 38, 18, 'Q1', q1);
        drawPinBadge(svg, x0 + 38, 18, 'Q0', q0);
      }
    }

    if (seqState.mode === 'decade') {
      var segSvg = document.getElementById('seqSevenSeg');
      if (segSvg) {
        var pat = SEVEN_SEG_DIGITS[decVal] || [0,0,0,0,0,0,0];
        segSvg.appendChild(elSvg('rect', { x: 4, y: 4, width: 112, height: 167, rx: 12, fill: '#0f172a', stroke: '#334155', 'stroke-width': '2' }));
        [[26,16,68,12],[92,28,12,56],[92,92,12,56],[26,148,68,12],[16,92,12,56],[16,28,12,56],[26,82,68,12]].forEach(function (s, idx) {
          segSvg.appendChild(elSvg('rect', { x: s[0], y: s[1], width: s[2], height: s[3], rx: 5, fill: pat[idx] ? '#22c55e' : '#1e293b' }));
        });
      }
    } else if (seqState.mode === 'traffic') {
      var trSvg = document.getElementById('seqTrafficSvg');
      if (trSvg) {
        var eRed = seqState.emergOverride;
        var nsLights = eRed ? [1, 0, 0] : (decVal === 0 ? [0, 0, 1] : (decVal === 1 ? [0, 1, 0] : [1, 0, 0]));
        var ewLights = eRed ? [1, 0, 0] : (decVal === 2 ? [0, 0, 1] : (decVal === 3 ? [0, 1, 0] : [1, 0, 0]));
        var drawLightHead = function (ox, label, ry, cols) {
          trSvg.appendChild(elSvg('text', { x: ox + 24, y: 14, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '800', fill: themeColors().text, 'font-family': 'JetBrains Mono,monospace' }, label));
          trSvg.appendChild(elSvg('rect', { x: ox, y: 20, width: 48, height: 106, rx: 10, fill: '#0f172a', stroke: '#334155', 'stroke-width': '2' }));
          var fills = ['#ef4444', '#f59e0b', '#22c55e'];
          var offs = ['#3f1d24', '#3b2b12', '#123524'];
          for (var cIdx = 0; cIdx < 3; cIdx++) {
            var lit = !!ry[cIdx];
            trSvg.appendChild(elSvg('circle', {
              cx: ox + 24, cy: 40 + cIdx * 32, r: 11,
              fill: lit ? fills[cIdx] : offs[cIdx],
              stroke: lit ? '#ffffff' : 'none', 'stroke-width': lit ? '1.5' : '0'
            }));
          }
        };
        drawLightHead(16, 'N-S', nsLights);
        drawLightHead(196, 'E-W', ewLights);
        // Center state pills S0..S3
        ['S0 (00)', 'S1 (01)', 'S2 (10)', 'S3 (11)'].forEach(function (sl, sIdx) {
          var activeS = !eRed && (sIdx === decVal);
          var sy = 24 + sIdx * 26;
          trSvg.appendChild(elSvg('rect', {
            x: 84, y: sy, width: 92, height: 21, rx: 6,
            fill: activeS ? 'rgba(2, 132, 199, 0.2)' : themeColors().gateFill,
            stroke: activeS ? themeColors().accent : themeColors().gateStroke, 'stroke-width': activeS ? '2' : '1.4'
          }));
          trSvg.appendChild(elSvg('text', {
            x: 130, y: sy + 14, 'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '800',
            'font-family': 'JetBrains Mono, monospace',
            fill: activeS ? themeColors().accent : themeColors().muted
          }, sl));
        });
      }
    }

    drawSeqWaveform(countBits);

    // Attach listeners
    mount.querySelectorAll('[data-seq-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        seqState.mode = btn.getAttribute('data-seq-mode');
        resetSeqLab();
      });
    });
    var btnStep = document.getElementById('btnSeqStep');
    if (btnStep) btnStep.addEventListener('click', stepSeqClock);
    var btnAuto = document.getElementById('btnSeqAuto');
    if (btnAuto) {
      btnAuto.addEventListener('click', function () {
        if (seqState.autoRun) {
          stopSeqAuto();
          renderSeqTab();
        } else {
          seqState.autoRun = true;
          seqState.timer = setInterval(stepSeqClock, 1000);
          renderSeqTab();
        }
      });
    }
    var btnReset = document.getElementById('btnSeqReset');
    if (btnReset) btnReset.addEventListener('click', resetSeqLab);
    var btnD = document.getElementById('btnToggleD');
    if (btnD) btnD.addEventListener('click', function () {
      seqState.dInput = seqState.dInput ? 0 : 1;
      renderSeqTab();
    });
    var btnEmerg = document.getElementById('btnToggleEmerg');
    if (btnEmerg) btnEmerg.addEventListener('click', function () {
      seqState.emergOverride = !seqState.emergOverride;
      renderSeqTab();
    });
  }

  function drawSeqWaveform(countBits) {
    var canvas = document.getElementById('seqWaveCanvas');
    if (!canvas || !canvas.parentElement) return;
    var ctx = canvas.getContext('2d');
    var w = canvas.parentElement.clientWidth || 540;
    var h = 185;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#060911';
    ctx.fillRect(0, 0, w, h);

    var tracks = [{ label: 'CLK', color: '#38BDF8', type: 'clk' }];
    if (seqState.mode === 'dff') {
      tracks.push({ label: 'D', color: '#FBBF24', type: 'd' });
      tracks.push({ label: 'Q', color: '#22C55E', type: 'q', idx: 0 });
    } else if (seqState.mode === 'traffic') {
      tracks.push({ label: 'Q1', color: '#A78BFA', type: 'q', idx: 1 });
      tracks.push({ label: 'Q0', color: '#38BDF8', type: 'q', idx: 0 });
      tracks.push({ label: 'NS_G', color: '#22C55E', type: 'fn', fn: function (s) { return (s.q[1] === 0 && s.q[0] === 0) ? 1 : 0; } });
      tracks.push({ label: 'EW_G', color: '#F472B6', type: 'fn', fn: function (s) { return (s.q[1] === 1 && s.q[0] === 0) ? 1 : 0; } });
    } else {
      for (var i = countBits - 1; i >= 0; i--) {
        tracks.push({ label: 'Q' + i, color: i === 0 ? '#22C55E' : (i === 1 ? '#A78BFA' : (i === 2 ? '#F472B6' : '#FBBF24')), type: 'q', idx: i });
      }
    }

    var hist = seqState.history;
    var leftPad = 50;
    var headerH = 22;
    var rowH = (h - headerH - 4) / tracks.length;
    var colW = Math.max(16, (w - leftPad - 8) / Math.max(8, hist.length));

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, leftPad, h);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '10px JetBrains Mono, monospace';
    hist.forEach(function (samp, idx) {
      var x = leftPad + idx * colW;
      ctx.fillText('T' + samp.cycle, x + 3, 15);
      ctx.strokeStyle = 'rgba(148,163,184,0.12)';
      ctx.beginPath(); ctx.moveTo(x, headerH); ctx.lineTo(x, h); ctx.stroke();
    });

    tracks.forEach(function (tr, tIdx) {
      var yTop = headerH + tIdx * rowH;
      var yHi = yTop + 5;
      var yLo = yTop + rowH - 6;
      ctx.fillStyle = tr.color;
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText(tr.label, 8, yTop + rowH * 0.65);

      ctx.strokeStyle = tr.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      hist.forEach(function (samp, idx) {
        var x0 = leftPad + idx * colW;
        var x1 = x0 + colW;
        if (tr.type === 'clk') {
          var xm = x0 + colW * 0.5;
          if (idx === 0) ctx.moveTo(x0, yLo);
          ctx.lineTo(x0, yHi); ctx.lineTo(xm, yHi); ctx.lineTo(xm, yLo); ctx.lineTo(x1, yLo);
        } else {
          var readTrackBit = function (s) {
            if (tr.type === 'd') return s.d;
            if (tr.type === 'fn') return tr.fn(s);
            return s.q[tr.idx];
          };
          var val = readTrackBit(samp);
          var y = val ? yHi : yLo;
          if (idx === 0) ctx.moveTo(x0, y);
          else {
            var prev = readTrackBit(hist[idx - 1]);
            if (prev !== val) ctx.lineTo(x0, y);
          }
          ctx.lineTo(x1, y);
        }
      });
      ctx.stroke();
    });
  }

  // ===========================================================================
  // Initialization & Tab Switching
  // ===========================================================================
  function initLogicLab() {
    var btns = document.querySelectorAll('.lab-tab-btn');
    var panels = document.querySelectorAll('.lab-tab-panel');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-lab-tab');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        panels.forEach(function (p) {
          p.classList.toggle('is-active', p.id === target);
        });
        if (target === 'lab-tab-seq') drawSeqWaveform(seqState.mode === 'dff' ? 1 : (seqState.mode === 'traffic' ? 2 : (seqState.mode === 'bin3' ? 3 : 4)));
      });
    });

    window.openLabSeqMode = function (modeKey) {
      var seqBtn = document.querySelector('.lab-tab-btn[data-lab-tab="lab-tab-seq"]');
      if (seqBtn) seqBtn.click();
      seqState.mode = modeKey || 'traffic';
      resetSeqLab();
    };

    renderAoiTab();
    renderComboTab();
    renderSeqTab();

    window.addEventListener('ecx-theme-change', function () {
      renderAoiTab();
      renderComboTab();
      renderSeqTab();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLogicLab);
  } else {
    initLogicLab();
  }
})();
