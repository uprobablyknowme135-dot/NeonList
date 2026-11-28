// Texts of components/AuthModal.tsx in the 8 app languages. Pure data and helpers (no React Native), so it is tested
// on its own (scripts/test-auth-modal-strings.ts). Add a language by adding a block with every key.

export type AuthLanguage = 'en' | 'tr' | 'es' | 'fr' | 'ru' | 'de' | 'it' | 'pt';
export const AUTH_LANGUAGES: AuthLanguage[] = ['en', 'tr', 'es', 'fr', 'ru', 'de', 'it', 'pt'];

export interface AuthStrings {
  welcome: string; create: string; reset: string;
  resetSub: string; signInSub: string; signUpSub: string;
  email: string; password: string;
  sendReset: string; signIn: string; signUp: string;
  back: string; noAccount: string; haveAccount: string; forgot: string; cancel: string;
  /** {email} is replaced. */
  resetSent: string; confirmSent: string;
  errRate: string; errConfirm: string; errInvalid: string; errExists: string;
  errShortPassword: string; errEmailFormat: string; errNetwork: string; errGeneric: string;
}

export const AUTH_STRINGS: Record<AuthLanguage, AuthStrings> = {
  en: {
    welcome: 'Welcome back', create: 'Create account', reset: 'Reset password',
    resetSub: 'We will email you a link to set a new password', signInSub: 'Sign in to continue', signUpSub: 'Sign up to get started',
    email: 'Email', password: 'Password',
    sendReset: 'Send reset link', signIn: 'Sign in', signUp: 'Sign up',
    back: 'Back to sign in', noAccount: "Don't have an account? Sign up", haveAccount: 'Already have an account? Sign in',
    forgot: 'Forgot password?', cancel: 'Cancel',
    resetSent: 'If {email} has an account, we just sent a reset link. Open it to choose a new password.',
    confirmSent: 'We sent a confirmation link to {email}. Tap it, then sign in.',
    errRate: "We couldn't send the confirmation email right now. Please try again in a few minutes.",
    errConfirm: 'Please confirm your email first. Check your inbox for the link we sent you.',
    errInvalid: 'Wrong email or password.', errExists: 'That email already has an account. Sign in instead.',
    errShortPassword: 'The password needs at least 6 characters.', errEmailFormat: 'Please enter a valid email address.',
    errNetwork: 'No connection. Check your internet and try again.', errGeneric: 'Something went wrong. Please try again.',
  },
  tr: {
    welcome: 'Tekrar hoş geldiniz', create: 'Hesap oluştur', reset: 'Şifreyi sıfırla',
    resetSub: 'Yeni şifre belirlemeniz için e-postanıza bir bağlantı göndereceğiz', signInSub: 'Devam etmek için giriş yapın', signUpSub: 'Başlamak için kaydolun',
    email: 'E-posta', password: 'Şifre',
    sendReset: 'Sıfırlama bağlantısı gönder', signIn: 'Giriş yap', signUp: 'Kaydol',
    back: 'Girişe dön', noAccount: 'Hesabınız yok mu? Kaydolun', haveAccount: 'Zaten hesabınız var mı? Giriş yapın',
    forgot: 'Şifrenizi mi unuttunuz?', cancel: 'Vazgeç',
    resetSent: '{email} adresine ait bir hesap varsa sıfırlama bağlantısını az önce gönderdik. Yeni şifrenizi seçmek için bağlantıyı açın.',
    confirmSent: '{email} adresine bir onay bağlantısı gönderdik. Bağlantıya dokunun, sonra giriş yapın.',
    errRate: 'Onay e-postasını şu anda gönderemedik. Lütfen birkaç dakika sonra tekrar deneyin.',
    errConfirm: 'Önce e-postanızı onaylayın. Gönderdiğimiz bağlantı için gelen kutunuza bakın.',
    errInvalid: 'E-posta veya şifre hatalı.', errExists: 'Bu e-postayla zaten bir hesap var. Giriş yapın.',
    errShortPassword: 'Şifre en az 6 karakter olmalı.', errEmailFormat: 'Lütfen geçerli bir e-posta adresi girin.',
    errNetwork: 'Bağlantı yok. İnternetinizi kontrol edip tekrar deneyin.', errGeneric: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
  },
  es: {
    welcome: 'Hola de nuevo', create: 'Crear cuenta', reset: 'Restablecer contraseña',
    resetSub: 'Te enviaremos un enlace por correo para crear una nueva contraseña', signInSub: 'Inicia sesión para continuar', signUpSub: 'Regístrate para empezar',
    email: 'Correo electrónico', password: 'Contraseña',
    sendReset: 'Enviar enlace', signIn: 'Iniciar sesión', signUp: 'Registrarse',
    back: 'Volver a iniciar sesión', noAccount: '¿No tienes cuenta? Regístrate', haveAccount: '¿Ya tienes cuenta? Inicia sesión',
    forgot: '¿Olvidaste tu contraseña?', cancel: 'Cancelar',
    resetSent: 'Si {email} tiene una cuenta, acabamos de enviar un enlace. Ábrelo para elegir una nueva contraseña.',
    confirmSent: 'Enviamos un enlace de confirmación a {email}. Tócalo y luego inicia sesión.',
    errRate: 'No pudimos enviar el correo de confirmación ahora. Inténtalo de nuevo en unos minutos.',
    errConfirm: 'Primero confirma tu correo. Busca en tu bandeja de entrada el enlace que te enviamos.',
    errInvalid: 'Correo o contraseña incorrectos.', errExists: 'Ese correo ya tiene una cuenta. Inicia sesión.',
    errShortPassword: 'La contraseña necesita al menos 6 caracteres.', errEmailFormat: 'Introduce un correo electrónico válido.',
    errNetwork: 'Sin conexión. Revisa tu internet e inténtalo de nuevo.', errGeneric: 'Algo salió mal. Inténtalo de nuevo.',
  },
  fr: {
    welcome: 'Bon retour', create: 'Créer un compte', reset: 'Réinitialiser le mot de passe',
    resetSub: 'Nous vous enverrons un lien par e-mail pour choisir un nouveau mot de passe', signInSub: 'Connectez-vous pour continuer', signUpSub: 'Inscrivez-vous pour commencer',
    email: 'E-mail', password: 'Mot de passe',
    sendReset: 'Envoyer le lien', signIn: 'Se connecter', signUp: "S'inscrire",
    back: 'Retour à la connexion', noAccount: "Pas encore de compte ? S'inscrire", haveAccount: 'Déjà un compte ? Se connecter',
    forgot: 'Mot de passe oublié ?', cancel: 'Annuler',
    resetSent: "Si {email} a un compte, nous venons d'envoyer un lien. Ouvrez-le pour choisir un nouveau mot de passe.",
    confirmSent: 'Nous avons envoyé un lien de confirmation à {email}. Touchez-le, puis connectez-vous.',
    errRate: "Impossible d'envoyer l'e-mail de confirmation pour le moment. Réessayez dans quelques minutes.",
    errConfirm: "Confirmez d'abord votre e-mail. Cherchez dans votre boîte de réception le lien que nous avons envoyé.",
    errInvalid: 'E-mail ou mot de passe incorrect.', errExists: 'Cet e-mail a déjà un compte. Connectez-vous.',
    errShortPassword: 'Le mot de passe doit contenir au moins 6 caractères.', errEmailFormat: 'Saisissez une adresse e-mail valide.',
    errNetwork: 'Pas de connexion. Vérifiez votre accès internet et réessayez.', errGeneric: "Une erreur s'est produite. Réessayez.",
  },
  ru: {
    welcome: 'С возвращением', create: 'Создать аккаунт', reset: 'Сброс пароля',
    resetSub: 'Мы отправим ссылку на почту, чтобы задать новый пароль', signInSub: 'Войдите, чтобы продолжить', signUpSub: 'Зарегистрируйтесь, чтобы начать',
    email: 'Эл. почта', password: 'Пароль',
    sendReset: 'Отправить ссылку', signIn: 'Войти', signUp: 'Зарегистрироваться',
    back: 'Назад ко входу', noAccount: 'Нет аккаунта? Зарегистрируйтесь', haveAccount: 'Уже есть аккаунт? Войдите',
    forgot: 'Забыли пароль?', cancel: 'Отмена',
    resetSent: 'Если у {email} есть аккаунт, мы отправили ссылку для сброса. Откройте её, чтобы выбрать новый пароль.',
    confirmSent: 'Мы отправили ссылку для подтверждения на {email}. Нажмите на неё, затем войдите.',
    errRate: 'Сейчас не удалось отправить письмо с подтверждением. Попробуйте через несколько минут.',
    errConfirm: 'Сначала подтвердите почту. Найдите во входящих ссылку, которую мы отправили.',
    errInvalid: 'Неверная почта или пароль.', errExists: 'Для этой почты уже есть аккаунт. Войдите.',
    errShortPassword: 'Пароль должен быть не короче 6 символов.', errEmailFormat: 'Введите правильный адрес почты.',
    errNetwork: 'Нет соединения. Проверьте интернет и попробуйте снова.', errGeneric: 'Что-то пошло не так. Попробуйте снова.',
  },
  de: {
    welcome: 'Willkommen zurück', create: 'Konto erstellen', reset: 'Passwort zurücksetzen',
    resetSub: 'Wir senden dir einen Link per E-Mail, um ein neues Passwort festzulegen', signInSub: 'Melde dich an, um fortzufahren', signUpSub: 'Registriere dich, um loszulegen',
    email: 'E-Mail', password: 'Passwort',
    sendReset: 'Link senden', signIn: 'Anmelden', signUp: 'Registrieren',
    back: 'Zurück zur Anmeldung', noAccount: 'Noch kein Konto? Registrieren', haveAccount: 'Schon ein Konto? Anmelden',
    forgot: 'Passwort vergessen?', cancel: 'Abbrechen',
    resetSent: 'Falls {email} ein Konto hat, haben wir gerade einen Link gesendet. Öffne ihn, um ein neues Passwort zu wählen.',
    confirmSent: 'Wir haben einen Bestätigungslink an {email} gesendet. Tippe darauf und melde dich dann an.',
    errRate: 'Die Bestätigungs-E-Mail konnte gerade nicht gesendet werden. Bitte versuche es in ein paar Minuten erneut.',
    errConfirm: 'Bitte bestätige zuerst deine E-Mail. Den Link findest du in deinem Posteingang.',
    errInvalid: 'E-Mail oder Passwort ist falsch.', errExists: 'Für diese E-Mail gibt es schon ein Konto. Melde dich an.',
    errShortPassword: 'Das Passwort braucht mindestens 6 Zeichen.', errEmailFormat: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    errNetwork: 'Keine Verbindung. Prüfe dein Internet und versuche es erneut.', errGeneric: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.',
  },
  it: {
    welcome: 'Bentornato', create: 'Crea account', reset: 'Reimposta password',
    resetSub: 'Ti invieremo un link via e-mail per scegliere una nuova password', signInSub: 'Accedi per continuare', signUpSub: 'Registrati per iniziare',
    email: 'E-mail', password: 'Password',
    sendReset: 'Invia link', signIn: 'Accedi', signUp: 'Registrati',
    back: "Torna all'accesso", noAccount: 'Non hai un account? Registrati', haveAccount: 'Hai già un account? Accedi',
    forgot: 'Password dimenticata?', cancel: 'Annulla',
    resetSent: 'Se {email} ha un account, abbiamo appena inviato un link. Aprilo per scegliere una nuova password.',
    confirmSent: 'Abbiamo inviato un link di conferma a {email}. Toccalo, poi accedi.',
    errRate: "Non riusciamo a inviare l'e-mail di conferma in questo momento. Riprova tra qualche minuto.",
    errConfirm: 'Conferma prima la tua e-mail. Cerca nella posta in arrivo il link che ti abbiamo inviato.',
    errInvalid: 'E-mail o password errate.', errExists: 'Questa e-mail ha già un account. Accedi.',
    errShortPassword: 'La password deve avere almeno 6 caratteri.', errEmailFormat: 'Inserisci un indirizzo e-mail valido.',
    errNetwork: 'Nessuna connessione. Controlla internet e riprova.', errGeneric: 'Qualcosa è andato storto. Riprova.',
  },
  pt: {
    welcome: 'Que bom ver você de novo', create: 'Criar conta', reset: 'Redefinir senha',
    resetSub: 'Enviaremos um link por e-mail para você criar uma nova senha', signInSub: 'Entre para continuar', signUpSub: 'Cadastre-se para começar',
    email: 'E-mail', password: 'Senha',
    sendReset: 'Enviar link', signIn: 'Entrar', signUp: 'Cadastrar',
    back: 'Voltar para entrar', noAccount: 'Não tem conta? Cadastre-se', haveAccount: 'Já tem conta? Entre',
    forgot: 'Esqueceu a senha?', cancel: 'Cancelar',
    resetSent: 'Se {email} tiver uma conta, acabamos de enviar um link. Abra-o para escolher uma nova senha.',
    confirmSent: 'Enviamos um link de confirmação para {email}. Toque nele e depois entre.',
    errRate: 'Não conseguimos enviar o e-mail de confirmação agora. Tente de novo em alguns minutos.',
    errConfirm: 'Confirme seu e-mail primeiro. Procure na caixa de entrada o link que enviamos.',
    errInvalid: 'E-mail ou senha incorretos.', errExists: 'Esse e-mail já tem uma conta. Entre.',
    errShortPassword: 'A senha precisa de pelo menos 6 caracteres.', errEmailFormat: 'Digite um e-mail válido.',
    errNetwork: 'Sem conexão. Verifique sua internet e tente de novo.', errGeneric: 'Algo deu errado. Tente de novo.',
  },
};

const pick = (code: unknown): AuthLanguage | null => {
  const c = String(code || '').toLowerCase().split(/[-_]/)[0] as AuthLanguage;
  return AUTH_LANGUAGES.includes(c) ? c : null;
};

/**
 * The modal's language: the `language` prop (a kit passes its config language), else the app's language from the
 * template locale helper when the app registered translations (textLocale), else the phone's language, else English.
 */
export function authLanguage(
  prop: string | undefined,
  locales: { textLocale?: () => string; translations?: Record<string, unknown>; phone?: string },
): AuthLanguage {
  const fromProp = pick(prop);
  if (fromProp) return fromProp;
  try {
    if (locales.translations && Object.keys(locales.translations).length && locales.textLocale) {
      const app = pick(locales.textLocale());
      if (app) return app;
    }
  } catch { /* the app changed its locales file */ }
  return pick(locales.phone) || 'en';
}

/** Supabase's raw auth messages in the person's language; an unknown message is passed through. */
export function authErrorText(err: any, s: AuthStrings): string {
  const raw = String(err?.message || '').toLowerCase();
  if (raw.includes('rate limit')) return s.errRate;
  if (raw.includes('email not confirmed')) return s.errConfirm;
  if (raw.includes('invalid login credentials')) return s.errInvalid;
  if (raw.includes('user already registered') || raw.includes('already been registered')) return s.errExists;
  if (raw.includes('password should be at least') || raw.includes('weak password') || raw.includes('weak_password')) return s.errShortPassword;
  if (raw.includes('invalid format') || raw.includes('email address') && raw.includes('invalid')) return s.errEmailFormat;
  if (raw.includes('network request failed') || raw.includes('failed to fetch') || raw.includes('network error')) return s.errNetwork;
  return err?.message || s.errGeneric;
}

export const fillEmail = (text: string, email: string) => text.split('{email}').join(email);
