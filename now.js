// The show is running. One thing to do on each screen, quickest first. The heading is the thing to do. No signal path here.
{
  FLOWS.now_what = { name: "The show is running", quick: 1, path: () => [] };
  const Y = "That fixed it", N = "That didn’t help";
  const yn = (next, ok = "now_ok", fx = {}) => [[Y, ok], [N, next, fx]];
  const SAFE = "Mute the channel and turn its fader down, so it doesn’t make a loud pop.";
  const UP = "Unmute the channel and bring its fader up slowly. Stop at its normal level.";
  const MAINUP = "Bring the main fader up slowly while someone talks.";
  Object.assign(STEPS, {
    now_what: { q: "What’s happening?",
      a: [["A mic is silent", "now_mute", { set: { k: "mic", t: "silent" } }], ["Everything is silent", "now_all", { set: { t: "all" } }], ["One main speaker is silent", "now_side", { set: { t: "spk" } }], ["It’s ringing or squealing", "now_ring", { set: { t: "feedback" } }],
          ["Someone or something is too quiet for the audience", "now_low2", { set: { t: "low" } }], ["An instrument, phone or laptop is silent or cuts out", "now_mute", { set: { k: "line", t: "silent" } }], ["A mic cuts in and out", "now_give", { set: { k: "mic", cut: true, t: "come" } }],
          ["There’s a loud hum, buzz or crackle", "now_noise", { set: { t: "hum" } }], ["It sounds distorted", "now_dist", { set: { t: "dist" } }], ["Someone can’t hear themselves or their monitor", "now_mon", { set: { t: "mon" } }], ["The livestream has a problem", "@stream"], ["Something else", "now_else"]] },
    now_else: { end: 1, q: "Get through this part first",
      list: ["If you see smoke, smell something burning or someone feels a shock, keep people away from that gear. Turn off its power at the power strip or the breaker.", "If one channel is the problem, mute it or turn it down. If everything is too loud, turn the main fader down a little.", "If a voice has too much echo, mute the reverb and the delay.", "If a tablet lost its connection to the mixer, use the mixer’s own faders if it has them. Join the mixer’s Wi-Fi again, then open the app again.", "For anything else, press Start over and describe it in your own words."], a: [] },

    // One mic or source is silent
    now_mute: { q: "Unmute the channel and bring its fader up",
      list: c => ["On a digital mixer, make sure the faders are showing the main mix and not a monitor mix.", "Turn the channel’s fader down.", ...(c.k === "mic" ? ["If the mic or its pack has a switch, ask them to turn it on."] : []), "Unmute the channel. If it has an ON button instead of a mute, make sure ON is lit.", "Bring the fader up slowly, and stop at its normal level."],
      a: [[Y, "now_ok"], [N, c => c.k === "mic" ? "now_give" : "now_line"]] },
    now_give: { q: "Give them a mic that works",
      list: ["Find a mic that nobody is using right now. Make sure its channel is muted.", "Hand it to them, and mute the old mic’s channel.", "Turn the new channel’s fader down, unmute it, then bring the fader up slowly."],
      a: [["That fixed it", "now_ok", { set: { swap: true } }], ["That mic has the same problem", c => c.cut ? "now_wl" : c.t === "dist" ? "now_main" : "now_group"], ["I don’t have another mic", "now_wl"]] },
    now_wl: { q: "Is it a wireless mic?", a: [["Yes", "now_batt", { set: { wl: true } }], ["No, it has a cable", "now_push"]] },
    now_batt: { q: "Put in fresh batteries",
      list: [SAFE, "Put in fresh batteries, or fully charged ones. Turn the mic on, and check its mute switch.", "Look at its receiver. If it has no lights, turn it on.", UP], a: yn("now_near") },
    now_near: { q: "Bring the mic closer to the receiver",
      list: ["Have them stand where they can see the receiver, with nobody in between.", "If it works there, ask them to stay in that area, or move the receiver closer to the stage."], a: yn("now_rx") },
    now_rx: { q: "Push in the plugs on the pack and the receiver",
      list: [SAFE, "If it’s a headset or a lapel mic, push its plug all the way into the pack.", "Push in both ends of the cable from the receiver to the stage box or the mixer.", "Make sure the mic and the receiver show the same frequency.", UP], a: yn(c => c.cut ? "now_without" : c.t === "dist" ? "now_quiet2" : "now_group") },
    now_push: { q: "Push in both ends of the cable", list: [SAFE, "Push the plug all the way into the mic, then do the same at the stage box or the mixer.", UP], a: yn("now_cable") },
    now_cable: { q: "Use a different cable",
      list: ["Find a cable that works. You can take one from a mic or an instrument that nobody is using, but mute that channel first.", "Mute the channel of the mic with the problem and turn its fader down, so it doesn’t make a loud pop. Then swap the cable.", UP], a: [[Y, "now_ok", { set: { badcab: true } }], [N, c => c.cut ? "now_without" : c.t === "dist" ? "now_quiet2" : "now_group"], ["I don’t have another cable", c => c.cut ? "now_without" : c.t === "dist" ? "now_quiet2" : "now_group"]] },
    now_line: { q: "Turn up its volume",
      list: [SAFE, "Make sure the instrument, phone or laptop is on, and its volume is up.", "If it’s a phone or a laptop, make sure the sound is going to the mixer, and not to HDMI, another Bluetooth speaker or its own speakers. If you use Bluetooth, connect it again.", "If it’s a guitar or a bass, make sure a tuner pedal isn’t muting it.", UP], a: yn("now_group") },
    now_plug: { q: "Push in every plug",
      list: [SAFE, "Push in the plug on the instrument, phone or laptop.", "Push in the plugs on the DI box if there is one, and at the stage box or the mixer.", UP], a: yn("now_lcab") },
    now_lcab: { q: "Use a different cable, and check the battery",
      list: [SAFE, "Swap the cable from the instrument, phone or laptop for one that works.", "If the instrument or the DI box has a battery, put in a fresh one.", UP], a: [[Y, "now_ok"], [N, "now_amp"], ["I don’t have another cable or battery", "now_amp"]] },
    now_amp: { q: "Put a mic in front of it",
      list: ["Mute the old channel and turn its fader down.", "If it has an amp, or a speaker of its own, put a mic that nobody is using close to the speaker. For an acoustic guitar, put it close to the guitar.", "If it’s a phone or a laptop, unplug the cable from it, so it plays through its own speaker.", "Turn the mic’s fader down, unmute its channel, then bring the fader up slowly. Stop if it starts to ring."],
      a: [[Y, "now_ok", { set: { swap: true } }], [N, "now_without"], ["I can’t do that", "now_without"]] },
    now_group: { q: "Look for another mute on the mixer",
      list: ["Turn the channel’s fader down.", "Make sure no mute group is on, and no DCA or group is turned down.", "On a digital mixer, make sure the faders are showing the main mix and not a monitor mix.", "Make sure the channel is assigned to the main mix.", "If several mics are silent, turn the main fader down. Make sure the stage box has power and its cable is pushed in. Then bring the main fader up slowly.", "Bring the channel’s fader up slowly."], a: yn(c => c.k === "line" ? "now_plug" : c.wl ? "now_without" : "now_ph") },
    now_ph: { q: "Check phantom power",
      list: ["Most handheld stage mics don’t need it. Condenser mics do, like many choir and podium mics.", SAFE, "If it needs phantom power, turn it on. It’s often marked 48V. If one switch controls it for every channel, turn the main fader and the monitors down first.", "Wait several seconds, then bring back whatever you turned down. " + UP], a: yn("now_without") },
    now_without: { end: 1, q: "Go on without it for now",
      list: c => ["Mute the channel, so the sound doesn’t come back at full volume.", ...(c.k === "line" ? ["Turn up another instrument to fill the space, or ask the player to play louder if it’s an acoustic instrument."] : ["Ask two people to share a mic that works, or have them stand closer to someone else’s mic."]), "When there’s a break, come back here and find the cause."], a: [] },

    // One main speaker is silent
    now_side: { q: "Check that speaker’s power and cable",
      list: ["Turn the main fader down.", "Look for a power light on the speaker or its amp. If it’s off, check the switch, the power cord and the power strip.", "Push in both ends of the cable that goes to it.", MAINUP], a: yn("now_side2") },
    now_side2: { end: 1, q: "Go on with the other speaker for now",
      list: ["If the other speaker can cover the audience, leave it the way it is.", "If something was only in the silent speaker, set its pan to the center.", "During a break, use the full steps to find the cause."], a: [] },

    // Everything is silent
    now_all: { q: "Unmute the main mix",
      list: ["Turn the main fader down, so the sound doesn’t come back at full volume.", "Make sure the main mix isn’t muted, and no mute group is on. Turn off every Solo button.", MAINUP], a: yn("now_meter") },
    now_meter: { q: "Does the main meter move when someone talks?",
      a: [["Yes", "now_spk"], ["No", "now_mix"], ["I can’t tell", "now_spk", { set: { nm: true } }]] },
    now_spk: { q: "Check the power on the speakers",
      list: ["Turn the main fader down.", "Look for a power light on each speaker or amp. If they’re off, check the switch, the power cord and the power strip.", MAINUP], a: [[Y, "now_ok"], [N, c => c.nm ? "now_mix" : "now_out"]] },
    now_out: { q: "Push in the cables from the mixer’s main outputs",
      list: ["Turn the main fader down. If you can, turn down the level on the speakers or amps too.", "Push in both ends of the cables from the main outputs. If they go through a processor or a stage box, make sure it’s on.", "Set the levels back, then bring the main fader up slowly while someone talks."], a: yn("now_direct") },
    now_mix: { q: "Check the power on the mixer and the stage box",
      list: ["Turn the main fader down.", "Make sure both of them have power. If one is off, turn the speakers or amps off before you turn it back on. Turn the speakers on last.", "Push in both ends of the cable between the stage box and the mixer.", "Try a second mic, or play a song through another channel. If you only have one mic, put in fresh batteries or push in its cable.", "Make sure the channel is unmuted, its fader is up and it’s assigned to the main mix. Then bring the main fader up slowly while someone talks."], a: yn("now_scene") },
    now_scene: { q: "Did someone just load a scene or change a setting?",
      list: ["If they did, turn the main fader down and turn the speakers or amps down.", "Load the scene you saved for this show, or change the setting back.", "Turn the main fader down again, set the speakers or amps back, then bring the main fader up slowly."], a: [["Yes, and that fixed it", "now_ok"], ["No, or that didn’t help", c => c.nm ? "now_out" : "now_direct"]] },
    now_direct: { q: "Plug a mic straight into a speaker",
      list: ["This works with many powered speakers. Turn the main fader down, then turn the speaker’s own level all the way down.", "Unplug the mixer from the speaker. Plug in a mic that doesn’t need phantom power, and set the input switch to mic if there is one.", "Turn the speaker’s level up slowly while someone talks into the mic. Stand behind or beside the speaker."],
      a: [["That works for now", "now_ok", { set: { direct: true } }], ["No, or I can’t do that", "now_pause"]] },
    now_pause: { end: 1, q: "Ask for a short break",
      list: ["If you unplugged the mixer from a speaker, turn the main fader down and turn the speaker’s level all the way down. Set its input switch back to line and plug the mixer back in. Then set the speaker’s level back where it was.", "Ask the host to tell the audience that you need a few minutes.", "In a small room, they can keep going without the sound system. Ask people to move closer.", "Use the full steps to find the cause while you wait."], a: [] },

    // Ringing
    now_ring: { q: "Turn it down until it stops",
      list: ["If you know which mic it is, turn down its fader, or its send to the monitor that’s ringing.", "If you don’t know, turn the main fader down until it stops.", "If it’s still ringing, turn down the monitors."],
      a: [["It stopped", "now_back"], ["It’s still ringing", "now_mics"]] },
    now_mics: { q: "Mute one channel at a time until it stops",
      list: ["Start with the mics that nobody is using.", "Then mute the other mics, and any instrument that has a pickup."],
      a: [["It stopped", "now_back"], ["It’s still ringing", "now_loop"]] },
    now_loop: { q: "Turn down the reverb and every other speaker",
      list: ["Mute the reverb and the delay.", "Turn down the amps on stage, and any laptop or phone that has its own mic on.", "If it doesn’t stop, turn all of the speakers down."], a: [["It stopped", "now_back"], ["It’s still ringing", "@feedback"]] },
    now_back: { q: "Bring the level back up slowly",
      list: ["Turn down the mic that was ringing a little. If you don’t know which one it was, mute the mics that nobody is using.", "Bring back whatever you turned down or muted, one thing at a time. Stop just below the level where it rang.", "If it starts to ring, turn it down again right away."],
      a: [["It’s loud enough now", "now_ok"], ["It rings before it’s loud enough", "now_close"]] },
    now_close: { q: "Get the mic closer, and away from the speakers",
      list: ["If it’s a handheld mic, have them keep it close to their mouth, with their hand off the grille.", "If it’s a lapel mic, move it up the chest. If it’s an acoustic guitar, ask the player to turn it down a little and turn away from the monitor.", "Ask them to move away from the front of the speakers and the monitors.", "Now you can turn that mic down a little and still hear it."],
      a: [["It’s loud enough now", "now_ok"], ["It still rings", "now_stage"]] },
    now_stage: { end: 1, q: "Keep it just below the level where it rings",
      list: ["Turn that mic down in the monitors a little at a time. Ask the band to play quieter if you can.", "Leave the mics that nobody is using muted.", "During a break, use the full steps to get more level without ringing."], a: [] },

    // Too quiet
    now_low2: { q: "Bring up the fader slowly",
      list: ["If everything is too quiet, leave the channels alone. Bring the main fader up a little at a time.", "If it’s one channel, turn its fader up a little at a time. If it starts to ring, turn it down right away.", "If the fader is already at the top, turn the gain up a little. That makes it louder in the monitors too.", "If it’s a phone or a laptop, turn its volume up."],
      a: [[Y, "now_ok"], [N, "now_low"], ["It rings before it’s loud enough", "now_low"]] },
    now_low: { q: "Ask them to hold the mic closer",
      list: ["Have them keep the mic within a few inches of their mouth, with their hand off the grille.", "If it’s a lapel mic, move it up the chest, and make sure clothes aren’t covering it.", "If it isn’t a mic, or you can’t talk to them right now, choose “That didn’t help”."], a: yn("now_low3") },
    now_low3: { q: "Turn the other channels down a little",
      list: ["Start with the loudest instruments. Then the quiet one doesn’t have to be as loud.", "Mute the mics that nobody is using."], a: yn("now_low4") },
    now_low4: { end: 1, q: "Keep it as loud as you can for now", list: ["If you have a mic that nobody is using, give them that one.", "Ask the band to play quieter.", "During a break, use the full steps to find the cause."], a: [] },

    // Hum, buzz or crackle
    now_noise: { q: "Mute one channel at a time until it stops",
      list: ["Start with the channels that nobody is using, then phones and laptops, then instruments. Unmute each one again if the noise stays.", "Wait for a quiet moment before you mute someone who’s talking or singing."],
      a: [["It stopped", "now_noise1"], ["It didn’t stop", "now_noise2"]] },
    now_noise1: { q: "Try the quickest fix for that channel",
      list: ["If nobody needs it, leave it muted.", "If it’s a laptop, unplug its charger and let it run on its battery.", "If it’s an instrument, mute the channel and push in both ends of its cable. If that doesn’t help, use a different cable.", "If it’s a guitar or a bass, ask the player to turn its volume down when they aren’t playing.", "If it goes through a DI box, mute the channel and flip the ground lift switch on the DI box.", "If it’s a mic, mute the channel and swap the mic’s cable, or use another mic.", "Unmute the channel and listen."],
      a: [[Y, "now_ok"], [N, "now_quiet"]] },
    now_quiet: { end: 1, q: "Mute it when it isn’t needed", list: ["Mute that channel each time nobody is using it.", "Turn it down a little if you can still hear it well enough.", "During a break, use the full steps to find the cause."], a: [] },
    now_noise2: { q: "Is it coming from only one speaker?",
      list: ["Walk to each speaker and listen.", "If it’s only one, and the other speakers can cover the audience, turn that one down."],
      a: [["Yes, and turning it down helped", "now_ok", { set: { onespk: true } }], ["No, or that didn’t help", "now_noise3"]] },
    now_noise3: { end: 1, q: "Keep going, and find it during a break", list: ["If you turned a speaker down and it didn’t help, set it back where it was. If people can still hear the show, leave the noise alone for now.", "Don’t unplug the ground on a power cord to stop a hum. It’s there to protect people from a shock.", "During a break, use the full steps to find the cause."], a: [] },

    // Distortion
    now_dist: { q: "What sounds distorted?", a: [["One mic", "now_gain"], ["An instrument, phone or laptop", "now_src"], ["Everything", "now_main"], ["One speaker", "now_one"]] },
    now_gain: { q: "Turn that channel’s gain down",
      list: ["Turn the gain down until the red light on that channel stays off.", "If it’s a wireless mic, turn down the gain on the mic or its pack too, if it has that setting.", "If it’s too quiet now, bring its fader up a little. It could be quieter in the monitors too."], a: [[Y, "now_ok"], [N, "now_give"]] },
    now_src: { q: "Turn it down where the sound starts",
      list: ["Mute the channel and turn its fader down.", "Turn the instrument, phone or laptop down a little. If it has pedals, bypass them. If it has a battery, put in a fresh one.", "Turn the channel’s gain down until the red light stays off.", UP], a: yn("now_quiet2") },
    now_main: { q: "Turn the main fader down a little",
      list: ["If the main meter is red on the mixer, turn it down until the red light stays off.", "If a clip or limit light is on at the speakers or amps, turn it down until that light stays off too."], a: yn("now_quiet2") },
    now_quiet2: { end: 1, q: "Keep the level lower for now", list: ["If you keep pushing speakers that are distorting, you could damage them.", "Ask the band to play quieter, so you can turn everything down.", "During a break, use the full steps to find the cause."], a: [] },
    now_one: { q: "Turn that speaker down", list: ["If the other speakers can cover the audience, turn that one off or all the way down.", "If they can’t, turn it down until it sounds clean."], a: [[Y, "now_ok", { set: { onespk: true } }], [N, "now_main"]] },

    // Monitors
    now_mon: { q: "Unmute that mix and turn it up slowly",
      list: ["If they use in-ears, ask them to take them out first.", "Turn that mix’s master level down, then unmute the mix.", "Turn up their voice in that mix, then bring its master level up slowly. If it starts to ring, turn it down right away.", "If they use in-ears, turn the volume on the pack down. Have them put the in-ears back in, then turn it up slowly."], a: yn("now_mon2") },
    now_mon2: { q: "Check the power on the monitor or the pack",
      list: ["Turn that mix’s master level down.", "If it’s a floor monitor, look for its power light, and push in both ends of its cable.", "If it’s an in-ear pack, make sure its transmitter is on. Turn the pack’s volume down, put in fresh batteries and turn it on.", "Bring the master level up slowly. For in-ears, turn the pack’s volume up slowly too."], a: yn("now_mon3") },
    now_mon3: { q: "Let them hear something else",
      list: ["Turn a monitor down before you move it.", "Point another monitor toward them, or have them stand closer to one that works.", "Bring that monitor back up slowly to where it was. Then turn up their voice in it a little at a time. Stop if it starts to ring."], a: [[Y, "now_ok"], [N, "now_mon4"]] },
    now_mon4: { end: 1, q: "Go on without it for now", list: ["Turn that mix’s master level down, so it doesn’t come back at full volume.", "Let them know, so they can listen to the main speakers or the band.", "During a break, use the full steps to find the cause."], a: [] },

    now_ok: { end: 1, fixed: 1, q: "Go on with the show",
      list: c => [...(c.swap ? ["Leave the old channel muted, so it doesn’t come back at full volume.", "Put bright tape on the part that stopped working, so nobody uses it."] : []), ...(c.badcab ? ["Put bright tape on both ends of the old cable, so nobody uses it."] : []),
        ...(c.direct ? ["Before you plug the mixer back in, turn the speaker’s level down and set its input switch back to line. Turn the main fader down too."] : []), ...(c.onespk ? ["Listen from a few places in the audience, to make sure everyone can hear."] : []),
        "During a break, come back here and find the cause."], a: [] }
  });
  // Each ending opens the full steps for the same problem
  const FULL = { silent: "silent", all: "all", feedback: "feedback", low: "low", come: "come", hum: "hum", dist: "dist", mon: "mon", spk: "spk" };
  for (const k of ["now_ok", "now_without", "now_pause", "now_stage", "now_low4", "now_quiet", "now_noise3", "now_quiet2", "now_mon4", "now_side2"]) STEPS[k].link = c => ["Find the cause", c.cut && c.wl ? "rf" : FULL[c.t] || "silent"];
}
if (typeof module !== "undefined") module.exports = {};
