<script>
  // Static, decorative illustrations shown on /demos until a real screenshot is dropped in.
  // Everything is sized in --u (1/720 of the frame width) so the mockup scales as one image.
  // The parent marks this aria-hidden and supplies the text alternative.

  /** @type {string} one of: inbox, chat, listings, chart */
  export let kind;
  export let title = '';

  const inbox = [
    { from: 'Website form', subject: 'Quote for a small website?', label: 'Lead', c: 'lead', draft: true },
    { from: 'Customer', subject: 'Login not working since Monday', label: 'Support', c: 'support' },
    { from: 'Supplier', subject: 'Invoice for November', label: 'Invoice', c: 'invoice' },
    { from: 'Weekly digest', subject: 'Five tools worth trying', label: 'Newsletter', c: 'news' }
  ];

  // Deterministic candle series: a gentle uptrend with a pullback, so the chart reads as real.
  const N = 30;
  const candles = [];
  let price = 100;
  for (let i = 0; i < N; i++) {
    const drift = i < 10 ? 0.9 : i < 17 ? -1.1 : 1.3;
    const wave = Math.sin(i * 1.7) * 1.6;
    const open = price;
    const close = price + drift + wave;
    const high = Math.max(open, close) + 1.2 + Math.abs(Math.cos(i * 2.3)) * 1.4;
    const low = Math.min(open, close) - 1.2 - Math.abs(Math.sin(i * 1.3)) * 1.4;
    candles.push({ open, close, high, low });
    price = close;
  }
  function ema(values, period) {
    const k = 2 / (period + 1);
    const out = [];
    values.forEach((v, i) => out.push(i === 0 ? v : v * k + out[i - 1] * (1 - k)));
    return out;
  }
  const closes = candles.map((c) => c.close);
  const fast = ema(closes, 5);
  const slow = ema(closes, 12);
  const lows = Math.min(...candles.map((c) => c.low)) - 6;
  const highs = Math.max(...candles.map((c) => c.high)) + 6;
  const W = 600;
  const H = 230;
  const step = W / N;
  const x = (i) => step * i + step / 2;
  const y = (v) => H - ((v - lows) / (highs - lows)) * H;
  const line = (arr) => arr.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const ribbon = `${line(fast)} ${slow
    .map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`)
    .reverse()
    .join(' ')}`;
  const bandUpper = line(slow.map((v) => v + 7));
  const bandLower = line(slow.map((v) => v - 7));
  const buyAt = 19;
  const sellAt = 9;
</script>

<div class="mock" data-kind={kind}>
  <div class="win">
    <div class="chrome">
      <span class="dot"></span><span class="dot"></span><span class="dot"></span>
      <span class="addr">{title}</span>
    </div>

    {#if kind === 'inbox'}
      <div class="inbox">
        {#each inbox as m}
          <div class="row">
            <span class="avatar c-{m.c}">{m.from[0]}</span>
            <span class="from">{m.from}</span>
            <span class="subject">{m.subject}</span>
            <span class="chips">
              {#if m.draft}<span class="chip chip-draft">Draft ready</span>{/if}
              <span class="chip c-{m.c}">{m.label}</span>
            </span>
          </div>
        {/each}
      </div>
      <div class="sheet">
        <div class="sheet-title">Inbox log · Google Sheet</div>
        <div class="grid-row head"><span>Time</span><span>From</span><span>Category</span><span>Action</span></div>
        <div class="grid-row"><span>9:12 am</span><span>Website form</span><span class="c-lead txt">Lead</span><span>Draft saved</span></div>
        <div class="grid-row"><span>9:20 am</span><span>Customer</span><span class="c-support txt">Support</span><span>Labelled</span></div>
      </div>
    {:else if kind === 'chat'}
      <div class="site">
        <div class="site-nav">
          <span class="brand">Margalla Smile Dental</span>
          <span class="pill"></span><span class="pill"></span><span class="pill pill-cta">Book</span>
        </div>
        <div class="site-body">
          <div class="hero-copy">
            <div class="h-line big"></div>
            <div class="h-line big short"></div>
            <div class="h-line"></div>
            <div class="h-line"></div>
            <div class="h-line short"></div>
          </div>
          <div class="chat">
            <div class="chat-head"><span class="live"></span>Clinic assistant</div>
            <div class="bubble user">Are you open on Saturday?</div>
            <div class="bubble bot">Yes, Saturdays 10 am to 2 pm. Shall I send a booking request for you?</div>
            <div class="bubble user">Yes, Saturday morning please.</div>
            <div class="chat-input"><span>Type a question</span><span class="send"></span></div>
          </div>
        </div>
      </div>
    {:else if kind === 'listings'}
      <div class="site">
        <div class="site-nav">
          <span class="brand">Blue Area Realty</span>
          <span class="pill"></span><span class="pill"></span><span class="pill pill-cta">Inquire</span>
        </div>
        <div class="re-hero">
          <div class="re-title">Homes and offices in Islamabad</div>
          <div class="re-search"><span>Search by sector</span><span class="re-btn">Search</span></div>
        </div>
        <div class="cards">
          {#each ['3-bed apartment', 'Office floor', 'Family house'] as t, i}
            <div class="lcard">
              <div class="lphoto p{i}"></div>
              <div class="ltitle">{t}</div>
              <div class="h-line short"></div>
            </div>
          {/each}
        </div>
        <span class="wa" title="WhatsApp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" /></svg>
        </span>
      </div>
    {:else if kind === 'chart'}
      <div class="chart">
        <div class="chart-head">
          <span class="sym">XAUUSD · 1H</span>
          <span class="legend"><i class="lg-ribbon"></i>trend ribbon</span>
          <span class="legend"><i class="lg-band"></i>volatility bands</span>
          <span class="legend mtf">4H confirms</span>
        </div>
        <svg viewBox="0 0 {W} {H}" preserveAspectRatio="none" class="plot">
          {#each [0.25, 0.5, 0.75] as g}
            <line x1="0" x2={W} y1={H * g} y2={H * g} class="gridline" />
          {/each}
          <polyline points={bandUpper} class="band" />
          <polyline points={bandLower} class="band" />
          <polygon points={ribbon} class="ribbon" />
          <polyline points={line(fast)} class="ema-fast" />
          <polyline points={line(slow)} class="ema-slow" />
          {#each candles as c, i}
            <line x1={x(i)} x2={x(i)} y1={y(c.high)} y2={y(c.low)} class={c.close >= c.open ? 'wick up' : 'wick down'} />
            <rect
              x={x(i) - step * 0.3}
              width={step * 0.6}
              y={y(Math.max(c.open, c.close))}
              height={Math.max(1.5, Math.abs(y(c.open) - y(c.close)))}
              class={c.close >= c.open ? 'body up' : 'body down'}
            />
          {/each}
          <polygon
            class="sig buy"
            points="{x(buyAt) - 7},{y(candles[buyAt].low) + 18} {x(buyAt) + 7},{y(candles[buyAt].low) + 18} {x(buyAt)},{y(candles[buyAt].low) + 7}"
          />
          <polygon
            class="sig sell"
            points="{x(sellAt) - 7},{y(candles[sellAt].high) - 18} {x(sellAt) + 7},{y(candles[sellAt].high) - 18} {x(sellAt)},{y(candles[sellAt].high) - 7}"
          />
        </svg>
        <div class="toast">
          <span class="bell"></span>
          <div>
            <div class="toast-title">Alert: trend up, bar closed</div>
            <div class="toast-sub">XAUUSD 1H · confirmed on 4H</div>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .mock {
    --u: calc(100cqw / 720);
    position: absolute;
    inset: 0;
    font-family: 'Inter', system-ui, sans-serif;
    color: var(--ink);
    /* Category colors, tuned for the light paper theme; dark overrides below. */
    --c-lead: #c2410c;
    --c-support: #2f6690;
    --c-invoice: #3f7a35;
    --c-news: #6b6359;
    --up: #3f7a35;
    --down: #b4402a;
  }
  :global([data-theme='dark']) .mock {
    --c-lead: #ea8a3e;
    --c-support: #7fb3d9;
    --c-invoice: #8cc07f;
    --c-news: #a99f92;
    --up: #8cc07f;
    --down: #e27d66;
  }

  .win {
    position: absolute;
    top: 7%;
    left: 6%;
    right: 6%;
    bottom: -2%;
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: calc(10 * var(--u)) calc(10 * var(--u)) 0 0;
    box-shadow: var(--shadow-hover);
    overflow: hidden;
  }
  .chrome {
    display: flex;
    align-items: center;
    gap: calc(6 * var(--u));
    height: calc(26 * var(--u));
    padding: 0 calc(12 * var(--u));
    border-bottom: 1px solid var(--line);
  }
  .dot {
    width: calc(8 * var(--u));
    height: calc(8 * var(--u));
    border-radius: 50%;
    background: var(--line);
  }
  .addr {
    margin-left: calc(10 * var(--u));
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: calc(10 * var(--u));
    color: var(--muted);
  }

  /* Category chips and text */
  .c-lead { --c: var(--c-lead); }
  .c-support { --c: var(--c-support); }
  .c-invoice { --c: var(--c-invoice); }
  .c-news { --c: var(--c-news); }
  .chip {
    font-size: calc(10.5 * var(--u));
    font-weight: 600;
    padding: calc(3 * var(--u)) calc(8 * var(--u));
    border-radius: 999px;
    background: color-mix(in srgb, var(--c) 14%, var(--bg-card));
    color: color-mix(in srgb, var(--c) 80%, var(--ink));
    border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
    white-space: nowrap;
  }
  .chip-draft {
    --c: var(--ink);
    background: var(--ink);
    color: var(--bg-card);
    border-color: var(--ink);
  }
  .txt {
    color: color-mix(in srgb, var(--c) 85%, var(--ink));
    font-weight: 600;
  }

  /* Inbox */
  .inbox {
    padding: calc(4 * var(--u)) 0;
  }
  .row {
    display: grid;
    grid-template-columns: calc(26 * var(--u)) calc(110 * var(--u)) 1fr auto;
    align-items: center;
    gap: calc(10 * var(--u));
    height: calc(38 * var(--u));
    padding: 0 calc(16 * var(--u));
    border-bottom: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
    font-size: calc(12 * var(--u));
  }
  .avatar {
    width: calc(24 * var(--u));
    height: calc(24 * var(--u));
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: calc(11 * var(--u));
    font-weight: 600;
    background: color-mix(in srgb, var(--c) 18%, var(--bg-card));
    color: color-mix(in srgb, var(--c) 80%, var(--ink));
  }
  .from {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .subject {
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chips {
    display: flex;
    gap: calc(6 * var(--u));
  }
  .sheet {
    margin: calc(12 * var(--u)) calc(16 * var(--u)) 0;
    border: 1px solid var(--line);
    border-radius: calc(6 * var(--u));
    overflow: hidden;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: calc(10 * var(--u));
  }
  .sheet-title {
    padding: calc(5 * var(--u)) calc(10 * var(--u));
    background: color-mix(in srgb, var(--c-invoice) 12%, var(--bg-card));
    color: color-mix(in srgb, var(--c-invoice) 80%, var(--ink));
    font-weight: 600;
  }
  .grid-row {
    display: grid;
    grid-template-columns: 0.7fr 1fr 0.9fr 1fr;
    border-top: 1px solid var(--line);
  }
  .grid-row span {
    padding: calc(4 * var(--u)) calc(10 * var(--u));
    border-left: 1px solid var(--line);
  }
  .grid-row span:first-child {
    border-left: none;
  }
  .grid-row.head {
    color: var(--muted);
  }

  /* Shared fake site parts */
  .site {
    position: relative;
    height: 100%;
  }
  .site-nav {
    display: flex;
    align-items: center;
    gap: calc(8 * var(--u));
    padding: calc(10 * var(--u)) calc(18 * var(--u));
    border-bottom: 1px solid var(--line);
  }
  .brand {
    font-family: 'Fraunces', Georgia, serif;
    font-size: calc(14 * var(--u));
    font-weight: 600;
    margin-right: auto;
  }
  .pill {
    width: calc(42 * var(--u));
    height: calc(8 * var(--u));
    border-radius: 999px;
    background: var(--line);
  }
  .pill-cta {
    width: auto;
    height: auto;
    padding: calc(4 * var(--u)) calc(12 * var(--u));
    background: var(--accent);
    color: var(--bg-card);
    font-size: calc(10 * var(--u));
    font-weight: 600;
  }
  .h-line {
    height: calc(8 * var(--u));
    border-radius: calc(4 * var(--u));
    background: color-mix(in srgb, var(--line) 80%, transparent);
    margin-top: calc(8 * var(--u));
  }
  .h-line.big {
    height: calc(16 * var(--u));
    background: color-mix(in srgb, var(--ink) 75%, transparent);
    margin-top: calc(10 * var(--u));
  }
  .h-line.short {
    width: 60%;
  }

  /* Clinic chat */
  .site-body {
    display: grid;
    grid-template-columns: 1fr calc(290 * var(--u));
    gap: calc(24 * var(--u));
    padding: calc(16 * var(--u)) calc(18 * var(--u));
  }
  .hero-copy {
    padding-top: calc(14 * var(--u));
  }
  .chat {
    border: 1px solid var(--line);
    border-radius: calc(12 * var(--u));
    background: var(--bg);
    padding: calc(10 * var(--u));
    box-shadow: var(--shadow-raised);
    display: flex;
    flex-direction: column;
    gap: calc(7 * var(--u));
    font-size: calc(11.5 * var(--u));
    line-height: 1.35;
  }
  .chat-head {
    display: flex;
    align-items: center;
    gap: calc(6 * var(--u));
    font-weight: 600;
    padding-bottom: calc(6 * var(--u));
    border-bottom: 1px solid var(--line);
  }
  .live {
    width: calc(7 * var(--u));
    height: calc(7 * var(--u));
    border-radius: 50%;
    background: var(--c-invoice);
  }
  .bubble {
    max-width: 85%;
    padding: calc(6 * var(--u)) calc(10 * var(--u));
    border-radius: calc(10 * var(--u));
  }
  .bubble.user {
    align-self: flex-end;
    background: var(--accent);
    color: var(--bg-card);
    border-bottom-right-radius: calc(3 * var(--u));
  }
  .bubble.bot {
    align-self: flex-start;
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-bottom-left-radius: calc(3 * var(--u));
  }
  .chat-input {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: calc(5 * var(--u)) calc(6 * var(--u)) calc(5 * var(--u)) calc(12 * var(--u));
    color: var(--muted);
    background: var(--bg-card);
  }
  .send {
    width: calc(16 * var(--u));
    height: calc(16 * var(--u));
    border-radius: 50%;
    background: var(--accent);
  }

  /* Real estate */
  .re-hero {
    margin: calc(14 * var(--u)) calc(18 * var(--u)) 0;
    padding: calc(18 * var(--u)) calc(20 * var(--u));
    border-radius: calc(10 * var(--u));
    background:
      radial-gradient(120% 140% at 100% 0%, color-mix(in srgb, var(--c-support) 28%, transparent), transparent 60%),
      color-mix(in srgb, var(--c-support) 10%, var(--bg));
  }
  .re-title {
    font-family: 'Fraunces', Georgia, serif;
    font-size: calc(20 * var(--u));
    font-weight: 500;
  }
  .re-search {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 60%;
    margin-top: calc(10 * var(--u));
    padding: calc(4 * var(--u)) calc(4 * var(--u)) calc(4 * var(--u)) calc(12 * var(--u));
    border-radius: calc(8 * var(--u));
    background: var(--bg-card);
    border: 1px solid var(--line);
    font-size: calc(11 * var(--u));
    color: var(--muted);
  }
  .re-btn {
    padding: calc(4 * var(--u)) calc(10 * var(--u));
    border-radius: calc(6 * var(--u));
    background: var(--c-support);
    color: var(--bg-card);
    font-weight: 600;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: calc(12 * var(--u));
    margin: calc(14 * var(--u)) calc(18 * var(--u)) 0;
  }
  .lcard {
    border: 1px solid var(--line);
    border-radius: calc(8 * var(--u));
    padding: calc(6 * var(--u)) calc(6 * var(--u)) calc(10 * var(--u));
    background: var(--bg-card);
    box-shadow: var(--shadow-raised);
  }
  .lphoto {
    height: calc(66 * var(--u));
    border-radius: calc(5 * var(--u));
  }
  .lphoto.p0 { background: linear-gradient(135deg, color-mix(in srgb, var(--c-support) 45%, var(--bg)), color-mix(in srgb, var(--c-support) 15%, var(--bg))); }
  .lphoto.p1 { background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 40%, var(--bg)), color-mix(in srgb, var(--accent) 12%, var(--bg))); }
  .lphoto.p2 { background: linear-gradient(135deg, color-mix(in srgb, var(--c-invoice) 45%, var(--bg)), color-mix(in srgb, var(--c-invoice) 15%, var(--bg))); }
  .ltitle {
    font-size: calc(11.5 * var(--u));
    font-weight: 600;
    margin-top: calc(7 * var(--u));
    padding: 0 calc(2 * var(--u));
  }
  .lcard .h-line {
    margin: calc(6 * var(--u)) calc(2 * var(--u)) 0;
  }
  .wa {
    position: absolute;
    right: calc(18 * var(--u));
    bottom: calc(28 * var(--u));
    width: calc(34 * var(--u));
    height: calc(34 * var(--u));
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: #25d366;
    color: #fff;
    box-shadow: var(--shadow-hover);
  }
  .wa svg {
    width: 55%;
    height: 55%;
  }

  /* Chart */
  .chart {
    position: relative;
    padding: calc(10 * var(--u)) calc(14 * var(--u)) 0;
  }
  .chart-head {
    display: flex;
    align-items: center;
    gap: calc(14 * var(--u));
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: calc(10 * var(--u));
    color: var(--muted);
  }
  .sym {
    color: var(--ink);
    font-weight: 600;
  }
  .legend {
    display: inline-flex;
    align-items: center;
    gap: calc(5 * var(--u));
  }
  .legend i {
    display: inline-block;
    width: calc(14 * var(--u));
    height: calc(6 * var(--u));
    border-radius: 2px;
  }
  .lg-ribbon {
    background: color-mix(in srgb, var(--up) 45%, transparent);
  }
  .lg-band {
    border-top: 1.5px dashed var(--c-support);
  }
  .mtf {
    margin-left: auto;
    padding: calc(2 * var(--u)) calc(8 * var(--u));
    border-radius: 999px;
    color: color-mix(in srgb, var(--up) 85%, var(--ink));
    background: color-mix(in srgb, var(--up) 14%, var(--bg-card));
  }
  .plot {
    display: block;
    width: 100%;
    height: calc(240 * var(--u));
    margin-top: calc(6 * var(--u));
    overflow: visible;
  }
  .gridline {
    stroke: var(--line);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .band {
    fill: none;
    stroke: var(--c-support);
    stroke-width: 1.25;
    stroke-dasharray: 4 4;
    vector-effect: non-scaling-stroke;
  }
  .ribbon {
    fill: color-mix(in srgb, var(--up) 22%, transparent);
  }
  .ema-fast,
  .ema-slow {
    fill: none;
    stroke-width: 1.75;
    vector-effect: non-scaling-stroke;
  }
  .ema-fast {
    stroke: var(--up);
  }
  .ema-slow {
    stroke: color-mix(in srgb, var(--up) 55%, var(--muted));
  }
  .wick {
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .wick.up { stroke: var(--up); }
  .wick.down { stroke: var(--down); }
  .body.up { fill: var(--up); }
  .body.down { fill: var(--down); }
  .sig.buy { fill: var(--up); }
  .sig.sell { fill: var(--down); }
  .toast {
    position: absolute;
    right: calc(18 * var(--u));
    top: calc(40 * var(--u));
    display: flex;
    gap: calc(8 * var(--u));
    align-items: center;
    padding: calc(8 * var(--u)) calc(12 * var(--u));
    border-radius: calc(8 * var(--u));
    background: var(--bg-card);
    border: 1px solid var(--line);
    box-shadow: var(--shadow-hover);
  }
  .bell {
    width: calc(10 * var(--u));
    height: calc(10 * var(--u));
    border-radius: 50%;
    background: var(--accent);
  }
  .toast-title {
    font-size: calc(11.5 * var(--u));
    font-weight: 600;
  }
  .toast-sub {
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: calc(9.5 * var(--u));
    color: var(--muted);
  }
</style>
