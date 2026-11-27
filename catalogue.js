/* Catalogue layer, loaded after data.js.
   Adds the worldwide view: 9 categories, 10 skill groups, a trend and a "how people actually earn" + "reality check"
   for every hustle, and ~38 more hustles with lighter detail (3 first steps instead of a full roadmap). */

Object.assign(P, {
  hackerone:["HackerOne","https://www.hackerone.com"], bugcrowd:["Bugcrowd","https://www.bugcrowd.com"], utest:["uTest","https://www.utest.com"],
  voices:["Voices.com","https://www.voices.com"], codementor:["Codementor","https://www.codementor.io"], printrove:["Printrove (India)","https://printrove.com"],
  spring:["Spring","https://www.spring.com"], redbubble:["Redbubble","https://www.redbubble.com"], olx:["OLX","https://www.olx.in"],
  fbmkt:["Facebook Marketplace","https://www.facebook.com/marketplace"], whatsappbiz:["WhatsApp Business","https://business.whatsapp.com"],
  amazonin:["Amazon seller (India)","https://sell.amazon.in"], flipkart:["Flipkart seller","https://seller.flipkart.com"], shopify:["Shopify","https://www.shopify.com/in"],
  beatstars:["BeatStars","https://www.beatstars.com"], distrokid:["DistroKid","https://distrokid.com"], twitch:["Twitch","https://www.twitch.tv"],
  amazonaff:["Amazon Associates India","https://affiliate-program.amazon.in"], earnkaro:["EarnKaro","https://earnkaro.com"],
  swiggy:["Swiggy","https://www.swiggy.com"], zomato:["Zomato","https://www.zomato.com"], urbancompany:["Urban Company","https://www.urbancompany.com"],
  airbnb:["Airbnb hosting","https://www.airbnb.co.in"], usertesting:["UserTesting","https://www.usertesting.com"], userlytics:["Userlytics","https://www.userlytics.com"],
  prolific:["Prolific","https://www.prolific.com"], bubble:["Bubble","https://bubble.io"]
});
Object.assign(R, {
  searchcentral:["Google Search Central docs","https://developers.google.com/search/docs"], ahrefs:["Ahrefs Academy (free)","https://ahrefs.com/academy"]
});
["printrove","olx","amazonin","flipkart","earnkaro","amazonaff","swiggy","zomato","urbancompany"].forEach(k => typeof INDIA_KEYS !== "undefined" && INDIA_KEYS.add(k));

CATS.splice(0, CATS.length,
  {id:"services", short:"Services", name:"Freelance services", note:"Do work for clients. The fastest path to your first income.", grad:["#F2A65A","#C46A2E"]},
  {id:"ai", short:"AI work", name:"AI-powered work", note:"New work created by AI: automation, AI training, AI content. The fastest-growing group right now.", grad:["#8B7CF6","#5B4BD6"]},
  {id:"products", short:"Products", name:"Digital products", note:"Make something once, sell it many times. Slow to start, fits around a job.", grad:["#E86A9A","#F0A06A"]},
  {id:"content", short:"Content", name:"Content & creators", note:"Grow an audience, then earn from sponsors, affiliates and your own products. Slowest, highest ceiling.", grad:["#6CA8F0","#3E6FC2"]},
  {id:"ecom", short:"E-com", name:"E-commerce & reselling", note:"Sell physical or printed products online. Needs some money for stock or ads.", grad:["#F3C06B","#D98A2B"]},
  {id:"teach", short:"Teaching", name:"Teaching & coaching", note:"Get paid for what you know: tuition, coaching, workshops and courses.", grad:["#5FD3A0","#2E9C72"]},
  {id:"local", short:"Local", name:"Local & offline gigs", note:"Work in your city: deliveries, food, events, services. Pays fast, needs your time in person.", grad:["#C9A27A","#7E6248"]},
  {id:"micro", short:"Micro", name:"Micro-tasks & testing", note:"Small paid tasks online. Good pocket money, rarely a real income.", grad:["#9AA5B8","#5E6A7E"]},
  {id:"hybrid", short:"Hybrid", name:"Hybrid roadmaps", note:"Service income now, a product from what you learn, content that brings leads to both. How most successful freelancers grow.", grad:["#F7C59F","#E2805A"]}
);

const SKILLS = [
  {id:"writing", name:"Writing & languages"}, {id:"design", name:"Design & visuals"}, {id:"video", name:"Video & audio"},
  {id:"tech", name:"Tech & coding"}, {id:"ai", name:"AI & automation"}, {id:"business", name:"Admin, finance & business"},
  {id:"marketing", name:"Marketing & sales"}, {id:"teaching", name:"Teaching & expertise"}, {id:"selling", name:"Selling products"},
  {id:"none", name:"No special skill needed"}
];
const SG_SKILLS = {writing:["soft","domain"], design:["hard","none"], video:["none","hard"], tech:["hard"], ai:["hard"], business:["soft","domain"],
  marketing:["soft"], teaching:["domain","soft","hard"], selling:["soft","none"], none:["none","soft","hard","domain"]};
const CAT_GOALS = {services:["quick","steady"], ai:["steady","business","upskill"], products:["steady","business"], content:["business"],
  ecom:["business","steady"], teach:["quick","steady"], local:["quick","steady"], micro:["quick"], hybrid:["steady","business"]};
Object.assign(PAY, {
  ai: PAY.services, teach:"Students pay by UPI or bank transfer, or through Topmate, UrbanPro and Preply, which pay out to your bank.",
  ecom:"Marketplaces pay out to your bank after each order cycle, minus fees. For direct sales, use UPI or Razorpay payment links.",
  local:"Usually UPI or cash per job. App platforms pay weekly to your bank account.",
  micro:"Platforms pay through PayPal, gift cards or bank transfer, often in dollars."
});
Object.assign(MILESTONES, {
  ai: MILESTONES.services,
  ecom:["Product or niche picked","First listing live","First order","10 orders","Repeat customers"],
  teach:["Subject and level picked","Profile or page live","First student","5 regular students","Batch or course launched"],
  local:["Set up and registered","First customer","10 jobs done","Regulars and good reviews"],
  micro:["Signed up and verified","First task done","First payout"]
});

/* id: [category, skill group, trend, weeks to first income, how people actually earn, reality check] */
const META = {
  writing:["services","writing","Steady",3,"Clients pay per post, or a monthly retainer for a set number of posts.","AI made basic writing cheap. Writers who earn well know a niche and sell results like leads or followers."],
  video:["services","video","Growing",5,"Creators and brands pay per edited video, or a monthly retainer (for example 12 Reels a month).","Many beginners, but demand for short video keeps rising. Editors who pitch creators directly stay busy."],
  design:["services","design","Crowded",3,"Per-design fees, or monthly packs of social posts.","Canva made basic design easy for everyone. Specialise in ads, thumbnails or decks to stand out."],
  smm:["services","marketing","Steady",5,"A monthly retainer per business account.","Small businesses drop out fast. Report results in numbers to keep clients."],
  va:["services","business","Steady",2,"Hourly or monthly fee for admin work.","Entry-level VA pay is low globally. Specialised VAs (e-commerce, podcasts, real estate) earn far more."],
  web:["services","tech","Steady",6,"A one-time project fee plus monthly maintenance.","Site builders pushed simple-site prices down. Add copy and SEO to charge more."],
  ai:["ai","ai","Growing",6,"A setup fee per automation plus a monthly fee to keep it running.","One of the fastest-growing services right now. Clients pay for hours saved, so talk in hours and rupees, not tools."],
  books:["services","business","Steady",3,"A monthly fee per client.","Steady, trusted work. Clients stay for years once they trust you."],
  tutor:["teach","teaching","Steady",2,"Per hour, or a monthly fee per student or batch.","Reliable demand in India. Group batches earn far more per hour than one-to-one."],
  subs:["services","writing","Crowded",2,"Paid per minute of audio or per word.","AI now handles basic transcription. Human checking, regional languages and subtitles still pay."],
  annotate:["ai","ai","Growing",2,"Hourly pay from the platform for rating and correcting AI answers.","Real and growing, but work comes in waves and tests are strict. Experts in law, medicine, coding and maths get the best rates."],
  ugc:["services","video","Growing",3,"Brands pay per video, and more for the right to use it in ads.","Growing fast as brands want real-looking ads. You must pitch brands yourself."],
  templates:["products","design","Crowded",6,"One-time payments per sale. A best-seller can sell for years.","Most sellers earn little. The ones who earn post on social media every day."],
  ebook:["products","writing","Steady",6,"One-time sales of each guide.","Generic ebooks don't sell. Narrow, practical guides for an audience you can reach do."],
  prompts:["ai","ai","Crowded",4,"One-time sales of prompt packs.","Free prompts are everywhere. Only niche, tested workflows sell."],
  resume:["products","writing","Steady",3,"Template sales plus paid review calls.","Steady demand from job seekers. Testimonials drive sales."],
  course:["teach","teaching","Steady",9,"Sales per course launch, or fees for a live cohort.","Works when you already have an audience. Without one, courses rarely sell."],
  stock:["products","design","Crowded",10,"A small royalty each time someone downloads your file.","Pay per download is tiny. You need hundreds of files before it adds up."],
  print:["products","design","Crowded",6,"One-time sales of digital files.","Etsy is crowded. Niche designs and good listing photos make the difference."],
  newsletter:["content","writing","Steady",16,"Monthly subscriptions from readers.","Usually works only after a free newsletter has thousands of readers."],
  faceless:["content","video","Crowded",30,"Ad revenue, affiliate links and sponsors.","Many faceless channels use AI and get demonetised. Original research wins."],
  creator:["content","marketing","Steady",30,"Brand deals, affiliate links and your own products.","Big upside but slow. Most creators earn nothing in year one."],
  linkedin:["content","writing","Growing",16,"Indirectly: it brings clients, job offers and speaking gigs.","Rarely pays directly, but one of the best ways to land clients."],
  podcast:["content","teaching","Steady",30,"Sponsors, plus leads for your own services.","Listeners are hard to grow. Most useful as a networking tool."],
  "h-video":["hybrid","video","Growing",5,"Editing fees first, then template sales, with content bringing leads to both.","This is how most successful freelancers build income. Expect 6–12 months."],
  "h-writer":["hybrid","writing","Growing",3,"Ghostwriting retainers first, then a paid newsletter.","This is how most successful freelancers build income. Expect 6–12 months."],
  "h-design":["hybrid","design","Growing",3,"Design retainers first, then template sales.","This is how most successful freelancers build income. Expect 6–12 months."],
  "h-finance":["hybrid","business","Steady",3,"Bookkeeping fees first, then template sales.","This is how most successful freelancers build income. Expect 6–12 months."],
  "h-tutor":["hybrid","teaching","Steady",2,"Tuition fees first, then course sales.","This is how most successful freelancers build income. Expect 6–12 months."]
};
H.forEach(h => { const m = META[h.id]; if (!m) return; [h.cat, h.sg, h.trend, h.wk, h.how, h.reality] = m; h.detailed = true; });

function speedText(wk){
  if (wk <= 2) return "1–2 weeks"; if (wk <= 4) return "2–4 weeks"; if (wk <= 8) return "1–2 months";
  if (wk <= 13) return "2–3 months"; if (wk <= 26) return "3–6 months"; return "6+ months";
}
const STEP_LABELS = ["This week","Next 2–3 weeks","After that"];

/* N(id, name, category, skill group, what it is, how people earn, reality check, earnings, start cost 0/1/2, weeks, trend, where, [3 first steps], extras) */
function N(id, name, cat, sg, blurb, how, reality, earn, invest, wk, trend, where, steps, o = {}){
  H.push(Object.assign({
    id, name, cat, sg, blurb, how, reality, earn, invest, wk, trend, where,
    steps: steps.map((t,i) => [STEP_LABELS[i], t]), speed: speedText(wk),
    skills: SG_SKILLS[sg], hours: ["content","ecom"].includes(cat) ? 10 : 5, goals: CAT_GOALS[cat], fitFor: ALL,
    tools: [], learn: [yt(name.replace(/\(.*?\)/g,"") + " for beginners")], flags: "", pay: PAY[cat]
  }, o));
}

/* ---- Freelance services ---- */
N("seo","SEO services","services","marketing","Help businesses rank higher on Google through keywords, content and site fixes.",
 "A monthly retainer per website, or one-time audits.","Results take 3–6 months, so clients want proof. Local SEO for clinics and shops is the easiest to sell.",
 "₹10k–50k per client / month",0,6,"Steady",["upwork","fiverr",li("looking for SEO")],
 ["Learn the basics from Google Search Central and Ahrefs Academy.","Improve one friend's website and record the before and after.","Offer free audits to 10 local businesses, then sell the fixes."],
 {skills:["hard","soft"], learn:["searchcentral","ahrefs"], tools:["Google Search Console","Ahrefs or Ubersuggest","Google Business Profile"]});
N("emailmkt","Email marketing for brands","services","marketing","Write and send email campaigns that bring D2C brands repeat sales.",
 "A monthly retainer to plan, write and send a brand's emails.","Brands pay well because email directly drives sales. Show revenue numbers in your portfolio.",
 "₹15k–60k per client / month",0,6,"Growing",["upwork","contra",li("looking for email marketer")],
 ["Learn Klaviyo or Mailchimp basics from their free courses.","Rewrite 3 real brand emails as portfolio samples.","Pitch 5 D2C brands a day on Instagram or LinkedIn."], {tools:["Klaviyo","Mailchimp","Canva"]});
N("leadgen","Lead generation & appointment setting","services","marketing","Find potential customers for a business and book sales calls with them.",
 "Paid per qualified lead or booked meeting, sometimes with a base fee and commission.","Pays well if you can sell. Many offers are commission-only, so always ask for a base fee.",
 "₹15k–60k / month",0,4,"Growing",["upwork",li("appointment setter"),"linkedinjobs"],
 ["Learn cold email and LinkedIn outreach basics.","Build a list of 50 prospects for a practice niche.","Offer a 2-week paid trial to one agency or coach."], {selling:true, tools:["LinkedIn","Apollo","Google Sheets"]});
N("dataanalysis","Data analysis & reporting","services","tech","Turn messy business data into clean dashboards and reports.",
 "Per project: dashboards, reports or data cleaning in Excel, Power BI or Python.","Steady demand from small companies. Three real-looking dashboards in a portfolio get you hired.",
 "₹15k–60k per project",0,5,"Growing",["upwork","contra","toptal"],
 ["Learn pivot tables and Power BI or Looker Studio basics.","Build 3 dashboards from free public datasets.","Post them on LinkedIn and apply to 5 projects a day."], {tools:["Excel","Power BI","Looker Studio","Python"]});
N("appdev","Web & app development (coding)","services","tech","Build websites, web apps and mobile apps in code for clients.",
 "Per project or per hour.","Well paid but competitive worldwide. Specialise (Shopify apps, React, Flutter) to stand out.",
 "₹30k–2L per project",0,8,"Steady",["upwork","toptal","contra","wellfound","codementor"],
 ["Pick one stack and build 2 complete projects.","Put them on GitHub with live demos.","Apply to small fixed-price jobs to collect reviews."], {hours:10, tools:["VS Code","GitHub","React or Flutter"]});
N("qa","Software & app testing","services","tech","Test apps and websites to find bugs before customers do.",
 "Paid per test cycle or per valid bug found.","A good way into tech. Pay per test is small at first and grows with your rating.",
 "₹5k–25k / month",0,3,"Steady",["utest",li("manual tester freelance")],
 ["Sign up on uTest and finish its free academy.","Do practice test cycles carefully.","Write clear bug reports to raise your rating."], {skills:["none","hard"]});
N("voiceover","Voice-over & dubbing","services","video","Record voice-overs for ads, explainer videos, audiobooks and dubbing.",
 "Per project, or per minute of finished audio.","AI voices took the cheapest jobs. Regional Indian languages and character voices still pay well.",
 "₹2k–20k per project",1,4,"Steady",["voices","fiverr",li("looking for voice over artist")],
 ["Buy a basic USB mic and set up a quiet corner.","Record a 60-second demo reel in your languages.","List on Fiverr and pitch local ad agencies."], {skills:["soft","none"], tools:["USB mic","Audacity"]});
N("shopify","Shopify & Amazon store setup","services","business","Set up online stores and product listings for new sellers.",
 "A one-time setup fee plus monthly listing management.","Lots of new sellers need help. Amazon listing optimisation is a narrow, well-paid niche.",
 "₹10k–40k per store",0,4,"Growing",["upwork","fiverr","shopify"],
 ["Build a practice store on a Shopify free trial.","Learn how Amazon listings rank (titles, images, keywords).","Pitch new sellers you find in Facebook seller groups."], {tools:["Shopify","Amazon Seller Central","Canva"]});
N("bugbounty","Bug bounty hunting","services","tech","Find security bugs in company websites and apps and get rewarded.",
 "Companies pay a reward for each valid security bug you report.","A few people earn a lot. Most earn nothing for months, so treat it as learning with a bonus.",
 "Varies a lot",0,26,"Steady",["hackerone","bugcrowd"],
 ["Learn web security basics (OWASP Top 10).","Practise on free labs like PortSwigger Web Security Academy.","Start with programmes that welcome beginners."], {hours:10, skills:["hard"], goals:["upskill","business"]});
N("community","Community management","services","marketing","Run Discord, WhatsApp or Slack communities for creators and brands.",
 "A monthly fee to moderate, plan events and keep members active.","A newer role that is growing with paid communities. Show one community you've grown.",
 "₹10k–35k / month",0,4,"Growing",[li("community manager"),"wellfound","contra"],
 ["Join 3 active communities and study what keeps them alive.","Volunteer to help moderate one.","Pitch creators who sell courses or memberships."]);

/* ---- AI-powered work ---- */
N("aicontent","AI content production for businesses","ai","ai","Produce posts, blogs and visuals with AI tools, then edit them to a high standard.",
 "A monthly retainer for a set volume of content.","Clients won't pay for raw AI output. They pay for taste, editing and consistency.",
 "₹15k–50k per client / month",0,4,"Growing",["upwork","contra",li("AI content creator")],
 ["Build a repeatable workflow with ChatGPT or Claude plus Canva.","Make a month of sample content for one imaginary brand.","Pitch small businesses that post rarely."], {skills:["soft","hard","none"]});
N("aiart","AI images & design","ai","design","Create images, mock-ups and visuals with AI image tools.",
 "Per design or per pack of images.","Easy to start and easy to copy. It pays when combined with real design skills.",
 "₹5k–25k / month",0,3,"Crowded",["fiverr","etsy"],
 ["Learn one AI image tool well.","Make 20 samples in one niche (product shots, book covers).","Check each tool's commercial-use rules before selling."]);
N("aitraining","AI tools training for teams","ai","teaching","Run workshops showing companies and colleges how to use AI at work.",
 "Paid workshops and training days.","Strong demand from businesses that feel left behind. You need to be confident presenting.",
 "₹10k–1L per workshop",0,8,"Growing",[li("AI workshop"),"topmate"],
 ["Pick one audience (HR teams, teachers, small businesses).","Build a 90-minute hands-on workshop.","Run it free once for testimonials, then pitch companies."], {live:true, skills:["domain","hard"]});
N("nocode","No-code apps & internal tools","ai","tech","Build simple apps and internal tools without code, using Bubble, Glide or Softr.",
 "Per project, often with monthly support.","Growing fast. Businesses want quick tools without hiring developers.",
 "₹20k–80k per project",0,6,"Growing",["contra","upwork","bubble"],
 ["Finish one no-code tool's free course.","Build 2 small tools (booking app, inventory tracker).","Pitch small businesses still using paper or WhatsApp to manage work."]);

/* ---- Content & creators ---- */
N("blog","Niche blog with SEO & affiliates","content","writing","A website that earns from Google search traffic through ads and affiliate links.",
 "Ad income and affiliate commissions.","Google updates and AI answers have cut traffic for many blogs. Riskier than before and slow (6–12 months).",
 "Varies",1,30,"Crowded",["amazonaff","earnkaro"],
 ["Pick a niche you can write 100 helpful articles about.","Set up a WordPress site and publish twice a week.","Add affiliate links only where they truly help readers."]);
N("affiliate","Affiliate marketing","content","marketing","Recommend products and earn a commission when people buy through your link.",
 "Commission on each sale made through your link.","Works only with an audience or traffic. Dropping links in groups without trust doesn't work.",
 "Varies with audience",0,12,"Steady",["amazonaff","earnkaro"],
 ["Pick products you actually use.","Make honest reviews and comparisons on one platform.","Track which links earn and double down on them."]);
N("streaming","Gaming & live streaming","content","video","Stream games or live content and earn from fans and sponsors.",
 "Fan donations, memberships and sponsorships.","Very hard to stand out. Most streamers earn little for a long time.",
 "Varies",1,40,"Crowded",["youtube","twitch"],
 ["Pick one game or format and a fixed schedule.","Stream 3 times a week and clip the best moments as Shorts.","Build a small community on Discord."], {goals:["business"]});
N("themepage","Instagram theme pages","content","marketing","Run a meme, quotes or niche-topic page and sell promotions on it.",
 "Paid shoutouts and brand promotions.","Works with a clear niche. Buying followers kills your reach.",
 "₹2k–30k / month once grown",0,20,"Crowded",["instagram"],
 ["Pick a narrow theme (pet care, Pune food, coding memes).","Post daily for 60 days.","Make a rate card once you reach 10k engaged followers."]);
N("music","Selling music & beats","content","video","Make music or beats and license them to creators and artists.",
 "Licence sales, plus small streaming royalties.","Streaming pays very little per play. Licensing to creators pays more.",
 "Varies",1,12,"Crowded",["beatstars","distrokid"],
 ["Make 20 beats or tracks in one genre.","List them on BeatStars with clear licence prices.","Reach out to small YouTubers who need background music."]);

/* ---- E-commerce & reselling ---- */
N("dropship","Dropshipping","ecom","selling","Sell products online without holding stock. The supplier ships straight to the customer.",
 "You keep the gap between your price and the supplier's price.","Heavily hyped. Most beginners lose money on ads. It works with a real niche and a reliable supplier.",
 "Often a loss at first",2,8,"Crowded",["shopify"],
 ["Research a niche with real demand, not a viral gadget.","Order samples to check quality and delivery time.","Test with a small ad budget you can afford to lose."],
 {flags:"Be wary of costly courses promising quick profits. Most of the money in dropshipping is made selling courses."});
N("pod","Print-on-demand merchandise","ecom","design","Upload designs for t-shirts, mugs and posters. They're printed and shipped only when someone orders.",
 "You earn the margin above the print cost.","No stock needed, but margins are thin and designs get copied.",
 "₹2k–20k / month",0,8,"Crowded",["printrove","spring","redbubble"],
 ["Pick a niche with strong identity (a profession, a city, a hobby).","Design 20 products.","Promote them on Instagram and in niche communities."], {skills:["hard","none"]});
N("reselling","Reselling & thrift flipping","ecom","selling","Buy items cheap (sales, thrift, wholesale) and sell them for more online.",
 "Profit on each item you resell.","Real and simple. Profit depends on spotting underpriced items.",
 "₹5k–30k / month",1,2,"Steady",["olx","fbmkt","instagram"],
 ["Pick one category you know (sneakers, books, electronics).","Buy 5 underpriced items and list them with good photos.","Track profit after fees and delivery costs."]);
N("socialshop","Instagram & WhatsApp shop","ecom","selling","Sell homemade or sourced products directly through Instagram and WhatsApp Business.",
 "Direct sales, paid by UPI.","Very common in India. Trust, fast replies and good photos make sales.",
 "₹5k–40k / month",1,3,"Growing",["instagram","whatsappbiz"],
 ["Pick 5–10 products you can source reliably.","Set up WhatsApp Business with a catalogue.","Post daily and ask every buyer for a review."]);
N("marketplace","Selling on Amazon or Flipkart","ecom","selling","List your own or private-label products on big marketplaces.",
 "Product sales; the marketplace brings the buyers.","Needs stock, GST registration and good margins after fees and returns.",
 "Varies",2,8,"Steady",["amazonin","flipkart"],
 ["Calculate margins after fees, shipping and returns.","Register for GST and a seller account.","Start with a few products and strong listings."], {flags:"Factor in returns. They can wipe out the profit on cheap products."});
N("handmade","Handmade crafts & art","ecom","design","Sell crafts, jewellery, candles or art online and at local fairs.",
 "Product sales and custom orders.","Pricing for your time is the hard part. Custom orders pay best.",
 "₹3k–30k / month",1,4,"Steady",["etsy","instagram"],
 ["Make a small range of 5 products.","Photograph them well in daylight.","Sell first to friends and local pop-up markets for feedback."], {skills:["none","hard"]});

/* ---- Teaching & coaching ---- */
N("fitness","Online fitness & yoga coaching","teach","teaching","Coach people on fitness, yoga or nutrition through online sessions and plans.",
 "Monthly coaching fees or group batch fees.","Needs a certification and trust. Client results and testimonials sell.",
 "₹10k–60k / month",1,4,"Growing",["instagram","topmate"],
 ["Get certified if you aren't already.","Coach 3 people free for a month and record results.","Launch a paid batch and share results on Instagram."], {camera:true, live:true});
N("lessons","Music, art & hobby lessons","teach","teaching","Teach guitar, singing, drawing or other hobbies online or at home.",
 "Per class or monthly fees.","Steady demand from parents. Group classes earn more per hour.",
 "₹300–1,500 / hour",0,3,"Steady",["urbanpro","superprof"],
 ["Plan a 4-week beginner course.","Offer trial classes in local parent groups.","Move regular students to monthly fees."], {live:true});
N("consulting","Expert calls & consulting","teach","teaching","Get paid for advice from your work experience, in 1:1 calls.",
 "Fees for paid calls, often booked through Topmate.","Works if you have real experience. Your network is your first market.",
 "₹500–5,000 per call",0,3,"Growing",["topmate",li("mentor")],
 ["Pick one problem you solve well (interviews, career switch, tax for freelancers).","Set up a Topmate page.","Post useful tips on LinkedIn that link to it."], {live:true, skills:["domain"]});

/* ---- Local & offline gigs ---- */
N("photo","Event & product photography","local","design","Photograph events, weddings or products for online sellers.",
 "Per event or per product shoot.","Weddings pay very well in India but need gear and assistants. Product photos for online sellers are easier to start with.",
 "₹5k–50k per event",2,4,"Steady",["instagram","gmaps"],
 ["Shoot 20 practice product photos at home.","Assist an established photographer at events.","Build an Instagram portfolio and pitch local sellers."], {skills:["hard","none"]});
N("delivery","Delivery partner (food & groceries)","local","none","Deliver food and groceries through apps like Swiggy, Zomato and Blinkit.",
 "Per-order pay plus incentives.","Quick to start and pays weekly, but needs a two-wheeler. Earnings depend on hours and incentives.",
 "₹10k–30k / month part-time",2,1,"Steady",["swiggy","zomato"],
 ["Check you have a licence, a two-wheeler and a smartphone.","Sign up through the app's partner page.","Work peak hours (lunch, dinner, weekends) for the best pay."],
 {hours:12, fitFor:["student","unemployed"], goals:["quick"]});
N("homefood","Home baking & tiffin service","local","none","Sell cakes, snacks or daily tiffins to neighbours and offices.",
 "Paid per order or a monthly tiffin subscription.","Real and popular in India. Needs FSSAI registration and steady quality.",
 "₹5k–40k / month",1,2,"Steady",["instagram","whatsappbiz"],
 ["Get a basic FSSAI registration.","Start with friends and housing-society groups.","Ask happy customers to post reviews."], {fitFor:["homemaker","student","unemployed","employed"]});
N("pet","Pet sitting & dog walking","local","none","Walk dogs and look after pets while owners are away.",
 "Per visit, per walk or per day.","Growing in big cities. Trust and reviews are everything.",
 "₹5k–20k / month",0,2,"Growing",["instagram",li("pet sitter")],
 ["Help friends with pets first to build reviews.","Post in society and neighbourhood groups.","Offer monthly walking packages."]);
N("makeup","Makeup & mehendi artist","local","design","Do makeup or mehendi for weddings, festivals and events.",
 "Per event; wedding season pays the most.","Wedding season pays very well. An Instagram portfolio drives bookings.",
 "₹3k–30k per event",2,4,"Steady",["instagram"],
 ["Practise on friends and family and photograph every look.","Build an Instagram portfolio.","Offer festival packages to local groups."], {skills:["hard","none"]});
N("homeservices","Home services through apps","local","none","Cleaning, repairs, beauty and appliance services booked through apps like Urban Company.",
 "Per job, with the platform taking a commission.","Steady work, but the platform takes a cut and requires training.",
 "₹15k–40k / month",1,3,"Steady",["urbancompany"],
 ["Pick a service you're trained in or can learn.","Apply as a partner and finish their training.","Keep ratings high to get more bookings."], {hours:12});
N("rent","Renting out things you own","local","none","Rent out a camera, a spare room, a car or a parking spot.",
 "Rental fees by the day or month.","A good use of what you already own. Check insurance and local rules first.",
 "Varies",0,3,"Steady",["airbnb","olx"],
 ["List what you own that sits unused.","Check rules (society, insurance, licences).","Start with people you can verify."], {skills:["none","soft","hard","domain"], goals:["steady","quick"]});

/* ---- Micro-tasks & testing ---- */
N("usertest","Website & app user testing","micro","none","Record yourself using a website or app while speaking your thoughts aloud.",
 "Paid per test.","Legit, but tests are limited. Pocket money, not an income.",
 "₹500–2,000 per test",0,2,"Steady",["usertesting","userlytics"],
 ["Sign up and complete the practice test.","Keep your profile details complete to get more tests.","Check the dashboard daily, since tests go fast."]);
N("research","Online research studies","micro","none","Take part in paid academic studies and surveys.",
 "Paid per study.","Legit and fair-paying on Prolific, but studies are limited in some countries.",
 "Small, per study",0,2,"Steady",["prolific"],
 ["Sign up and fill in your profile honestly.","Take studies as they appear.","Never pay to join any survey site."]);
N("surveys","Paid survey apps","micro","none","Answer surveys for points that you cash out as vouchers.",
 "Points per survey, exchanged for vouchers or small payouts.","Very low pay per hour. Fine for spare minutes, never a real income.",
 "Very low",0,2,"Crowded",[["Search YouTube for reviews before joining","https://www.youtube.com/results?search_query=paid+survey+apps+india+review"]],
 ["Check reviews before signing up for any app.","Never pay a joining fee.","Track how much you earn per hour honestly."], {flags:"Many \"survey jobs\" on WhatsApp are scams. Real survey sites never charge you."});

/* ---- Agentic automation (AI agents that act, not just answer) ---- */
Object.assign(P, {
  n8nflows:["n8n workflow library","https://n8n.io/workflows/"], vapi:["Vapi","https://vapi.ai"], retell:["Retell AI","https://www.retellai.com"],
  interakt:["Interakt (India)","https://www.interakt.shop"], aisensy:["AiSensy (India)","https://aisensy.com"], wati:["Wati","https://www.wati.io"]
});
Object.assign(R, {
  agentsguide:["Anthropic: Building effective agents","https://www.anthropic.com/engineering/building-effective-agents"],
  n8nai:["n8n docs: AI agents","https://docs.n8n.io/advanced-ai/"],
  claudecode:["Claude Code docs","https://docs.claude.com/en/docs/claude-code/overview"]
});
const AG = {agentic:true, detailed:true};

N("agents","AI agent building for businesses","ai","ai","Build AI agents that handle a whole task on their own: answering customer queries, qualifying leads, processing invoices, updating the CRM.",
 "A setup fee per agent, plus a monthly retainer to monitor, fix and improve it.",
 "Real and growing fast, but heavily hyped. Clients pay for agents that work reliably, so start with narrow tasks and keep a human checking the output.",
 "₹30k–1.5L per agent + monthly retainer",1,6,"Growing",["upwork","contra",li("AI agent developer"),li("need an AI agent"),xs("hiring AI automation"),"n8nflows"],[],
 Object.assign({}, AG, {skills:["hard"], hours:10, selling:true,
  tools:["n8n","Make","Claude or OpenAI API","Relevance AI","Airtable or Google Sheets"],
  learn:["agentsguide","n8nai",yt("n8n AI agent tutorial"),yt("build AI agent no code")],
  steps:[["Weeks 1–3: learn","Learn how an agent works: a model, tools it can call, and memory. Build in n8n or Make with the Claude or OpenAI API."],
   ["Weeks 3–5: build 3 demos","Build an email-sorting agent, a lead qualifier that updates a sheet, and a support bot that answers from a FAQ document. Record a 2-minute video of each."],
   ["Weeks 5–8: pick a niche","Choose one industry (clinics, real estate, coaching, e-commerce) and one painful task. Message 10 owners a day with a demo built for their business."],
   ["Months 3–4: deliver well","Start with a paid pilot. Have a human approve the agent's actions at first, log every run, and report hours saved each week."],
   ["Month 5+: retainers","Charge monthly for monitoring and improvements. Package your best agent as a fixed-price offer."]],
  flags:"Never give an agent access to payments, deletions or customer messages without a human approval step. Follow India's data protection law (DPDP Act) when handling customer data."}));

N("voiceagents","AI voice agents & calling bots","ai","ai","Set up AI voice agents that answer calls, book appointments and follow up with leads in English, Hindi and other languages.",
 "A setup fee plus a monthly fee, with call-minute costs passed on to the client.",
 "New and growing quickly for clinics, real estate and service businesses. Test call quality and accents carefully before going live.",
 "₹25k–1L per setup + monthly",1,6,"Growing",["upwork","contra",li("AI voice agent"),"vapi","retell"],[],
 Object.assign({}, AG, {skills:["hard"], hours:10, selling:true,
  tools:["Vapi or Retell AI","Claude or OpenAI API","Google Calendar","A phone number provider (Twilio or Exotel)"],
  learn:[yt("Vapi voice agent tutorial"),yt("Retell AI tutorial"),"agentsguide"],
  steps:[["Weeks 1–2","Build a voice agent on Vapi or Retell that answers questions for a made-up clinic and books a slot in Google Calendar."],
   ["Weeks 3–4","Test it in Hindi and English with friends. Fix the places where it mishears or talks over people."],
   ["Weeks 4–6","Record demo calls. Pitch clinics, real estate agents and coaching institutes that miss calls."],
   ["Months 2–3","Run a 2-week pilot on a client's missed calls only, and review recordings daily."],
   ["Month 4+","Move to monthly plans that cover call minutes plus your fee."]],
  flags:"Tell callers they're speaking to an AI, and follow TRAI rules on promotional calls. Don't use voice agents for cold sales calls."}));

N("whatsappbots","WhatsApp AI chatbots for Indian businesses","ai","ai","Set up WhatsApp bots that answer customer questions, take orders and send updates for shops, clinics and coaching centres.",
 "A setup fee plus monthly management. The business pays the WhatsApp provider separately.",
 "Huge demand in India because customers already message businesses on WhatsApp. Use the official WhatsApp Business API through an approved provider, or numbers get banned.",
 "₹10k–50k per setup + monthly",0,4,"Growing",["interakt","aisensy","wati",li("WhatsApp chatbot"),"gmaps"],[],
 Object.assign({}, AG, {skills:["hard","soft"], selling:true,
  tools:["WhatsApp Business API","Interakt, AiSensy or Wati","Claude or OpenAI API","Google Sheets"],
  learn:[yt("WhatsApp chatbot with AI tutorial"),yt("WhatsApp Business API explained")],
  steps:[["Week 1","Learn how the WhatsApp Business API works and try a provider's free trial (Interakt, AiSensy or Wati)."],
   ["Weeks 2–3","Build a bot for a demo shop: FAQs, catalogue, order taking, and hand-off to a human."],
   ["Weeks 3–5","Visit or message 10 local businesses a day and show the bot working on your phone."],
   ["Months 2–3","Set up 2–3 clients and track replies, orders and hours saved."],
   ["Month 4+","Offer monthly plans for updates, broadcasts and AI answers."]],
  flags:"Never send bulk messages to people who haven't opted in. It gets the business's number banned."}));

N("aibuild","Building apps with AI coding agents","ai","tech","Use AI coding agents like Claude Code and Cursor to build websites, internal tools and MVPs for clients much faster.",
 "Fixed-price projects for MVPs and tools, delivered in days instead of weeks.",
 "One person can now deliver what used to need a small team. Clients still need someone who can test, debug and ship, so learn how code works.",
 "₹25k–2L per project",1,6,"Growing",["upwork","contra","wellfound",li("looking for MVP developer"),xs("need someone to build an MVP")],[],
 Object.assign({}, AG, {skills:["hard","none"], hours:10, goals:["steady","business","upskill"],
  tools:["Claude Code","Cursor","GitHub","Vercel or Netlify","Supabase"],
  learn:["claudecode",yt("Claude Code tutorial"),yt("Cursor AI app tutorial beginners")],
  steps:[["Weeks 1–3","Learn the basics: HTML, how a database works, and how to deploy. Build 3 small apps with an AI coding agent."],
   ["Weeks 3–5","Build one useful tool for a real person (a booking page, an inventory tracker) and get feedback."],
   ["Weeks 5–8","Offer fixed-price MVPs to founders and small businesses on Contra, Wellfound and LinkedIn."],
   ["Months 3–4","Write tests, review every change the agent makes, and keep client code in the client's own GitHub account."],
   ["Month 5+","Add monthly maintenance, and turn repeat projects into reusable starters."]],
  flags:"Review what the AI writes before you ship it. Never paste client passwords or API keys into prompts."}));

N("agenttemplates","Selling automation & agent templates","ai","ai","Package your n8n or Make workflows and agent setups as ready-to-use templates.",
 "One-time template sales, or a template plus a paid setup call.",
 "Free templates are common, so sell ones that solve one specific job well, with a setup video.",
 "₹2k–25k / month",0,8,"Steady",["n8nflows","gumroad","topmate"],
 ["Pick the workflow your clients ask for most often.","Clean it up, remove private data, and record a setup video.","Sell it on Gumroad and offer a paid setup call on Topmate."],
 {agentic:true, skills:["hard"], goals:["steady","business"], fitFor:["employed","freelancer","student"]});

N("h-agents","Automation freelancer → agent templates → AI tips creator","hybrid","ai","Build agents for clients first, sell your best workflows as templates, then share what you learn to bring in more clients.",
 "Agent setup fees first, then template sales, with content bringing leads to both.",
 "This is how most successful freelancers build income. Expect 6–12 months.",
 "₹30k–1L / month by month 6",1,6,"Growing",["upwork","contra","n8nflows","gumroad",li("need an AI agent")],[],
 Object.assign({}, AG, {skills:["hard"], hours:10, tools:["n8n","Claude or OpenAI API","Gumroad","LinkedIn"], learn:["agentsguide","n8nai"],
  steps:[["Months 1–3: service","Build 3 demo agents and land 2 paying automation clients."],
   ["Months 4–6: product","Turn your most-requested workflow into a template with a setup video."],
   ["Ongoing: content","Post short videos of agents doing real work on LinkedIn and YouTube. Every post links to your service and your templates."]]}));

H.find(h => h.id==="ai").agentic = true;

/* Hustles that still work with only 1–2 hours a week (minimum hours = 2) */
["usertest","research","surveys","annotate","consulting","tutor","rent","reselling","stock","linkedin","resume","lessons"]
  .forEach(id => { const h = H.find(x => x.id===id); if (h) h.hours = 2; });
/* ---- Coverage pass: more hustles common in India and on global platforms open to Indians ---- */
Object.assign(P, {
  meesho:["Meesho supplier","https://supplier.meesho.com"], canvacreators:["Canva Creators","https://www.canva.com/creators/"],
  envato:["Envato author","https://author.envato.com"], chromestore:["Chrome Web Store","https://chromewebstore.google.com"], producthunt:["Product Hunt","https://www.producthunt.com"],
  sketchfab:["Sketchfab","https://sketchfab.com"], moj:["Moj","https://mojapp.in"], sharechat:["ShareChat","https://sharechat.com"],
  pocketfm:["Pocket FM","https://pocketfm.com"], pratilipi:["Pratilipi","https://www.pratilipi.com"], kukufm:["Kuku FM","https://kukufm.com"],
  rapido:["Rapido captain","https://www.rapido.bike"], uber:["Uber driver","https://www.uber.com/in/en/drive/"], ola:["Ola driver","https://www.olacabs.com"],
  amfi:["AMFI (mutual fund distributors)","https://www.amfiindia.com"], nism:["NISM certifications","https://www.nism.ac.in"], pbpartners:["PB Partners (insurance POSP)","https://www.pbpartners.com"],
  lawrato:["LawRato (for lawyers)","https://lawrato.com"], gstportal:["GST portal","https://www.gst.gov.in"], appen:["Appen","https://www.appen.com"]
});
H.find(h => h.id==="marketplace").where.push("meesho");
H.find(h => h.id==="templates").where.push("canvacreators");

/* Freelance services */
N("uiux","UI/UX design for apps & websites","services","design","Design app and website screens, user flows and clickable prototypes in Figma.",
 "Per project or hourly; long-term work with startups.","Well paid globally and in demand from startups. Case studies that show your thinking matter more than pretty screens.",
 "₹25k–1.5L per project",0,8,"Growing",["dribbble","behance","contra","upwork","wellfound"],
 ["Learn Figma basics and one UX course.","Redesign 2 real apps as case studies: the problem, your process, the result.","Pitch early-stage startups on Wellfound and LinkedIn."], {skills:["hard","none"], hours:10, tools:["Figma","FigJam"]});
N("motion","Motion graphics & animation","services","video","Animate logos, explainer videos, ads and social posts.",
 "Per video or per second of finished animation.","Pays more than plain video editing. Explainer videos for SaaS and edtech are a steady market.",
 "₹10k–80k per project",0,8,"Steady",["upwork","fiverr","behance"],
 ["Learn After Effects or the free Blender/Jitter basics.","Animate 5 short samples (logo reveal, explainer scene, product ad).","Pitch SaaS and edtech brands with a 15-second sample for them."], {skills:["hard","none"], hours:10, tools:["After Effects","Jitter","Blender"]});
N("threed","3D modelling & rendering","services","design","Make 3D product renders, architectural visualisation and game assets.",
 "Per model or per render; asset sales on marketplaces.","Product renders for e-commerce and interior visualisation pay well. Learning takes a few months.",
 "₹10k–1L per project",0,13,"Steady",["fiverr","upwork","sketchfab"],
 ["Learn Blender with a free beginner series.","Build 5 portfolio renders (a product, a room, an object).","Pitch furniture and D2C brands that need product images."], {skills:["hard"], hours:10, tools:["Blender"]});
N("techwriting","Technical writing & documentation","services","writing","Write software documentation, API guides, help-centre articles and tutorials.",
 "Per article, per project or a monthly contract.","Pays much better than general writing. Some coding or product knowledge is the entry ticket.",
 "₹20k–80k / month",0,6,"Steady",["upwork","contra",li("technical writer contract")],
 ["Learn Markdown and how API docs are structured.","Write 3 samples documenting real open-source tools.","Apply to SaaS companies and developer-tool startups."], {skills:["hard","domain"]});
N("legal","Legal drafting & research","services","business","Draft contracts, notices and agreements, or do legal research for firms and startups. For law graduates and advocates.",
 "Per document or a monthly retainer.","Steady demand from startups and small businesses. Advocates must follow Bar Council rules on advertising.",
 "₹2k–25k per document",0,4,"Steady",["lawrato","upwork",li("freelance legal drafting")],
 ["Make templates for the 10 documents startups need most.","Offer drafting to founders in your network.","Join legal marketplaces and partner with CA firms."], {skills:["domain"], fitFor:["employed","freelancer","homemaker","unemployed"]});
N("medwriting","Medical writing & scientific editing","services","writing","Write and edit medical content, research papers and healthcare marketing for clinics, pharma and publishers.",
 "Per word, per article or a monthly retainer.","Well paid and steady for doctors, pharmacists and life-science graduates. Accuracy matters more than speed.",
 "₹20k–1L / month",0,6,"Steady",["upwork",li("medical writer freelance")],
 ["Pick an area (patient education, regulatory, research editing).","Write 3 samples with proper references.","Pitch clinics, health startups and editing agencies."], {skills:["domain"]});
N("taxfiling","Tax filing help (ITR & GST returns)","services","business","Help salaried people and small businesses file income tax returns and monthly GST returns.",
 "Per filing, plus monthly fees for GST compliance.","Strong seasonal demand (June–July for ITR). Register as a GST practitioner where needed, and refer complex cases to a CA.",
 "₹500–5,000 per filing",0,4,"Steady",["gstportal",li("GST filing"),"gmaps"],
 ["Learn ITR and GST return filing on the official portals.","File for family and friends first.","Offer packages to shops and freelancers in your area."], {skills:["domain","hard"], fitFor:["employed","homemaker","freelancer","unemployed","student"]});
N("finmodel","Financial models & pitch decks for startups","services","business","Build financial models, pitch decks and investor reports for founders.",
 "Per project.","Well paid for finance and MBA backgrounds. Founders need it most before fundraising.",
 "₹20k–1.5L per project",0,6,"Steady",["upwork","contra",li("financial model for startup")],
 ["Build one sample model and one sample deck.","Share a free template on LinkedIn to show your skill.","Pitch founders in startup communities."], {skills:["domain","hard"]});
N("recruiting","Freelance recruiting & sourcing","services","business","Find and screen candidates for companies and get paid per hire.",
 "A fee per successful hire (often 8.33%–15% of annual salary) or a monthly retainer.","Pays well per hire but income is lumpy. HR experience and a good LinkedIn network help a lot.",
 "₹20k–1L per hire",0,6,"Steady",["linkedinjobs","naukri",li("freelance recruiter")],
 ["Pick one type of role you understand (tech, sales, nursing).","Agree a fee in writing with 2 small companies.","Source on LinkedIn and Naukri and send only strong profiles."], {skills:["domain","soft"], selling:true});
N("support","Remote customer support","services","business","Answer customer emails and chats for global startups and e-commerce brands.",
 "Hourly or monthly pay, often for fixed shifts.","Real and open to Indians, often in US or UK time zones. Clear written English is the key skill.",
 "₹15k–40k / month part-time",0,2,"Steady",["wwr","remoteok","linkedinjobs","upwork"],
 ["Practise with help-desk tools (Zendesk, Freshdesk free trials).","Write a short CV focused on communication and reliability.","Apply to part-time remote support roles daily."], {skills:["soft","none"], hours:10, fitFor:["student","unemployed","homemaker"]});
N("audioedit","Podcast & audio editing","services","video","Clean up, edit and master podcasts and audio courses.",
 "Per episode or a monthly package.","Steady demand from podcasters worldwide. Good results come from clean audio more than fancy effects.",
 "₹1k–8k per episode",0,3,"Steady",["fiverr","upwork",li("podcast editor")],
 ["Learn Audacity or Descript.","Edit 3 sample episodes from free podcast raw files.","Pitch small podcasts with a before/after clip."], {skills:["none","hard"]});
N("photoedit","Photo editing & retouching","services","design","Retouch portraits, remove backgrounds and edit product photos for online sellers.",
 "Per photo or per batch.","Lots of volume work from e-commerce. AI tools handle easy jobs, so skilled retouching pays more.",
 "₹5k–30k / month",0,2,"Crowded",["fiverr","upwork","instagram"],
 ["Learn Photoshop or Photopea basics.","Make 10 before/after samples.","Offer batch editing to online sellers."], {skills:["none","hard"]});
N("cad","CAD drafting & interior plans","services","design","Draw 2D plans, elevations and 3D interior layouts for architects, builders and homeowners.",
 "Per drawing or per project.","Steady work from small architecture and interior firms. Civil and architecture graduates have an edge.",
 "₹5k–50k per project",0,4,"Steady",["upwork","fiverr","gmaps"],
 ["Get comfortable with AutoCAD or SketchUp.","Make 3 sample plans for homes or shops.","Contact local architects and interior designers who outsource drafting."], {skills:["hard","domain"]});
N("adsmgmt","Paid ads management (Meta & Google)","services","marketing","Run Facebook, Instagram and Google ads that bring sales or leads for businesses.",
 "A monthly fee, sometimes a percentage of ad spend.","Clients judge you on results. Start with small local budgets and track every rupee.",
 "₹15k–80k per client / month",0,6,"Growing",["upwork",li("performance marketer"),"gmaps"],
 ["Take Meta Blueprint and Google Skillshop basics.","Run a ₹1,000 test campaign for a friend's business.","Offer local businesses a 1-month trial with a clear goal."], {skills:["soft","hard"], selling:true, learn:["blueprint",yt("Google Ads for beginners")]});
N("remotecontract","Part-time remote contracts with global startups","services","tech","Take part-time contract roles (developer, designer, marketer, analyst) with startups abroad.",
 "Monthly contract pay, usually in dollars.","Open to Indians and pays well, but competition is global. A strong LinkedIn profile and portfolio are essential.",
 "₹40k–2L / month part-time",0,8,"Growing",["wellfound","wwr","remoteok","linkedinjobs","contra"],
 ["Polish your LinkedIn and portfolio around one role.","Set job alerts for \"remote\" and \"contract\".","Apply to 5 roles a day with a short, specific note."], {skills:["hard","domain"], hours:12, fitFor:["employed","freelancer","unemployed"],
  flags:"Check your employment contract before taking a second job, and get every contract in writing."});
N("fractional","Fractional roles for startups","services","business","Work a few days a month as a part-time CFO, CMO, CTO or HR head for small companies.",
 "A monthly retainer for a set number of days.","For people with 8+ years of experience. A few clients can pay as much as a full-time job.",
 "₹50k–3L per client / month",0,8,"Growing",[li("fractional CFO"),li("fractional CMO"),"contra","wellfound"],
 ["Define exactly what you'd do in 4 days a month.","Tell your network you're available.","Start with one company you already know."], {skills:["domain"], fitFor:["employed","freelancer"], goals:["business","steady"],
  flags:"Check your employment contract for moonlighting and conflict-of-interest clauses."});

/* Products */
N("microsaas","Micro-SaaS & browser extensions","products","tech","Build a small paid web app or Chrome extension that solves one problem well.",
 "Monthly subscriptions or one-time purchases.","Most small products never sell. Build for a problem you've seen people pay to solve, and launch fast.",
 "Varies",0,26,"Growing",["chromestore","producthunt","lemon","gumroad"],
 ["List problems people complain about in your field.","Build the smallest version in 2–4 weeks, with AI coding help if needed.","Launch on Product Hunt and in niche communities."], {skills:["hard"], hours:10, goals:["business"]});
N("themes","Themes, plugins & code snippets","products","tech","Sell WordPress or Shopify themes, plugins, UI kits and code snippets.",
 "One-time sales on marketplaces.","Marketplaces are crowded, but a niche theme with good support still sells for years.",
 "Varies",0,13,"Crowded",["envato","gumroad"],
 ["Study best-sellers on Envato in one niche.","Build one polished theme or plugin with documentation.","Answer support questions quickly to earn good reviews."], {skills:["hard"], hours:10});

/* Content */
N("regional","Regional-language creator","content","marketing","Make videos in Hindi, Marathi, Tamil, Bengali or another Indian language on YouTube, Moj or ShareChat.",
 "Ads, brand deals and platform creator programmes.","Less competition than English content, and brands want regional reach. Growth still takes months.",
 "Varies",0,26,"Growing",["youtube","moj","sharechat","instagram"],
 ["Pick one topic people in your language search for.","Post short videos 4–5 times a week.","Pitch local brands once you have steady views."], {skills:["none","soft","domain"], goals:["business","steady"]});
N("audioseries","Writing audio series & web novels","content","writing","Write long serial stories for Pocket FM, Pratilipi or Kuku FM, in English or Indian languages.",
 "Platform payouts based on listens or reads, sometimes a fixed fee per episode.","Real and popular in India. It needs a lot of writing: daily episodes are normal.",
 "Varies with readers",0,8,"Growing",["pocketfm","pratilipi","kukufm"],
 ["Read the top series in your genre and note their hooks.","Write the first 20 episodes before you publish.","Publish daily and read reader comments."], {skills:["soft","none"], hours:10});

/* Teaching */
N("englishteach","Teaching English to international students","teach","teaching","Teach English conversation to learners abroad over video calls.",
 "Per lesson, through tutoring platforms.","Open to Indian tutors on several platforms, but pay is lower than for native speakers. Strong spoken English and a teaching certificate help.",
 "₹400–1,500 / hour",0,3,"Steady",["preply","italki"],
 ["Get a TEFL certificate if you can.","Record a clear, friendly intro video.","Price low at first to collect reviews, then raise rates."], {skills:["soft"], live:true});
N("edcontent","Educational content & question writing","teach","teaching","Write questions, solutions and study material for edtech companies and publishers.",
 "Per question, per chapter or per project.","Steady work for subject experts, especially in maths, science and competitive exams.",
 "₹10k–40k / month",0,3,"Steady",["internshala","chegg",li("subject matter expert freelance")],
 ["Pick your strongest subject and level.","Write 20 sample questions with clear solutions.","Apply to edtech and publisher freelance roles."], {skills:["domain","hard"], fitFor:ALL});

/* Local */
N("ridehail","Bike taxi & ride-hailing driver","local","none","Drive for Rapido, Uber or Ola in your free hours.",
 "Per ride, plus incentives.","Pays quickly and needs no skills, but earnings depend on fuel, hours and incentives. Check your vehicle's insurance covers commercial use.",
 "₹10k–30k / month part-time",2,1,"Steady",["rapido","uber","ola"],
 ["Check you have a licence, documents and a vehicle.","Sign up as a captain or driver.","Drive peak hours to get the best fares."], {hours:12, fitFor:["student","unemployed","employed"], goals:["quick"]});
N("tailoring","Tailoring & alterations","local","none","Stitch and alter clothes for neighbours and boutiques from home.",
 "Per piece; festival and wedding seasons pay most.","Reliable local demand. Instagram helps you reach beyond your neighbourhood.",
 "₹5k–30k / month",1,2,"Steady",["instagram","whatsappbiz","gmaps"],
 ["Start with alterations for friends and family.","Post finished pieces on Instagram and WhatsApp.","Partner with a local boutique for overflow work."], {skills:["hard","none"], fitFor:["homemaker","unemployed","student"]});
N("finagent","Insurance & mutual fund distribution","local","selling","Sell insurance as a licensed POSP agent, or mutual funds as an AMFI-registered distributor, and earn commissions.",
 "Commission on each policy or investment, often with trail income.","Real and common in India, but you need the licence or certification first. Never push products people don't need.",
 "Commission-based",0,6,"Steady",["pbpartners","amfi","nism"],
 ["Pass the required exam (POSP training for insurance, NISM Series V-A for mutual funds).","Register with an insurer, broker or AMFI.","Start with people who already trust you, and explain products honestly."], {skills:["soft","domain"], selling:true,
  flags:"Selling without the right licence or registration is illegal. This is distribution, not advice: never promise returns."});
N("tourguide","Local tour guide & experiences","local","teaching","Host food walks, heritage walks or workshops for tourists in your city.",
 "Per guest or per group.","Works well in tourist cities. Reviews on Airbnb and Instagram bring most bookings.",
 "₹500–3,000 per guest",0,4,"Steady",["airbnb","instagram"],
 ["Plan a 2–3 hour walk around what your city is known for.","Run it free for friends and collect photos and reviews.","List it on Airbnb and promote it on Instagram."], {skills:["soft","domain"], live:true});

/* Micro-tasks */
N("rater","Search & ads quality rater","micro","none","Rate search results and ads for relevance from home, for companies that improve search engines.",
 "Hourly pay through rating companies.","Real, but openings depend on language and country, and the qualification exam is strict. Usually needs 10+ hours a week.",
 "Hourly, varies by project",0,4,"Steady",["appen",yt("search engine evaluator job")],
 ["Look for rater projects for your language and country.","Study the guidelines carefully before the exam.","Keep a regular weekly schedule once you're in."], {skills:["none","soft"], hours:10});

/* Availability notes for platforms that limit who can join from India */
H.find(h => h.id==="research").reality = "Prolific only accepts participants from certain countries, mostly OECD members. Check whether India is eligible before you sign up.";
H.find(h => h.id==="annotate").reality += " Some platforms only hire in certain countries, so check each one accepts applicants from India.";
H.find(h => h.id==="annotate").where = ["outlier","mercor","turing","dataannotation"];

/* ---- Generative AI: hustles built on AI that creates text, images, video, voice, music and code ---- */
Object.assign(R, {
  googlegenai:["Google Cloud Skills Boost: Intro to Generative AI (free)","https://www.cloudskillsboost.google"],
  dlai:["DeepLearning.AI short courses (free)","https://www.deeplearning.ai/short-courses/"],
  anthropiccourses:["Anthropic courses on GitHub (free)","https://github.com/anthropics/courses"]
});
const GA = {genai:true, detailed:true};

N("aivideo","AI video ads & creatives","ai","video","Make short ads, product videos and social clips with AI video tools like Runway, Kling and Google Veo, then edit them into finished ads.",
 "Per video, or monthly packs of ad variations for brands.",
 "Brands want many ad variations fast, so demand is growing. Raw AI clips look fake; editing, sound and real product shots are what make them sell.",
 "₹5k–40k per video",1,4,"Growing",["fiverr","upwork","instagram",li("AI video creator")],[],
 Object.assign({}, GA, {skills:["none","hard"], selling:true,
  tools:["Runway","Kling","Google Veo","CapCut","ElevenLabs"],
  learn:[yt("Runway AI video tutorial"),yt("AI video ads tutorial"),"googlegenai"],
  steps:[["Weeks 1–2","Learn one AI video tool and CapCut. Recreate 3 ads you like."],
   ["Weeks 2–4","Make 5 sample ads for real D2C products (unpaid spec work for your portfolio)."],
   ["Weeks 4–6","Message 10 D2C brands a day with a sample ad made for their product."],
   ["Months 2–3","Sell monthly packs of 8–12 ad variations and ask clients which ones perform."],
   ["Month 4+","Mix AI shots with real product footage and raise your prices."]],
  flags:"Don't use real people's faces, celebrity likeness or copyrighted music. Check each tool's commercial-use terms."}));

N("aiavatar","AI avatar & explainer videos","ai","video","Create training videos, course lessons and explainers with AI presenters (HeyGen, Synthesia) in many languages.",
 "Per video or per minute, or monthly packages for training teams and edtech companies.",
 "Companies use it for training and onboarding in several languages. Good scripts and clear structure matter more than the avatar.",
 "₹5k–30k per video",1,4,"Growing",["upwork","fiverr",li("training video production"),"contra"],[],
 Object.assign({}, GA, {skills:["soft","domain","none"],
  tools:["HeyGen","Synthesia","Claude or ChatGPT for scripts","Canva"],
  learn:[yt("HeyGen tutorial"),yt("Synthesia tutorial"),"googlegenai"],
  steps:[["Week 1","Try HeyGen or Synthesia on a free plan and learn how to write for a presenter."],
   ["Weeks 2–3","Make 3 samples: an employee onboarding video, a course lesson, and a product explainer in Hindi and English."],
   ["Weeks 3–5","Pitch HR teams, coaching institutes and edtech companies with a sample made for them."],
   ["Months 2–3","Offer packages (for example 10 training videos) with scripts included."],
   ["Month 4+","Add translations into more languages and charge per language."]],
  flags:"Only make an avatar of a real person with their written consent, and label AI presenters clearly."}));

N("aiphotoshoot","AI product photoshoots","ai","design","Turn simple phone photos of products into studio-quality and lifestyle images with AI, for online sellers.",
 "Per image or per catalogue.",
 "Huge demand from Indian D2C and marketplace sellers who can't afford studio shoots. The product must look exactly like the real thing, or customers return it.",
 "₹200–1,500 per image",1,2,"Growing",["fiverr","instagram",li("product photos for ecommerce"),"upwork"],[],
 Object.assign({}, GA, {skills:["none","hard"], selling:true,
  tools:["Adobe Firefly","Photoshop generative fill","Midjourney or Flux","Canva"],
  learn:[yt("AI product photography tutorial"),yt("Photoshop generative fill tutorial")],
  steps:[["Week 1","Learn background replacement and generative fill on one tool."],
   ["Week 2","Turn 10 phone photos of products at home into before/after samples."],
   ["Weeks 2–4","Message Instagram and marketplace sellers with an improved image of their own product."],
   ["Months 2–3","Sell catalogue packages (for example 20 products, 3 images each)."],
   ["Month 4+","Add lifestyle scenes and model shots, and work with small agencies."]],
  flags:"Never change how the product actually looks (colour, size, details). Marketplaces penalise misleading images."}));

N("aidubbing","AI dubbing & translation into Indian languages","ai","writing","Translate and dub videos and courses into Hindi, Tamil, Telugu and other languages with AI voices, then check them by hand.",
 "Per minute of finished video.",
 "Creators and edtech companies want regional reach. AI makes the first draft; clients pay for native-speaker checking.",
 "₹500–3,000 per minute",1,3,"Growing",["upwork","fiverr",li("Hindi dubbing"),"contra"],[],
 Object.assign({}, GA, {skills:["soft","domain"],
  tools:["ElevenLabs","HeyGen","Subtitle Edit","Google Docs"],
  learn:[yt("ElevenLabs dubbing tutorial"),"subtitle"],
  steps:[["Week 1","Learn AI dubbing in ElevenLabs or HeyGen in your languages."],
   ["Weeks 2–3","Dub 3 short English videos (with permission) and fix every mistake by hand."],
   ["Weeks 3–5","Pitch YouTubers and edtech companies who only publish in English."],
   ["Months 2–3","Offer per-minute pricing with subtitles included."],
   ["Month 4+","Take on full course libraries and add more languages with partner translators."]],
  flags:"Get the creator's permission before cloning their voice."}));

N("ragbots","Custom AI assistants on company documents","ai","ai","Build AI assistants that answer questions from a company's own documents: policies, manuals, course notes and product catalogues.",
 "A setup fee plus a monthly fee for hosting and updates.",
 "One of the most common gen AI projects for businesses. Clients care most about accurate answers and keeping their data private.",
 "₹20k–1L per assistant + monthly",1,6,"Growing",["upwork","contra",li("AI chatbot for documents"),"wellfound"],[],
 Object.assign({}, GA, {skills:["hard"], hours:10, selling:true,
  tools:["Claude or OpenAI API","n8n or Flowise","Supabase (vector search)","Claude Projects or Custom GPTs"],
  learn:["dlai",yt("RAG chatbot tutorial"),"anthropiccourses"],
  steps:[["Weeks 1–3","Learn how retrieval works: splitting documents, searching them and passing results to the model."],
   ["Weeks 3–4","Build 2 demos: an HR policy assistant and a product FAQ assistant. Test them with tricky questions."],
   ["Weeks 5–8","Pitch schools, clinics, law firms and companies with large manuals or FAQs."],
   ["Months 3–4","Deliver with source links in every answer so users can check them, and measure accuracy weekly."],
   ["Month 5+","Charge monthly for updates as documents change."]],
  flags:"Keep client documents private: check where data is stored, and follow India's DPDP Act."}));

N("llmdev","Gen AI app development (LLM engineer)","ai","tech","Build AI features into apps for startups: chat, summaries, search and document processing, using LLM APIs.",
 "Hourly or per project, often as remote contracts paid in dollars.",
 "One of the best-paid freelance skills right now, and open to Indians on global platforms. It needs solid coding; prompt tricks alone aren't enough.",
 "₹50k–3L per project",0,8,"Growing",["upwork","toptal","contra","wellfound","remoteok"],[],
 Object.assign({}, GA, {skills:["hard"], hours:10, goals:["steady","business","upskill"],
  tools:["Python or TypeScript","Claude or OpenAI API","LangChain or LlamaIndex","Vercel"],
  learn:["anthropiccourses","dlai","googlegenai"],
  steps:[["Weeks 1–3","Finish free courses on LLM APIs, prompting and tool use."],
   ["Weeks 3–6","Build and deploy 2 small AI apps (a document summariser, a support assistant). Put the code on GitHub."],
   ["Weeks 6–8","Apply to AI contract roles and fixed-price gen AI projects daily."],
   ["Months 3–4","Learn evaluation and cost control: measure answer quality and keep API bills low."],
   ["Month 5+","Specialise in one industry (legal, health, e-commerce) to charge more."]],
  flags:"Never put API keys in client-side code or public repositories."}));

N("aimusic","AI music, jingles & sound","ai","video","Make background music, jingles and sound for ads, reels and podcasts with AI music tools.",
 "Per jingle or per pack of tracks.",
 "Copyright rules for AI music are still unsettled, and some platforms limit commercial use. It works best combined with your own mixing and editing.",
 "₹2k–15k per jingle",1,4,"Crowded",["fiverr","upwork",li("jingle for brand")],
 ["Learn Suno or Udio and a free audio editor.","Make 10 short jingles for imaginary local brands.","Pitch local businesses and reel creators."],
 {genai:true, skills:["none","hard"], tools:["Suno","Udio","Audacity"], flags:"Read each tool's licence. Free plans often don't allow commercial use."});

["aicontent","aiart","prompts","aitraining","annotate","aibuild"].forEach(id => { const h = H.find(x => x.id===id); if (h) h.genai = true; });

function hoursText(n){ return n <= 2 ? "1–2 hrs/week" : n <= 5 ? "About 5 hrs/week" : n <= 15 ? "10–15 hrs/week" : "25+ hrs/week"; }
CATS.find(c => c.id==="ai").note = "New work created by AI: agents and automation, AI training, AI content. The fastest-growing group right now.";
