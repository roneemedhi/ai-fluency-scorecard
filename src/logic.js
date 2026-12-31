export const CONFIG={
 "name": "AI Fluency Scorecard",
 "repo": "ai-fluency-scorecard",
 "tag": "Measure team AI fluency before training spend",
 "live": "https://aifluency.productbyronee.me/",
 "fields": [
  {
   "k": "terms",
   "l": "Terms understood",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": 50,
   "o": []
  },
  {
   "k": "tools",
   "l": "Tool confidence",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 60,
   "u": 50,
   "o": []
  },
  {
   "k": "prompting",
   "l": "Prompting skill",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 50,
   "u": 50,
   "o": []
  },
  {
   "k": "risk",
   "l": "Risk awareness",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 45,
   "u": 50,
   "o": []
  },
  {
   "k": "team",
   "l": "Team size",
   "t": "number",
   "mn": 1,
   "mx": 500,
   "st": 1,
   "d": 25,
   "u": "",
   "o": []
  },
  {
   "k": "role",
   "l": "Main role",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "product",
   "u": "",
   "o": [
    "product",
    "engineering",
    "operations",
    "leadership",
    "support"
   ]
  }
 ],
 "defaults": {
  "terms": 55,
  "tools": 60,
  "prompting": 50,
  "risk": 45,
  "team": 25,
  "role": "product"
 },
 "chips": [
  "AI fluency",
  "AI literacy",
  "prompt engineering",
  "hallucination",
  "responsible AI",
  "change management"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const score=Math.round(v.terms*.3+v.tools*.25+v.prompting*.25+v.risk*.2);const dims=[['Terms',v.terms],['Tools',v.tools],['Prompting',v.prompting],['Risk',v.risk]];
const rows=dims.map(d=>[d[0],d[1]+'/100',d[1]<50?'Train first':d[1]<75?'Coach':'Champion',v.role+' path']);
const recs=['Train risk awareness before scaling tool access.','Pair champions with beginners on real workflows.','Re-measure in 30 days, fluency is a habit metric.'];
return {score,verdict:score>=75?'Fluent team':score>=55?'Developing fluency':'Foundations needed',kpis:[['Team',v.team],['Champions est.',Math.round(v.team*score/200)],['Path',v.role]],series:dims,rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}
