import { profile } from '../data/profile.js';

export function initChatbot() {
  const fab = document.getElementById('chat-fab');
  const panel = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const messagesEl = document.getElementById('chat-messages');
  const quickEl = document.getElementById('chat-quick');

  if (!fab || !panel || !form || !input || !messagesEl) return;

  const history = [
    {
      role: 'assistant',
      content: `Hi! I'm ${profile.name}'s AI assistant. Ask me about his skills, education, projects, or how to get in touch.`
    }
  ];

  let isSending = false;

  function renderQuickPrompts() {
    if (!quickEl) return;
    quickEl.innerHTML = profile.quickPrompts
      .map(
        (prompt) =>
          `<button type="button" class="chip" data-prompt="${prompt.replace(/"/g, '&quot;')}">${prompt}</button>`
      )
      .join('');
    quickEl.querySelectorAll('[data-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-prompt');
        if (text) sendMessage(text);
      });
    });
  }

  function appendBubble(role, text, extraClass = '') {
    const div = document.createElement('div');
    div.className = `msg ${role} ${extraClass}`.trim();
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'msg assistant';
    div.setAttribute('aria-label', 'Assistant is typing');
    div.innerHTML =
      '<div class="typing-dots" aria-hidden="true"><span></span><span></span><span></span></div>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function setOpen(open) {
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    fab.setAttribute('aria-expanded', String(open));
    if (open) {
      setTimeout(() => input.focus(), 120);
    }
  }

  async function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text || isSending) return;

    setOpen(true);
    isSending = true;
    sendBtn.disabled = true;
    input.value = '';

    history.push({ role: 'user', content: text });
    appendBubble('user', text);

    const typingEl = showTyping();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history })
      });

      const data = await response.json().catch(() => ({}));
      typingEl.remove();

      if (!response.ok || !data.reply) {
        const errorText =
          data.error ||
          `Sorry, I couldn't connect right now. You can reach Muhammad directly at ${profile.email}.`;
        appendBubble('assistant', errorText, 'error');
        return;
      }

      history.push({ role: 'assistant', content: data.reply });
      appendBubble('assistant', data.reply);
    } catch {
      typingEl.remove();
      appendBubble(
        'assistant',
        `Network error. Please make sure the server is running or email Muhammad at ${profile.email}.`,
        'error'
      );
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  // Initial welcome message
  appendBubble('assistant', history[0].content);
  renderQuickPrompts();

  fab.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  closeBtn?.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) {
      setOpen(false);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  // Expose helper so buttons/chips elsewhere on the page can open chat and ask a question
  window.openPortfolioChat = (promptText) => {
    setOpen(true);
    if (promptText) {
      sendMessage(promptText);
    }
  };
}
