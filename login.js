/* دكان الاريزو: صفحة الحساب (دخول، حساب جديد، نسيت الباسورد).
   الحسابات على Firebase Authentication. عشان تشتغل:
   1) اعمل مشروع على console.firebase.google.com
   2) من Authentication > Sign-in method فعّل Email/Password
   3) من Project settings انسخ Web API Key وحطه هنا
   المفتاح ده بيبقى ظاهر في أي موقع عادي، والباسورد بيروح لـ Firebase بس ومش بيتحفظ عندنا. */
"use strict";
const FIREBASE_KEY = "";

const MODES = {
  login: {
    title: "ادخل على حسابك",
    button: "دخول",
    ask: "أول مرة هنا؟",
    other: "اعمل حساب جديد",
    to: "signup",
    api: "signInWithPassword",
  },
  signup: {
    title: "اعمل حساب جديد",
    button: "اعمل الحساب",
    ask: "عندك حساب؟",
    other: "ادخل عليه",
    to: "login",
    api: "signUp",
  },
  reset: {
    title: "نسيت الباسورد؟",
    button: "ابعت لينك التغيير",
    ask: "افتكرته؟",
    other: "ارجع للدخول",
    to: "login",
    api: "sendOobCode",
  },
};
const ERRORS = {
  INVALID_LOGIN_CREDENTIALS: "الإيميل أو الباسورد غلط.",
  EMAIL_NOT_FOUND: "الإيميل أو الباسورد غلط.",
  INVALID_PASSWORD: "الإيميل أو الباسورد غلط.",
  INVALID_EMAIL: "الإيميل مش مكتوب صح.",
  EMAIL_EXISTS: "الإيميل ده عليه حساب. ادخل عليه، أو غيّر الباسورد لو نسيته.",
  WEAK_PASSWORD: "الباسورد ضعيف. جرّب واحد أطول.",
  USER_DISABLED: "الحساب ده موقوف. كلمنا على واتساب.",
  TOO_MANY_ATTEMPTS_TRY_LATER: "جربت كتير ورا بعض. استنى شوية وجرّب تاني.",
};
const OFF =
  "الحسابات لسه مش شغالة. تقدر تطلب عادي من السلة على واتساب من غير حساب.";

const form = $("#loginForm"),
  email = $("#email"),
  pass = $("#pass"),
  msg = $("#formMsg"),
  send = $("#send");
let mode = "login";

const say = (text, good) => {
  msg.textContent = text;
  msg.classList.toggle("good", !!good);
};
// رسالة الغلط تحت الخانة نفسها
const mark = (input, text) => {
  $("#" + input.id + "Err").textContent = text;
  input.setAttribute("aria-invalid", !!text);
  return !text;
};
function setMode(m) {
  mode = m;
  const t = MODES[m];
  $("#loginTitle").textContent = t.title;
  send.textContent = t.button;
  $("#swapAsk").textContent = t.ask;
  $("#swap").textContent = t.other;
  $("#passRow").hidden = m === "reset";
  $("#forgot").hidden = m !== "login";
  $("#passHint").hidden = m !== "signup";
  pass.autocomplete = m === "signup" ? "new-password" : "current-password";
  mark(email, "");
  mark(pass, "");
  say("");
}
function drawAccount() {
  $("#account").hidden = !user;
  $("#loginBox").hidden = !!user;
  if (user) $("#who").textContent = user;
}

async function ask(api, body) {
  const r = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:${api}?key=${FIREBASE_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  const data = await r.json();
  // كود الغلط ساعات بييجي بعده شرح: "WEAK_PASSWORD : ..."
  if (!r.ok) throw { code: (data.error?.message || "").split(" ")[0] };
  return data;
}

form.onsubmit = async (e) => {
  e.preventDefault();
  say("");
  // دخول مفتوح مؤقتًا: أي حاجة مكتوبة، أو حتى فاضي، بتفتح لوحة الأرقام
  if (OPEN_LOGIN && mode !== "reset") {
    setUser(email.value.trim() || "تجربة");
    location.href = "dashboard.html";
    return;
  }
  const mail = email.value.trim(),
    word = pass.value,
    okMail = mark(
      email,
      !mail
        ? "اكتب الإيميل."
        : /^\S+@\S+\.\S+$/.test(mail)
          ? ""
          : "الإيميل ناقص. مثال: name@gmail.com",
    ),
    okPass =
      mode === "reset" ||
      mark(
        pass,
        !word
          ? "اكتب الباسورد."
          : mode === "signup" && word.length < 6
            ? "الباسورد لازم 6 حروف أو أرقام على الأقل."
            : "",
      );
  if (!okMail || !okPass) return (okMail ? pass : email).focus();
  if (!FIREBASE_KEY) return say(OFF);

  const now = mode;
  send.disabled = true;
  send.textContent = "ثانية واحدة...";
  try {
    const data = await ask(
      MODES[now].api,
      now === "reset"
        ? { requestType: "PASSWORD_RESET", email: mail }
        : { email: mail, password: word, returnSecureToken: true },
    );
    if (now === "reset")
      say("لو الإيميل ده عليه حساب، هيوصلك عليه لينك تغيّر منه الباسورد.", true);
    else {
      pass.value = "";
      setUser(data.email);
      drawAccount();
      $("#hello").focus();
    }
  } catch (err) {
    // نسيت الباسورد: منقولش إن الإيميل مش متسجل
    if (now === "reset" && err.code === "EMAIL_NOT_FOUND")
      say("لو الإيميل ده عليه حساب، هيوصلك عليه لينك تغيّر منه الباسورد.", true);
    else
      say(
        ERRORS[err.code] ||
          (err.code
            ? OFF
            : "مقدرناش نوصل للسيرفر. راجع الإنترنت وجرّب تاني."),
      );
  }
  send.disabled = false;
  send.textContent = MODES[mode].button;
};

$("#swap").onclick = () => {
  setMode(MODES[mode].to);
  email.focus();
};
$("#forgot").onclick = () => {
  setMode("reset");
  email.focus();
};
$("#peek").onclick = (e) => {
  const show = pass.type === "password";
  pass.type = show ? "text" : "password";
  $("use", e.currentTarget).setAttribute("href", show ? "#i-eye-off" : "#i-eye");
  e.currentTarget.setAttribute("aria-pressed", show);
  e.currentTarget.setAttribute("aria-label", show ? "اخفي الباسورد" : "اظهر الباسورد");
};
$("#logout").onclick = () => {
  setUser("");
  drawAccount();
  setMode("login");
  email.focus();
};

setMode("login");
drawAccount();
drawCart();
