// Scripted homepage demonstration. Nothing here contacts a customer, an AI model, or a server.
export const scenarios = Object.freeze({
  hvac: {
    from: 'Riley · Edina', channel: 'Missed call, voicemail',
    message: 'Our furnace quit overnight. Can someone come out today?',
    drafts: [
      'Hi Riley, sorry about the furnace. We can be there today at 2:30. Does that work?',
      'Hi Riley, got your message. Today at 2:30 is open. Want it?',
    ],
    answer: '2:30 works. Thank you!',
    booked: 'No-heat visit, today at 2:30', next: 'Sam owns it. Reminder set for 1:30.',
  },
  roofing: {
    from: 'Alex · Maple Grove', channel: 'Website form',
    message: 'Hail hit our roof last night. Do you do inspections?',
    drafts: [
      'Hi Alex, we do. We can inspect the roof Thursday at 9 and take photos for you. Does that work?',
      'Hi Alex, yes. Thursday at 9 is open for an inspection. Want it?',
    ],
    answer: 'Thursday at 9 is great.',
    booked: 'Roof inspection, Thursday at 9', next: 'Dana owns it. Estimate follow-up set for Friday.',
  },
  shop: {
    from: 'Jordan · St. Paul', channel: 'Email, after closing',
    message: 'Could you put together 12 gift baskets by Friday?',
    drafts: [
      'Hi Jordan, we can do that. All 12 would be ready Thursday at 4. Should we set them aside for you?',
      'Hi Jordan, yes. 12 baskets, ready Thursday at 4. Want us to start?',
    ],
    answer: 'Yes please, go ahead!',
    booked: '12 baskets, pickup Thursday at 4', next: 'Lee owns it. Pickup reminder set for Thursday morning.',
  },
});

export const phases = Object.freeze({
  idle: { step: -1, button: 'Send a test lead', busy: false, next: 'inquiry' },
  inquiry: { step: 0, button: 'Drafting a reply…', busy: true, next: 'draft' },
  draft: { step: 1, button: 'Approve and send', busy: false, next: 'sent' },
  sent: { step: 2, button: 'Waiting for the customer…', busy: true, next: 'booked' },
  booked: { step: 3, button: 'Run it again', busy: false, next: 'inquiry' },
});

function start(root) {
  const find = selector => root.querySelector(selector);
  const log = find('[data-sim-log]');
  const steps = find('[data-sim-steps]');
  const action = find('[data-sim-action]');
  const redraft = find('[data-sim-redraft]');
  const cta = find('[data-sim-cta]');
  const trades = [...root.querySelectorAll('[data-sim-trade]')];
  const progress = [...root.querySelectorAll('[data-sim-progress] li')];
  let trade = 'hvac';
  let phase = 'idle';
  let draft = 0;
  let timer;
  let draftBubble;

  const add = (kind, label, text, detail) => {
    const item = document.createElement('div');
    item.className = `sim-item sim-${kind}`;
    for (const [tag, value] of [['small', label], ['span', text], ['small', detail]]) {
      if (!value) continue;
      const line = document.createElement(tag);
      line.textContent = value;
      item.append(line);
    }
    log.append(item);
    return item;
  };

  const enter = next => {
    clearTimeout(timer);
    phase = next;
    const lead = scenarios[trade];
    if (phase === 'idle' || phase === 'inquiry') { log.replaceChildren(); draft = 0; }
    if (phase === 'inquiry') add('in', `${lead.channel} · ${lead.from}`, lead.message);
    if (phase === 'draft') draftBubble = add('draft', 'Draft reply, waiting for you', lead.drafts[draft]);
    if (phase === 'sent') {
      draftBubble.className = 'sim-item sim-out';
      draftBubble.querySelector('small').textContent = 'Approved by you';
    }
    if (phase === 'booked') {
      add('in', lead.from, lead.answer);
      add('booked', 'Booked', lead.booked, lead.next);
    }

    const { step, button, busy, next: following } = phases[phase];
    root.classList.toggle('is-running', phase !== 'idle');
    steps.setAttribute('aria-hidden', String(phase !== 'idle'));
    progress.forEach((item, index) => {
      item.classList.toggle('done', index <= step);
      if (index === step) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
    });
    // One button stays in place throughout, so keyboard focus is never lost.
    action.textContent = button;
    action.setAttribute('aria-disabled', String(busy));
    redraft.hidden = phase !== 'draft';
    cta.hidden = phase !== 'booked';
    if (busy) timer = setTimeout(enter, 1400, following);
  };

  action.addEventListener('click', () => { if (!phases[phase].busy) enter(phases[phase].next); });
  redraft.addEventListener('click', () => {
    const { drafts } = scenarios[trade];
    draft = (draft + 1) % drafts.length;
    draftBubble.querySelector('span').textContent = drafts[draft];
  });
  trades.forEach(button => button.addEventListener('click', () => {
    trade = button.dataset.simTrade;
    trades.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    enter('idle');
  }));

  root.querySelectorAll('[data-sim-control]').forEach(item => { item.hidden = false; });
  enter('idle');
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('[data-lead-sim]');
  if (root) start(root);
}
