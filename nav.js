// Shared sidebar nav. To add a lesson, add one line to NAV (href is relative to the repo root).
const NAV = [
  { title: "Home", href: "index.html" },
  { title: "Learning plan", href: "plan.html" },
  { title: "Kana chart", href: "lessons/kana.html" },
  { title: "Lesson 1: First meetings with clients", href: "lessons/lesson-1.html" },
  { title: "Lesson 2: Design review phrases", href: "lessons/lesson-2.html" },
  { title: "Lesson 3: Everyday phrases", href: "lessons/lesson-3.html" },
  { title: "Lesson 4: Self-introduction", href: "lessons/lesson-4.html" },
  { title: "Lesson 5: Business cards & polite phrases", href: "lessons/lesson-5.html" },
  { title: "Lesson 6: Names & さん", href: "lessons/lesson-6.html" },
  { title: "Lesson 7: Week 1 review", href: "lessons/lesson-7.html" },
  { title: "Lesson 8: Talking about your work", href: "lessons/lesson-8.html" },
  { title: "Lesson 9: Me too — also with も", href: "lessons/lesson-9.html" },
  { title: "Lesson 10: Asking “what?” with 何", href: "lessons/lesson-10.html" },
  { title: "Lesson 11: Your company & role with の", href: "lessons/lesson-11.html" },
  { title: "Lesson 12: Whose is it? 誰の", href: "lessons/lesson-12.html" },
  { title: "Lesson 13: Who's in charge?", href: "lessons/lesson-13.html" },
  { title: "Lesson 14: Week 2 review", href: "lessons/lesson-14.html" },
  { title: "Lesson 15: Pointing — これ / それ / あれ", href: "lessons/lesson-15.html" },
  { title: "Lesson 16: この / その / あの / どの + noun", href: "lessons/lesson-16.html" },
  { title: "Lesson 17: Negatives — じゃありません", href: "lessons/lesson-17.html" },
  { title: "Lesson 18: Yes/no answers — そうです / そうじゃありません", href: "lessons/lesson-18.html" },
  { title: "Lesson 19: Place words — ここ / そこ / あそこ / どこ", href: "lessons/lesson-19.html" },
  { title: "Lesson 20: Polite direction words — こちら / そちら / あちら / どちら", href: "lessons/lesson-20.html" },
  { title: "Lesson 21: Week 3 review", href: "lessons/lesson-21.html" },
  { title: "Lesson 22: What time is it? — numbers 1–10 and 〜時", href: "lessons/lesson-22.html" },
  { title: "Lesson 23: From … to … — minutes and 〜から〜まで", href: "lessons/lesson-23.html" },
  { title: "Lesson 24: Which day? — days of the week and time + に", href: "lessons/lesson-24.html" },
  { title: "Lesson 25: How much? — 百, 千, 万 and prices", href: "lessons/lesson-25.html" },
  { title: "Lesson 26: What's the date? — months, days and 何月何日", href: "lessons/lesson-26.html" },
  { title: "Lesson 27: How long? — 〜時間, 〜週間 and どのくらい", href: "lessons/lesson-27.html" },
  { title: "Lesson 28: Week 4 review", href: "lessons/lesson-28.html" },
  { title: "Lesson 29: What do you do? — 〜ます, 〜ません and を", href: "lessons/lesson-29.html" },
  { title: "Lesson 30: What did you do? — 〜ました and 〜ませんでした", href: "lessons/lesson-30.html" },
  { title: "Lesson 31: Where are you going? — destinations with へ / に", href: "lessons/lesson-31.html" },
  { title: "Lesson 32: Where and how? — place and means with で", href: "lessons/lesson-32.html" },
  { title: "Lesson 33: Shall we? — invitations with 〜ませんか and 〜ましょう", href: "lessons/lesson-33.html" },
  { title: "Lesson 34: What did you do? — telling the story of your day", href: "lessons/lesson-34.html" },
  { title: "Lesson 35: Week 5 review", href: "lessons/lesson-35.html" },
  { title: "Lesson 36: Bright, not dark — describing design with adjectives", href: "lessons/lesson-36.html" },
  { title: "Lesson 37: I like simple designs — saying what you like with 好き", href: "lessons/lesson-37.html" },
  { title: "Lesson 38: Very bright, a little small — degree words とても・少し・ちょっと・あまり", href: "lessons/lesson-38.html" },
  { title: "Lesson 39: Nice balance, isn't it? — softening comments with 〜ですね・〜ですよね・〜ですかね", href: "lessons/lesson-39.html" },
  { title: "Lesson 40: Bright and clean — linking adjectives with 〜くて・〜で and “but” with 〜けど", href: "lessons/lesson-40.html" },
  { title: "Lesson 41: It was really good — past-tense adjectives with 〜かったです・〜でした", href: "lessons/lesson-41.html" },
  { title: "Lesson 42: Week 6 review + Stage 1 checkpoint", href: "lessons/lesson-42.html" },
  { title: "Lesson 43: The file is on the desktop — where things and people are with あります・います", href: "lessons/lesson-43.html" },
  { title: "Lesson 44: There's white space under the logo — location words 上・下・中・隣・前・後ろ", href: "lessons/lesson-44.html" },
  { title: "Lesson 45: Is there a café nearby? — what's there and who's there with 何が・誰が", href: "lessons/lesson-45.html" },
  { title: "Lesson 46: How many people are coming? — counting with 何人・いくつ", href: "lessons/lesson-46.html" },
  { title: "Lesson 47: The logo is in the top left — describing a layout", href: "lessons/lesson-47.html" },
  { title: "Lesson 48: Which floor is it on? — finding your way in a building", href: "lessons/lesson-48.html" },
  { title: "Lesson 49: Week 7 review — where things are", href: "lessons/lesson-49.html" },
  { title: "Lesson 50: Please say that once more — the て-form and 〜てください", href: "lessons/lesson-50.html" },
  { title: "Lesson 51: Could you please send the materials? — softer requests with 〜てくださいませんか", href: "lessons/lesson-51.html" },
  { title: "Lesson 52: Please share the link — files, sharing & mastering て-form endings", href: "lessons/lesson-52.html" },
  { title: "Lesson 53: Shall I share my screen? — meeting requests & offering help with 〜ましょうか", href: "lessons/lesson-53.html" },
  { title: "Lesson 54: Could you fix this part for me? — asking favors with 〜てもらえますか / 〜ていただけますか", href: "lessons/lesson-54.html" },
  { title: "Lesson 55: Please don't change this color — saying “please don't” with 〜ないでください", href: "lessons/lesson-55.html" },
  { title: "Lesson 56: Week 8 review — te-form & polite requests", href: "lessons/lesson-56.html" },
  { title: "Lesson 57: I'm working on the revisions now — ongoing actions with 〜ています", href: "lessons/lesson-57.html" },
  { title: "Lesson 58: I work at a design company — states and jobs with 〜ています", href: "lessons/lesson-58.html" },
  { title: "Lesson 59: I haven't checked it yet — not yet with まだ〜ていません", href: "lessons/lesson-59.html" },
  { title: "Lesson 60: About half of it is done — project status with もう / まだ", href: "lessons/lesson-60.html" },
  { title: "Lesson 61: I'm waiting for your reply — habits and ongoing work with 〜ています", href: "lessons/lesson-61.html" },
  { title: "Lesson 62: The logo is a little off — spotting problems with 〜ています", href: "lessons/lesson-62.html" },
];
(function () {
  const base = new URL(".", document.currentScript.src); // repo root, wherever it's hosted
  const here = location.href.split(/[?#]/)[0].replace(/\/$/, "/index.html");
  const css = `
#jnav{position:fixed;top:0;left:0;bottom:0;width:240px;background:#fff;box-shadow:2px 0 12px #0001;padding:24px 14px;box-sizing:border-box;overflow-y:auto;z-index:20;font-family:system-ui,sans-serif;transition:transform .25s}
#jnav .brand{font-weight:700;font-size:17px;margin:0 8px 16px;color:#222}
#jnav a{display:block;padding:10px 12px;margin-bottom:4px;border-radius:10px;color:#222;text-decoration:none;font-size:15px;line-height:1.3}
#jnav a:hover{background:#f1ede4}#jnav a.cur{background:#222;color:#fff}
#jnavbtn{display:none;position:fixed;top:12px;left:12px;z-index:30;border:0;border-radius:999px;width:44px;height:44px;margin:0;padding:0;font-size:22px;background:#222;color:#fff;cursor:pointer;box-shadow:0 2px 10px #0003}
#jnavbg{display:none;position:fixed;inset:0;background:#0004;z-index:15}
@media(min-width:900px){body{padding-left:260px!important;max-width:1020px!important}}
@media(max-width:899px){#jnav{transform:translateX(-100%)}body.navopen #jnav{transform:none}body.navopen #jnavbg{display:block}#jnavbtn{display:block}body{padding-top:68px!important}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const nav = document.createElement("nav"); nav.id = "jnav";
  nav.innerHTML = '<div class="brand">日本語 Daily Japanese</div>' + NAV.map(n => {
    const u = new URL(n.href, base).href;
    return `<a href="${u}"${u === here ? ' class="cur" aria-current="page"' : ""}>${n.title}</a>`;
  }).join("");
  const btn = document.createElement("button"); btn.id = "jnavbtn"; btn.textContent = "☰"; btn.setAttribute("aria-label", "Menu");
  const bg = document.createElement("div"); bg.id = "jnavbg";
  const toggle = o => document.body.classList.toggle("navopen", o);
  btn.onclick = () => toggle(!document.body.classList.contains("navopen")); bg.onclick = () => toggle(false);
  document.body.prepend(bg, nav, btn);
})();
