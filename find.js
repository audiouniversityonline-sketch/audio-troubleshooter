// What the first screen lists, and how the search understands everyday words.
// at = which setup it belongs to: home or live. No at means both.
// go = the first question. hgo = a home studio version, which becomes a topic of its own with an h on its id. top = on the first screen. The rest are under More problems.
const TOPICS = [
  { id: "now", at: "live", go: "now_what", now: 1, top: 1, name: "Show running? Fix it fast", w: "during show service concert gig emergency quickly middle song sermon audience waiting live" },
  { id: "record", at: "home", go: "s_src", set: 1, top: 1, name: "Record with an audio interface", w: "setup set up connect hook plug record recording home studio interface scarlett focusrite apollo usb mic microphone guitar bass keyboard piano computer laptop pc mac macbook daw headphones monitors condenser dynamic sm7b sm58 podcast vocals sing singing phantom 48v beginner start gain level instrument electric acoustic" },
  { id: "pa", at: "live", go: "pa_spk", set: 1, top: 1, name: "Set up a mixer, speakers and mics", w: "setup set up connect hook plug pa system sound system speakers mixer amp amplifier mics microphone microphones band wedding event church small first time beginner cables outputs subwoofer monitors gain structure" },
  { id: "own", at: "live", go: "ow_soon", set: 1, top: 1, name: "Learn a system somebody else set up", w: "learn inherited inherit took new volunteer church system label labels labeled labelled unlabeled notes manual nobody knows left last engineer guy installed old existing take train training know understand" },
  { id: "phone", at: "live", go: "p_dev", set: 1, top: 1, name: "Connect a phone or laptop to a mixer", w: "setup set up connect hook plug phone iphone android tablet ipad laptop mac pc bluetooth usb music song video play powerpoint presentation youtube spotify karaoke backing track mixer pa speakers aux cable adapter 3.5 headphone jack rca trs lightning usb-c di" },
  { id: "silent", at: "live", go: "others", top: 1, name: "One mic or channel is silent", w: "no sound nothing silent dead mic microphone channel mixer board console live church stage band vocal singer instrument di wireless works working quiet mute muted fader hear" },
  { id: "hear", at: "home", go: "n_out", top: 1, name: "I can’t hear anything", w: "no sound nothing silent hear headphones monitors speakers interface scarlett focusrite computer playback play quiet video everything all whole system dead" },
  { id: "mic", at: "home", go: "m_in", top: 1, name: "My mic or instrument won’t record", w: "mic microphone guitar bass keyboard instrument record recording no sound nothing silent signal input track meter interface scarlett focusrite usb works working condenser dynamic phantom" },
  { id: "usb", at: "home", go: "n_see", top: 1, name: "My computer can’t see my interface", w: "interface scarlett focusrite apollo usb driver asio computer laptop pc mac windows recognize recognized detect detected see show showing find connect connected works working" },
  { id: "all", at: "live", go: "a_meter", top: 1, name: "Everything is silent", w: "no sound nothing silent all every whole system speakers mixer pa main mains stopped dead church live" },
  { id: "hum", at: "live", go: "h_mute", top: 1, name: "Hum or buzz", w: "radio station picks up picking mixer pa stage church hum humming buzz buzzing ground loop noise noisy 60 hz electrical guitar amp laptop charger static interference" },
  { id: "humh", at: "home", go: "z_gain", top: 1, name: "Hum or buzz", w: "radio station picks up picking interface headphones monitors computer recording record hum humming buzz buzzing whine whining ground loop noise noisy 60 hz electrical guitar amp laptop charger static interference" },
  { id: "feedback", at: "live", go: "fb_now", top: 1, name: "Feedback or ringing", w: "feedback ringing ring squeal squealing screech screeching howl howling whistle whistling loud high pitched mic monitor wedge speaker live noise" },
  { id: "fbh", at: "home", go: "k_fb", top: 1, name: "Feedback or ringing", w: "feedback ringing ring squeal squealing screech screeching howl howling whistle whistling loud high pitched mic monitors headphones record recording interface noise" },
  { id: "dist", at: "live", go: "d_where", top: 1, name: "Distortion", w: "mixer pa speaker speakers channel distortion distorted distorts clip clipping clips crunchy fuzzy harsh blown breaking up peak peaking red overload too loud hot bad" },
  { id: "disth", at: "home", go: "q_where", top: 1, name: "Distortion", w: "record recording daw plugin headphones monitors interface distortion distorted distorts clip clipping clips crunchy fuzzy harsh blown breaking up peak peaking red overload too loud hot bad" },
  { id: "delay", at: "home", go: "y_what", top: 1, name: "I hear myself late or twice", w: "delay delayed late latency lag lagging echo double doubled twice hear myself voice headphones monitoring buffer record recording slapback" },
  { id: "rf", at: "live", go: "wm_when", name: "A wireless mic cuts out", w: "wireless mic microphone cut cuts cutting drop drops dropout dropouts dropping rf antenna receiver transmitter frequency lav lavalier handheld headset interference" },
  { id: "low", at: "live", go: "lo_meter", name: "One mic or instrument is too quiet", w: "quiet low level weak faint soft gain volume mic microphone instrument channel mixer loud enough turn up barely hear over band buried lost vocals singer" },
  { id: "lowh", at: "home", go: "lh_what", name: "My mic or instrument is too quiet", w: "quiet low level weak faint soft gain volume mic microphone instrument guitar loud enough sm7b turn up barely hear record interface" },
  { id: "lowall", at: "live", go: "sy_meter", name: "The sound system is too quiet", w: "quiet low level weak faint soft volume whole speakers pa amp loud enough everything whole all" },
  { id: "mon", at: "live", go: "mx_which", name: "One monitor, in-ear mix or livestream is silent", w: "monitor wedge in-ear in ear ears iem iems aux send livestream stream streaming online silent no sound nothing hear themselves musicians band stage" },
  { id: "spk", at: "live", go: "sp_light", name: "One main speaker is silent", w: "one speaker side silent no sound nothing dead left right main pa works working" },
  { id: "several", at: "live", go: "sv_meter", name: "Several channels are silent", w: "several some half most many channels mics silent no sound nothing snake stage box group" },
  { id: "daw", at: "home", go: "n_daw", name: "I can’t hear my DAW", w: "daw logic ableton reaper pro tools garageband fl studio audacity play playing listen playback press hear no sound nothing silent project" },
  { id: "hiss", at: "live", go: "hi_mute", name: "Hiss", w: "hiss hissing noise noisy white static background floor shh" },
  { id: "hissh", at: "home", go: "hh_gain", name: "Hiss", w: "hiss hissing noise noisy white static background floor shh record recording interface" },
  { id: "noise", go: "no_what", hgo: "no_what_h", name: "A noise I can’t identify", w: "noise noisy strange weird sound unknown bad static interference muffled muddy tinny" },
  { id: "pops", go: "po_when", hgo: "po_when_h", name: "Rumble or pops from a mic", w: "rumble rumbling low pop pops popping plosive plosives breath wind thump thumps footsteps handling mic noise" },
  { id: "crackle", go: "cr_what", hgo: "cr_what_h", name: "Crackling when something moves", w: "crackle crackling crackles scratchy static cable move moves wiggle touch loose jack connector knob noise" },
  { id: "clicks", at: "home", go: "ck_same", name: "Clicks or gaps in my DAW", w: "click clicks clicking pop pops popping glitch glitches glitchy stutter stuttering gap gaps skip skipping dropouts crackle crackling buffer cpu daw recording computer playback" },
  { id: "stream", at: "live", go: "li_what", top: 1, name: "The livestream sounds bad", w: "livestream live stream streaming online youtube facebook zoom obs bad awful terrible garbled garble underwater water robotic cuts cutting out muffled quiet low distorted broadcast delay sync late video lips viewers buzz one side" },
  { id: "hollow", at: "live", go: "st_where", name: "The livestream sounds hollow or doubled", w: "livestream stream hollow doubled double echo phase comb phasey robotic online twice" },
  { id: "side", at: "live", go: "si_what", name: "Sound is only on one side", w: "one side left right only pan panned mono stereo half mixer" },
  { id: "sideh", at: "home", go: "sd_what", name: "Sound is only on one side", w: "one side ear left right only pan panned mono stereo headphones headphone half track" },
  { id: "vox", at: "live", go: "vx_dev", name: "The voices are missing in a song or video", w: "voice voices vocals missing gone cant hear song video movie laptop phone music cable aux karaoke trs backing track" },
  { id: "bass", go: "bs_test", hgo: "bs_test_h", name: "The bass is weak with two speakers", w: "bass weak thin low end missing no two speakers polarity wired backwards" },
  { id: "pol", go: "pl_one", hgo: "pl_one_h", name: "Two mics sound weak together", w: "two mics thin weak together phase polarity snare drums hollow both" },
  { id: "speed", at: "home", go: "vs_what", name: "Playback is the wrong speed or pitch", w: "speed pitch fast slow plays chipmunks faster slower high low chipmunk deep wrong sample rate playback recording 44.1 48" },
  { id: "amp", at: "live", go: "am_when", name: "An amp or speaker has a protect light on", w: "protect light red fault amp amplifier speaker shut shuts off overheating hot blow blows blowing blown up burn burning smell" },
  { id: "snake", at: "live", go: "bx_light", name: "A digital stage box is silent or cuts out", w: "digital stage box snake dante aes50 network ethernet cat5 cat6 clock sync silent cuts drops" },
  { id: "wrong", at: "live", go: "wr_what", name: "The wrong instrument is on a channel", w: "wrong instrument channel patch patched mixed up labels swapped routing" },
  { id: "come", go: "go_when", hgo: "go_when_h", name: "A problem that comes and goes", w: "intermittent sometimes random randomly comes goes cuts cut out cutting on and off occasionally volume goes up down own by itself changes swells" },
  { id: "method", go: "me_path", hgo: "me_path_h", learn: 1, name: "How to find any problem", w: "how to troubleshoot troubleshooting learn method signal flow path chain steps teach understand basics diagnose find fault" },
  { id: "shock", go: "sh_ok", name: "Someone felt a tingle or a shock", w: "shock shocked shocks shocking tingle tingling zap zapped electric electrocuted lips electricity" }
];
for (let i = TOPICS.length; i--;) { const t = TOPICS[i]; if (t.hgo) TOPICS.splice(i, 1, { ...t, at: "live" }, { ...t, id: t.id + "h", at: "home", go: t.hgo }); }
// An answer or a link can open another problem. This picks the version for the setup the person is in.
const openId = (id, home) => home && TOPICS.some(t => t.id === id + "h") ? id + "h" : id;

const findTopics = (() => {
  const STOP = new Set("a an the my i im is are it its and or of to in on at for with when do does dont did didnt how what why can cant cannot could get gets getting got from through into this that there be been isnt wont not me you your have has help please while then but as if so just any keep keeps make makes sounds coming comin comes going goes using use thru studio".split(" "));
  const SAME = { whole: "all", entire: "all", every: "all", everything: "all", mike: "mic", mics: "mic", microphones: "mic", channels: "channel", interfaces: "interface", cables: "cable", soundcard: "interface", card: "interface", board: "mixer", console: "mixer", desk: "mixer", headset: "headphones", earphones: "headphones", cans: "headphones", audio: "sound", silence: "silent", hearing: "hear", heard: "hear", volume: "volume", lower: "low", louder: "loud", quieter: "quiet", echoing: "echo", instruments: "instrument", nobody: "nothing", iphone: "phone", android: "phone", imac: "mac", app: "daw", software: "daw", mixing: "mixer", subwoofer: "bass", sub: "bass", hums: "hum", humming: "hum", buzzing: "buzz", buzzes: "buzz", staticky: "static", mute: "muted" };
  const clean = t => t.toLowerCase().replace(/[’']/g, "").replace(/(.)\1{2,}/g, "$1$1").replace(/\bno (sound|audio|signal|output|volume)\b/g, "nothing silent").replace(/\b(doesnt|not|isnt|wont|dont|stopped) work(ing|s)?\b/g, "nothing works").replace(/\b(cant|cannot|dont|can not) hear( myself)?\b/g, "nothing hear").replace(/\bset ?up\b/g, "setup").replace(/\bhook(ed)? up\b/g, "hook").replace(/\bout (of|the)\b/g, " ").replace(/\btoo loud\b/g, "loud").replace(/\btoo quite\b/g, "quiet").replace(/\b(not|isnt|wont|doesnt|cant) pick(ing)? up\b/g, "nothing record").replace(/\bgarage band\b/g, "garageband").replace(/\bfeed(s|ing)? ?back\b/g, "feedback");
  const words = t => [...new Set(clean(t).split(/[^a-z0-9.+-]+/).map(w => w.replace(/^[.-]+|[.-]+$/g, "")).filter(w => w.length > 1 && !STOP.has(w)).map(w => SAME[w] || w))];
  const near = (a, b) => { // one letter wrong, missing, extra or swapped
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    const x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  };
  const list = TOPICS.map(t => ({ t, n: new Set(words(t.name)), w: new Set([...words(t.name), ...words(t.w)]) }));
  const count = {}; list.forEach(d => d.w.forEach(w => count[w] = (count[w] || 0) + 1));
  const all = Object.keys(count), VAGUE = new Set(["nothing", "silent", "works", "sound", "hear", "speakers", "speaker", "one"]);
  return (text, at) => {
    const score = new Map();
    for (const q of words(text)) {
      let hit = count[q] ? [[q, 1]] : all.filter(w => q.length > 2 && w.startsWith(q)).map(w => [w, .8]);
      if (!hit.length && q.length > 4) hit = all.filter(w => w.length > 4 && near(q, w)).map(w => [w, .7]);
      if (!hit.length) continue;
      for (const d of list) {
        if (at && d.t.at && d.t.at !== at) continue;
        const s = Math.max(0, ...hit.filter(([w]) => d.w.has(w) && !(d.t.set && VAGUE.has(w))).map(([w, k]) => k * Math.log(1 + TOPICS.length / count[w]) * (d.n.has(w) ? 1.5 : 1) * (VAGUE.has(w) ? .3 : 1)));
        if (s) score.set(d.t, (score.get(d.t) || 0) + s);
      }
    }
    const r = [...score].map(([t, s]) => [t, s + (t.go ? .35 : 0) + (t.top ? .3 : 0)]).sort((a, b) => b[1] - a[1]);
    return r.filter(x => x[1] > r[0][1] * .5).slice(0, 6).map(x => x[0]);
  };
})();
if (typeof module !== "undefined") module.exports = { TOPICS, findTopics, openId };
