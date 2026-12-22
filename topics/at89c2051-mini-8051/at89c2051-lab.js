/* ==========================================================================
   EcrioniX — AT89C2051 (Mini 8051) Interactive Lab Engine
   1. 20-Pin PDIP Interactive Pinout Explorer (doc0368 datasheet-accurate)
   2. 4-Layer Chip Dismantling / Teardown & X-Ray Die Explorer
   3. Live Internal Architecture Bus Tracer & Analog Comparator Lab
   4. 128-Byte Internal RAM Map (00H–7FH) Visualizer
   ========================================================================== */
(function () {
  'use strict';

  /* ── Official Atmel/Microchip doc0368 20-Pin Configuration ────────────── */
  const PINS = {
    1: {
      name: 'RST / VPP', alt: 'Active-HIGH Reset / +12V Prog', group: 'power',
      pullup: 'Internal pull-down (for reset stability)',
      current: 'Input (12V VPP only during parallel Flash programming)',
      desc: 'Holding RST HIGH for at least 2 machine cycles (24 oscillator periods) while the oscillator is running resets the AT89C2051. Also receives +12V VPP to enter Flash parallel programming mode.',
      tip: 'Standard Power-On Reset: 10 µF capacitor to VCC and 8.2 kΩ resistor to GND.'
    },
    2: {
      name: 'P3.0', alt: 'RXD (UART Receive)', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 0 bidirectional I/O line with internal pull-up. Alternate function is full-duplex UART serial data receive input (RXD).',
      tip: 'Connect to USB-to-TTL adapter TX pin (5V/logic-matched) for serial comms.'
    },
    3: {
      name: 'P3.1', alt: 'TXD (UART Transmit)', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 1 bidirectional I/O line with internal pull-up. Alternate function is full-duplex UART serial data transmit output (TXD).',
      tip: 'Pair with an 11.0592 MHz crystal (TH1 = 0xFD, SMOD = 0) for exact 9600 bps.'
    },
    4: {
      name: 'XTAL2', alt: 'Oscillator Amplifier Output', group: 'clock',
      pullup: 'Analog oscillator pin',
      current: 'Drive crystal only (no heavy digital load)',
      desc: 'Output from the inverting on-chip oscillator amplifier. Connects to one leg of the quartz crystal and a ~30 pF load capacitor to GND.',
      tip: 'Leave floating if driving XTAL1 directly from an external CMOS clock.'
    },
    5: {
      name: 'XTAL1', alt: 'Oscillator Amplifier Input', group: 'clock',
      pullup: 'Analog oscillator pin',
      current: 'Input (0 Hz static up to 24 MHz)',
      desc: 'Input to the inverting oscillator amplifier and internal clock generator. AT89C2051 is fully static (0 Hz to 24 MHz), so you can even single-step its clock in labs!',
      tip: 'Keep crystal + 30 pF caps physically close to Pins 4 & 5.'
    },
    6: {
      name: 'P3.2', alt: 'INT0\' (External Interrupt 0)', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 2 bidirectional I/O. Alternate function is active-LOW / falling-edge External Interrupt 0 (vector 0003H, controlled by IT0/EX0).',
      tip: 'Wire a push-button to GND for instant edge-triggered interrupt wake/demo.'
    },
    7: {
      name: 'P3.3', alt: 'INT1\' (External Interrupt 1)', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 3 bidirectional I/O. Alternate function is active-LOW / falling-edge External Interrupt 1 (vector 0013H, controlled by IT1/EX1).',
      tip: 'Great for rotary encoders or secondary stop/emergency button interrupts.'
    },
    8: {
      name: 'P3.4', alt: 'T0 (Timer 0 External Input)', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 4 bidirectional I/O. When Timer 0 is configured in Counter mode (C/T = 1), falling edges on T0 increment TL0/TH0.',
      tip: 'Counts external pulses up to f_osc / 24 (1 MHz max at 24 MHz crystal).'
    },
    9: {
      name: 'P3.5', alt: 'T1 (Timer 1 External Input)', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 5 bidirectional I/O. Alternate external counter input for 16-bit Timer/Counter 1 when C/T = 1 in TMOD.',
      tip: 'Use Timer 1 in Mode 2 for UART baud rates and keep P3.5 free as GPIO.'
    },
    10: {
      name: 'GND', alt: '0V Ground Reference', group: 'power',
      pullup: 'Power rail',
      current: 'Return path for up to 80 mA total sink',
      desc: 'Circuit Ground (0V). All LED sink currents flowing into Port 1 & Port 3 exit the silicon die through this pin.',
      tip: 'Place a 100 nF ceramic decoupling capacitor close between Pin 20 (VCC) and Pin 10 (GND).'
    },
    11: {
      name: 'P3.7', alt: 'General-Purpose I/O', group: 'p3',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (80 mA total chip limit)',
      desc: 'Port 3 bit 7 bidirectional I/O line. Notice P3.6 is NOT on the package — it is hard-wired internally to the on-chip Analog Comparator output!',
      tip: 'Remember: Port 3 has 7 external pins (P3.0–P3.5, P3.7); P3.6 lives strictly inside silicon.'
    },
    12: {
      name: 'P1.0', alt: 'AIN0 (Comparator + Input)', group: 'analog',
      pullup: 'NO internal pull-up! (External required)',
      current: '20 mA max sink (open-drain style without pull-up)',
      desc: 'Port 1 bit 0 & non-inverting (+) input of the precision on-chip Analog Comparator. Because P1.0 omits the internal pull-up transistor, it requires an external pull-up (e.g., 10 kΩ) for normal digital output/input!',
      tip: 'Write 1 to P1.0 (SETB P1.0) before using AIN0 as an analog voltage input.'
    },
    13: {
      name: 'P1.1', alt: 'AIN1 (Comparator − Input)', group: 'analog',
      pullup: 'NO internal pull-up! (External required)',
      current: '20 mA max sink (open-drain style without pull-up)',
      desc: 'Port 1 bit 1 & inverting (−) input of the precision on-chip Analog Comparator. When V(AIN0) > V(AIN1), internal SFR bit P3.6 reads 1; otherwise 0.',
      tip: 'Gotcha #1 for beginners: forgetting a 10 kΩ pull-up on P1.0/P1.1 when driving logic!'
    },
    14: {
      name: 'P1.2', alt: 'General-Purpose High-Sink I/O', group: 'p1',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (direct LED drive)',
      desc: 'Port 1 bit 2 bidirectional I/O with internal pull-up and 20 mA high-sink NMOS output driver — ideal for directly sinking LEDs (active-LOW).',
      tip: 'Wire VCC → 330 Ω resistor → LED anode → cathode → P1.2. Drive P1.2 = 0 for LED ON!'
    },
    15: {
      name: 'P1.3', alt: 'General-Purpose High-Sink I/O', group: 'p1',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (direct LED drive)',
      desc: 'Port 1 bit 3 bidirectional I/O with internal pull-up and direct LED sink capability.',
      tip: 'Respect the 80 mA combined chip sink limit if lighting multiple LEDs at once.'
    },
    16: {
      name: 'P1.4', alt: 'General-Purpose High-Sink I/O', group: 'p1',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (direct LED drive)',
      desc: 'Port 1 bit 4 bidirectional I/O with internal pull-up. Works cleanly for buzzer drivers, relays (via transistor), or LED matrices.',
      tip: 'Always write 1 to the port latch before reading a pin as a digital input.'
    },
    17: {
      name: 'P1.5', alt: 'General-Purpose High-Sink I/O', group: 'p1',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (direct LED drive)',
      desc: 'Port 1 bit 5 bidirectional I/O with internal pull-up. (Note: On the newer AT89S2051, P1.5–P1.7 also serve as SPI ISP pins MOSI/MISO/SCK; classic AT89C2051 uses parallel 12V programming instead.)',
      tip: 'Great for 7-segment display buses or LCD data nibbles (4-bit mode).'
    },
    18: {
      name: 'P1.6', alt: 'General-Purpose High-Sink I/O', group: 'p1',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (direct LED drive)',
      desc: 'Port 1 bit 6 bidirectional I/O with internal pull-up and 20 mA active-LOW sink buffer.',
      tip: 'On classic AT89C2051, P1.2–P1.7 are identical high-sink bidirectional CMOS pins.'
    },
    19: {
      name: 'P1.7', alt: 'General-Purpose High-Sink I/O', group: 'p1',
      pullup: 'Internal weak pull-up',
      current: '20 mA max sink (direct LED drive)',
      desc: 'Port 1 bit 7 (MSB) bidirectional I/O with internal pull-up and 20 mA direct LED sink driver.',
      tip: 'Note: During parallel Flash programming, P1 carries the low byte of program data.'
    },
    20: {
      name: 'VCC', alt: 'Power Supply (+2.7V to +6.0V)', group: 'power',
      pullup: 'Power rail',
      current: 'Typically ~5–15 mA active (100 µA-class idle/µA power-down)',
      desc: 'Positive supply voltage. Classic AT89C2051 supports 2.7V to 6.0V (rated up to 24 MHz on standard 5V -24PU/-24SU parts; 12 MHz across lower voltages).',
      tip: 'Always pair VCC (20) & GND (10) with a 100 nF ceramic bypass capacitor.'
    }
  };

  /* ── Silicon Die Conceptual Floorplan Blocks ────────────────────────── */
  const DIE_BLOCKS = {
    flash: {
      title: '2 KB Flash PEROM Array (0000H–07FFH)',
      detail: 'Non-volatile reprogrammable Flash program memory storing machine instructions and interrupt vectors (0000H–0023H). Rated for 1,000 write/erase cycles (doc0368); programmed via parallel 12V VPP on Pin 1 (no SPI ISP on classic AT89C2051).'
    },
    ram: {
      title: '128-Byte Internal SRAM (00H–7FH)',
      detail: 'Divided into 4 Register Banks (R0–R7 at 00H–1FH), 16 bytes of Bit-Addressable RAM (20H–2FH = 128 individual bits), and 80 bytes of General-Purpose Scratchpad / Stack (30H–7FH). Stack Pointer SP resets to 07H.'
    },
    cpu: {
      title: '8-Bit MCS-51 CPU, ALU & Registers',
      detail: 'Executes the full industry-standard MCS-51 instruction set: 8-bit ALU (ADD, SUBB, MUL AB, DIV AB, AND, OR, XOR, rotates), Accumulator (ACC, E0H), B register (F0H), PSW flags (D0H), PC (16-bit), and DPTR (82H–83H). 1 machine cycle = 12 oscillator periods.'
    },
    ctrl: {
      title: 'Timing, Control & Instruction Decoder',
      detail: 'Decodes fetched opcodes from Flash into micro-control signals across 6 states (S1–S6, 2 clock phases each = 12 clocks/machine cycle). Handles Idle mode (clocks off to CPU only) and Power-Down mode (stops oscillator completely).'
    },
    timers: {
      title: 'Dual 16-Bit Timer/Counters (T0 & T1)',
      detail: 'Independent Timer 0 (TH0/TL0, 8CH/8AH) and Timer 1 (TH1/TL1, 8DH/8BH) controlled by TMOD (89H) and TCON (88H). Supports Modes 0–3 including 8-bit auto-reload (Mode 2) for exact UART baud-rate generation.'
    },
    uart: {
      title: 'Full-Duplex Programmable UART',
      detail: 'Dedicated hardware serial engine sharing P3.0 (RXD) & P3.1 (TXD) via SCON (98H) and SBUF (99H). Interrupt flags RI & TI are logically OR’d into shared vector 0023H and must be cleared manually in software.'
    },
    comp: {
      title: 'Precision Analog Comparator (P1.0/P1.1 → P3.6)',
      detail: 'Unique to the 20-pin 2051 family! Compares voltage on AIN0 (P1.0, +) vs AIN1 (P1.1, −). Output is hard-wired internally to P3.6 (readable in code as 1 or 0; NOT a physical package pin). Classic AT89C2051 has NO ACSR register and NO comparator interrupt.'
    },
    irq: {
      title: 'Interrupt Controller (6 Sources / 5 Vectors)',
      detail: '2-level priority controller governed by IE (A8H, global enable EA = IE.7) and IP (B8H). Vectors: INT0 (0003H), TF0 (000BH), INT1 (0013H), TF1 (001BH), and Serial RI/TI (0023H).'
    },
    osc: {
      title: 'Static Oscillator & Reset Logic',
      detail: 'Inverting amplifier connected between XTAL1 (Pin 5) and XTAL2 (Pin 4). Fully static CMOS design operates from 0 Hz to 24 MHz. Power-on/active-HIGH reset on Pin 1 initializes all SFRs cleanly.'
    },
    io: {
      title: 'High-Sink Port 1 & Port 3 Drivers (20 mA)',
      detail: '15 programmable bidirectional pins (P1.0–P1.7, P3.0–P3.5, P3.7). Port output NMOS transistors sink up to 20 mA each (80 mA total chip max) to drive LEDs directly with resistors. Note: P1.0 & P1.1 lack internal pull-ups!'
    }
  };

  /* ── Verified AT89C2051 Simulation Programs ─────────────────────────── */
  const PROGRAMS = {
    blink: {
      title: 'Active-LOW LED Blink (P1.2)',
      note: 'Because Port 1 pins sink 20 mA, clearing P1.2 to 0 pulls current from VCC through the LED (ON!), while setting P1.2 to 1 turns it OFF.',
      steps: [
        { asm: 'MOV P1, #0FFH', pc: '0x0000', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→io', msg: 'Write 1 to all P1 latches (all active-LOW LEDs OFF; pins ready as inputs/high).' },
        { asm: 'CLR P1.2', pc: '0x0003', acc: '0x00', psw: '0x00', p1: 0xFB, bus: 'flash→ctrl→io', msg: 'Clear P1.2 to 0 → Pin 14 sinks ~9 mA through 330 Ω resistor → LED D2 turns ON!' },
        { asm: 'ACALL DELAY', pc: '0x0005', acc: '0x00', psw: '0x00', p1: 0xFB, bus: 'flash→ctrl→ram', msg: 'Push return address onto Stack (SP: 07H → 09H) and loop DJNZ delay.' },
        { asm: 'SETB P1.2', pc: '0x0007', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→io', msg: 'Set P1.2 back to 1 → NMOS sink shuts off → LED D2 turns OFF.' },
        { asm: 'SJMP LOOP', pc: '0x0009', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→cpu', msg: 'Jump back to 0x0003 (CLR P1.2) — repeats indefinitely!' }
      ]
    },
    comparator: {
      title: 'Analog Comparator (AIN0 vs AIN1 → P3.6)',
      note: 'Drag the AIN0 / AIN1 voltage sliders below! Software polls invisible internal bit P3.6 to react to analog voltages without needing an ADC.',
      steps: [
        { asm: 'SETB P1.0', pc: '0x0000', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→io', msg: 'Set P1.0 (AIN0, +) high-Z so analog voltage can enter the comparator.' },
        { asm: 'SETB P1.1', pc: '0x0002', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→io', msg: 'Set P1.1 (AIN1, −) high-Z reference input (external pull-up if digital).' },
        { asm: 'MOV C, P3.6', pc: '0x0004', acc: '0x00', psw: 'dynamic_cy', p1: 0xFF, bus: 'comp→ctrl→cpu', msg: 'Read internal comparator output bit P3.6 straight into Carry flag (CY)!' },
        { asm: 'JC TURN_ON', pc: '0x0006', acc: '0x00', psw: 'dynamic_cy', p1: 'dynamic_cmp_p1', bus: 'cpu→ctrl→io', msg: 'If CY = 1 (AIN0 > AIN1), drive P1.7 = 0 to illuminate the indicator LED!' },
        { asm: 'SJMP POLL', pc: '0x0008', acc: '0x00', psw: 'dynamic_cy', p1: 'dynamic_cmp_p1', bus: 'flash→ctrl→comp', msg: 'Continuously monitor voltage threshold with zero external comparator IC!' }
      ]
    },
    uart: {
      title: "UART Transmit 'H' (9600 bps @ 11.0592 MHz)",
      note: 'Exact math: TH1 = 256 − (11,059,200 / (384 × 9600)) = 256 − 3 = 253 = 0FDH (0.00% baud error!).',
      steps: [
        { asm: 'MOV TMOD, #20H', pc: '0x0000', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→timers', msg: 'Configure Timer 1 in Mode 2 (8-bit auto-reload) for continuous baud ticks.' },
        { asm: 'MOV TH1, #0FDH', pc: '0x0003', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→timers', msg: 'Load reload register TH1 = 0xFD (253) → overflow every 3 machine cycles.' },
        { asm: 'MOV SCON, #50H', pc: '0x0006', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→uart', msg: 'Mode 1 UART: 8 data bits, 1 start, 1 stop, REN=1 (9600 bps exact!).' },
        { asm: 'SETB TR1', pc: '0x0009', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→timers', msg: 'Start Timer 1 — baud-rate clock now feeds UART transmitter/receiver.' },
        { asm: 'MOV A, #48H', pc: '0x000B', acc: '0x48', psw: '0x00', p1: 0xFF, bus: 'flash→cpu', msg: "Load ASCII 'H' (0x48 = 01001000b) into Accumulator ACC." },
        { asm: 'MOV SBUF, A', pc: '0x000D', acc: '0x48', psw: '0x00', p1: 0x7F, bus: 'cpu→uart→io', msg: "Write 0x48 to SBUF (99H) → shifts serially out Pin 3 (P3.1 / TXD)!" }
      ]
    },
    timer: {
      title: 'Timer 0 Exact 5 ms Delay (100 Hz Square Wave)',
      note: 'At 11.0592 MHz, 1 machine cycle = 12/11.0592 MHz = 1.085 µs. Counting 4,608 ticks (0x10000 − 0xEE00) gives exactly 5.000 ms!',
      steps: [
        { asm: 'MOV TMOD, #01H', pc: '0x0000', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→timers', msg: 'Select Timer 0 Mode 1: 16-bit timer counting up to 0xFFFF.' },
        { asm: 'MOV TH0, #0EEH', pc: '0x0003', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→timers', msg: 'Preload TH0:TL0 = 0xEE00 (60,928) → 4,608 ticks left until overflow.' },
        { asm: 'SETB TR0', pc: '0x0006', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'flash→ctrl→timers', msg: 'Start Timer 0! Counts internal f_osc / 12 (921.6 kHz).' },
        { asm: 'JNB TF0, WAIT', pc: '0x0008', acc: '0x00', psw: '0x00', p1: 0xFF, bus: 'timers→ctrl', msg: 'Wait until 0xFFFF → 0x0000 overflow sets TF0 = 1 after exactly 5.00 ms.' },
        { asm: 'CPL P1.4', pc: '0x000B', acc: '0x00', psw: '0x00', p1: 0xEF, bus: 'flash→ctrl→io', msg: 'Complement P1.4 → exact 100 Hz square wave (5 ms ON, 5 ms OFF)!' }
      ]
    }
  };

  /* ── State ──────────────────────────────────────────────────────────── */
  const state = {
    selectedPin: 12,
    pinFilter: 'all',
    teardownLayer: 0, // 0=Package, 1=Leadframe/Bond, 2=Silicon Die, 3=X-Ray
    selectedBlock: 'comp',
    programKey: 'blink',
    stepIdx: 0,
    playing: false,
    playTimer: null,
    ain0: 3.1,
    ain1: 2.5
  };

  /* ── Pinout Inspector ───────────────────────────────────────────────── */
  function selectPin(num) {
    const p = PINS[num];
    if (!p) return;
    state.selectedPin = num;
    document.querySelectorAll('.mcu-pin-hit').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.pin) === num);
    });
    const host = document.getElementById('pin-inspector-card');
    if (!host) return;
    const isWarn = num === 12 || num === 13 || num === 1 || num === 11;
    host.innerHTML = `
      <div class="pi-top">
        <span class="pi-num">PIN ${num}</span>
        <span class="pi-group pi-g-${p.group}">${p.group.toUpperCase()}</span>
      </div>
      <div class="pi-name">${p.name}</div>
      <div class="pi-alt">${p.alt}</div>
      <div class="pi-row"><span>Internal Pull-up:</span> <strong class="${num === 12 || num === 13 ? 'txt-warn' : ''}">${p.pullup}</strong></div>
      <div class="pi-row"><span>Current Rating:</span> <strong>${p.current}</strong></div>
      <p class="pi-desc">${p.desc}</p>
      <div class="pi-tip ${isWarn ? 'warn' : ''}"><strong>Lab Tip:</strong> ${p.tip}</div>
    `;
  }

  function filterPins(group) {
    state.pinFilter = group;
    document.querySelectorAll('.pin-flt-btn').forEach(b => b.classList.toggle('active', b.dataset.flt === group));
    document.querySelectorAll('.mcu-pin-hit').forEach(el => {
      const n = Number(el.dataset.pin);
      const match = group === 'all' || (PINS[n] && PINS[n].group === group);
      el.classList.toggle('dim', !match);
    });
  }

  /* ── Chip Dismantling / Teardown Layers ─────────────────────────────── */
  function setTeardownLayer(val) {
    const layer = Math.max(0, Math.min(3, Number(val)));
    state.teardownLayer = layer;
    const slider = document.getElementById('teardown-slider');
    if (slider && Number(slider.value) !== layer) slider.value = String(layer);

    document.querySelectorAll('.td-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.layer) === layer));

    const pkg = document.getElementById('layer-package');
    const lead = document.getElementById('layer-leadframe');
    const die = document.getElementById('layer-die');
    const note = document.getElementById('teardown-status');

    if (pkg && lead && die) {
      if (layer === 0) {
        pkg.style.opacity = '1';
        lead.style.opacity = '0';
        die.style.opacity = '0';
      } else if (layer === 1) {
        pkg.style.opacity = '0.08';
        lead.style.opacity = '1';
        die.style.opacity = '0.2';
      } else if (layer === 2) {
        pkg.style.opacity = '0.04';
        lead.style.opacity = '0.35';
        die.style.opacity = '1';
      } else {
        pkg.style.opacity = '0.32';
        lead.style.opacity = '0.85';
        die.style.opacity = '0.96';
      }
    }

    const labels = [
      'Layer 1/4: Matte Black Epoxy PDIP-20 Package (26.1 × 6.35 mm, 2.54 mm pin pitch)',
      'Layer 2/4: Decapsulated! Copper/Silver Leadframe, Die Paddle & 20 Gold Bond Wires',
      'Layer 3/4: Silicon Die Micro-Architecture (Conceptual Functional Floorplan — Click Any Block!)',
      'Layer 4/4: Translucent X-Ray View — External Pins Aligned Over Internal Silicon Subsystems'
    ];
    if (note) note.textContent = labels[layer];
  }

  function selectDieBlock(key) {
    const blk = DIE_BLOCKS[key];
    if (!blk) return;
    state.selectedBlock = key;
    document.querySelectorAll('.die-block').forEach(el => {
      el.classList.toggle('active', el.dataset.block === key);
    });
    const host = document.getElementById('die-inspector');
    if (host) {
      host.innerHTML = `<div class="di-title">${blk.title}</div><p class="di-text">${blk.detail}</p>`;
    }
  }

  /* ── Live Architecture Bus Simulator ────────────────────────────────── */
  function setProgram(key) {
    if (!PROGRAMS[key]) return;
    stopPlay();
    state.programKey = key;
    state.stepIdx = 0;
    document.querySelectorAll('.prog-btn').forEach(b => b.classList.toggle('active', b.dataset.prog === key));
    renderSimState();
  }

  function stepSim() {
    const prog = PROGRAMS[state.programKey];
    state.stepIdx = (state.stepIdx + 1) % prog.steps.length;
    renderSimState();
  }

  function resetSim() {
    stopPlay();
    state.stepIdx = 0;
    renderSimState();
  }

  function stopPlay() {
    state.playing = false;
    clearInterval(state.playTimer);
    state.playTimer = null;
    const btn = document.getElementById('sim-play-btn');
    if (btn) btn.textContent = 'Play Trace';
  }

  function togglePlay() {
    if (state.playing) {
      stopPlay();
    } else {
      state.playing = true;
      const btn = document.getElementById('sim-play-btn');
      if (btn) btn.textContent = 'Pause Trace';
      state.playTimer = setInterval(stepSim, 1150);
    }
  }

  function updateComparatorVoltages() {
    const s0 = document.getElementById('ain0-slider');
    const s1 = document.getElementById('ain1-slider');
    if (s0) state.ain0 = parseFloat(s0.value);
    if (s1) state.ain1 = parseFloat(s1.value);
    const v0 = document.getElementById('ain0-val');
    const v1 = document.getElementById('ain1-val');
    if (v0) v0.textContent = state.ain0.toFixed(1) + ' V';
    if (v1) v1.textContent = state.ain1.toFixed(1) + ' V';
    renderSimState();
  }

  function renderSimState() {
    const prog = PROGRAMS[state.programKey];
    const st = prog.steps[state.stepIdx];
    const cmpOut = state.ain0 > state.ain1 ? 1 : 0;

    // Update comparator readout globally
    const p36El = document.getElementById('cmp-p36-readout');
    if (p36El) {
      p36El.textContent = `P3.6 = ${cmpOut} (${cmpOut ? 'AIN0 > AIN1' : 'AIN0 ≤ AIN1'})`;
      p36El.className = 'cmp-pill ' + (cmpOut ? 'hi' : 'lo');
    }

    const pswVal = st.psw === 'dynamic_cy' ? (cmpOut ? '0x80 (CY=1)' : '0x00 (CY=0)') : st.psw;
    const p1Val = st.p1 === 'dynamic_cmp_p1' ? (cmpOut ? 0x7F : 0xFF) : st.p1;

    const noteEl = document.getElementById('sim-prog-note');
    if (noteEl) noteEl.textContent = prog.note;

    const listEl = document.getElementById('sim-code-list');
    if (listEl) {
      listEl.innerHTML = prog.steps.map((s, i) =>
        `<div class="sim-line${i === state.stepIdx ? ' active' : ''}" data-step="${i}" onclick="AT89Lab.jumpStep(${i})">` +
        `<span class="sl-pc">${s.pc}</span><span class="sl-asm">${s.asm}</span></div>`
      ).join('');
    }

    const msgEl = document.getElementById('sim-step-msg');
    if (msgEl) msgEl.textContent = `Step ${state.stepIdx + 1}/${prog.steps.length}: ${st.msg}`;

    const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    setTxt('reg-pc', st.pc);
    setTxt('reg-acc', st.acc);
    setTxt('reg-psw', pswVal);
    setTxt('reg-p1', '0x' + p1Val.toString(16).toUpperCase().padStart(2, '0'));
    setTxt('reg-p36', String(cmpOut));

    // Active-LOW LED bar for P1.7..P1.0
    const ledHost = document.getElementById('p1-led-bar');
    if (ledHost) {
      let html = '';
      for (let b = 7; b >= 0; b--) {
        const bit = (p1Val >> b) & 1;
        const sinking = bit === 0;
        const pullWarn = (b === 0 || b === 1) ? '*' : '';
        html += `<div class="p1-led${sinking ? ' on' : ''}" title="P1.${b} = ${bit} (${sinking ? 'Sinking LED ON' : 'OFF'})">` +
          `<div class="dot"></div><span>P1.${b}${pullWarn}</span><small>${bit}</small></div>`;
      }
      ledHost.innerHTML = html;
    }

    // Highlight active blocks in live bus tracer SVG
    const activeSet = new Set(st.bus.split('→'));
    document.querySelectorAll('#arch-bus-svg .bus-node').forEach(el => {
      el.classList.toggle('bus-active', activeSet.has(el.dataset.node));
    });
  }

  function jumpStep(i) {
    stopPlay();
    state.stepIdx = i;
    renderSimState();
  }

  /* ── 128-Byte Internal RAM Map Generator (00H–7FH) ──────────────────── */
  function buildRamMap() {
    const host = document.getElementById('ram-map-grid');
    if (!host) return;
    let html = '';
    for (let addr = 0; addr < 128; addr++) {
      let cls = 'ram-gen', info = 'General-Purpose Scratchpad / Stack (30H–7FH)';
      if (addr <= 0x07) { cls = 'ram-b0'; info = `Register Bank 0 (R${addr}) — default after Reset`; }
      else if (addr <= 0x0F) { cls = 'ram-b1'; info = `Register Bank 1 (R${addr - 0x08})`; }
      else if (addr <= 0x17) { cls = 'ram-b2'; info = `Register Bank 2 (R${addr - 0x10})`; }
      else if (addr <= 0x1F) { cls = 'ram-b3'; info = `Register Bank 3 (R${addr - 0x18})`; }
      else if (addr <= 0x2F) { cls = 'ram-bit'; info = `Bit-Addressable RAM (Bits ${(addr - 0x20) * 8}..${(addr - 0x20) * 8 + 7})`; }
      const hx = addr.toString(16).toUpperCase().padStart(2, '0') + 'H';
      html += `<button type="button" class="ram-cell ${cls}" onclick="AT89Lab.inspectRam(${addr})" title="${hx}: ${info}">${hx}</button>`;
    }
    host.innerHTML = html;
  }

  function inspectRam(addr) {
    const el = document.getElementById('ram-inspector');
    if (!el) return;
    const hx = '0x' + addr.toString(16).toUpperCase().padStart(2, '0');
    let region = 'General-Purpose Scratchpad / Stack (30H–7FH)';
    if (addr <= 0x07) region = `Bank 0 · Register R${addr} (active after Reset; PSW RS1:RS0 = 00)`;
    else if (addr <= 0x0F) region = `Bank 1 · Register R${addr - 8} (PSW RS1:RS0 = 01; SP=07H grows here first!)`;
    else if (addr <= 0x17) region = `Bank 2 · Register R${addr - 16} (PSW RS1:RS0 = 10)`;
    else if (addr <= 0x1F) region = `Bank 3 · Register R${addr - 24} (PSW RS1:RS0 = 11)`;
    else if (addr <= 0x2F) {
      const b0 = (addr - 0x20) * 8;
      region = `Bit-Addressable RAM · Bit addresses ${b0.toString(16).toUpperCase().padStart(2, '0')}H–${(b0 + 7).toString(16).toUpperCase().padStart(2, '0')}H`;
    }
    el.innerHTML = `<strong>${hx}</strong> — ${region}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    selectPin(12);
    setTeardownLayer(0);
    selectDieBlock('comp');
    buildRamMap();
    inspectRam(0x20);
    updateComparatorVoltages();
    renderSimState();

    window.AT89Lab = {
      selectPin,
      filterPins,
      setTeardownLayer,
      selectDieBlock,
      setProgram,
      stepSim,
      resetSim,
      togglePlay,
      jumpStep,
      updateComparatorVoltages,
      inspectRam,
      getState: () => ({ ...state })
    };
  });
})();
