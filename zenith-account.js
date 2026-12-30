
    import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
    import { getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

    const firebaseConfig = {
      apiKey: 'AIzaSyDOT013eSxQ00Toi7L-cQdx2Jz_emMtz9M',
      authDomain: 'zenith-gaming-hub.firebaseapp.com',
      projectId: 'zenith-gaming-hub',
      storageBucket: 'zenith-gaming-hub.firebasestorage.app',
      messagingSenderId: '718429924970',
      appId: '1:718429924970:web:6c915ed9bf9d9b628ae413'
    };
    const $ = id => document.getElementById(id);
    const form = $('form'), email = $('email'), password = $('password'), status = $('status');
    const submit = $('submit'), forgot = $('forgot'), signinTab = $('signinTab'), joinTab = $('joinTab');
    let mode = 'signin', busy = false, authReady = false;
    const setStatus = (message, kind = 'info') => { status.textContent = message; status.dataset.kind = kind; };
    function setMode(nextMode) {
      mode = nextMode;
      const joining = mode === 'join';
      signinTab.setAttribute('aria-pressed', String(!joining));
      joinTab.setAttribute('aria-pressed', String(joining));
      $('heading').textContent = joining ? 'Welcome in' : 'Welcome back';
      $('subheading').textContent = joining ? 'Create your Zenith Gaming Hub account' : 'Sign in to Zenith Gaming Hub';
      $('submit').textContent = joining ? 'Create account →' : 'Sign in →';
      $('forgot').hidden = joining;
      password.autocomplete = joining ? 'new-password' : 'current-password';
      password.value = '';
      setStatus('');
      password.setCustomValidity('');
    }
    function setBusy(value, message = '') {
      busy = value;
      for (const control of form.querySelectorAll('input,button')) control.disabled = value || !authReady;
      if (message) setStatus(message);
      if (value) submit.textContent = message || 'Please wait…';
      else submit.textContent = mode === 'join' ? 'Create account →' : 'Sign in →';
    }
    function friendlyError(error, action) {
      const code = error && error.code;
      if (code === 'auth/invalid-email') return 'That email address does not look valid. Please check it.';
      if (code === 'auth/missing-password') return 'Enter your password to continue.';
      if (code === 'auth/weak-password') return 'Choose a password with at least 6 characters.';
      if (code === 'auth/email-already-in-use') return 'Could not create the account. Try signing in or reset your password.';
      if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/wrong-password') return 'Email or password was not accepted. Check them and try again.';
      if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait a little before trying again.';
      if (code === 'auth/network-request-failed') return 'Could not reach the sign-in service. Check your connection and try again.';
      if (action === 'reset') return 'Could not send a reset email. Check the address and try again.';
      return 'That did not work just now. Please try again.';
    }
    $('theme').addEventListener('click', () => {
      const dark = document.documentElement.dataset.theme !== 'dark';
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      $('theme').setAttribute('aria-pressed', String(dark));
      $('theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    });
    signinTab.addEventListener('click', () => { if (!busy) setMode('signin'); });
    joinTab.addEventListener('click', () => { if (!busy) setMode('join'); });
    $('show').addEventListener('click', () => {
      const visible = password.type === 'password';
      password.type = visible ? 'text' : 'password';
      $('show').textContent = visible ? 'Hide' : 'Show';
      $('show').setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
      $('show').setAttribute('aria-pressed', String(visible));
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!authReady || busy) return;
      setStatus('');
      if (!email.value.trim() || !email.validity.valid) { setStatus('Enter a valid email address.', 'error'); email.focus(); return; }
      if (!password.value) { setStatus('Enter your password to continue.', 'error'); password.focus(); return; }
      if (mode === 'join' && password.value.length < 6) { setStatus('Choose a password with at least 6 characters.', 'error'); password.focus(); return; }
      const address = email.value.trim();
      setBusy(true, mode === 'join' ? 'Creating account…' : 'Signing in…');
      try {
        if (mode === 'join') await createUserWithEmailAndPassword(auth, address, password.value);
        else await signInWithEmailAndPassword(auth, address, password.value);
        password.value = '';
        setStatus('');
      } catch (error) {
        setStatus(friendlyError(error, mode), 'error');
      } finally {
        setBusy(false);
      }
    });
    forgot.addEventListener('click', async () => {
      if (!authReady || busy) return;
      if (!email.value.trim() || !email.validity.valid) { setStatus('Enter your email address above first.', 'error'); email.focus(); return; }
      setBusy(true, 'Sending reset email…');
      try {
        await sendPasswordResetEmail(auth, email.value.trim());
        setStatus('If an account exists for that address, a reset email has been sent.');
      } catch (error) {
        setStatus(friendlyError(error, 'reset'), 'error');
      } finally {
        setBusy(false);
      }
    });
    $('signout').addEventListener('click', async () => {
      $('accountStatus').textContent = '';
      $('signout').disabled = true;
      try { await signOut(auth); }
      catch (_) { $('accountStatus').textContent = 'Could not sign out. Please try again.'; $('signout').disabled = false; }
    });
    let auth;
    try {
      const app = initializeApp(firebaseConfig);
      auth = getAuth(app);
      await setPersistence(auth, browserLocalPersistence);
      authReady = true;
      form.querySelectorAll('input,button').forEach(control => { control.disabled = false; });
      onAuthStateChanged(auth, user => {
        if (user) {
          $('accountEmail').textContent = user.email || 'Signed-in account';
          $('authView').hidden = true;
          $('signedInView').hidden = false;
          $('signout').disabled = false;
        } else {
          $('signedInView').hidden = true;
          $('authView').hidden = false;
          $('signout').disabled = false;
        }
      }, () => {
        $('authView').hidden = false;
        $('signedInView').hidden = true;
        setStatus('Could not check the saved session. Refresh the page and try again.', 'error');
      });
    } catch (_) {
      setStatus('Account service is unavailable. Check your connection and refresh.', 'error');
    }
  