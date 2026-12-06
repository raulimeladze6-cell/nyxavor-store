export type AuthStrings = {
  tabLogin: string;
  tabRegister: string;
  create: string;
  forgotTitle: string;
  send: string;
  email: string;
  password: string;
  hint: string;
  show: string;
  hide: string;
  loading: string;
  forgot: string;
  back: string;
  forgotIntro: string;
  forgotSent: string;
  confirm: string;
  consentPre: string;
  terms: string;
  and: string;
  privacy: string;
  consentPost: string;
  demo: string;
  resetTitle: string;
  resetLabel: string;
  resetSubmit: string;
  checking: string;
  invalid: string;
  requestNew: string;
  done: string;
  toShop: string;
  errors: Record<string, string>;
};

export const AUTH_TEXT: Record<string, AuthStrings> = {
  en: {
    tabLogin: "Sign in",
    tabRegister: "Register",
    create: "Create account",
    forgotTitle: "Reset password",
    send: "Send reset link",
    email: "Email",
    password: "Password",
    hint: "At least 8 characters",
    show: "Show password",
    hide: "Hide password",
    loading: "Please wait…",
    forgot: "Forgot password?",
    back: "Back to sign in",
    forgotIntro:
      "Enter your email and we will send you a link to set a new password.",
    forgotSent:
      "If this email is registered, we have sent a link to reset your password. Check your inbox and spam folder.",
    confirm:
      "Almost done! Check your email and click the confirmation link, then sign in.",
    consentPre: "By creating an account you agree to the ",
    terms: "Terms of Service",
    and: " and ",
    privacy: "Privacy Policy",
    consentPost: ".",
    demo: "Demo store: please use a throwaway email and a password you don't use anywhere else.",
    resetTitle: "Set a new password",
    resetLabel: "New password",
    resetSubmit: "Save password",
    checking: "Checking the link…",
    invalid:
      "This link is invalid or has expired. Please request a new one, and open the link in the same browser you used to request it.",
    requestNew: "Request a new link",
    done: "Your password has been updated.",
    toShop: "Go to the shop",
    errors: {
      authInvalid: "Wrong email or password.",
      authExists: "This email is already registered.",
      authWeak: "Password is too weak. Use at least 8 characters.",
      authUnconfirmed: "Please confirm your email first. Check your inbox.",
      authRate: "Too many attempts. Please wait a few minutes and try again.",
      authSame: "The new password must be different from the old one.",
      authGeneric: "Something went wrong. Please try again.",
      notConfigured: "Sign-in is not configured.",
    },
  },
  ka: {
    tabLogin: "შესვლა",
    tabRegister: "რეგისტრაცია",
    create: "ანგარიშის შექმნა",
    forgotTitle: "პაროლის აღდგენა",
    send: "ბმულის გამოგზავნა",
    email: "ელფოსტა",
    password: "პაროლი",
    hint: "მინიმუმ 8 სიმბოლო",
    show: "პაროლის ჩვენება",
    hide: "პაროლის დამალვა",
    loading: "მოიცადეთ…",
    forgot: "დაგავიწყდა პაროლი?",
    back: "შესვლაზე დაბრუნება",
    forgotIntro:
      "შეიყვანეთ ელფოსტა და გამოგიგზავნით ბმულს ახალი პაროლის დასაყენებლად.",
    forgotSent:
      "თუ ეს ელფოსტა რეგისტრირებულია, პაროლის აღსადგენი ბმული გამოგიგზავნეთ. შეამოწმეთ შემოსული და სპამის საქაღალდე.",
    confirm:
      "თითქმის მზადაა! შეამოწმეთ ელფოსტა, დააჭირეთ დადასტურების ბმულს და შემდეგ შედით.",
    consentPre: "ანგარიშის შექმნით თქვენ ეთანხმებით ",
    terms: "გამოყენების წესებს",
    and: " და ",
    privacy: "კონფიდენციალურობის პოლიტიკას",
    consentPost: ".",
    demo: "დემო მაღაზია: გამოიყენეთ დროებითი ელფოსტა და პაროლი, რომელსაც სხვაგან არ იყენებთ.",
    resetTitle: "ახალი პაროლის დაყენება",
    resetLabel: "ახალი პაროლი",
    resetSubmit: "პაროლის შენახვა",
    checking: "ბმული მოწმდება…",
    invalid:
      "ბმული არასწორია ან ვადა გაუვიდა. მოითხოვეთ ახალი და გახსენით იმავე ბრაუზერში, საიდანაც მოითხოვეთ.",
    requestNew: "ახალი ბმულის მოთხოვნა",
    done: "პაროლი განახლდა.",
    toShop: "მაღაზიაში გადასვლა",
    errors: {
      authInvalid: "ელფოსტა ან პაროლი არასწორია.",
      authExists: "ეს ელფოსტა უკვე რეგისტრირებულია.",
      authWeak: "პაროლი ძალიან სუსტია. გამოიყენეთ მინიმუმ 8 სიმბოლო.",
      authUnconfirmed: "ჯერ დაადასტურეთ ელფოსტა. შეამოწმეთ შემოსული წერილები.",
      authRate:
        "ძალიან ბევრი მცდელობა. დაელოდეთ რამდენიმე წუთს და სცადეთ თავიდან.",
      authSame: "ახალი პაროლი უნდა განსხვავდებოდეს ძველისგან.",
      authGeneric: "რაღაც შეცდომა მოხდა. სცადეთ თავიდან.",
      notConfigured: "ავტორიზაცია არ არის კონფიგურირებული.",
    },
  },
  de: {
    tabLogin: "Anmelden",
    tabRegister: "Registrieren",
    create: "Konto erstellen",
    forgotTitle: "Passwort zurücksetzen",
    send: "Link senden",
    email: "E-Mail",
    password: "Passwort",
    hint: "Mindestens 8 Zeichen",
    show: "Passwort anzeigen",
    hide: "Passwort verbergen",
    loading: "Bitte warten…",
    forgot: "Passwort vergessen?",
    back: "Zurück zur Anmeldung",
    forgotIntro:
      "Geben Sie Ihre E-Mail-Adresse ein. Wir senden Ihnen einen Link zum Festlegen eines neuen Passworts.",
    forgotSent:
      "Falls diese E-Mail-Adresse registriert ist, haben wir einen Link zum Zurücksetzen gesendet. Prüfen Sie Posteingang und Spam-Ordner.",
    confirm:
      "Fast geschafft! Prüfen Sie Ihre E-Mails, klicken Sie auf den Bestätigungslink und melden Sie sich dann an.",
    consentPre: "Mit der Kontoerstellung stimmen Sie den ",
    terms: "Nutzungsbedingungen",
    and: " und der ",
    privacy: "Datenschutzerklärung",
    consentPost: " zu.",
    demo: "Demo-Shop: Bitte verwenden Sie eine Wegwerf-E-Mail-Adresse und ein Passwort, das Sie nirgendwo sonst nutzen.",
    resetTitle: "Neues Passwort festlegen",
    resetLabel: "Neues Passwort",
    resetSubmit: "Passwort speichern",
    checking: "Link wird geprüft…",
    invalid:
      "Dieser Link ist ungültig oder abgelaufen. Fordern Sie einen neuen an und öffnen Sie ihn im selben Browser, mit dem Sie ihn angefordert haben.",
    requestNew: "Neuen Link anfordern",
    done: "Ihr Passwort wurde aktualisiert.",
    toShop: "Zum Shop",
    errors: {
      authInvalid: "E-Mail oder Passwort ist falsch.",
      authExists: "Diese E-Mail-Adresse ist bereits registriert.",
      authWeak:
        "Das Passwort ist zu schwach. Verwenden Sie mindestens 8 Zeichen.",
      authUnconfirmed: "Bitte bestätigen Sie zuerst Ihre E-Mail-Adresse.",
      authRate:
        "Zu viele Versuche. Bitte warten Sie einige Minuten und versuchen Sie es erneut.",
      authSame: "Das neue Passwort muss sich vom alten unterscheiden.",
      authGeneric: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
      notConfigured: "Die Anmeldung ist nicht konfiguriert.",
    },
  },
  fr: {
    tabLogin: "Connexion",
    tabRegister: "Inscription",
    create: "Créer un compte",
    forgotTitle: "Réinitialiser le mot de passe",
    send: "Envoyer le lien",
    email: "E-mail",
    password: "Mot de passe",
    hint: "Au moins 8 caractères",
    show: "Afficher le mot de passe",
    hide: "Masquer le mot de passe",
    loading: "Veuillez patienter…",
    forgot: "Mot de passe oublié ?",
    back: "Retour à la connexion",
    forgotIntro:
      "Saisissez votre e-mail et nous vous enverrons un lien pour définir un nouveau mot de passe.",
    forgotSent:
      "Si cet e-mail est enregistré, nous avons envoyé un lien de réinitialisation. Vérifiez votre boîte de réception et vos courriers indésirables.",
    confirm:
      "Presque terminé ! Vérifiez votre e-mail, cliquez sur le lien de confirmation, puis connectez-vous.",
    consentPre: "En créant un compte, vous acceptez les ",
    terms: "Conditions d'utilisation",
    and: " et la ",
    privacy: "Politique de confidentialité",
    consentPost: ".",
    demo: "Boutique de démonstration : utilisez un e-mail jetable et un mot de passe que vous n'utilisez nulle part ailleurs.",
    resetTitle: "Définir un nouveau mot de passe",
    resetLabel: "Nouveau mot de passe",
    resetSubmit: "Enregistrer le mot de passe",
    checking: "Vérification du lien…",
    invalid:
      "Ce lien est invalide ou a expiré. Demandez-en un nouveau et ouvrez-le dans le même navigateur que celui utilisé pour la demande.",
    requestNew: "Demander un nouveau lien",
    done: "Votre mot de passe a été mis à jour.",
    toShop: "Aller à la boutique",
    errors: {
      authInvalid: "E-mail ou mot de passe incorrect.",
      authExists: "Cet e-mail est déjà enregistré.",
      authWeak: "Mot de passe trop faible. Utilisez au moins 8 caractères.",
      authUnconfirmed: "Veuillez d'abord confirmer votre e-mail.",
      authRate:
        "Trop de tentatives. Patientez quelques minutes puis réessayez.",
      authSame: "Le nouveau mot de passe doit être différent de l'ancien.",
      authGeneric: "Une erreur est survenue. Veuillez réessayer.",
      notConfigured: "La connexion n'est pas configurée.",
    },
  },
  ru: {
    tabLogin: "Вход",
    tabRegister: "Регистрация",
    create: "Создать аккаунт",
    forgotTitle: "Восстановление пароля",
    send: "Отправить ссылку",
    email: "Эл. почта",
    password: "Пароль",
    hint: "Не менее 8 символов",
    show: "Показать пароль",
    hide: "Скрыть пароль",
    loading: "Подождите…",
    forgot: "Забыли пароль?",
    back: "Назад ко входу",
    forgotIntro:
      "Введите эл. почту, и мы отправим ссылку для установки нового пароля.",
    forgotSent:
      "Если эта почта зарегистрирована, мы отправили ссылку для сброса пароля. Проверьте входящие и папку «Спам».",
    confirm:
      "Почти готово! Проверьте почту, перейдите по ссылке подтверждения и затем войдите.",
    consentPre: "Создавая аккаунт, вы принимаете ",
    terms: "Условия использования",
    and: " и ",
    privacy: "Политику конфиденциальности",
    consentPost: ".",
    demo: "Демо-магазин: используйте временную почту и пароль, который не применяете в других местах.",
    resetTitle: "Установка нового пароля",
    resetLabel: "Новый пароль",
    resetSubmit: "Сохранить пароль",
    checking: "Проверяем ссылку…",
    invalid:
      "Ссылка недействительна или устарела. Запросите новую и откройте её в том же браузере, где запрашивали.",
    requestNew: "Запросить новую ссылку",
    done: "Пароль обновлён.",
    toShop: "Перейти в магазин",
    errors: {
      authInvalid: "Неверная почта или пароль.",
      authExists: "Эта почта уже зарегистрирована.",
      authWeak: "Пароль слишком слабый. Используйте не менее 8 символов.",
      authUnconfirmed: "Сначала подтвердите почту.",
      authRate: "Слишком много попыток. Подождите несколько минут и повторите.",
      authSame: "Новый пароль должен отличаться от старого.",
      authGeneric: "Что-то пошло не так. Попробуйте снова.",
      notConfigured: "Вход не настроен.",
    },
  },
  es: {
    tabLogin: "Entrar",
    tabRegister: "Registro",
    create: "Crear cuenta",
    forgotTitle: "Restablecer contraseña",
    send: "Enviar enlace",
    email: "Correo electrónico",
    password: "Contraseña",
    hint: "Al menos 8 caracteres",
    show: "Mostrar contraseña",
    hide: "Ocultar contraseña",
    loading: "Espera…",
    forgot: "¿Olvidaste tu contraseña?",
    back: "Volver a iniciar sesión",
    forgotIntro:
      "Introduce tu correo y te enviaremos un enlace para crear una nueva contraseña.",
    forgotSent:
      "Si este correo está registrado, hemos enviado un enlace para restablecer la contraseña. Revisa tu bandeja de entrada y el spam.",
    confirm:
      "¡Casi listo! Revisa tu correo, pulsa el enlace de confirmación y luego inicia sesión.",
    consentPre: "Al crear una cuenta aceptas los ",
    terms: "Términos de servicio",
    and: " y la ",
    privacy: "Política de privacidad",
    consentPost: ".",
    demo: "Tienda de demostración: usa un correo desechable y una contraseña que no uses en otro sitio.",
    resetTitle: "Crear una nueva contraseña",
    resetLabel: "Nueva contraseña",
    resetSubmit: "Guardar contraseña",
    checking: "Comprobando el enlace…",
    invalid:
      "Este enlace no es válido o ha caducado. Solicita uno nuevo y ábrelo en el mismo navegador desde el que lo pediste.",
    requestNew: "Solicitar un nuevo enlace",
    done: "Tu contraseña se ha actualizado.",
    toShop: "Ir a la tienda",
    errors: {
      authInvalid: "Correo o contraseña incorrectos.",
      authExists: "Este correo ya está registrado.",
      authWeak: "Contraseña demasiado débil. Usa al menos 8 caracteres.",
      authUnconfirmed: "Primero confirma tu correo.",
      authRate:
        "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
      authSame: "La nueva contraseña debe ser distinta de la anterior.",
      authGeneric: "Algo salió mal. Inténtalo de nuevo.",
      notConfigured: "El inicio de sesión no está configurado.",
    },
  },
};
