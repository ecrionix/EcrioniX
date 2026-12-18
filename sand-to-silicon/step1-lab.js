/* ==========================================================================
   EcrioniX Sand to Silicon — Interactive Step 1 Virtual Metallurgy Lab
   Step 1: Quartzite Mining & Carbothermic Reduction (SiO2 -> ~98.5% MG-Si)
   Clean, accurate physics + 60fps HiDPI Submerged Arc Furnace simulation
   ========================================================================== */
(function () {
  'use strict';

  const ORES = {
    beach: {
      id: 'beach',
      name: 'Ordinary Beach Sand',
      grainDesc: 'Fine 0.3 mm Silica Sand (Low Permeability)',
      sio2: 92.5,
      fe2o3: 3.8,
      al2o3: 2.1,
      cao: 1.1,
      other: 0.5,
      permeability: 0.18,
      gradeLabel: '92.5% SiO₂',
      note: 'Too fine & iron-rich: chokes escaping CO gas and contaminates silicon.'
    },
    quartzite: {
      id: 'quartzite',
      name: 'Industrial Quartzite Rock',
      grainDesc: 'Crushed 25–100 mm High-Purity Gravel',
      sio2: 99.1,
      fe2o3: 0.38,
      al2o3: 0.32,
      cao: 0.14,
      other: 0.06,
      permeability: 0.78,
      gradeLabel: '99.1% SiO₂',
      note: 'Standard foundry quartzite: strong lump strength allows steady CO gas venting.'
    },
    vein: {
      id: 'vein',
      name: 'High-Purity Vein Quartz',
      grainDesc: 'Low-Boron Hydrothermal Quartz Lumps (30–90 mm)',
      sio2: 99.85,
      fe2o3: 0.05,
      al2o3: 0.06,
      cao: 0.03,
      other: 0.01,
      permeability: 0.92,
      gradeLabel: '99.85% SiO₂',
      note: 'Premium electronics feedstock: ultra-low Fe, Al, and Boron/Phosphorus traces.'
    }
  };

  const state = {
    stage: '1A', // '1A' | '1B' | '1C' | '1D'
    depth: 'school', // 'school' | 'engineering'
    oreKey: 'quartzite',
    carbonRatio: 2.0,     // stoichiometric moles C per mole SiO2
    woodChipsPct: 45,     // % porosity-aiding wood chips in carbon mix
    powerMW: 33,          // 0..45 MW electric arc power
    batchLoaded: true,    // charge physically inside furnace
    tempC: 1923,          // current furnace core temp (C)
    moltenPct: 72,        // 0..100 liquid silicon pool ready at hearth
    siCOverload: 0,       // solid SiC buildup 0..100
    gasPressure: 14,      // kPa internal burden pressure (normal < 40)
    tapped: false,
    oxygenRefine: true,
    solidified: false,
    coolProgress: 0,      // 0 (molten) -> 1 (cool silver ingot)
    tapFlowAnim: 0,
    missions: {
      beachTested: false,
      porousBed: false,
      optimalSmelt: false,
      ingotCast: false
    },
    quizAnswered: {},
    fallingRocks: [],
    gasBubbles: [],
    sparks: [],
    atoms: []
  };

  let furnaceCanvas, furnaceCtx, atomicCanvas, atomicCtx;
  let lastTs = 0;

  // ── Stoichiometric & Metallurgical Model (1,000 kg feedstock basis) ──────
  function computeMetrics() {
    const ore = ORES[state.oreKey];
    const feedKg = 1000;
    const sio2Kg = feedKg * (ore.sio2 / 100);
    const M_SiO2 = 60.08;
    const M_C = 12.011;
    const M_Si = 28.085;
    const M_CO = 28.01;

    const molesSiO2 = (sio2Kg * 1000) / M_SiO2;
    const molesC = molesSiO2 * state.carbonRatio;
    const carbonKg = (molesC * M_C) / 1000;

    // Temperature reaction factor (1414 C melt, kinetics peak ~1850-2020 C)
    let kineticEff = 0;
    if (state.tempC >= 1450 && state.tempC < 1750) {
      kineticEff = 0.25 * ((state.tempC - 1450) / 300);
    } else if (state.tempC >= 1750 && state.tempC <= 2060) {
      kineticEff = 0.25 + 0.67 * Math.min(1, (state.tempC - 1750) / 160);
    } else if (state.tempC > 2060) {
      // Excessive SiO gas escapes out the off-gas stack above 2060 C
      kineticEff = Math.max(0.45, 0.92 - ((state.tempC - 2060) / 350));
    }

    // Stoichiometric balance factor around C/SiO2 = 2.00
    const stoichDelta = state.carbonRatio - 2.0;
    let stoichFactor = 1.0;
    if (stoichDelta < 0) {
      stoichFactor = Math.max(0.45, 1 + stoichDelta * 0.72); // carbon starved -> leftover SiO2 slag
    } else if (stoichDelta > 0.08) {
      stoichFactor = Math.max(0.55, 1 - (stoichDelta - 0.08) * 0.55); // excess C -> SiC crust
    }

    // Permeability factor (wood chips + lump size prevent SiO gas channeling loss)
    const bedPermeability = Math.min(1, ore.permeability * 0.75 + (state.woodChipsPct / 100) * 0.42);
    const permEff = 0.68 + 0.32 * bedPermeability;

    const theoreticalSiKg = (molesSiO2 * M_Si) / 1000; // max pure Si in 1000kg ore
    const yieldPct = state.batchLoaded
      ? Math.max(0, Math.min(91.5, kineticEff * stoichFactor * permEff * 100))
      : 0;
    const recoveredSiPureKg = theoreticalSiKg * (yieldPct / 100);

    // Impurities reducing into MG-Si (~75% Fe2O3 reduces into Fe, ~45% Al2O3, ~35% CaO)
    const feImpurKg = feedKg * (ore.fe2o3 / 100) * 0.70 * 0.76;
    const alBaseKg = feedKg * (ore.al2o3 / 100) * 0.53 * 0.45;
    const caBaseKg = feedKg * (ore.cao / 100) * 0.71 * 0.42;
    const refineFactor = state.oxygenRefine ? 0.35 : 1.0; // O2 ladle bubbling skims Al & Ca into slag!
    const alImpurKg = alBaseKg * refineFactor;
    const caImpurKg = caBaseKg * refineFactor;
    const traceOtherKg = feedKg * (ore.other / 100) * 0.55;
    const residualC_SiC = Math.max(0, (stoichDelta > 0.12 ? (stoichDelta - 0.12) * 3.8 : 0.15));

    const totalImpurKg = (feImpurKg + alImpurKg + caImpurKg + traceOtherKg + residualC_SiC) * (yieldPct / 88 || 0);
    const totalMetalKg = recoveredSiPureKg + totalImpurKg;
    const purityPct = totalMetalKg > 0
      ? Math.max(85, Math.min(99.35, (recoveredSiPureKg / totalMetalKg) * 100))
      : ore.sio2;

    const reactedMoles = molesSiO2 * (yieldPct / 100);
    const coOffGasKg = (reactedMoles * 2 * M_CO) / 1000;
    const slagSiCKg = Math.max(0, feedKg + carbonKg - totalMetalKg - coOffGasKg);

    // Specific Energy kWh/kg MG-Si (~11.5-13.5 kWh/kg at optimal run)
    let energyPerKg = 0;
    if (totalMetalKg > 10 && state.powerMW > 1) {
      const baseRate = 11.4 * (state.powerMW / 32);
      energyPerKg = baseRate / Math.max(0.32, yieldPct / 85);
    }

    const totalImpurPPM = Math.round((100 - purityPct) * 10000);

    return {
      ore,
      feedKg,
      carbonKg,
      theoreticalSiKg,
      recoveredSiPureKg,
      totalMetalKg,
      coOffGasKg,
      slagSiCKg,
      yieldPct,
      purityPct,
      totalImpurPPM,
      feImpurKg,
      alImpurKg,
      caImpurKg,
      energyPerKg,
      bedPermeability
    };
  }

  // ── Target Furnace Temperature from Power Slider ─────────────────────────
  function getTargetTemp() {
    if (!state.batchLoaded && state.powerMW === 0) return 25;
    if (state.powerMW <= 0) return 25;
    // Realistic arc heating curve: 0 MW -> 25 C, 24 MW -> ~1580 C, 33 MW -> ~1923 C, 45 MW -> ~2325 C
    return Math.round(25 + Math.pow(state.powerMW / 45, 0.62) * 2300);
  }

  // ── Initialize Particles & Atoms ─────────────────────────────────────────
  function initParticles() {
    state.gasBubbles = Array.from({ length: 28 }, () => ({
      x: 0.34 + Math.random() * 0.32,
      y: 0.35 + Math.random() * 0.42,
      vy: 0.08 + Math.random() * 0.14,
      r: 2 + Math.random() * 3.5,
      alpha: 0.4 + Math.random() * 0.5
    }));

    state.sparks = Array.from({ length: 18 }, () => ({
      x: 0.38 + Math.random() * 0.24,
      y: 0.58 + Math.random() * 0.12,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.22,
      life: Math.random()
    }));

    // Atomic viewer molecules (paired SiO2 + 2C units)
    state.atoms = Array.from({ length: 7 }, (_, idx) => ({
      id: idx,
      baseX: 0.14 + idx * 0.12,
      phase: idx * 0.9,
      coDrift: Math.random(),
      reacted: false
    }));
  }

  // ── Stage Switching ──────────────────────────────────────────────────────
  function setStage(stageId) {
    state.stage = stageId;
    document.querySelectorAll('.s2s-stage-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.stage === stageId);
    });

    // Ensure logical progressive readiness when jumping directly to inspect a stage
    if (stageId === '1B' && !state.batchLoaded) {
      loadChargeBatch();
    } else if (stageId === '1C') {
      if (!state.batchLoaded) state.batchLoaded = true;
      if (state.powerMW < 28) {
        state.powerMW = 33;
        syncSliders();
      }
    } else if (stageId === '1D') {
      if (!state.batchLoaded) state.batchLoaded = true;
      if (state.tempC < 1820) {
        state.powerMW = 33;
        state.tempC = 1910;
        state.moltenPct = Math.max(state.moltenPct, 82);
        syncSliders();
      }
    }
    updateUI();
  }

  function selectOre(oreKey) {
    if (!ORES[oreKey]) return;
    state.oreKey = oreKey;
    document.querySelectorAll('.s2s-ore-btn').forEach(b => {
      b.classList.toggle('selected', b.dataset.ore === oreKey);
    });
    state.tapped = false;
    state.solidified = false;
    state.coolProgress = 0;
    if (oreKey === 'beach' && state.tempC >= 1800) {
      state.missions.beachTested = true;
    } else if (oreKey !== 'beach') {
      state.gasPressure = Math.min(state.gasPressure, 26);
    }
    updateUI();
  }

  function loadChargeBatch() {
    state.batchLoaded = true;
    state.tapped = false;
    state.solidified = false;
    state.coolProgress = 0;
    state.moltenPct = 20;
    // Trigger visual falling quartz/coke/wood-chip stream
    state.fallingRocks = Array.from({ length: 40 }, (_, i) => ({
      x: (i % 2 === 0 ? 0.34 : 0.66) + (Math.random() - 0.5) * 0.06,
      y: 0.08 - Math.random() * 0.35,
      vy: 0.45 + Math.random() * 0.25,
      kind: i % 5 === 0 ? 'wood' : (i % 2 === 0 ? 'quartz' : 'coke'),
      size: 3 + Math.random() * 3.5
    }));
    updateUI();
  }

  function tapFurnace() {
    if (!state.batchLoaded || state.tempC < 1750 || state.moltenPct < 25) return;
    state.stage = '1D';
    document.querySelectorAll('.s2s-stage-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.stage === '1D');
    });
    state.tapped = true;
    state.solidified = false;
    state.coolProgress = 0;
    state.tapFlowAnim = 0.01;
    updateUI();
  }

  function castAndCoolIngot() {
    if (!state.tapped) tapFurnace();
    state.solidified = true;
    state.missions.ingotCast = true;
    updateUI();
  }

  function resetSimulation() {
    state.stage = '1A';
    state.oreKey = 'quartzite';
    state.carbonRatio = 2.0;
    state.woodChipsPct = 45;
    state.powerMW = 33;
    state.tempC = 1910;
    state.batchLoaded = true;
    state.moltenPct = 72;
    state.tapped = false;
    state.oxygenRefine = true;
    state.solidified = false;
    state.coolProgress = 0;
    state.tapFlowAnim = 0;
    syncSliders();
    document.querySelectorAll('.s2s-ore-btn').forEach(b => {
      b.classList.toggle('selected', b.dataset.ore === 'quartzite');
    });
    setStage('1A');
  }

  function syncSliders() {
    const cr = document.getElementById('ctrl-carbon');
    const wc = document.getElementById('ctrl-wood');
    const pw = document.getElementById('ctrl-power');
    const ox = document.getElementById('ctrl-oxygen');
    if (cr) cr.value = state.carbonRatio;
    if (wc) wc.value = state.woodChipsPct;
    if (pw) pw.value = state.powerMW;
    if (ox) ox.checked = state.oxygenRefine;
  }

  // ── Physics Step (Runs at 60Hz) ──────────────────────────────────────────
  function stepPhysics(dt) {
    const targetT = getTargetTemp();
    const rate = targetT > state.tempC ? 185 : 130;
    if (Math.abs(targetT - state.tempC) < 2) {
      state.tempC = targetT;
    } else {
      state.tempC += Math.sign(targetT - state.tempC) * Math.min(Math.abs(targetT - state.tempC), rate * dt);
    }

    // Internal CO Gas Overpressure calculation
    const ore = ORES[state.oreKey];
    const gasGen = state.batchLoaded && state.tempC > 1450 ? ((state.tempC - 1400) / 500) : 0;
    const perm = Math.max(0.12, ore.permeability * 0.72 + (state.woodChipsPct / 100) * 0.45);
    const targetP = 10 + (gasGen * 12) / perm;
    state.gasPressure += (targetP - state.gasPressure) * Math.min(1, dt * 3.5);

    // Molten silicon accumulation inside hearth
    if (state.batchLoaded && state.tempC >= 1800) {
      state.moltenPct = Math.min(100, state.moltenPct + dt * 14);
    } else if (state.tempC < 1414) {
      state.moltenPct = Math.max(0, state.moltenPct - dt * 12);
    }

    // SiC crust buildup when excess carbon > 2.15
    const targetSiC = state.carbonRatio > 2.12 && state.batchLoaded && state.tempC > 1500
      ? Math.min(100, (state.carbonRatio - 2.12) * 180)
      : 0;
    state.siCOverload += (targetSiC - state.siCOverload) * Math.min(1, dt * 2.5);

    // Tap stream & ingot cooling animation
    if (state.tapped && state.tapFlowAnim < 1) {
      state.tapFlowAnim = Math.min(1, state.tapFlowAnim + dt * 0.8);
    }
    if (state.solidified && state.coolProgress < 1) {
      state.coolProgress = Math.min(1, state.coolProgress + dt * 0.45);
    }

    // Update falling burden charge animation
    if (state.fallingRocks.length) {
      state.fallingRocks.forEach(p => { p.y += p.vy * dt; });
      state.fallingRocks = state.fallingRocks.filter(p => p.y < 0.56);
    }

    // Update CO / SiO gas bubbles rising cleanly
    const bubbleSpeed = state.tempC > 1500 ? (0.4 + (state.tempC - 1400) / 800) : 0.05;
    state.gasBubbles.forEach(b => {
      b.y -= b.vy * bubbleSpeed * dt;
      if (b.y < 0.14) {
        b.y = 0.72 + Math.random() * 0.08;
        b.x = 0.31 + Math.random() * 0.38;
      }
    });

    // Sparks near electrode arcs
    state.sparks.forEach(s => {
      s.life += dt * 2.4;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.life > 1) {
        s.life = 0;
        s.x = 0.34 + Math.random() * 0.32;
        s.y = 0.62 + Math.random() * 0.08;
        s.vx = (Math.random() - 0.5) * 0.16;
        s.vy = -0.14 - Math.random() * 0.24;
      }
    });

    // Check mission achievements live
    const m = computeMetrics();
    if (state.oreKey === 'beach' && state.tempC >= 1800) state.missions.beachTested = true;
    if (state.oreKey !== 'beach' && state.woodChipsPct >= 30 && state.gasPressure < 36) state.missions.porousBed = true;
    if (state.tempC >= 1830 && state.tempC <= 2030 && m.yieldPct >= 78 && state.carbonRatio >= 1.9 && state.carbonRatio <= 2.1) {
      state.missions.optimalSmelt = true;
    }
    if (state.solidified && m.purityPct >= 98.0) state.missions.ingotCast = true;
  }

  // ── Draw Stage-Specific Ultra-Realistic HiDPI Canvas ─────────────────────
  function drawFurnaceScene(nowMs) {
    if (!furnaceCanvas || !furnaceCtx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = furnaceCanvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(260, Math.round(rect.height));
    if (furnaceCanvas.width !== w * dpr || furnaceCanvas.height !== h * dpr) {
      furnaceCanvas.width = w * dpr;
      furnaceCanvas.height = h * dpr;
    }

    const ctx = furnaceCtx;
    ctx.save();
    ctx.scale(dpr, dpr);

    // Rich dark industrial cutaway backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#0c1322');
    bgGrad.addColorStop(1, '#090e1a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle engineering grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 32) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 0; gy < h; gy += 32) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    if (state.stage === '1A') {
      drawQuarryFeedstockScene(ctx, w, h, nowMs);
    } else if (state.stage === '1D') {
      drawTappingIngotScene(ctx, w, h, nowMs);
    } else {
      drawArcFurnaceCutaway(ctx, w, h, nowMs);
    }

    ctx.restore();
  }

  // Stage 1A Canvas: Open-Pit Quartzite Mine & Feedstock Comparison
  function drawQuarryFeedstockScene(ctx, w, h, nowMs) {
    const ore = ORES[state.oreKey];

    // Sky / bench mine backdrop on left half
    const leftW = Math.round(w * 0.54);
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    sky.addColorStop(0, '#13243f');
    sky.addColorStop(1, '#1e3a5f');
    ctx.fillStyle = sky;
    ctx.fillRect(16, 16, leftW - 24, h - 32);

    // Stepped open-pit quarry terraces
    const steps = 4;
    for (let s = 0; s < steps; s++) {
      const sy = 56 + s * ((h - 110) / steps);
      ctx.fillStyle = s % 2 === 0 ? '#475569' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(16, sy);
      ctx.lineTo(leftW * (0.35 + s * 0.14), sy);
      ctx.lineTo(leftW * (0.42 + s * 0.14), sy + 48);
      ctx.lineTo(16, sy + 48);
      ctx.closePath();
      ctx.fill();

      // White quartz mineral veins inside terrace
      ctx.strokeStyle = state.oreKey === 'vein' ? 'rgba(248, 250, 252, 0.75)' : 'rgba(226, 232, 240, 0.38)';
      ctx.lineWidth = state.oreKey === 'vein' ? 3 : 2;
      ctx.beginPath();
      ctx.moveTo(28 + s * 22, sy + 12);
      ctx.lineTo(75 + s * 25, sy + 32);
      ctx.stroke();
    }

    // Crushed rock / sand pile at quarry floor
    ctx.fillStyle = state.oreKey === 'beach' ? '#d6b47c' : (state.oreKey === 'vein' ? '#f1f5f9' : '#cbd5e1');
    ctx.beginPath();
    ctx.moveTo(16, h - 16);
    ctx.lineTo(16, h - 75);
    ctx.quadraticCurveTo(leftW * 0.45, h - 125, leftW - 12, h - 16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = 'bold 12px Outfit, sans-serif';
    ctx.fillText('STAGE 1A · QUARRY & MINERAL ASSAY', 28, 38);
    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 11px JetBrains Mono, monospace';
    ctx.fillText(`${ore.name.toUpperCase()} (${ore.gradeLabel})`, 28, 56);

    // Right Half: Microscope Grain + Charge Mix Preview
    const rx = leftW + 10;
    const rw = w - rx - 16;
    ctx.fillStyle = '#111a2e';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    roundRect(ctx, rx, 16, rw, h - 32, 10, true, true);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 12px Outfit, sans-serif';
    ctx.fillText('Burden Bed Microscope & Gas Flow', rx + 16, 40);

    // Circular microscope lens
    const cx = rx + rw / 2;
    const cy = Math.round(h * 0.47);
    const rad = Math.min(rw * 0.34, h * 0.27);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fillStyle = '#070b14';
    ctx.fill();
    ctx.clip();

    // Draw Quartz Grains / Lumps vs Coke vs Wood Chips
    const count = state.oreKey === 'beach' ? 85 : 18;
    for (let i = 0; i < count; i++) {
      const a = (i * 137.5) * Math.PI / 180;
      const dist = ((i % 7) / 7) * (rad * 0.85);
      const px = cx + Math.cos(a) * dist;
      const py = cy + Math.sin(a) * dist;
      const size = state.oreKey === 'beach' ? 3.5 : (9 + (i % 5) * 3);
      if (i % 4 === 0) {
        // Black petroleum coke reductant
        ctx.fillStyle = '#334155';
      } else if (i % 5 === 1 && state.woodChipsPct > 15) {
        // Porous golden wood chip
        ctx.fillStyle = '#b45309';
      } else {
        ctx.fillStyle = state.oreKey === 'beach' ? '#d6b47c' : (state.oreKey === 'vein' ? '#f8fafc' : '#cbd5e1');
      }
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fill();
      if (state.oreKey === 'beach' && i % 6 === 0) {
        // Reddish Fe2O3 rust speck impurity
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(px + 2, py - 1, 3, 3);
      }
    }

    // Animated rising CO gas paths around lumps (blocked if beach sand)
    const flowPhase = (nowMs / 1000) % 1;
    ctx.strokeStyle = state.oreKey === 'beach' ? 'rgba(244,63,94,0.7)' : 'rgba(56,189,248,0.85)';
    ctx.lineWidth = state.oreKey === 'beach' ? 1.5 : 2;
    const lanes = state.oreKey === 'beach' ? 2 : 5;
    for (let l = 0; l < lanes; l++) {
      const lx = cx - rad * 0.6 + (l * rad * 1.2) / Math.max(1, lanes - 1);
      const ly = cy + rad * 0.8 - flowPhase * rad * 1.6;
      ctx.beginPath();
      ctx.moveTo(lx, ly + 14);
      ctx.lineTo(lx, ly);
      ctx.stroke();
    }
    ctx.restore();

    // Lens border
    ctx.strokeStyle = state.oreKey === 'beach' ? '#f59e0b' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Permeability caption
    const permPct = Math.round((ore.permeability * 0.72 + (state.woodChipsPct / 100) * 0.28) * 100);
    ctx.fillStyle = permPct < 45 ? '#fb7185' : '#34d399';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Gas Permeability: ${permPct}%`, cx, h - 42);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Outfit, sans-serif';
    ctx.fillText(state.oreKey === 'beach' ? 'Fine sand traps CO pockets!' : 'Porous rock + wood chips vent CO freely', cx, h - 25);
    ctx.textAlign = 'left';
  }

  // Stage 1B & 1C Canvas: Submerged Electric Arc Furnace Cutaway at up to 2,200 C
  function drawArcFurnaceCutaway(ctx, w, h, nowMs) {
    const cx = w * 0.5;
    const shellW = Math.min(w * 0.64, 480);
    const shellX = cx - shellW / 2;
    const shellTop = 62;
    const shellBot = h - 28;
    const shellH = shellBot - shellTop;

    // Fume hood & exhaust stack
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(shellX + 18, shellTop);
    ctx.lineTo(shellX + shellW * 0.25, 22);
    ctx.lineTo(shellX + shellW * 0.75, 22);
    ctx.lineTo(shellX + shellW - 18, shellTop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Exhaust flue chimney
    ctx.fillRect(cx - 26, 0, 52, 24);
    ctx.strokeRect(cx - 26, 0, 52, 24);

    // Outer Steel Shell & Carbon Refractory Brick Lining
    roundRect(ctx, shellX, shellTop, shellW, shellH, 12, true, true);
    const lining = 18;
    const cavX = shellX + lining;
    const cavY = shellTop + 14;
    const cavW = shellW - lining * 2;
    const cavH = shellH - lining - 14;

    // Thermal Core Interior Glow based on current temperature
    const heatNorm = Math.max(0, Math.min(1, (state.tempC - 400) / 1700));
    const coreGrad = ctx.createRadialGradient(cx, cavY + cavH * 0.65, 10, cx, cavY + cavH * 0.6, cavW * 0.65);
    if (state.tempC < 1200) {
      coreGrad.addColorStop(0, `rgba(234, 88, 12, ${heatNorm * 0.65})`);
      coreGrad.addColorStop(1, '#090d16');
    } else if (state.tempC < 1800) {
      coreGrad.addColorStop(0, '#fb923c');
      coreGrad.addColorStop(0.55, '#9a3412');
      coreGrad.addColorStop(1, '#111827');
    } else {
      coreGrad.addColorStop(0, '#fef08a');
      coreGrad.addColorStop(0.35, '#f97316');
      coreGrad.addColorStop(0.75, '#7c2d12');
      coreGrad.addColorStop(1, '#111827');
    }
    ctx.fillStyle = coreGrad;
    roundRect(ctx, cavX, cavY, cavW, cavH, 8, true, false);

    // Quartz + Carbon + Wood Chips Conical Burden Pile (if loaded)
    if (state.batchLoaded) {
      const oreCol = state.oreKey === 'beach' ? '#ca9e67' : (state.oreKey === 'vein' ? '#e2e8f0' : '#94a3b8');
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cavX + 4, cavY + cavH - 4);
      ctx.lineTo(cavX + 4, cavY + cavH * 0.34);
      ctx.lineTo(cx, cavY + cavH * 0.22);
      ctx.lineTo(cavX + cavW - 4, cavY + cavH * 0.34);
      ctx.lineTo(cavX + cavW - 4, cavY + cavH - 4);
      ctx.closePath();
      const mixGrad = ctx.createLinearGradient(0, cavY + cavH * 0.22, 0, cavY + cavH);
      mixGrad.addColorStop(0, 'rgba(51, 65, 85, 0.72)');
      mixGrad.addColorStop(0.6, `rgba(194, 65, 12, ${0.15 + heatNorm * 0.45})`);
      mixGrad.addColorStop(1, `rgba(251, 146, 60, ${0.15 + heatNorm * 0.55})`);
      ctx.fillStyle = mixGrad;
      ctx.fill();

      // Solid rocks/coke dots throughout burden
      for (let r = 0; r < 52; r++) {
        const px = cavX + 18 + ((r * 73) % Math.max(40, Math.floor(cavW - 36)));
        const py = cavY + cavH * 0.32 + ((r * 41) % Math.floor(cavH * 0.48));
        ctx.fillStyle = r % 3 === 0 ? '#1e293b' : (r % 7 === 0 && state.woodChipsPct > 15 ? '#92400e' : oreCol);
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(px, py, state.oreKey === 'beach' ? 2.2 : 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    // Molten Liquid Silicon Pool at bottom of Hearth
    if (state.batchLoaded && state.moltenPct > 2) {
      const poolH = Math.max(10, (state.moltenPct / 100) * (cavH * 0.26));
      const poolY = cavY + cavH - poolH;
      const molGrad = ctx.createLinearGradient(0, poolY, 0, cavY + cavH);
      molGrad.addColorStop(0, state.tempC > 1750 ? '#fde047' : '#f97316');
      molGrad.addColorStop(0.5, '#fb923c');
      molGrad.addColorStop(1, '#ea580c');
      ctx.fillStyle = molGrad;
      ctx.fillRect(cavX + 2, poolY, cavW - 4, poolH - 2);

      // SiC Crust Band when over-carbonized
      if (state.siCOverload > 10) {
        ctx.fillStyle = `rgba(100, 116, 139, ${Math.min(0.85, state.siCOverload / 100)})`;
        ctx.fillRect(cavX + 6, poolY - 6, cavW - 12, 7);
        ctx.fillStyle = '#fca5a5';
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.fillText('SiC CRUST BUILDUP (Too Much Carbon!)', cavX + 14, poolY - 12);
      }

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Liquid MG-Si Pool (${Math.round(state.moltenPct)}%)`, cx, poolY + Math.min(18, poolH * 0.65));
      ctx.textAlign = 'left';
    }

    // Falling raw charge animation when Load Batch clicked
    state.fallingRocks.forEach(p => {
      ctx.fillStyle = p.kind === 'wood' ? '#d97706' : (p.kind === 'coke' ? '#0f172a' : '#f1f5f9');
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3 Massive Carbon/Graphite Soderberg Electrodes plunged into furnace
    const elecXs = [cx - shellW * 0.2, cx, cx + shellW * 0.2];
    const elecW = 24;
    const elecBot = cavY + cavH * 0.62;
    elecXs.forEach((ex, idx) => {
      const eGrad = ctx.createLinearGradient(ex - elecW / 2, 0, ex + elecW / 2, 0);
      eGrad.addColorStop(0, '#0f172a');
      eGrad.addColorStop(0.4, '#334155');
      eGrad.addColorStop(1, '#090d16');
      ctx.fillStyle = eGrad;
      ctx.fillRect(ex - elecW / 2, 8, elecW, elecBot - 8);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1;
      ctx.strokeRect(ex - elecW / 2, 8, elecW, elecBot - 8);

      // Glowing red tip heat
      if (state.tempC > 1100) {
        ctx.fillStyle = `rgba(249, 115, 22, ${Math.min(0.75, heatNorm)})`;
        ctx.fillRect(ex - elecW / 2 + 1, elecBot - 22, elecW - 2, 22);
      }

      // Dynamic Blinding Cyan-White Electric Arc Plasma below electrode tip!
      if (state.powerMW > 4 && state.batchLoaded) {
        const flicker = Math.sin(nowMs * 0.03 + idx * 2.1);
        ctx.save();
        ctx.strokeStyle = state.tempC > 1750 ? '#e0f2fe' : '#fbbf24';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2.5 + (state.powerMW / 22);
        ctx.beginPath();
        ctx.moveTo(ex, elecBot);
        ctx.lineTo(ex + flicker * 7, elecBot + 14);
        ctx.lineTo(ex - flicker * 6, elecBot + 28);
        ctx.stroke();
        ctx.restore();
      }
    });

    // CO Gas Bubbles Rising + Out Fume Chimney
    if (state.batchLoaded && state.tempC > 1420) {
      state.gasBubbles.forEach(b => {
        ctx.fillStyle = state.tempC > 2080
          ? `rgba(253, 224, 71, ${b.alpha})` // Yellowish SiO vapor loss!
          : `rgba(56, 189, 248, ${b.alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(b.x * w, b.y * h, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Sparks around arc core
    if (state.tempC > 1500 && state.batchLoaded) {
      state.sparks.forEach(s => {
        ctx.fillStyle = `rgba(254, 240, 138, ${1 - s.life})`;
        ctx.fillRect(s.x * w, s.y * h, 2.2, 2.2);
      });
    }

    // Clay Tap-Hole on Bottom Right Refractory Wall
    ctx.fillStyle = '#475569';
    ctx.fillRect(shellX + shellW - lining - 2, cavY + cavH - 22, lining + 10, 12);

    // Side Telemetry Labels cleanly anchored without overlapping furnace
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.fillText(`ARC TEMP: ${Math.round(state.tempC)} °C`, 16, 26);
    ctx.fillStyle = state.tempC >= 1820 && state.tempC <= 2050 ? '#34d399' : '#fbbf24';
    ctx.fillText(
      state.tempC < 1414 ? 'BELOW MELT (<1414°C)'
        : state.tempC < 1800 ? 'SiC ZONE (NEED >1800°C)'
          : state.tempC <= 2050 ? 'OPTIMAL REDUCTION ZONE'
            : 'OVERHEAT: SiO VAPOR LOSS!',
      16, 44
    );

    if (state.gasPressure > 42) {
      ctx.fillStyle = '#fb7185';
      ctx.fillText(`⚠ HIGH CO PRESSURE (${Math.round(state.gasPressure)} kPa)`, 16, h - 14);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`3x Graphite Electrodes · ${state.powerMW} MW`, 16, h - 14);
    }
  }

  // Stage 1D Canvas: Hearth Tapping, Oxygen Ladle Refining & Silvery MG-Si Ingots
  function drawTappingIngotScene(ctx, w, h, nowMs) {
    // 1. Right wall of Furnace + Open Tap-Hole
    const fRight = w * 0.28;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.fillRect(16, 40, fRight - 16, h - 75);
    ctx.strokeRect(16, 40, fRight - 16, h - 75);

    // Hot hearth glow inside furnace cutout
    const hearthGrad = ctx.createLinearGradient(16, h - 170, fRight, h - 40);
    hearthGrad.addColorStop(0, '#f97316');
    hearthGrad.addColorStop(1, '#fde047');
    ctx.fillStyle = hearthGrad;
    ctx.fillRect(24, h - 150, fRight - 42, 108);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.fillText('SAF HEARTH', 26, 62);
    ctx.fillText('1,900°C', 26, 78);

    // Transfer Ladle (Center)
    const ladleX = w * 0.48;
    const ladleY = h * 0.56;
    const ladleW = 104;
    const ladleH = 92;

    // Casting Mold (Right)
    const moldX = w * 0.72;
    const moldY = h * 0.68;
    const moldW = Math.min(130, w * 0.23);
    const moldH = 54;

    // Tapping stream (Furnace -> Ladle)
    if (state.tapped) {
      const flowPulse = Math.sin(nowMs * 0.025) * 2;
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(fRight - 18, h - 102);
      ctx.quadraticCurveTo((fRight + ladleX) / 2, h - 98 + flowPulse, ladleX - 18, ladleY - 12);
      ctx.stroke();
      ctx.restore();
    }

    // Ladle Shell
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ladleX - ladleW / 2, ladleY - ladleH / 2);
    ctx.lineTo(ladleX - ladleW * 0.42, ladleY + ladleH / 2);
    ctx.lineTo(ladleX + ladleW * 0.42, ladleY + ladleH / 2);
    ctx.lineTo(ladleX + ladleW / 2, ladleY - ladleH / 2);
    ctx.stroke();
    ctx.fill();

    // Molten Silicon inside Ladle + Oxygen Lance Bubbling
    if (state.tapped) {
      const liqGrad = ctx.createLinearGradient(0, ladleY - 22, 0, ladleY + ladleH / 2);
      liqGrad.addColorStop(0, '#fb923c');
      liqGrad.addColorStop(1, '#ea580c');
      ctx.fillStyle = liqGrad;
      ctx.fillRect(ladleX - ladleW * 0.4, ladleY - 18, ladleW * 0.8, ladleH / 2 + 12);

      // Slag skim layer when Oxygen Refining ON
      if (state.oxygenRefine) {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(ladleX - ladleW * 0.4, ladleY - 24, ladleW * 0.8, 6);
        // Vertical O2 Gas Lance
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ladleX + 12, 34);
        ctx.lineTo(ladleX + 12, ladleY + 12);
        ctx.stroke();
        // O2 bubbles purging Ca & Al
        for (let b = 0; b < 7; b++) {
          const by = ladleY + 12 - ((nowMs * 0.06 + b * 11) % 34);
          ctx.fillStyle = '#7dd3fc';
          ctx.beginPath();
          ctx.arc(ladleX + 12 + Math.sin(nowMs * 0.01 + b) * 8, by, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('O₂ LANCE REFINING', ladleX + 12, 26);
      }

      // Pouring stream from Ladle -> Mold when Cast clicked
      if (state.solidified) {
        ctx.save();
        ctx.strokeStyle = state.coolProgress > 0.7 ? '#cbd5e1' : '#fb923c';
        ctx.lineWidth = 5 * (1 - state.coolProgress * 0.7);
        if (ctx.lineWidth > 0.5) {
          ctx.beginPath();
          ctx.moveTo(ladleX + ladleW * 0.45, ladleY - 12);
          ctx.quadraticCurveTo((ladleX + moldX + moldW / 2) / 2, ladleY + 4, moldX + moldW * 0.4, moldY);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Cast-Iron Ingot Mold
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.fillRect(moldX, moldY, moldW, moldH);
    ctx.strokeRect(moldX, moldY, moldW, moldH);

    if (state.solidified) {
      // Transition from molten orange -> sparkling silvery-metallic polycrystalline MG-Si!
      const c = state.coolProgress;
      const r = Math.round(249 - c * 105);
      const g = Math.round(115 + c * 62);
      const b = Math.round(22 + c * 176);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(moldX + 5, moldY + 6, moldW - 10, moldH - 12);

      // Metallic silicon facets after cooling
      if (c > 0.55) {
        ctx.strokeStyle = `rgba(255,255,255,${(c - 0.55) * 1.4})`;
        ctx.lineWidth = 1;
        for (let f = 1; f < 5; f++) {
          ctx.beginPath();
          ctx.moveTo(moldX + 5 + (moldW - 10) * (f / 5), moldY + 6);
          ctx.lineTo(moldX + (moldW - 10) * (f / 5) + 12, moldY + moldH - 6);
          ctx.stroke();
        }
      }
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 11px Outfit, sans-serif';
    ctx.fillText('Refining Ladle', ladleX, h - 22);
    ctx.fillText(state.solidified ? (state.coolProgress > 0.8 ? 'MG-Si Ingot (Solid)' : 'Cooling Cast Ingot...') : 'Cast-Iron Mold', moldX + moldW / 2, h - 22);
    ctx.textAlign = 'left';

    if (!state.tapped) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 12px Outfit, sans-serif';
      ctx.fillText('Click "Tap Liquid Silicon" in the control deck to pour ~1,600°C molten silicon!', w * 0.34, 48);
    }
  }

  // ── Draw Atomic Scale Carbothermic Reduction Canvas ──────────────────────
  function drawAtomicScene(nowMs) {
    if (!atomicCanvas || !atomicCtx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = atomicCanvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(180, Math.round(rect.height));
    if (atomicCanvas.width !== w * dpr || atomicCanvas.height !== h * dpr) {
      atomicCanvas.width = w * dpr;
      atomicCanvas.height = h * dpr;
    }

    const ctx = atomicCtx;
    ctx.save();
    ctx.scale(dpr, dpr);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? '#080d1a' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const tNorm = Math.max(0, Math.min(1, (state.tempC - 1300) / 700));
    const vibAmp = state.tempC < 1000 ? 1.5 : (2 + tNorm * 5.5);
    const reacted = state.batchLoaded && state.tempC >= 1780;

    // Header inside atomic viewport
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    const hdrMsg = reacted
      ? (w < 460 ? 'REACTION: C + O → CO↑ rises, pure Si pools!' : 'REACTION ACTIVE: Carbon steals Oxygen → 2 CO↑ rises, pure Si pools!')
      : (w < 460 ? 'LATTICE: Raise Temp ≥ 1,800°C to reduce SiO₂' : 'CRYSTAL LATTICE: Raise Arc Temp ≥ 1,800°C to break Si–O bonds');
    ctx.fillText(hdrMsg, 14, 22);

    const midY = h * 0.58;
    state.atoms.forEach((a, idx) => {
      const x = a.baseX * w;
      const vx = Math.sin(nowMs * 0.015 + a.phase) * vibAmp;
      const vy = Math.cos(nowMs * 0.018 + a.phase) * vibAmp;

      // Silicon atom (silvery blue-slate)
      const siY = reacted ? midY + 26 + vy * 0.4 : midY + vy;
      const siX = x + vx;
      ctx.fillStyle = reacted ? '#38bdf8' : '#64748b';
      ctx.beginPath();
      ctx.arc(siX, siY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Si', siX, siY + 3.5);

      // 2 Oxygen atoms (red) + 2 Carbon atoms (charcoal)
      const drift = reacted ? (((nowMs * 0.00035 + a.coDrift) % 1)) : 0;
      for (let pair = 0; pair < 2; pair++) {
        const dx = pair === 0 ? -17 : 17;
        if (!reacted) {
          // Bonded Si-O + nearby C
          const ox = siX + dx;
          const oy = siY - 19 + vy * 0.6;
          ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(siX, siY); ctx.lineTo(ox, oy); ctx.stroke();

          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px JetBrains Mono, monospace';
          ctx.fillText('O', ox, oy + 2.5);

          const cxAtom = x + dx * 1.1;
          const cyAtom = midY - 46 + vx * 0.5;
          ctx.fillStyle = isDark ? '#cbd5e1' : '#1e293b';
          ctx.beginPath(); ctx.arc(cxAtom, cyAtom, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
          ctx.fillText('C', cxAtom, cyAtom + 2.8);
        } else {
          // Bonded CO molecule rising upward!
          const coX = x + dx * 0.9 + Math.sin(drift * 6 + idx) * 6;
          const coY = midY - 22 - drift * (h * 0.44);
          ctx.globalAlpha = Math.max(0.15, 1 - drift * 0.85);
          ctx.fillStyle = isDark ? '#cbd5e1' : '#1e293b';
          ctx.beginPath(); ctx.arc(coX - 5, coY, 6.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(coX + 5, coY, 6.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 7.5px JetBrains Mono, monospace';
          ctx.fillText('CO', coX, coY + 2.5);
          ctx.globalAlpha = 1;
        }
      }
      ctx.textAlign = 'left';
    });

    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  // ── Synchronize Telemetry, Mass Balance, Alerts, Missions & Assay Card ──
  function updateUI() {
    const m = computeMetrics();

    // Update top metric cards
    setText('val-temp', `${Math.round(state.tempC)} °C`);
    setText('sub-temp',
      state.tempC < 1414 ? 'Solid charge (<1414°C melt)'
        : state.tempC < 1800 ? 'Intermediate SiC crust forming'
          : state.tempC <= 2050 ? 'Prime Reduction (~1,900°C)'
            : 'Overheat (SiO vapor escaping!)');

    setText('val-purity', state.moltenPct > 5 ? `${m.purityPct.toFixed(2)}%` : '—');
    setText('sub-purity', `~${m.totalImpurPPM.toLocaleString()} ppm impurities (Fe/Al/Ca)`);

    setText('val-yield', `${m.yieldPct.toFixed(1)}%`);
    setText('sub-yield', `${Math.round(m.totalMetalKg)} kg MG-Si / 1,000 kg ore`);

    setText('val-energy', m.energyPerKg > 0 ? `${m.energyPerKg.toFixed(1)} kWh/kg` : '0 kWh/kg');
    setText('sub-energy', `${state.powerMW} MW electric arc input`);

    // Slider labels
    setText('lbl-carbon-val', `${state.carbonRatio.toFixed(2)} : 1`);
    setText('lbl-wood-val', `${state.woodChipsPct}% chips`);
    setText('lbl-power-val', `${state.powerMW} MW`);

    // Status pill & Operator Alert Banner
    const pill = document.getElementById('furnace-status-pill');
    const alertBox = document.getElementById('operator-alert');
    if (alertBox) {
      let cls = 'info';
      let msg = '<strong>Furnace Ready:</strong> Select silica feedstock & load charge batch, then ignite arcs to ≥ 1,850°C.';
      if (state.gasPressure > 42) {
        cls = 'err';
        msg = '<strong>⚠ Furnace Overpressure Alert:</strong> Fine silica sand is trapping CO gas bubbles! Switch to lump quartzite or add ≥ 30% wood chips.';
      } else if (state.tempC < 1414) {
        cls = 'warn';
        msg = '<strong>Below Melt Threshold:</strong> Temperature is below Silicon melting point (1,414°C). Increase Power above 28 MW.';
      } else if (state.carbonRatio > 2.2) {
        cls = 'warn';
        msg = '<strong>Excess Carbon (SiC Buildup):</strong> C/SiO₂ ratio above 2.15 forms solid Silicon Carbide crust in the hearth. Lower toward 2.00.';
      } else if (state.carbonRatio < 1.8) {
        cls = 'warn';
        msg = '<strong>Carbon Starved:</strong> Too little Carbon leaves unreduced molten SiO₂ slag and drops Si yield.';
      } else if (state.tempC > 2080) {
        cls = 'warn';
        msg = '<strong>Excessive Arc Heat:</strong> Above 2,080°C, volatile SiO gas escapes out the flue stack—reducing silicon recovery.';
      } else if (state.solidified && m.purityPct >= 98.0) {
        cls = 'ok';
        msg = `<strong>MG-Si Cast Complete (${m.purityPct.toFixed(2)}% Si):</strong> Silvery polycrystalline metallurgical silicon ingots produced cleanly!`;
      } else if (state.tempC >= 1820) {
        cls = 'ok';
        msg = '<strong>Optimal Smelting Zone:</strong> Blinding 1,900°C arcs cleanly drive SiO + SiC → 2 Si(l) + CO↑. Ready to tap liquid silicon!';
      }
      if (alertBox.dataset.lastMsg !== msg || alertBox.className !== `s2s-alert ${cls}`) {
        alertBox.className = `s2s-alert ${cls}`;
        alertBox.innerHTML = msg;
        alertBox.dataset.lastMsg = msg;
      }
      if (pill) {
        pill.textContent = state.solidified ? 'CAST COMPLETE' : (state.tapped ? 'TAPPING' : `${Math.round(state.tempC)}°C`);
      }
    }

    // Button states
    const tapBtn = document.getElementById('btn-tap');
    const castBtn = document.getElementById('btn-cast');
    if (tapBtn) tapBtn.disabled = !state.batchLoaded || state.tempC < 1750 || state.moltenPct < 25;
    if (castBtn) castBtn.disabled = !state.batchLoaded || state.tempC < 1750;

    // Mass balance breakdown bars (1000kg feed + carbonKg -> Metal + CO gas + Slag)
    const totalIn = m.feedKg + m.carbonKg;
    const metalW = (m.totalMetalKg / totalIn) * 100;
    const coW = (m.coOffGasKg / totalIn) * 100;
    const slagW = Math.max(0, 100 - metalW - coW);
    setStyleW('bar-si', metalW);
    setStyleW('bar-co', coW);
    setStyleW('bar-slag', slagW);

    setText('mass-quartz', `${m.feedKg.toFixed(0)} kg (${m.ore.sio2}% SiO₂)`);
    setText('mass-carbon', `${m.carbonKg.toFixed(0)} kg (${state.carbonRatio.toFixed(2)}× molar C)`);
    setText('mass-si', `${m.totalMetalKg.toFixed(1)} kg (${m.purityPct.toFixed(2)}% Si)`);
    setText('mass-co', `${m.coOffGasKg.toFixed(1)} kg CO↑`);
    setText('mass-slag', `${m.slagSiCKg.toFixed(1)} kg Slag / SiC`);

    // Update Assay Certificate comparison to 11N Semiconductor Grade
    setText('assay-purity', `${m.purityPct.toFixed(2)}%`);
    setText('assay-ppm', `${m.totalImpurPPM.toLocaleString()} ppm`);
    const gapFactor = Math.max(1, Math.round(m.totalImpurPPM / 0.001));
    setText('assay-gap', `${(gapFactor / 1e6).toFixed(1)}M× purer needed`);
    setText('assay-fe', `${Math.round((m.feImpurKg / Math.max(1, m.totalMetalKg)) * 1e6).toLocaleString()} ppm`);
    setText('assay-al', `${Math.round(((m.alImpurKg + m.caImpurKg) / Math.max(1, m.totalMetalKg)) * 1e6).toLocaleString()} ppm`);

    // Update Missions checklist
    setMission('mis-beach', state.missions.beachTested);
    setMission('mis-porous', state.missions.porousBed);
    setMission('mis-smelt', state.missions.optimalSmelt);
    setMission('mis-ingot', state.missions.ingotCast);
  }

  function setText(id, txt) {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  function setStyleW(id, pct) {
    const el = document.getElementById(id);
    if (el) el.style.width = `${Math.max(2, Math.min(100, pct)).toFixed(1)}%`;
  }

  function setMission(id, done) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('passed', !!done);
    const box = el.querySelector('.mis-chk');
    if (box) box.textContent = done ? '✔' : '○';
  }

  function setDepth(depth) {
    state.depth = depth;
    document.documentElement.setAttribute('data-depth', depth);
    document.querySelectorAll('.s2s-depth-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.depth === depth);
    });
  }

  function answerQuiz(qIdx, optIdx, isCorrect, btnEl) {
    const wrap = btnEl.closest('.s2s-quiz-item');
    if (!wrap) return;
    wrap.querySelectorAll('.s2s-quiz-opt').forEach(b => {
      b.classList.remove('correct', 'wrong');
    });
    btnEl.classList.add(isCorrect ? 'correct' : 'wrong');
    const fb = wrap.querySelector('.s2s-quiz-fb');
    if (fb) fb.style.display = 'block';
  }

  function toggleRoadmapMobile() {
    const rm = document.getElementById('s2s-roadmap');
    if (rm) rm.classList.toggle('collapsed-mobile');
  }

  // ── Loop & Boot ──────────────────────────────────────────────────────────
  function loop(ts) {
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    stepPhysics(dt);
    drawFurnaceScene(ts);
    drawAtomicScene(ts);
    updateUI();
    requestAnimationFrame(loop);
  }

  document.addEventListener('DOMContentLoaded', () => {
    furnaceCanvas = document.getElementById('furnace-canvas');
    atomicCanvas = document.getElementById('atomic-canvas');
    if (furnaceCanvas) furnaceCtx = furnaceCanvas.getContext('2d');
    if (atomicCanvas) atomicCtx = atomicCanvas.getContext('2d');

    initParticles();
    setDepth('school');

    // Collapse roadmap drawer by default on narrow phones/tablets
    if (window.innerWidth <= 1120) {
      const rm = document.getElementById('s2s-roadmap');
      if (rm) rm.classList.add('collapsed-mobile');
    }

    // Wire sliders
    const cr = document.getElementById('ctrl-carbon');
    if (cr) cr.addEventListener('input', e => { state.carbonRatio = parseFloat(e.target.value); updateUI(); });

    const wc = document.getElementById('ctrl-wood');
    if (wc) wc.addEventListener('input', e => { state.woodChipsPct = parseInt(e.target.value, 10); updateUI(); });

    const pw = document.getElementById('ctrl-power');
    if (pw) pw.addEventListener('input', e => { state.powerMW = parseInt(e.target.value, 10); updateUI(); });

    const ox = document.getElementById('ctrl-oxygen');
    if (ox) ox.addEventListener('change', e => { state.oxygenRefine = !!e.target.checked; updateUI(); });

    // Expose safe UI actions
    window.S2S = {
      setStage,
      selectOre,
      loadChargeBatch,
      tapFurnace,
      castAndCoolIngot,
      resetSimulation,
      setDepth,
      answerQuiz,
      toggleRoadmapMobile,
      getState: () => ({ ...state }),
      getMetrics: computeMetrics
    };

    requestAnimationFrame(loop);
  });
})();
