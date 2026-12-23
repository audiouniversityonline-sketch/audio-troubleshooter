// The questions, checks and results for one silent channel. No page code in here.
// Each answer is [button text, next step, what changes, what that tells you].
// Changes: out = parts ruled out, only = the only parts left, set = facts about the setup, reset = start narrowing again.
const DOWN = [["gate", "Gate and insert"], ["fader", "Mute and fader"], ["route", "Routing"], ["spk", "Main mix and speakers"]];
const LINE = [["snake", "Stage box or snake"], ["input", "Input and gain"]];
const PATHS = {
  none: [["src", "Mic or source"], ["cable", "Cable"], ...LINE, ...DOWN],
  mic: [["src", "Mic"], ["cable", "Mic cable"], ...LINE, ...DOWN],
  other: [["src", "Source"], ["cable", "Cable"], ...LINE, ...DOWN],
  wl: [["src", "Wireless mic"], ["rx", "Receiver"], ["cable", "Receiver cable"], ...LINE, ...DOWN],
  di: [["src", "Instrument"], ["icable", "Instrument cable"], ["di", "DI box"], ["cable", "XLR cable"], ...LINE, ...DOWN]
};
const UP = ["src", "icable", "di", "rx", "cable", "snake", "input"];
const PLAY = { none: "Have someone talk or play.", mic: "Have someone talk into the mic at a normal level.", wl: "Have someone talk into the mic at a normal level.", di: "Have someone play the instrument.", other: "Play something through it at a normal level." };
const IT = { none: "mic", mic: "mic", wl: "receiver", di: "DI box", other: "source" };
const MUTE = "Mute the channel and turn its gain down. If phantom power is on, turn it off and wait several seconds. If one switch controls it for every channel, mute them all first.";
const LISTEN = c => c.nm ? `Turn the gain all the way down, unmute the channel and set its fader to its normal level. Turn the gain up slowly while ${c.src === "other" ? "you play something" : c.src === "di" ? "someone plays" : "someone talks"}. If you hear it in the speakers, choose Yes.` : c.src === "other" ? "Turn your headphones down and press PFL. Play something, and turn the gain up slowly." : `Turn your headphones down and press PFL. Turn the gain up slowly while someone ${c.src === "di" ? "plays" : "talks"}.`;
const TALK = c => c.nm ? "Turn the gain all the way down, unmute the channel and set its fader to its normal level. Turn the gain up slowly while you talk into the mic. If you hear it in the speakers, choose Yes." : "Turn your headphones down and press PFL. Turn the gain up slowly while you talk into the mic.";
const SPARE = "If you don’t have a spare, borrow one from a channel that works. Mute that channel first.";
const LEND = "The quickest fix is to hand them a mic that nobody is using, on its own channel. Do the rest of these steps during a break.";
const by = (c, o) => o[c.src] || o.any;

const STEPS = {
  others: {
    at: "spk", q: "Can you hear the other channels in the main speakers?",
    a: [["Yes, only one is silent", "peek", { out: ["spk"] }, "The main mix and the speakers are working, because the other channels go through them too."],
        ["No, several are silent", "several"], ["No, everything is silent", "all"]]
  },
  show: {
    q: "Is the show running, or about to start?",
    a: [["Yes", "spare", { set: { show: true } }, "Get the sound back first. You can find the bad part later."], ["No", "source"]]
  },
  peek: {
    at: "fader", q: "Can you hear it in the speakers now?", lead: "Check these on the silent channel first.",
    list: ["On a digital mixer, make sure the faders are showing the main mix and not a monitor mix.", "Turn the fader down, then unmute the channel. If it has an ON button instead of a mute, make sure ON is lit. Check the mute groups and the DCAs too.", "Bring the fader up slowly."],
    a: [["Yes", "done"], ["No", "show"]]
  },
  spare: {
    at: "src", q: "Do you have a spare mic that’s connected and tested?",
    list: ["Mute the silent channel.", "Hand the spare to the performer.", "Turn the spare’s fader down, unmute its channel and bring the fader up slowly."],
    a: [["Yes, and it works", "spareok"], ["No, or it’s silent too", "source"]]
  },
  source: {
    at: "src", q: "What’s plugged into the silent channel?",
    a: [["A mic with a cable", "meter", { set: { src: "mic" } }], ["A wireless mic", "rf", { set: { src: "wl" } }],
        ["An instrument with a DI box", "meter", { set: { src: "di" } }], ["Something else", "meter", { set: { src: "other" } }]]
  },
  rf: {
    at: "src", q: "Does the RF meter on the receiver show a signal?",
    list: ["Mute the channel, so the sound doesn’t come back at full volume.", "Make sure the mic is on.", "Look at the receiver for that mic. If it has no lights, turn it on. Check its power supply and the power strip too."],
    help: ["What’s the RF meter?", "It shows the radio signal coming from the wireless mic. It could be a row of bars or a light marked RF. On some receivers, it’s a light marked Ready."],
    a: [["Yes", "audio", {}, "The receiver is getting a radio signal from the mic."],
        ["No", "rf2", {}, "The radio signal isn’t getting to the receiver, so the cable and the mixer can wait."]]
  },
  rf2: {
    at: "src", q: "Does the RF meter show a signal now?",
    list: ["Make sure the receiver is on. If it won’t turn on, try its power supply in another outlet.", "Put in fresh batteries, or fully charged ones.", "Make sure the mic and the receiver are set to the same frequency.", "Make sure the antennas are connected, and nothing is between them and the mic."],
    a: [["Yes", "audio", { reset: true }, "The radio signal is back."], ["No", "r_rf"]]
  },
  audio: {
    at: "rx", q: "Does the audio meter on the receiver move?",
    list: ["Have someone talk into the mic."],
    a: [["Yes", "meter", { out: ["src"] }, "The wireless mic is working, because the receiver is getting the sound."],
        ["No", "audio2", {}, "There’s a radio signal, but there’s no sound in it. Check the mic."],
        ["It doesn’t have one", "meter", {}, "Check for the sound in the mixer instead."]]
  },
  audio2: {
    at: "src", q: "Does the audio meter move now?",
    list: ["Turn the mic off for a moment. If the RF meter still shows a signal, it’s coming from something else. Make sure the mic and the receiver are set to the same frequency.", "Turn the mic back on, and check the mute switch on the mic or the pack.", "If it’s a headset or a lapel mic, push its plug all the way into the pack.", "Have someone talk again."],
    a: [["Yes", "heard", { reset: true, out: ["src"] }, "The wireless mic is working now."], ["No", "r_tx"]]
  },
  meter: {
    at: "input", q: "Does the channel’s input meter move?", img: "meter",
    list: c => ["Turn PFL off on every other channel. Turn your headphones down, then press PFL on the silent channel. It could be called Solo or Cue.",
      ...(c.show ? ["If your mixer has a Solo in Place mode, make sure it’s off. It mutes the other channels in the main speakers."] : []), PLAY[c.src]],
    help: ["I can’t find the meter", "Some mixers only have a small light on each channel that shows signal. If yours doesn’t have either one, press PFL and look at the main meter. Many mixers show the level of that channel there. A light marked PEAK or CLIP only shows that the level is too high. If you can choose where the meter is in the channel, pick the point closest to the input."],
    a: [["Yes", "down", { out: UP, set: { up: true, nm: false } }, "The signal is getting to the channel, so the problem is after the input."],
        ["No", "quick", { set: { nm: false, up: false } }, "The signal isn’t getting to the meter, so the problem is before it."],
        ["My mixer doesn’t show it", "down", { set: { nm: true } }, "Check the channel’s settings first. Then you can listen for it in the speakers."]]
  },
  quick: {
    at: "input", q: "Does the meter move now?", lead: "Check these first.",
    list: c => ["Mute the channel and turn its gain down.",
      ...by(c, {
        wl: ["Check the mute switch on the mic or the pack. If it’s a headset or a lapel mic, push its plug all the way into the pack.", "Make sure the output level on the receiver is turned up."], any: []
      }),
      "Follow the cable to its input number. It could be in the wrong one. On a digital mixer, check the input patch too.",
      by(c, { di: "Push both ends of each cable all the way in.", any: "Push both ends of the cable all the way in." }),
      ...by(c, {
        mic: ["Make sure the mic’s switch is on, if it has one."],
        di: ["Turn up the volume on the instrument. If there’s a tuner pedal, make sure it isn’t muting the sound."],
        other: ["Make sure the source is on and its volume is up."], any: []
      }),
      ...by(c, {
        wl: [], other: [], di: ["After the cables are connected, check phantom power if you have an active DI box. Many of them need it."],
        any: ["After the cable is connected, check phantom power if you have a condenser mic. Most of them need it. If you aren’t sure which type you have, look up the model."]
      }),
      ...(!c.show && c.src !== "wl" && c.src !== "other" ? ["If one switch controls phantom power for every channel, mute them all before you turn it on. Unmute them after several seconds."] : []),
      ...(c.show && c.src !== "wl" && c.src !== "other" ? ["If one switch controls phantom power for every channel, don’t change it during the show."] : []),
      LISTEN(c)],
    a: [["Yes", "heard", { reset: true, out: UP }, "The signal is getting to the channel now."],
        ["No", c => c.show ? "move" : "swap", {}, "Those are OK, so it’s time to test the parts."]]
  },
  heard: {
    at: "fader", q: "Can you hear it in the speakers now?",
    list: ["Turn the fader down.", "Set the gain while someone talks or plays.", "Unmute the channel, then bring the fader up slowly."],
    a: [["Yes", "done"], ["No", c => c.nm ? "down" : "meter", { reset: true }, c => c.nm ? "One problem is fixed, but there could be another one. Check the channel’s settings again." : "One problem is fixed, but there could be another one. Look at the channel’s meter again."]]
  },
  move: {
    at: "input", q: "Does the meter move on a different input?",
    list: c => ["Mute the silent channel and the channel for the open input. Turn the gain down on the open input.",
      ...by(c, { wl: ["Make sure phantom power is off on that input. If one switch controls it for every channel, don’t change it during the show."], other: ["Make sure phantom power is off on that input. If one switch controls it for every channel, don’t change it during the show."], any: [] }),
      `Use a cable you’ve tested to plug the ${IT[c.src]} into an open input.`,
      "On a digital mixer, patch that input to the same channel so you keep the EQ and the monitor sends. On an analog mixer, use the channel for that input.",
      ...by(c, { wl: [], other: [], any: ["Turn on phantom power for that input if you need it."] }), LISTEN(c)],
    a: [["Yes", "showok", { only: ["cable", "snake", "input"] }, "It works with a different cable and input, so the problem is the old cable or the old input."],
        ["No", c => by(c, { mic: "r_mic", wl: "r_rx", di: "icab", other: "r_src" }), { only: ["src", "icable", "di", "rx"] }, "It’s still silent with a different cable and input, so the problem is probably before the cable."],
        ["I don’t have a cable or an open input", "r_borrow"]]
  },
  swap: {
    at: c => by(c, { wl: "rx", di: "di", any: "src" }),
    q: c => by(c, { di: "Does the meter move with a mic in place of the DI box?", other: "Does the meter move with a source that works?", any: "Does the meter move with a mic and cable that work?" }),
    lead: c => by(c, { di: "Use a dynamic mic that you’ve tested on another channel.", other: "Use a source and a cable that you’ve tested on another channel.", any: "Use a mic and cable that you’ve tested on another channel." }) + " If you don’t have a spare, borrow it from a channel that works and mute that channel first.",
    list: c => [MUTE,
      ...by(c, {
        di: ["Unplug the XLR cable from the DI box and plug it into the mic."],
        wl: ["Unplug the receiver’s cable from the stage box or the mixer.", "Plug a dynamic mic and its cable into that same input. If the input has a line switch or a pad, set it for a mic."],
        other: ["Plug the source that works into the same input. Use one with the same type of output."],
        any: ["Plug the mic that works into the same input, with its own cable.", "Use the same type of mic. If yours is a condenser, use a condenser and turn phantom power back on."]
      }),
      by(c, { other: LISTEN(c), any: TALK(c) })],
    a: [["Yes", c => c.src === "di" ? "icab" : "swapback", { only: ["src", "icable", "di", "rx", "cable"] }, c => by(c, { di: "The XLR cable and everything after it can pass sound.", any: "The input and everything before the meter on the mixer are OK." })],
        ["No", c => c.src === "di" ? "xlr" : "snakeq", {}, c => by(c, { di: "It’s still silent with a mic, so the problem is after the DI box.", other: "It’s still silent with a source and cable that work, so the problem is after them.", any: "It’s still silent with a mic and cable that work, so the problem is after them." })], ["I don’t have another one", "r_nospare"]]
  },
  swapback: {
    at: "cable", q: c => `Does the meter move with the original ${IT[c.src]} and the cable that works?`,
    list: c => [MUTE, `Plug the original ${IT[c.src]} back in, but use the cable that works.`,
      by(c, { mic: "If the mic needs phantom power, turn it back on.", wl: "Leave phantom power off. If you changed a line switch or a pad for the mic, set it back.", any: "Leave phantom power off." }), LISTEN(c)],
    a: [["Yes", "r_cable", { only: ["cable"] }], ["No", c => by(c, { mic: "r_mic", wl: "r_rx", other: "r_src" }), { only: ["src", "rx"] }]]
  },
  xlr: {
    at: "cable", q: "Does the meter move with a different XLR cable?",
    lead: SPARE,
    list: c => ["Mute the channel and turn its gain down.", "Keep using the mic that works.", "Swap the XLR cable for one that you’ve tested.", TALK(c)],
    a: [["Yes", "r_cable", { only: ["cable"] }], ["No", "snakeq", { only: ["snake", "input", "gate"] }, "The XLR cable isn’t the problem."], ["I don’t have another one", "r_nospare"]]
  },
  icab: {
    at: "icable", q: "Does the meter move with a different instrument cable?",
    lead: SPARE,
    list: c => ["Mute the channel and turn its gain down.", c.show ? "Keep the DI box on the new input with the cable you tested." : "Connect the DI box to its XLR cable again.", "Turn phantom power back on if the DI box needs it.", "If there are any pedals, take them out of the path for now.", "Connect the instrument straight to the DI box with a cable that works.", LISTEN(c)],
    a: [["Yes", "r_icable", { only: ["icable"] }], ["No", "inst", { only: ["src", "di"] }, "The instrument cable isn’t the problem."], ["I don’t have another one", "r_nospare"]]
  },
  inst: {
    at: "src", q: "Does the meter move with a different instrument?",
    list: c => ["Mute the channel and turn its gain down.", "Keep the same DI box and the cable that works.", "Plug in a different instrument and turn its volume up.", LISTEN(c)],
    a: [["Yes", "r_inst", { only: ["src"] }], ["No", "r_di", { only: ["di"] }], ["I don’t have another one", "r_inst", { set: { oneinst: true } }]]
  },
  oldcable: {
    at: "cable", q: "Does the meter move with the old cable on the new input?",
    list: c => [by(c, { wl: "Mute the channel and turn its gain down.", any: MUTE }), `Connect the ${IT[c.src]} to the new input with the old cable.`,
      ...by(c, { wl: [], other: [], any: ["Turn phantom power back on if you need it."] }), LISTEN(c)],
    a: [["Yes", "snakeq", { only: ["snake", "input"] }, "The old cable works, so the problem is the old input."], ["No", "r_cable", { only: ["cable"] }]]
  },
  snakeq: {
    at: "snake", q: "Does the cable go through a stage box, a snake or a jack in the wall or floor?",
    a: [["Yes", "line"], ["No, straight to the mixer", "r_input", { only: ["input", "gate"] }]]
  },
  line: {
    at: "snake", q: "Does the meter move on a channel that works?",
    lead: "This tests the line from the stage by using it with a different channel.",
    list: c => ["Mute both channels and turn their gain down. Turn off phantom power on both, and wait several seconds. If one switch controls it for every channel, mute them all first.",
      by(c, { other: "Connect a source and cable that work to the original input on stage.", any: "Connect a mic and cable that work to the original input on stage." }),
      "On an analog mixer, plug that line into a channel that works. On a digital mixer, patch that input to a channel that works.",
      ...by(c, { mic: ["Turn on phantom power for that channel if the mic needs it."], any: [] }), by(c, { other: LISTEN(c), any: TALK(c) })],
    a: [["Yes", "r_channel", { only: ["input", "gate"] }], ["No", "r_snake", { only: ["snake"] }]]
  },
  down: {
    at: "fader", q: "Can you hear it in the speakers now?", img: "fader", lead: "Check these on the silent channel.",
    list: ["Turn the fader down, then unmute the channel. If it has an ON button instead of a mute, make sure ON is lit. Check the mute groups too.", "On a digital mixer, make sure the faders are showing the main mix and not a monitor mix. Check the DCAs.", "Make sure the channel is assigned to the main mix. If it goes to a group, make sure the group is unmuted, its fader is up and it’s assigned to the main mix.", "Bring the fader up slowly."],
    a: [["Yes", "done"], ["No", c => c.nm ? "quick" : "pfl", {}, "Those look OK, so check the rest of the channel."]]
  },
  pfl: {
    at: "gate", q: "Can you hear it in your headphones with PFL?",
    list: c => ["Turn your headphones down.", "Press PFL on the silent channel.", PLAY[c.src], "Turn the headphones up slowly."],
    a: [["Yes", "gate", {}, "The signal is getting to the PFL point in the channel."], ["No", "pfl2"]]
  },
  pfl2: {
    at: "gate", q: "Can you hear a channel that works in your headphones?",
    list: ["Turn your headphones down, then press PFL on a channel that works. Turn the headphones up slowly.", "If it’s silent too, check the headphone jack, the headphone volume and the source that’s selected for the headphones."],
    a: [["Yes, but not the silent one", "r_gate", { only: ["gate"] }, "The meter moves, but the sound stops before PFL."], ["Now I can hear both", "gate", {}, "The headphones were the reason you couldn’t hear it."], ["No, neither one", "gate", {}, "The headphones can’t help with this one, so test the gate and the insert."]]
  },
  gate: {
    at: "gate", q: "Can you hear it with the gate and the insert off?",
    list: ["Mute the channel and turn its fader down.", "Turn off the gate, if there is one.", "If something is connected to the insert, unplug it. On a digital mixer, turn the insert off.", "Unmute the channel and bring the fader up slowly."],
    a: [["Yes", "r_gate", { only: ["gate"] }], ["No", "r_route", { only: ["fader", "route"] }]]
  },

  // Results
  r_cable: { r: 1, at: "cable", q: c => c.src === "di" ? "It’s probably the XLR cable" : "It’s probably the cable",
    list: c => ["Use the cable that works.", ...(c.src === "di" ? ["If you connected a different mic or source for the test, mute the channel and turn its gain down. Plug the first one back in, and turn phantom power back on if it needs it."] : []), "Put bright tape on both ends of the old one, and keep it away from the good ones.", "Test the old one later with a cable tester. Bend it near each connector while you watch the lights. It’s also possible that it wasn’t plugged in all the way."], pic: "tester" },
  r_mic: { r: 1, at: "src", q: "It’s probably the mic",
    list: ["Use a different mic.", "Check the switch on the old one, if it has one. If it’s a condenser mic, check that phantom power is on for the input you’re using. Some can also run on a battery.", "Try the old one later on a channel that works. If it’s silent there too, have it repaired."] },
  r_src: { r: 1, at: "src", q: "It’s probably the source",
    list: ["Make sure it’s on, its volume is up and you’re using the right output.", "Listen to it with headphones if it has a headphone jack.", "Try another one if you have it."] },
  r_input: { r: 1, at: "input", q: "It’s probably the input on the mixer",
    list: c => [...by(c, { mic: ["If the mic needs phantom power, make sure it’s on for this input."], any: [] }), "If the channel has a switch for mic or line, make sure it’s in the right position. On a digital mixer, check the input patch.", "Turn off the pad if it’s on, and check the gain again.", "If something is connected to the insert, unplug it and try again.", "If that doesn’t help, use a different input. On a digital mixer, patch it to the same channel. Mark the bad one and have it checked.", "If you connected a different mic or source for the test, mute the channel and turn its gain down. Plug the first one back in, and turn phantom power back on if it needs it."] },
  r_channel: { r: 1, at: "input", q: "It’s probably the input on that channel",
    list: ["Mute both channels and turn their gain down. Turn off phantom power on both and wait several seconds. Plug the line back into the silent channel, or set the patch back on a digital mixer. Put the other channel back the way it was.", "If the channel has a switch for mic or line, make sure it’s in the right position. On a digital mixer, check the input patch and the input source.", "Turn off the pad if it’s on, and check the gain again.", "If something is connected to the insert, unplug it and try again.", "If that doesn’t help, use a different channel. Mark the bad one and have it checked.", "If you connected a different mic or source for the test, mute the channel and turn its gain down. Plug the first one back in, and turn phantom power back on if it needs it."] },
  r_snake: { r: 1, at: "snake", q: "It’s probably the stage box or the snake",
    list: ["Plug into another input on the stage box, and use the matching channel at the mixer. On a digital mixer, patch the new input to your channel. Put the other channel back the way it was.", "If it’s an analog snake, make sure its connector is pushed all the way into the mixer.", "Mark the bad input so nobody uses it at the next show.", "If you connected a different mic or source for the test, mute the channel and turn its gain down. Plug the first one back in, and turn phantom power back on if it needs it."] },
  r_gate: { r: 1, at: "gate", q: "It’s probably the gate or the insert",
    list: ["If it was the gate, turn its threshold down until it opens each time someone talks or plays, or leave it off.", "If it was the insert, check that the gear connected to it is on, and test its cable.", "If you didn’t have either one, use a different channel and have this one checked."] },
  r_route: { r: 1, at: "route", q: "It’s probably the routing",
    list: ["Turn the fader down before you change a setting. Bring it back up slowly after each change.", "Compare the silent channel to one that works. Look at each button and setting, from the top to the bottom.", "On a digital mixer, look for a DCA or a mute group that’s on a different screen. Check that the channel is assigned to the main mix.", "If they match, move the signal to a channel that works and use that one."] },
  r_rf: { r: 1, at: "src", q: "It’s probably the radio signal",
    list: c => [...(c.show ? [LEND] : []), "Mute the channel. Turn this mic off, but leave your other wireless mics on. Scan for a clear frequency on the receiver, then turn the mic on and sync it. Your manual shows how.", "Move the receiver closer to the mic.", "If you have a second wireless mic, try it with its own receiver. You can use a wired mic for now."] },
  r_tx: { r: 1, at: "src", q: "It’s probably the wireless mic",
    list: c => [...(c.show ? [LEND] : []), "If it’s a headset or a lapel mic, try a different one with the same pack. The cable on those can break.", "If it’s a handheld mic, take the mic capsule off and put it back on, if yours comes off.", "Use a spare or a wired mic for now."] },
  r_rx: { r: 1, at: "rx", q: "It’s probably the receiver’s output",
    list: ["Turn up the output level on the receiver.", "If the output has a switch for mic or line, make sure it matches the input on the mixer.", "If it has a second output, try that one with the right cable."] },
  r_icable: { r: 1, at: "icable", q: "It’s probably the instrument cable or a pedal",
    list: ["Keep using the cable that works.", "Add the pedals back one at a time. If the sound stops, check the power and the cables on that pedal.", "Put bright tape on both ends of the old cable, and test it later."] },
  r_inst: { r: 1, at: "src", q: c => c.oneinst ? "It could be the instrument or the DI box" : "It’s probably the instrument",
    list: c => ["Mute the channel, then plug it into an amp or a tuner. If it works there, " + (c.oneinst ? "the DI box is probably the problem. Check its battery or phantom power, then try another DI box." : "the DI box could be the problem."), "Turn up its volume, and check the pickup switch if it has one.", "If it has a battery, change it.", "Wiggle the plug gently in the jack. If the sound comes and goes, have the jack repaired."] },
  r_di: { r: 1, at: "di", q: "It’s probably the DI box",
    list: ["Make sure the instrument is plugged into the input and the XLR cable is in the output.", "If it’s an active DI box, check its battery or phantom power. If it uses phantom power, try it with a different XLR cable on a channel where phantom power works.", "If it’s still silent, use another DI box. Mark the bad one and have it checked."] },

  r_nospare: { r: 1, at: "cable", q: "It could be the cable, so test that first",
    list: c => ["Mute both channels and turn their gain down. If phantom power is on, turn it off and wait several seconds. If one switch controls it for every channel, mute them all first.", "Plug the same cable, with everything that’s connected to it, into an input that works. Use one that nobody needs right now. If you have to unplug something from it, plug it back in after the test. If your mic or DI box needs phantom power, turn it on for that input.", "Unmute that channel and turn its gain up slowly. If it works there, the first input is the problem, so keep using this one.", "If it’s still silent, get another cable and try it before you replace anything else.", ...(c.src === "di" ? ["Plug the instrument into a tuner or its own amp with the same instrument cable. If it’s silent there too, it’s the instrument cable or the instrument."] : [])] },
  r_borrow: { r: 1, at: "cable", q: "Use parts from a channel you don’t need right now",
    list: ["Find a mic that nobody is using right now. Mute its channel and turn its gain down.", "Hand that mic to the performer, and use its cable and channel. For an instrument, use a mic on its amp, or an instrument channel that nobody needs.", "Unmute that channel, then bring the gain and the fader up slowly.", "Leave the silent channel muted. Find the bad part during a break."] },

  // Endings
  spareok: { end: 1, q: "The sound is back", at: "src",
    list: ["Leave the old channel muted.", "Put bright tape on the old mic and its cable, so nobody uses them.", "During a break, come back and find the bad part."],
    a: [["Find the bad part", "source", { set: { show: false } }]] },
  showok: { end: 1, q: "Bring the sound back up", at: "cable",
    list: ["Unmute the channel and bring the fader up slowly. On an analog mixer, assign the new channel to the main mix and turn up its monitor sends.", "Put bright tape on the old cable, and write down the old input number.", "During a break, come back and find out which one it was."],
    a: [["Find the bad part", "oldcable", { set: { show: false } }]] },
  done: { end: 1, q: "The channel is working", fixed: 1,
    list: ["Set the gain again while someone talks or plays at the level they’ll use during the show. On a digital mixer, I recommend an average between -18 and -12 dBFS with peaks below -3 dBFS.", "If you borrowed a mic or a cable from another channel, put it back or replace it while that channel is muted and its phantom power is off. Then set that channel’s gain again.", "If you turned off phantom power for other channels, mute this channel first. Turn phantom power back on and wait several seconds. Then unmute this channel and the other ones you muted.", "Gently move the cable to make sure the sound stays on.", "If you found a bad part, mark it with bright tape."], a: [] },
  several: { end: 1, q: "Check what the silent channels share",
    lead: "When several channels stop at the same time, it’s more likely that one shared part failed than several separate ones.",
    list: ["Before you touch cables or phantom power, mute every channel that uses them. If the show isn’t running, mute the main mix too.", "If they’re condenser mics or active DI boxes, check phantom power.", "If they go through the same stage box or snake, check its power and its cable.", "If they’re in the same group, mute group or DCA, make sure it isn’t muted or turned down."], link: ["Several channels are silent", "several"], a: [] },
  all: { end: 1, q: "Look for what every channel shares",
    lead: "When everything stops at the same time, the problem is probably in the main mix or after it, and not in one mic.", link: ["Everything is silent", "all"], a: [] }
};
STEPS.r_borrow.a = [["That fixed it", "spareok"], ["It’s still silent", "x_stuck"]];
// People whose mixer has no meter listen in the speakers instead
for (const k of ["quick", "move", "swap", "swapback", "xlr", "icab", "inst", "oldcable", "line"]) { const q = STEPS[k].q; STEPS[k].q = c => c.nm ? val(q, c).replace("Does the meter move", "Can you hear it") : val(q, c); }
STEPS.r_nospare.a = [["That fixed it", "heard", { reset: true }], ["It’s still silent", "x_stuck"]];
for (const k in STEPS) if (STEPS[k].r && !STEPS[k].a) STEPS[k].a = [
  ["That fixed it", k === "r_gate" || k === "r_route" ? "done" : "heard", k === "r_gate" || k === "r_route" ? {} : { reset: true, out: k === "r_rf" || k === "r_tx" ? ["src"] : UP }],
  ["It’s still silent", c => c.src === "wl" ? "rf" : c.nm ? "down" : "meter", { reset: true }, c => c.nm ? "There could be two problems. Start again with the channel’s settings." : "There could be two problems. Start again with the same meter."]
];

const AFTER = ["gate", "fader", "route"]; // these can’t be ruled out until the channel’s meter moves
const val = (v, c) => typeof v === "function" ? v(c) : v;
// Small mixers often have no mute button, so live steps that mute a channel say what to do instead
const footOf = (s, c, home) => [val(s.foot, c), (val(s.list, c) || []).some(t => /restart (\w+ ){1,5}computer|like a (video call or a )?browser|close every app/i.test(t)) ? "This page keeps your place, so you can close it and come back." : "", !home && (val(s.list, c) || []).some(t => /\bmute (a |the |both |that |this |those |them |each |every |one |all )?(channel|channels|all|first|mic|mics|silent)?/i.test(t.replace(/unmute|mute groups?/gi, ""))) ? "If your mixer doesn’t have a mute button, turn that channel’s level all the way down instead." : ""].filter(Boolean).join(" ");
// Replays the answers from the start, so Back always lands on the right picture.
function replay(picks, start = "others") {
  const c = { src: "none", show: false, home: !!FLOWS[start].home }, path = () => FLOWS[start].path(c);
  let id = FLOWS[start].first || start, out = new Set(), said = "", trail = [];
  for (const i of picks) {
    const s = STEPS[id], [label, next, fx = {}, say] = s.a[i];
    said = val(say, c) || "";
    trail.push({ id, q: val(s.q, c), a: label, said, r: s.r, list: val(s.list, c) || [] });
    const to = val(next, c);
    if (fx.reset) { out = new Set(start === "others" ? ["spk"] : []); c.up = false; }
    Object.assign(c, fx.set);
    if (fx.only) for (const [p] of path()) if (!fx.only.includes(p) && !(start === "others" && !c.up && AFTER.includes(p))) out.add(p);
    if (fx.out) fx.out.forEach(p => out.add(p));
    id = to;
  }
  const s = STEPS[id];
  if (s.fixed) path().forEach(([p]) => out.add(p));
  return { id, s, c, out, said, trail, path: path(), at: val(s.at, c) };
}
if (typeof module !== "undefined") { Object.assign(globalThis, { STEPS, PATHS, val }); require("./setup.js"); require("./more.js"); require("./phone.js"); require("./home.js"); require("./stage.js"); require("./both.js"); require("./now.js"); require("./system.js"); require("./stream.js"); require("./words.js"); module.exports = { STEPS, PATHS, FLOWS, replay, val, footOf }; }
