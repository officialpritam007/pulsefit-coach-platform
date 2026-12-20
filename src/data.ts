// ============================================================
// REBRAND GUIDE: edit THIS file only.
// Change the brand name, contact details, prices, catalogue,
// packages and FAQs here — the whole site updates itself.
// ============================================================
export const brand = {
  name: "PulseFit", suffix: "Coach Platform",
  tagline: "Coaching that adapts every week.", city: "Bengaluru, India",
  email: "coach@pulsefit.example", phone: "+91 90000 10002",
  currency: "\u20b9", hero: "Train with\na plan that\nlistens.", lede: "A complete fitness coaching website with programme catalogue, session booking, a training-load calculator and membership plans \u2014 built to sell, easy to rebrand.",
  calc: (a:number,b:number,money:(n:number)=>string)=>`That is <strong>${a*b} training minutes</strong> a week. Coached members at this load typically budget <strong>${money(a*900)}</strong> monthly for programming and review.`,
};
export const categories = ["Strength", "Conditioning", "Mobility", "Nutrition"];
export const items = [{name:"12-Week Strength Block",category:"Strength",price:8999,blurb:"Progressive barbell programme with weekly coach review.",detail:"Progressive barbell programme with weekly coach review. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Engine Builder",category:"Conditioning",price:6499,blurb:"Zone-2 and interval mix for runners and hybrid athletes.",detail:"Zone-2 and interval mix for runners and hybrid athletes. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Desk Worker Mobility",category:"Mobility",price:3499,blurb:"Twenty minutes a day for hips, spine and shoulders.",detail:"Twenty minutes a day for hips, spine and shoulders. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Fuel Framework",category:"Nutrition",price:4999,blurb:"Macro targets that flex with training days.",detail:"Macro targets that flex with training days. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"First Pull-Up Plan",category:"Strength",price:3999,blurb:"Eight weeks from dead hang to clean reps.",detail:"Eight weeks from dead hang to clean reps. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"5K to 10K Bridge",category:"Conditioning",price:4499,blurb:"Structured mileage with injury-aware deloads.",detail:"Structured mileage with injury-aware deloads. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Posture Reset",category:"Mobility",price:2999,blurb:"Breathing, thoracic work and strength for posture.",detail:"Breathing, thoracic work and strength for posture. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Competition Prep",category:"Nutrition",price:12999,blurb:"Peak-week nutrition and weight-class planning.",detail:"Peak-week nutrition and weight-class planning. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."}];
export const features = [
 {
  "title": "Adaptive programming",
  "blurb": "Plans adjust when a client logs missed or heavy sessions."
 },
 {
  "title": "Session booking",
  "blurb": "Pick a coach, a slot and a focus \u2014 confirmation summary included."
 },
 {
  "title": "Load calculator",
  "blurb": "Weekly minutes and intensity balanced against recovery."
 },
 {
  "title": "Progress snapshots",
  "blurb": "Strength, conditioning and mobility tracked in one view."
 },
 {
  "title": "Nutrition that flexes",
  "blurb": "Targets change between training and rest days automatically."
 },
 {
  "title": "Coach messaging",
  "blurb": "Structured check-ins instead of scattered chat threads."
 }
];
export const packages = [
 {
  "name": "Solo Plan",
  "price": 1999,
  "includes": [
   "One programme",
   "Weekly check-in",
   "App access"
  ]
 },
 {
  "name": "Coached",
  "price": 4999,
  "includes": [
   "Custom programming",
   "Two live sessions monthly",
   "Nutrition framework"
  ]
 },
 {
  "name": "Elite",
  "price": 9999,
  "includes": [
   "Unlimited coach access",
   "Competition planning",
   "Priority booking"
  ]
 }
];
export const faqs = [
 {
  "q": "Do I need a gym?",
  "a": "Every programme lists equipment up front; home variants are included."
 },
 {
  "q": "How do I rebrand PulseFit?",
  "a": "All brand, coach and pricing data lives in src/data.ts."
 },
 {
  "q": "Can clients pause membership?",
  "a": "Yes \u2014 pause rules are explained in the membership section."
 },
 {
  "q": "Is nutrition advice medical?",
  "a": "No, it is general coaching guidance with clear disclaimers."
 },
 {
  "q": "Can I add more coaches?",
  "a": "Add a coach object to the data file and the booking flow updates."
 }
];
