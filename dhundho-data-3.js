/* ================================================================
   INTENT ENGINE — function-based site buckets (no AI, offline)
   detectIntent(q) → returns a category → we render that category's
   sites, DEDUPED BY DOMAIN so same site never repeats.
   ================================================================ */

window.INTENT_CATEGORIES = {

  jobs: {
    // trigger words → if any appears, this bucket wins
    triggers: ['sarkari','sarkar','result','results','naukri','job','jobs','bharti','bharti',
      'admit','card','hall ticket','exam','exams','pariksha','upsc','ssc','rrb','ibps','sbi',
      'bpsc','uppsc','upsssc','govt','government','employment','rojgar','vacancy','vacancies',
      'recruitment','form','apply','online form','cutoff','answer key','syllabus','admission',
      'सरकारी','नौकरी','रिजल्ट','भर्ती','परीक्षा','आवेदन','प्रवेश'],
    sites: [
      {name:'Sarkari Result', url:'https://www.sarkariresult.com.cm'},
      {name:'Sarkari Result', url:'https://www.sarkariresult.com'},
      {name:'FreeJobAlert', url:'https://www.freejobalert.com'},
      {name:'Rojgar Result', url:'https://rojgarresult.com'},
      {name:'Sarkari Alert', url:'https://sarkarialert.net'},
      {name:'Sarkari Naukri', url:'https://www.sarkarinaukri.com'},
      {name:'Sarkari Exam', url:'https://www.sarkariexam.com'},
      {name:'Govt Jobs Portal', url:'https://www.govtjobsportal.com'},
      {name:'Job Notification', url:'https://www.jobnotification.com'},
      {name:'Latest Jobs', url:'https://www.latestjobs.in'},
      {name:'Sarkari Result MP', url:'https://sarkariresultmp.com'},
      {name:'Sarkari Result Future', url:'https://sarkariresultfuture.com'},
      {name:'Sarkari Vibhag', url:'https://sarkarivibhag.com'},
      {name:'Sarkari Rojgar', url:'https://sarkarirojgar.com.co'},
      {name:'Rojgar Samachar', url:'https://www.rojgarsamachar.com'},
      {name:'Employment News', url:'https://employmentnews.gov.in'},
      {name:'Naukri', url:'https://www.naukri.com'},
      {name:'Shine', url:'https://www.shine.com'},
      {name:'Indeed India', url:'https://in.indeed.com'},
      {name:'Freshersworld', url:'https://www.freshersworld.com'},
      {name:'Apna', url:'https://www.apna.co'}
    ]
  },

  movies: {
    triggers: ['movie','movies','film','films','web series','webseries','series','ott','netflix',
      'prime video','hotstar','jio cinema','amazon prime','torrent','watch online','full movie',
      'movie download','hd movie','4k movie','bollywood','hollywood','south movie','tamil movie',
      'telugu movie','सीरियल','फिल्म','मूवी','वेब सीरीज'],
    sites: [
      {name:'Netflix', url:'https://www.netflix.com'},
      {name:'Prime Video', url:'https://www.primevideo.com'},
      {name:'JioHotstar', url:'https://www.hotstar.com'},
      {name:'YouTube Movies', url:'https://www.youtube.com/feed/storefront'},
      {name:'Disney+ Hotstar', url:'https://www.hotstar.com'},
      {name:'Sony LIV', url:'https://www.sonyliv.com'},
      {name:'Zee5', url:'https://www.zee5.com'},
      {name:'MX Player', url:'https://www.mxplayer.in'},
      {name:'JioCinema', url:'https://www.jiocinema.com'},
      {name:'IMDb', url:'https://www.imdb.com'},
      {name:'Rotten Tomatoes', url:'https://www.rottentomatoes.com'},
      {name:'BookMyShow', url:'https://in.bookmyshow.com'}
    ]
  },

  tech: {
    triggers: ['phone','smartphone','mobile','laptop','gadget','gadgets','specs','review','reviews',
      'processor','ram','camera','battery','5g','android','iphone','tablet','tech','technology'],
    sites: [
      {name:'GSMArena', url:'https://www.gsmarena.com'},
      {name:'91mobiles', url:'https://www.91mobiles.com'},
      {name:'Smartprix', url:'https://www.smartprix.com'},
      {name:'Digit', url:'https://www.digit.in'},
      {name:'TechRadar', url:'https://www.techradar.com'},
      {name:'The Verge', url:'https://www.theverge.com'},
      {name:'CNET', url:'https://www.cnet.com'},
      {name:'Notebookcheck', url:'https://www.notebookcheck.net'},
      {name:'Pricebaba', url:'https://www.pricebaba.com'},
      {name:'Beebom', url:'https://www.beebom.com'}
    ]
  },

  news: {
    triggers: ['news','breaking','latest news','headlines','aaj ki khabar','samachar','khabar','x','update'],
    sites: [
      {name:'Aaj Tak', url:'https://www.aajtak.in'},
      {name:'NDTV', url:'https://www.ndtv.com'},
      {name:'Times of India', url:'https://timesofindia.indiatimes.com'},
      {name:'Hindustan Times', url:'https://www.hindustantimes.com'},
      {name:'The Hindu', url:'https://www.thehindu.com'},
      {name:'Indian Express', url:'https://indianexpress.com'},
      {name:'BBC Hindi', url:'https://www.bbc.com/hindi'},
      {name:'News18', url:'https://www.news18.com'},
      {name:'ABP Live', url:'https://www.abplive.com'},
      {name:'Zee News', url:'https://zeenews.india.com'}
    ]
  },

  education: {
    triggers: ['course','courses','study','online course','certification','degree','diploma','college',
      'university','exam prep','ncert','book','books','notes','lecture','tuition','coaching','admission'],
    sites: [
      {name:'NCERT', url:'https://ncert.nic.in'},
      {name:'Khan Academy', url:'https://www.khanacademy.org'},
      {name:'Coursera', url:'https://www.coursera.org'},
      {name:'Udemy', url:'https://www.udemy.com'},
      {name:'NPTEL', url:'https://nptel.ac.in'},
      {name:'SWAYAM', url:'https://swayam.gov.in'},
      {name:'Vedantu', url:'https://www.vedantu.com'},
      {name:'Unacademy', url:'https://unacademy.com'},
      {name:'Byju\'s', url:'https://byjus.com'},
      {name:'Duolingo', url:'https://www.duolingo.com'}
    ]
  },

  sports: {
    triggers: ['cricket','match','score','live score','football','kabaddi','tennis','badminton','ipl',
      'world cup','sports','khel','tournament','points table','ranking'],
    sites: [
      {name:'Cricbuzz', url:'https://www.cricbuzz.com'},
      {name:'ESPNcricinfo', url:'https://www.espncricinfo.com'},
      {name:'ICC', url:'https://www.icc-cricket.com'},
      {name:'BCCI', url:'https://bcci.tv'},
      {name:'Olympics', url:'https://olympics.com'},
      {name:'Sportskeeda', url:'https://www.sportskeeda.com'},
      {name:'Khel Now', url:'https://www.khelnow.com'},
      {name:'Hotstar Sports', url:'https://www.hotstar.com'}
    ]
  },

  finance: {
    triggers: ['share','stock','stocks','market','invest','investment','mutual fund','sip','trading',
      'demat','money','finance','loan','emi','interest rate','bank','gold rate','price'],
    sites: [
      {name:'Moneycontrol', url:'https://www.moneycontrol.com'},
      {name:'Economic Times Markets', url:'https://economictimes.indiatimes.com/markets'},
      {name:'Zerodha Kite', url:'https://kite.zerodha.com'},
      {name:'Groww', url:'https://groww.in'},
      {name:'Upstox', url:'https://www.upstox.com'},
      {name:'TradingView', url:'https://www.tradingview.com'},
      {name:'NSE India', url:'https://www.nseindia.com'},
      {name:'BSE India', url:'https://www.bseindia.com'},
      {name:'RBI', url:'https://www.rbi.org.in'}
    ]
  },

  govt: {
    triggers: ['aadhaar','aadhar','pan','pan card','passport','voter id','driving license','dl',
      'digilocker','income certificate','caste certificate','land record','khatauni','scholarship',
      'yojana','scheme','pm kisan','pmay'],
    sites: [
      {name:'Aadhaar / UIDAI', url:'https://uidai.gov.in'},
      {name:'DigiLocker', url:'https://www.digilocker.gov.in'},
      {name:'Income Tax / PAN', url:'https://www.incometax.gov.in'},
      {name:'Passport Seva', url:'https://www.passportindia.gov.in'},
      {name:'Voter / NVSP', url:'https://www.nvsp.in'},
      {name:'Parivahan / DL', url:'https://parivahan.gov.in'},
      {name:'National Scholarship Portal', url:'https://scholarships.gov.in'},
      {name:'PM Kisan', url:'https://pmkisan.gov.in'},
      {name:'MyGov', url:'https://mygov.in'},
      {name:'India.gov.in', url:'https://www.india.gov.in'}
    ]
  }

};

/* ================================================================
   detectIntent(query) — score every bucket, return best (or null)
   Short triggers match as whole words; long triggers as substring.
   ================================================================ */
function detectIntent(query) {
  if (!query) return null;
  const q = query.toLowerCase().trim();
  const tokens = q.split(/[^a-z0-9\u0900-\u097F]+/).filter(Boolean);
  let best = null, bestScore = 0;

  for (const [cat, def] of Object.entries(window.INTENT_CATEGORIES)) {
    let score = 0;
    for (const trig of def.triggers) {
      const t = trig.toLowerCase();
      if (t.length <= 4) {
        // short trigger → whole-word only (avoids 'hd' inside 'shahid')
        if (tokens.includes(t)) score += 3;
      } else {
        if (q.includes(t)) score += 2;
        else if (tokens.some(tk => tk.includes(t) || t.includes(tk))) score += 1;
      }
    }
    if (score > bestScore) { bestScore = score; best = cat; }
  }
  return bestScore >= 2 ? best : null;   // threshold = confident intent
}

/* ================================================================
   getDomain(url) — collapse www / m / subdomains to one key
   ================================================================ */
function getDomain(url) {
  try {
    let h = new URL(url).hostname.replace(/^www\./, '');
    const parts = h.split('.');
    return parts.length > 2 ? parts.slice(-2).join('.') : h;
  } catch (e) { return url; }
}