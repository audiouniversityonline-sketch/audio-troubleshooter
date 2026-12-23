// Plain meanings for the words on each screen, plus the short lesson on finding any problem.
// W: id, name, meaning, the words that open it (a pattern), photo, where (home, live or both), extra words for the search.
const PHOTOS = {
  meter: ["meter.jpg", "Four mixer channels with a PFL button and two small lights on each one", [[3, 31, 21, 52]], "On this mixer, the PFL button is next to two small lights. SIG means there’s signal, and PK! means it’s close to clipping."],
  fader: ["fader.jpg", "Four mixer channels with mute buttons, routing buttons and fader slots", [[3, 2, 23, 13], [2, 83, 13, 13]], "On this mixer, the mute is at the top. The L-R button sends the channel to the main mix."],
  mute: ["fader.jpg", "Four mixer channels with mute buttons at the top", [[3, 2, 23, 13]], "On this mixer, there’s a mute button above each fader."],
  assign: ["fader.jpg", "Four mixer channels with an L-R button beside each fader", [[2, 83, 13, 13]], "On this mixer, the L-R button sends the channel to the main mix."],
  tester: ["tester.jpg", "A hand turning the knob on a dbx cable tester with an XLR cable plugged in and its lights on", [], "A cable tester shows whether each pin is connected."],
  gain: ["w-gain.jpg", "The top of a small mixer with a red gain knob on each channel", [[7.4, 6.6, 17.2, 23.4]], "On this mixer, the gain is the red knob at the top of each channel."],
  pad: ["w-pad.jpg", "Two buttons on a small mixer marked LINE/PAD", [[2.6, 43.1, 17, 13.8], [33.9, 43.1, 17.4, 13.8]], "On this mixer, two of the channels have a button marked LINE/PAD."],
  lowcut: ["w-lowcut.jpg", "Two buttons on a small mixer marked lo-cut", [[4.3, 62.1, 18.5, 14.1], [35.9, 62.1, 18, 14.1]], "On this mixer, the high-pass filter is a button marked lo-cut."],
  phantom: ["w-phantom.jpg", "A button on a small mixer marked 48V", [[55.2, 34.9, 37.6, 25.5]], "On this mixer, one button marked 48V turns on phantom power for all of the mic inputs."],
  aux: ["w-aux.jpg", "A row of aux knobs on a small mixer", [[3.1, 2.4, 86.5, 22.9]], "On this mixer, each channel has a send marked AUX."],
  auxout: ["w-auxout.jpg", "An output jack on a small mixer marked AUX OUT", [[14.2, 62.3, 36.3, 35.5]], "On this mixer, the aux has its own output jack."],
  auxmaster: ["w-auxmaster.jpg", "Six aux master knobs on a larger mixer, each with an AFL button", [[1.2, 29.1, 97.6, 38.2]], "On this mixer, there are six aux masters. The AFL buttons let you listen to each one."],
  pan: ["w-pan.jpg", "A row of orange pan knobs on a small mixer", [[3.1, 45.9, 86.5, 22]], "On this mixer, the pan is the orange knob."],
  mainout: ["w-outs2.jpg", "Two XLR outputs on a small mixer marked MAIN OUT", [[14.7, 6.4, 76.8, 50.6]], "On this mixer, the main outputs are two XLR connectors."],
  outs: ["w-outs.jpg", "Cables plugged into the main outputs on top of a mixer", [], "On this mixer, the two black XLR plugs are in the main outputs."],
  pfl: ["w-pfl2.jpg", "Four buttons with a picture of headphones at the bottom of a small mixer", [[4.9, 79.4, 12.3, 16], [26.9, 79.4, 12.3, 16], [48.9, 79.4, 12, 16], [70.8, 79.4, 12.3, 16]], "On this mixer, the PFL buttons have a picture of headphones."],
  zmeter: ["w-zmeter.jpg", "Left and right level meters on a small mixer", [[51.5, 4.1, 41.8, 64.1]], "On this mixer, the main meter goes from S to Pk. Zero is in the middle."],
  phones: ["w-phones.jpg", "A headphone volume knob above a headphone jack on a mixer", [[55.3, 0.0, 37.4, 85.8]], "On this mixer, the headphone volume is above the headphone jack.", 1],
  mainfader: ["w-mainfader.jpg", "The main mix fader on a small mixer", [[15.3, 5.7, 29.5, 90.2]], "On this mixer, the main fader is marked MAIN MIX.", 1],
  matrix: ["w-matrix.jpg", "The controls for two matrix mixes on a larger mixer", [[19.1, 38, 40.6, 55.6]], "On this mixer, these are the controls for two matrix mixes, A and B."],
  group: ["w-group.jpg", "Four group buttons on a larger mixer", [[6.1, 9.1, 59.8, 12.6]], "On this mixer, four groups can go to the main mix with these buttons."],
  prepost: ["w-prepost.jpg", "Buttons marked POST and PRE beside the aux knobs on a mixer", [[14, 67.9, 32.5, 18.6], [66, 67.9, 28, 18.6]], "On this mixer, a button chooses pre-fader or post-fader."],
  cables: ["w-cables.jpg", "XLR, TRS, TS and RCA plugs beside each other", [], "On the left, from the top: XLR female, XLR male and TRS. On the right: TS, then two RCA plugs. In the middle, the cable with the red and blue wires is balanced. The other one isn’t."],
  di: ["w-di.jpg", "Two hands holding a green DI box", [], "This is a passive DI box."],
  lift: ["w-di.jpg", "A DI box with the word LIFT on its right side", [[70.5, 29, 6, 13]], "On this DI box, the ground lift is on the side marked LIFT."],
  zero: ["w-mainfader.jpg", "The 0 mark beside the main fader on a small mixer", [[16, 35, 28, 5.5]], "On this mixer, the mark is a 0 beside the fader.", 1],
  patchbay: ["w-patchbay.jpg", "Two rows of jacks on a patch bay", [], "A patch bay has two rows of jacks."],
  amp: ["w-amp.jpg", "The speaker outputs on the back of a power amp", [], "These are the speaker outputs on the back of a power amp."],
  spkmic: ["w-spkmic.jpg", "A mic behind a speaker on a stand", [], "Here, the mic is behind the speaker. That helps prevent feedback."],
  sm58: ["w-sm58.jpg", "A handheld mic on a stand", [], "This is a dynamic mic, with an XLR cable plugged into it."],
  arm: ["w-arm.jpg", "Two tracks in a DAW with their red record buttons on", [[5.6, 1.8, 5.2, 8.2], [5.6, 51.4, 5.2, 8.2]], "In REAPER, the round button on each track arms it. It’s red when the track is armed."],
  track: ["w-track.jpg", "Three tracks in a DAW", [], "This is a DAW called REAPER, with three tracks."]
};
const W = [
  ["pfl", "PFL", "It stands for pre-fader listen. Press it to hear one channel in your headphones without changing what the audience hears. On most mixers, it also shows that channel’s level on the main meter.", "PFL", "pfl", "live", "solo cue headphones listen"],
  ["solo", "Solo", "It lets you listen to one channel or one mix by itself in your headphones. Some mixers call it Cue. Some also have a mode called Solo in Place, which mutes everything else in the main speakers.", "Solo in Place|Solo|solo|Cue", "pfl", "live", "cue sip"],
  ["afl", "AFL", "It stands for after-fader listen. Press it to hear a mix in your headphones after its level control.", "AFL", "auxmaster", "live"],
  ["gain", "Gain", "It turns up the signal from the mic or instrument at the very start of the channel. Set it first, before the fader.", "preamp gain|(?<!makeup |guitar with a lot of |compressor or |any |plugin, turn down (?:its|the) )gain", "gain", "", "trim preamp"],
  ["mg", "Mute group", "One button that mutes several channels at the same time. If a mute group is on, a channel can be silent even when its own fader is up.", "mute groups?", "", "live"],
  ["dca", "DCA", "One fader that turns several channels up and down together. The channels’ own faders don’t move, so a DCA that’s down can make a channel silent for no clear reason. Some mixers call it a VCA.", "DCAs?", "", "live", "vca"],
  ["group", "Group", "Several channels that are mixed together before they go to the main mix. Some mixers call it a subgroup or a bus. If the group is muted or turned down, all of its channels are too.", "(?<=go to a |to the |on the |through a |by the |the |a )groups?(?! number)|groups(?= and the DCAs)", "group", "live", "subgroup bus"],
  ["patch", "Patch", "On a digital mixer, the patch decides which input goes to which channel, and which mix goes to which output. If it’s wrong, you can plug into input 1 and see it on a different channel, or on none.", "input patch|output patch|(?<=On a digital mixer, )patch|(?<=the )patch(?! bay)|patched", "", "live", "input patching routing"],
  ["assign", "Assigned to the main mix", "A channel only goes to the main speakers if it’s sent to the main mix. Look for a button on the channel marked L-R, LR, MAIN or ST.", "assigned to the main mix|assign", "assign", "live", "routing lr button"],
  ["mainmix", "Main mix", "It’s all of the channels mixed together for the main speakers. The main fader turns it up and down.", "main mix", "mainfader", "live", "master lr"],
  ["mainout", "Main outputs", "They’re the connectors that go to the main speakers or their amps. On a mixer, they’re often marked MAIN OUT, L and R.", "main outputs?|main outs?", "mainout", "live"],
  ["aux", "Aux", "It’s an extra mix that you can send somewhere else, like a stage monitor or a livestream. Each channel has a knob or a fader for how much of it goes to that mix. Some mixers call it a mix or a bus.", "aux outputs?|aux masters?|(?<=n |not a different |a main, |one )aux(?: or mix)?", "auxout", "live", "auxiliary bus monitor mix"],
  ["send", "Send", "It’s the control for how much of one channel goes to another mix, like a stage monitor. It could be marked AUX, MON or MIX, with a number.", "monitor sends?|(?<=the |its |up this channel’s )sends?(?! button)", "aux", "live", "aux mon"],
  ["master", "Master level", "It turns the whole mix up or down, after all of its sends. If it’s down, nobody hears that mix.", "master levels?", "auxmaster", "live"],
  ["prepost", "Pre-fader and post-fader", "Pre-fader means the send doesn’t change when you move the channel’s fader. Post-fader means it goes up and down with the fader.", "(?:pre|post)-fader", "prepost", "live", "pre post"],
  ["matrix", "Matrix", "It’s a mix made from other mixes. People often use one for a livestream, a recording or speakers in another room.", "matrix", "matrix", "live"],
  ["insert", "Insert", "It’s a place in the channel where you can add other gear, like a compressor. The signal goes out and comes back in there. If that gear is off, the channel can be silent.", "main insert|channel insert|inserts?(?= )(?! the)|insert", "", "live"],
  ["gate", "Gate", "It turns a channel down when the signal is quiet, and opens when it’s loud enough. If it’s set too high, it can cut off quiet words.", "noise gate|gate", "", "", "expander"],
  ["eq", "EQ", "It turns some frequencies up or down, like the bass or the treble.", "EQ", "", "", "equalizer"],
  ["comp", "Compressor", "It turns down the loud parts, so the level doesn’t change as much. Makeup gain turns everything up again after that.", "compressors?|makeup gain", "", ""],
  ["limiter", "Limiter", "It stops the level from going over a point that you choose. It’s like a very strong compressor.", "limiters?", "", ""],
  ["hpf", "High-pass filter", "It takes out low sounds, like rumble and handling noise, and leaves the rest. It could be marked HPF, LO CUT or 80 Hz.", "high-pass filter", "lowcut", "", "hpf low cut lo-cut"],
  ["pad", "Pad", "It turns a signal down before the gain. Use it when the source is so loud that it distorts with the gain all the way down.", "pads?", "pad", ""],
  ["phantom", "Phantom power", "It’s 48 volts that the mixer or interface sends up an XLR cable. Most condenser mics and active DI boxes need it. Most dynamic mics don’t.", "phantom power|48V", "phantom", "", "48v condenser"],
  ["scene", "Scene", "On a digital mixer, it’s a saved copy of the settings. When you load one, it can change every level, mute and patch at the same time.", "scenes?", "", "live", "snapshot preset"],
  ["unity", "0 or U on a fader", "It’s the mark where the fader doesn’t turn the signal up or down. Small moves are easier to make there. It’s also called unity.", "unity", "zero", "live", "unity nominal zero"],
  ["main", "Main fader", "It’s the last volume control on the mixer before the main speakers. It turns everything in the main mix up or down.", "main fader", "mainfader", "live", "master fader"],
  ["pan", "Pan", "It moves a sound between the left and right speakers. In the center, it’s the same on both sides.", "pan", "pan", "", "balance"],
  ["dbfs", "dBFS", "It’s how a digital meter shows level. 0 is the very top, so the numbers are negative. The average is where the meter stays most of the time, and the peaks are the highest points it jumps to.", "dBFS", "", "", "level meter db"],
  ["clip", "Clipping", "It’s when the signal is too loud for the gear, so the tops of it get cut off. You hear it as distortion. A red light often means that it’s clipping.", "clipping", "meter", "", "peak red light"],
  ["line", "Mic level and line level", "A mic makes a very small signal. A mixer, a phone or a keyboard makes a much bigger one, called line level. If you plug one into an input that’s made for the other, it’ll be too quiet or distorted.", "line level|mic level|line inputs?", "", "", "mic level"],
  ["bal", "Balanced", "A balanced cable has two wires for the signal, plus a shield. It rejects a lot of the noise that a long cable picks up. XLR and TRS cables can be balanced. It only works if the gear on both ends is balanced too.", "[Bb]alanced(?= (?:cable|connection|input|XLR))", "cables", "", "unbalanced"],
  ["xlr", "XLR", "It’s the round connector with three pins that most mics use.", "XLR", "cables", "", "mic cable connector"],
  ["trs", "TRS", "It’s a plug with two thin rings around it, often black or white. It can carry one balanced signal, or the left and right sides for headphones.", "TRS", "cables", "", "tip ring sleeve"],
  ["ts", "TS", "It’s a plug with one thin ring around it, like the one on a guitar cable. It carries one signal and isn’t balanced.", "TS", "cables", "", "tip sleeve instrument cable"],
  ["rca", "RCA", "It’s a small plug that’s often red and white. You’ll see it on record players and some mixers.", "RCA", "cables", ""],
  ["di", "DI box", "It lets you connect a guitar, a bass, a keyboard or a laptop to a mic input. It also helps prevent noise in a long cable. An active one needs a battery or phantom power, and a passive one doesn’t.", "DI box(?:es)?", "di", "", "di direct box direct injection"],
  ["box", "Stage box", "It’s a box on stage with a lot of inputs, so you don’t have to run every cable back to the mixer. A digital one uses a network cable. An analog one is connected to a thick cable called a snake.", "stage box(?:es)?", "", "live", "stagebox snake"],
  ["snake", "Snake", "It’s one thick cable with many mic cables inside. It carries the signals from the stage to the mixer.", "snake", "", "live", "multicore"],
  ["amp", "Powered speaker and separate amp", "A powered speaker has its own amp and plugs into a power outlet. A passive speaker doesn’t, so it needs a separate amp and a speaker cable.", "powered speakers?|separate amps?", "amp", "live", "passive active amplifier"],
  ["proc", "Speaker processor", "It’s a box between the mixer and the amps. It can split the lows and the highs, add EQ and protect the speakers.", "speaker processor|processor", "", "live", "crossover dsp"],
  ["ohm", "Ohms", "It’s a number for how much a speaker or a pair of headphones resists the amp. When you connect more speakers to one amp channel, the number goes down and the amp works harder. The amp’s manual gives the lowest number it can handle.", "ohms?", "", "", "impedance load"],
  ["bridge", "Bridge mode", "It joins two amp channels into one stronger channel. The speaker connects in a different way, so check the manual.", "bridge mode", "", "live"],
  ["cond", "Condenser mic", "It’s a mic that needs power to work, and it’s usually phantom power. Many studio vocal mics are condensers.", "condenser mics?|condenser", "", "", "large diaphragm"],
  ["dyn", "Dynamic mic", "It’s a mic that works without power, like the SM58. Most handheld vocal mics are dynamic.", "dynamic mics?", "sm58", "", "sm58 sm7b"],
  ["card", "Cardioid and supercardioid", "They’re the areas where a mic hears best. A cardioid mic hears the least from directly behind it. A supercardioid mic hears the least from behind and off to each side.", "(?:super)?cardioid", "", "", "polar pattern hypercardioid"],
  ["fb", "Feedback", "A mic hears the speaker, the speaker plays it again, and the mic hears that too. It goes around in a loop and starts to ring.", "loud feedback|(?<!too much )feedback", "spkmic", "", "ringing howl squeal"],
  ["rx", "Receiver", "It’s the box that picks up a wireless signal and sends the sound to the mixer. A wireless mic needs one. A Bluetooth receiver does the same job for a phone or a laptop.", "receivers?", "", "live", "wireless"],
  ["tx", "Transmitter", "It’s the part that sends the radio signal. In a wireless mic, it’s inside the mic or the pack. For in-ears, it’s the box next to the mixer.", "transmitters?", "", "live", "wireless iem"],
  ["iem", "In-ears", "They’re earphones that a musician wears instead of using a speaker on the floor.", "in-ear monitors?|in-ears?", "", "live", "iem"],
  ["gl", "Ground loop", "It happens when two pieces of gear are connected to ground in more than one way, like through the power and through an audio cable. It makes a hum or a buzz.", "ground loops?", "", "", "hum buzz earth loop"],
  ["lift", "Ground lift", "It’s a switch on a DI box that disconnects the shield of the cable at one end. It can stop a hum. It’s safe, because it doesn’t change the ground pin on the power cord.", "ground lift|GND LIFT", "lift", ""],
  ["pol", "Polarity", "It’s the direction the signal moves in. If two mics or two speakers move in opposite directions, they cancel each other, and the low end gets weak.", "polarity", "", "", "phase invert flip"],
  ["daw", "DAW", "It stands for digital audio workstation. It’s the software you record and mix in, like Logic, Pro Tools, Ableton, REAPER or GarageBand.", "DAW", "track", "", "recording software"],
  ["iface", "Audio interface", "It’s the box that connects your mics and instruments to a computer, and your headphones and speakers too.", "audio interface", "", "", "sound card scarlett"],
  ["arm", "Arm a track", "It tells the DAW to record on that track when you press record. It’s often a red button on the track, or a button marked R.", "[Aa]rm the track|armed", "arm", "home", "record enable"],
  ["mono", "Mono track and stereo track", "A mono track records one input, like one mic. A stereo track records two, a left and a right. If you record one mic on a stereo track, you could hear it on only one side.", "mono tracks?|stereo tracks?", "", "", "stereo"],
  ["direct", "Direct monitoring", "The interface plays your mic straight to your headphones, before it goes into the computer. That way, you don’t hear a delay.", "[Dd]irect monitoring", "", "home", "latency"],
  ["input", "Input monitoring", "The DAW plays your mic back to you while you record. It goes through the computer first, so you could hear a delay.", "[Ii]nput monitoring", "", "home", "latency software monitoring"],
  ["buffer", "Buffer size", "It’s how much audio the computer collects before it works on it. A small buffer means less delay. A large buffer gives the computer more time, so you get fewer clicks.", "buffer(?: size)?", "", "", "latency samples"],
  ["lat", "Latency", "It’s the delay between when you make a sound and when you hear it.", "[Ll]atency", "", "", "delay"],
  ["sr", "Sample rate", "It’s how many times per second the audio is measured. Your interface, your computer and your project should all use the same number, like 48 kHz.", "sample rates?|48 kHz|44\\.1 kHz", "", "", "48k 44.1k"],
  ["driver", "Driver", "It’s the software that lets a computer talk to a piece of gear.", "drivers?(?! for)", "", "home"],
  ["asio", "ASIO", "It’s the kind of driver that most DAWs use on Windows. Choose the one with your interface’s name.", "ASIO", "", "home", "windows driver"],
  ["plug", "Plugin", "It’s an effect or an instrument that you add to a track in your DAW, like an EQ, a compressor or a reverb.", "plugins?", "", "home", "vst"],
  ["bypass", "Bypass", "It turns an effect off without removing it, so the sound goes past it.", "[Bb]ypass", "", ""],
  ["mst", "Master", "It’s the last track in your DAW. Every other track goes through it before it gets to your speakers. Some DAWs call it the stereo output or the main.", "master meter|master track|the master(?! level)", "", "home", "stereo output mix bus"],
  ["freeze", "Freeze", "It turns a track with plugins into audio for now, so the computer doesn’t have to work as hard. You can unfreeze it later.", "[Ff]reeze", "", "home"],
  ["loop", "Loopback", "It sends the computer’s own sound back into the DAW or the stream, like another input.", "[Ll]oopback", "", ""],
  ["bit", "Bitrate", "It’s how much data the stream sends each second. If it’s more than your internet connection can send, the stream can cut out.", "bitrate", "", "live", "upload"],
  ["ns", "Noise suppression", "It’s software that tries to remove everything except speech. It can remove parts of the music too.", "[Nn]oise suppression", "", "", "krisp rnnoise"],
  ["clock", "Clock and sync", "Digital gear has to keep the same time. One device sets the clock and the others follow it. If they don’t, you can hear clicks or lose the sound.", "[Ww]ord clock|clock source|clock leader", "", "live", "sync word clock"],
  ["bay", "Patch bay", "It’s a panel of jacks that lets you change connections from the front, instead of going behind the rack.", "patch bays?", "patchbay", "", "patchbay"]
].map(([id, n, t, m, pic, at, w]) => ({ id, n, t, re: (() => { try { return new RegExp(`(?<![A-Za-z0-9-])(?:${m})(?![A-Za-z0-9])`); } catch (e) { return /(?!)/; } })(), pic, at, w: w || "" }));

// Splits text into plain parts and tappable words. Each word opens once per screen, so used keeps count.
function markWords(text, used, home) {
  let parts = [text];
  for (const w of W) {
    if (used.has(w.id) || (w.at && w.at !== (home ? "home" : "live"))) continue;
    for (let i = 0; i < parts.length; i++) {
      if (typeof parts[i] !== "string") continue;
      const m = w.re.exec(parts[i]); if (!m) continue;
      parts.splice(i, 1, parts[i].slice(0, m.index), [w.id, m[0]], parts[i].slice(m.index + m[0].length)); used.add(w.id); break;
    }
  }
  return parts.filter(x => x.length);
}
// Which words a search is about. "what is a DCA" or just "DCA" both work.
function findWords(text, at) {
  const t = " " + text.toLowerCase().replace(/[’'?!.,“”"]/g, " ").replace(/\s+/g, " ").trim() + " ", ask = /\b(whats?|mean|means|meaning|explain|define|definition|stand for|stands for)\b/.test(t);
  const bare = t.replace(/\b(whats?|is|are|a|an|the|does|do|mean|means|meaning|explain|define|definition|of|stands?|for|in|on|s|my|mixer)\b/g, " ").replace(/\s+/g, " ").trim();
  if (bare.length < 2) return [];
  return W.filter(w => !at || !w.at || w.at === at).map(w => {
    const names = [w.n, ...w.n.split(/ and | or /), ...w.w.split(" ")].map(x => x.toLowerCase());
    return [w, names.slice(0, 3).some(x => x === bare || x === bare.replace(/s$/, "") || (bare.length > 3 && x.startsWith(bare + " "))) ? 3 : ask && names.some(x => x === bare || x === bare.replace(/s$/, "")) ? 2 : ask && (" " + bare + " ").includes(" " + w.n.toLowerCase() + " ") ? 1 : 0];
  }).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]);
}

// How to find any problem: a short lesson that uses the same boxes as the rest of the page
{
  const path = c => c.home ? [["src", "Mic or instrument"], ["cable", "Cable"], ["input", "Interface"], ["ch", "Track in the DAW"], ["mix", "Master"], ["spk", "Headphones or speakers"]] : [["src", "Mic or instrument"], ["cable", "Cable"], ["input", "Mixer input"], ["ch", "Channel"], ["mix", "Main mix"], ["spk", "Amps and speakers"]];
  FLOWS.me_path = { name: "How to find any problem", path, learn: 1 };
  FLOWS.me_path_h = { name: "How to find any problem", path, learn: 1, home: 1, first: "me_path" };
  Object.assign(STEPS, {
    me_path: { q: "Know the path that the sound takes", lead: "The boxes above are the path, from the mic to the speakers. That’s called signal flow. The sound goes through every box in order, so one bad part stops everything after it.",
      list: c => ["Think about your own system, and name each part in order.", "When something stops working, don’t swap parts at random. Find the place where the sound stops."],
      a: [["Next", "me_half"]] },
    me_half: { at: "input", q: "Start in the middle", lead: "Look at the input meter first. It’s near the middle of the path, so one look can rule out about half of the parts.",
      list: c => [c.home ? "Talk or play while you look." : "Have someone talk or play while you look. On many mixers, you have to press PFL on the channel first.", "If the meter moves, the sound got that far. The problem is after it.", "If the meter doesn’t move, the problem is before it."],
      a: [["Say the meter moves", "me_yes", { out: ["src", "cable", "input"] }, "The mic, the cable and the input are working, so you can leave them alone."], ["Say it doesn’t move", "me_no", { only: ["src", "cable", "input"] }, "Nothing is getting in, so start with the parts before the meter. You haven’t tested the parts after it yet."]] },
    me_yes: { at: "ch", q: "Check what comes after the meter",
      list: c => c.home ? ["Look for a mute button, a fader that’s down or a plugin that’s stopping the sound.", "Look at the next meter, on the master. If it moves, check the output, the volume and the headphones."] : ["Look for a mute, a fader that’s down or a channel that isn’t assigned to the main mix.", "Look at the next meter, on the main mix. If it moves, check the cables to the speakers, the amps and the speakers."],
      a: [["Next", "me_swap"]] },
    me_no: { at: "cable", q: "Check what comes before the meter",
      list: c => [...(c.home ? [] : ["Mute the channel before you touch the cable or phantom power."]), "Check the easy things first. Make sure the mic is on, the cable is in the right input and the gain is up. Make sure phantom power is on if the mic needs it.", "Then test one part at a time."],
      a: [["Next", "me_swap"]] },
    me_swap: { q: "Swap one part for one that works", lead: "Only change one thing at a time. If you change two, you won’t know which one fixed it.",
      list: c => [c.home ? "Turn the gain and your headphones or speakers down before you unplug anything. If phantom power is on, turn it off and wait several seconds." : "Mute the channel before you unplug anything. If phantom power is on, turn it off and wait several seconds. If one switch controls it for every channel, mute them all first. Turn off the amps or powered speakers before you move a cable that goes to them.", "Only test the parts that you haven’t ruled out. Start with a cable, because it’s quick and cables often break.", "If the problem goes away, the old part was the cause.", "If it doesn’t, put things back the way they were and test the next part. If the mic needs phantom power, turn it back on."],
      a: [["Next", "me_ears"]] },
    me_ears: { q: "The same steps work for noise",
      list: ["For a hum, a buzz, a hiss or distortion, find the first place where you can hear it.", "Mute or turn down one part at a time. When the noise stops, it’s coming from that part or from something before it."],
      a: [["Next", "me_end"]] },
    me_end: { end: 1, q: "Fix it, then make sure you don’t see it again",
      list: ["Put bright tape on a bad part, so nobody uses it again.", "Write down what it was and how you found it.", "Label both ends of your cables, and test everything before people arrive."], a: [] }
  });
}
if (typeof module !== "undefined") module.exports = { W, markWords, findWords, PHOTOS };
