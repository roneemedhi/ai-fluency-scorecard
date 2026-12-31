import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#16324f", "#eef3fb"],
  ["#16324f", "#f8fbff"],
  ["#3d5a73", "#eef3fb"],
  ["#3d5a73", "#f8fbff"],
  ["#ffffff", "#166e5a"],
  ["#166e5a", "#eef3fb"],
  ["#e4f0fb", "#0d1a29"],
  ["#e4f0fb", "#122236"],
  ["#bcd3e8", "#0d1a29"],
  ["#bcd3e8", "#122236"],
  ["#04241b", "#4cc9a8"],
  ["#4cc9a8", "#0d1a29"],
  ["#cfe2f2", "#16324f"],
  ["#ffffff", "#16324f"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("ai-fluency-scorecard theme contrast tests passed");
