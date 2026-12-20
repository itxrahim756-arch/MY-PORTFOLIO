const REDIRECT_URL = `${window.location.origin}${window.location.pathname}`;

function setStatus(element, message, type = '') {
  element.textContent = message;
  element.className = `form-status ${type}`.trim();
}

export async function initSupabase() {
  const toggle = document.getElementById('account-toggle');
  const dialog = document.getElementById('account-dialog');
  const form = document.getElementById('account-form');
  const email = document.getElementById('account-email');
  const password = document.getElementById('account-password');
  const title = document.getElementById('account-title');
  const sessionText = document.getElementById('account-session');
  const status = document.getElementById('account-status');
  const submit = document.getElementById('account-submit');
  const signup = document.getElementById('account-signup');
  const reset = document.getElementById('account-reset');
  const signout = document.getElementById('account-signout');
  const emailGroup = document.getElementById('account-email-group');
  const passwordGroup = document.getElementById('account-password-group');
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('form-status');
  const close = document.getElementById('account-close');
  if (!toggle || !dialog || !form || !contactForm || !contactStatus) return;

  let client = null;
  let mode = 'signin';
  let session = null;
  let unavailableMessage = 'Supabase is unavailable. Please try again after setup is complete.';

  function setMode(nextMode) {
    mode = nextMode;
    const copy = {
      signin: ['Sign in', 'Sign in'],
      signup: ['Create account', 'Create account'],
      reset: ['Reset password', 'Send reset link'],
      update: ['Choose a new password', 'Update password']
    }[mode];
    title.textContent = copy[0];
    submit.textContent = copy[1];
    emailGroup.hidden = mode === 'update';
    passwordGroup.hidden = mode === 'reset';
    password.required = mode !== 'reset';
    password.autocomplete = mode === 'signin' ? 'current-password' : 'new-password';
    signup.hidden = mode !== 'signin';
    reset.hidden = mode !== 'signin';
    signout.hidden = !session;
    setStatus(status, '');
  }

  function renderSession(nextSession) {
    session = nextSession;
    toggle.textContent = session?.user?.email ? 'Account' : 'Sign in';
    sessionText.textContent = session?.user?.email ? `Signed in as ${session.user.email}` : '';
    signout.hidden = !session;
    if (!session && mode !== 'signin') setMode('signin');
  }

  setMode('signin');
  toggle.addEventListener('click', () => dialog.showModal());
  close?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  try {
    const response = await fetch('/api/config', { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load Supabase settings.');
    const config = await response.json();
    if (!config.supabaseUrl || !config.supabaseAnonKey) {
      throw new Error('Supabase is not configured. Add SUPABASE_URL and SUPABASE_ANON_KEY to .env, then restart the server.');
    }
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm');
    client = createClient(config.supabaseUrl, config.supabaseAnonKey, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
    });
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    renderSession(data.session);
    client.auth.onAuthStateChange((event, nextSession) => {
      renderSession(nextSession);
      if (event === 'PASSWORD_RECOVERY') {
        setMode('update');
        if (!dialog.open) dialog.showModal();
        password.focus();
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Supabase could not be initialized.';
    unavailableMessage = message;
    toggle.title = message;
    setStatus(status, message, 'error');
    setStatus(contactStatus, message, 'error');
  }

  signup.addEventListener('click', () => {
    setMode('signup');
    password.focus();
  });
  reset.addEventListener('click', () => {
    setMode('reset');
    email.focus();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!client) {
      setStatus(status, unavailableMessage, 'error');
      return;
    }
    if (mode !== 'update' && !email.value.trim()) {
      setStatus(status, 'Enter your email address.', 'error');
      email.focus();
      return;
    }
    if (mode !== 'update' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setStatus(status, 'Enter a valid email address.', 'error');
      email.focus();
      return;
    }
    if (mode !== 'reset' && (password.value.length < 8 || password.value.length > 128)) {
      setStatus(status, 'Use a password between 8 and 128 characters.', 'error');
      password.focus();
      return;
    }
    submit.disabled = true;
    try {
      let result;
      if (mode === 'signin') {
        result = await client.auth.signInWithPassword({ email: email.value.trim(), password: password.value });
      } else if (mode === 'signup') {
        result = await client.auth.signUp({
          email: email.value.trim(), password: password.value,
          options: { emailRedirectTo: REDIRECT_URL }
        });
      } else if (mode === 'reset') {
        result = await client.auth.resetPasswordForEmail(email.value.trim(), { redirectTo: REDIRECT_URL });
      } else {
        result = await client.auth.updateUser({ password: password.value });
      }
      if (result.error) throw result.error;
      if (mode === 'signup' && !result.data?.session) {
        setStatus(status, 'Check your email to confirm your account, then sign in.', 'success');
      } else if (mode === 'reset') {
        setStatus(status, 'If an account uses that email, a password reset link is on its way.', 'success');
      } else if (mode === 'update') {
        await client.auth.signOut();
        setMode('signin');
        setStatus(status, 'Password updated. Sign in with your new password.', 'success');
      } else {
        dialog.close();
      }
    } catch (error) {
      setStatus(status, error instanceof Error ? error.message : 'The account request failed. Please try again.', 'error');
    } finally {
      submit.disabled = false;
    }
  });

  signout.addEventListener('click', async () => {
    if (!client) return;
    signout.disabled = true;
    const { error } = await client.auth.signOut();
    signout.disabled = false;
    if (error) setStatus(status, error.message, 'error');
    else {
      setStatus(status, 'You are signed out.', 'success');
    }
  });

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const senderEmail = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();
    if (!name || !senderEmail || !message) {
      setStatus(contactStatus, 'Please fill in your name, email, and message.', 'error');
      return;
    }
    if (name.length > 100 || senderEmail.length > 254 || message.length > 5000) {
      setStatus(contactStatus, 'Name, email, or message is too long.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      setStatus(contactStatus, 'Please enter a valid email address.', 'error');
      return;
    }
    if (!client) {
      setStatus(contactStatus, 'Message storage is unavailable. Please email Muhammad directly.', 'error');
      return;
    }
    const button = contactForm.querySelector('[type="submit"]');
    button.disabled = true;
    try {
      const { error } = await client.from('contact_messages').insert({
        user_id: session?.user?.id ?? null, name, email: senderEmail, message
      });
      if (error) throw error;
      setStatus(contactStatus, 'Thanks, your message was sent successfully.', 'success');
      contactForm.reset();
    } catch (error) {
      setStatus(contactStatus, error instanceof Error ? error.message : 'Message could not be saved. Please try again or email Muhammad.', 'error');
    } finally {
      button.disabled = false;
    }
  });
}
