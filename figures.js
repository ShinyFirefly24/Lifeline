// Simple line diagrams. Classes are styled in index.html so they follow dark / red mode.
// s = line, a = accent fill, af = accent line, m = muted line, mf = muted fill, t = label text, w = water
window.FIG = {
debrishut: { cap:'Debris hut, side view: ridgepole from stump to ground, ribs on both sides, thick pile of leaves on top.', svg:`
<svg viewBox="0 0 320 190">
 <line class="m" x1="10" y1="160" x2="310" y2="160"/>
 <rect class="mf" x="40" y="105" width="34" height="55" rx="4"/>
 <path class="leaf" d="M60 98 Q 150 50 290 152 L 290 160 L 74 160 L 74 112 Z"/>
 <line class="af" x1="50" y1="100" x2="285" y2="158" style="stroke-width:7"/>
 ${[95,125,155,185,215,245].map(x=>{const y=100+(x-50)*(58/235);return `<line class="s" x1="${x}" y1="${y-2}" x2="${x+16}" y2="160"/>`}).join('')}
 <path class="s" d="M74 160 v-40 h18 v40" style="stroke-dasharray:6 5"/>
 <text class="t" x="18" y="185">stump</text><text class="t" x="150" y="40">leaves 2–3 ft thick</text>
 <text class="t" x="70" y="185">entrance</text><text class="t" x="190" y="185">ridgepole + ribs</text>
</svg>`},
leanto: { cap:'Lean-to, side view: crossbar tied between two trees, branches sloping down to the ground on the windward side, fire with a reflector wall in front of the open side.', svg:`
<svg viewBox="0 0 320 190">
 <line class="m" x1="10" y1="160" x2="310" y2="160"/>
 <line class="s" x1="130" y1="20" x2="130" y2="160" style="stroke-width:8"/>
 <path class="leaf" d="M130 70 L 30 160 L 130 160 Z" style="opacity:.5"/>
 ${[0,1,2,3].map(k=>`<line class="s" x1="${130-k*3}" y1="${68+k*2}" x2="${30+k*6}" y2="160"/>`).join('')}
 <circle class="a" cx="130" cy="70" r="8"/>
 <path class="a" d="M198 158 q-6 -22 6 -34 q2 14 10 10 q2 -12 -2 -20 q18 14 12 44 z"/>
 <line class="s" x1="262" y1="160" x2="262" y2="118" style="stroke-width:10"/>
 <path class="s" d="M10 110 h40 M40 102 l10 8 l-10 8"/>
 <text class="t" x="10" y="98">wind</text><text class="t" x="140" y="62">crossbar</text>
 <text class="t" x="60" y="182">covered side</text><text class="t" x="196" y="110">fire</text><text class="t" x="244" y="110">reflector</text>
</svg>`},
aframe: { cap:'Tarp A-frame: line tied tight between two trees, tarp over it, edges staked down.', svg:`
<svg viewBox="0 0 320 190">
 <line class="m" x1="10" y1="160" x2="310" y2="160"/>
 <line class="s" x1="30" y1="20" x2="30" y2="160" style="stroke-width:8"/><line class="s" x1="290" y1="20" x2="290" y2="160" style="stroke-width:8"/>
 <line class="s" x1="30" y1="70" x2="290" y2="70"/>
 <path class="a" d="M70 72 L250 72 L280 156 L40 156 Z" style="opacity:.9"/>
 <line class="m" x1="160" y1="72" x2="160" y2="156" style="stroke-dasharray:5 5"/>
 <line class="s" x1="40" y1="156" x2="34" y2="170"/><line class="s" x1="280" y1="156" x2="286" y2="170"/>
 <text class="t" x="110" y="60">tight line</text><text class="t" x="20" y="185">stake</text><text class="t" x="262" y="185">stake</text>
</svg>`},
rip: { cap:'Rip current seen from above: the current flows straight out from shore. Swim parallel to the beach, then angle back in.', svg:`
<svg viewBox="0 0 320 210">
 <rect class="w" x="0" y="0" width="320" height="150"/>
 ${[30,60,90].map(y=>`<path class="m" d="M0 ${y+40} q20 -8 40 0 t40 0 t40 0" /><path class="m" d="M200 ${y+40} q20 -8 40 0 t40 0 t40 0"/>`).join('')}
 <rect class="mf" x="0" y="150" width="320" height="60"/>
 <path class="af" d="M160 140 L160 30" style="stroke-width:6"/><path class="a" d="M150 40 L160 18 L170 40 Z"/>
 <text class="t" x="70" y="112">rip current</text>
 <circle class="a" cx="160" cy="70" r="7"/>
 <path class="s" d="M168 70 L250 70" style="stroke-dasharray:7 5"/><path class="s" d="M250 70 L285 140" style="stroke-dasharray:7 5"/>
 <path class="s" d="M244 63 L254 70 L244 77"/>
 <text class="t" x="196" y="58">1. swim parallel</text><text class="t" x="232" y="112">2. angle in</text>
 <text class="t" x="128" y="190">BEACH</text>
</svg>`},
shadowstick: { cap:'Shadow-stick method: mark the shadow tip, wait 15 minutes, mark again. First mark is west, second is east.', svg:`
<svg viewBox="0 0 320 190">
 <ellipse class="mf" cx="160" cy="140" rx="150" ry="38"/>
 <line class="s" x1="160" y1="140" x2="160" y2="50" style="stroke-width:6"/>
 <line class="m" x1="160" y1="140" x2="70" y2="128" style="stroke-width:5"/><line class="m" x1="160" y1="140" x2="110" y2="168" style="stroke-width:5;opacity:.5"/>
 <circle class="a" cx="70" cy="128" r="7"/><circle class="a" cx="110" cy="168" r="7"/>
 <line class="af" x1="70" y1="128" x2="124" y2="182" style="stroke-width:3"/>
 <text class="t" x="40" y="118">1st mark = W</text><text class="t" x="134" y="176">2nd mark = E</text>
 <circle class="s" cx="290" cy="30" r="14"/><text class="t" x="232" y="62">sun</text>
</svg>`},
recovery: { cap:'Recovery position: on their side, top hand under the cheek, top knee bent to stop them rolling, head tilted back.', svg:`
<svg viewBox="0 0 320 170">
 <line class="m" x1="10" y1="140" x2="310" y2="140"/>
 <circle class="s" cx="60" cy="108" r="20"/>
 <path class="s" d="M80 112 L200 112" style="stroke-width:14"/>
 <path class="s" d="M95 112 L80 72 L60 90" />
 <path class="s" d="M95 118 L100 140 L60 140"/>
 <path class="af" d="M200 112 L245 85 L255 132" style="stroke-width:10"/>
 <path class="s" d="M200 116 L290 130" style="stroke-width:10"/>
 <text class="t" x="20" y="60">hand under cheek</text><text class="t" x="196" y="70">top knee bent</text>
 <text class="t" x="20" y="162">airway open, mouth angled down</text>
</svg>`},
splint: { cap:'Splint: pad the limb, place rigid supports, tie above and below the injury, leave fingers visible to check circulation.', svg:`
<svg viewBox="0 0 320 160">
 <rect class="mf" x="40" y="88" width="230" height="12" rx="3"/>
 <rect class="s" x="50" y="60" width="210" height="28" rx="14"/>
 <circle class="a" cx="160" cy="74" r="9"/>
 ${[80,135,190,235].map(x=>`<rect class="af" x="${x}" y="54" width="10" height="52" rx="2" style="stroke-width:3"/>`).join('')}
 <path class="s" d="M262 66 l22 -6 M262 74 l26 0 M262 82 l22 6"/>
 <text class="t" x="132" y="40">injury</text><text class="t" x="70" y="130">rigid board under padding</text><text class="t" x="238" y="40">fingers</text>
</svg>`},
compassparts: { cap:'Baseplate compass: travel arrow points at the target; turn the dial until the red needle sits inside the orienting arrow ("red in the shed").', svg:`
<svg viewBox="0 0 320 220">
 <rect class="s" x="105" y="10" width="110" height="200" rx="12"/>
 <path class="af" d="M160 20 L160 70" style="stroke-width:4"/><path class="a" d="M150 34 L160 16 L170 34 Z"/>
 <circle class="s" cx="160" cy="140" r="48"/>
 <path class="m" d="M148 110 L160 96 L172 110 L172 175 L148 175 Z" style="stroke-width:3"/>
 <path class="a" d="M155 140 L160 100 L165 140 Z"/><path class="mf" d="M155 140 L160 180 L165 140 Z"/>
 <text class="t" x="222" y="40">travel arrow</text><text class="t" x="222" y="110">red needle</text>
 <text class="t" x="222" y="150">orienting arrow</text><text class="t" x="222" y="190">dial (bearing)</text>
 <text class="t" x="20" y="80">index line</text><line class="m" x1="100" y1="78" x2="156" y2="88"/>
</svg>`}
};
