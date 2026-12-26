// c:\Users\SuperB Gears\Desktop\Web Build\app.js

(function () {
  "use strict";

  var html = document.documentElement;
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");
  var themeToggle = document.getElementById("themeToggle");
  var langToggle = document.getElementById("langToggle");
  var yearNow = document.getElementById("yearNow");

  var tabBtns = document.querySelectorAll(".tab-btn");
  var tabPanes = document.querySelectorAll(".tab-pane");

  var imageDropzone = document.getElementById("imageDropzone");
  var imageInput = document.getElementById("imageInput");
  var imagePreviewBox = document.getElementById("imagePreviewBox");
  var imagePreview = document.getElementById("imagePreview");
  var imageQuickMeta = document.getElementById("imageQuickMeta");

  var videoDropzone = document.getElementById("videoDropzone");
  var videoInput = document.getElementById("videoInput");
  var videoPreviewBox = document.getElementById("videoPreviewBox");
  var videoPreview = document.getElementById("videoPreview");
  var videoQuickMeta = document.getElementById("videoQuickMeta");

  var mediaUrlInput = document.getElementById("mediaUrlInput");
  var platformChip = document.getElementById("platformChip");
  var sampleBtns = document.querySelectorAll("[data-sample-url]");
  var linkPreviewBox = document.getElementById("linkPreviewBox");
  var linkThumbPreview = document.getElementById("linkThumbPreview");
  var linkQuickMeta = document.getElementById("linkQuickMeta");

  var stylePreset = document.getElementById("stylePreset");
  var promptTarget = document.getElementById("promptTarget");
  var contextNotes = document.getElementById("contextNotes");
  var analyzeBtn = document.getElementById("analyzeBtn");
  var resetBtn = document.getElementById("resetBtn");
  var analyzeStatus = document.getElementById("analyzeStatus");

  var emptyOutput = document.getElementById("emptyOutput");
  var resultsBody = document.getElementById("resultsBody");
  var engineUsedBadge = document.getElementById("engineUsedBadge");
  var metricsGrid = document.getElementById("metricsGrid");
  var paletteWrap = document.getElementById("paletteWrap");
  var paletteSwatches = document.getElementById("paletteSwatches");
  var keyframesWrap = document.getElementById("keyframesWrap");
  var keyframesStrip = document.getElementById("keyframesStrip");
  var analysisSummary = document.getElementById("analysisSummary");

  var imagePromptCard = document.getElementById("imagePromptCard");
  var videoPromptCard = document.getElementById("videoPromptCard");
  var imagePromptOut = document.getElementById("imagePromptOut");
  var negativePromptOut = document.getElementById("negativePromptOut");
  var videoPromptOut = document.getElementById("videoPromptOut");
  var copyAllBtn = document.getElementById("copyAllBtn");
  var exportJsonBtn = document.getElementById("exportJsonBtn");

  var geminiKeyInput = document.getElementById("geminiKeyInput");
  var saveKeyBtn = document.getElementById("saveKeyBtn");
  var clearKeyBtn = document.getElementById("clearKeyBtn");
  var aiKeyStatus = document.getElementById("aiKeyStatus");

  var state = {
    activeTab: "image",
    imageFile: null,
    imageObjectUrl: "",
    videoFile: null,
    videoObjectUrl: "",
    lastReport: null
  };

  var i18n = {
    km: {
      navTool: "ឧបករណ៍វិភាគ",
      navFlow: "ដំណើរការ",
      navAi: "AI Key (ជម្រើស)",
      heroBadge: "100% Free Tool • Cross-Browser • Auto SSL",
      heroTitle: "វិភាគរូបភាព វីដេអូ និង Link យ៉ាងលម្អិត រួចបង្កើត Detail Prompt",
      heroLead:
        "បញ្ចូលរូបភាព វីដេអូ ឬ Link ពី YouTube, TikTok, Facebook, Instagram, X និងគេហទំព័រផ្សេងៗ ដើម្បីវិភាគពន្លឺ ពណ៌ ប្លង់កាមេរ៉ា ចលនា និងបង្កើត Prompt សម្រាប់បង្កើតរូបភាព និងវីដេអូ AI។",
      stepInputTitle: "១. បញ្ចូលប្រភពសម្រាប់វិភាគ",
      modeBadge: "Free Local + Optional Gemini AI",
      tabImage: "រូបភាពផ្ទាល់",
      tabVideo: "វីដេអូផ្ទាល់",
      tabLink: "Link (YT / TT / FB / IG / X)",
      dropImageTitle: "ជ្រើសរើស ឬអូសរូបភាពដាក់ទីនេះ (ឬ Ctrl+V)",
      dropImageHint: "គាំទ្រ JPG, PNG, WebP, GIF, AVIF • ដំណើរការលើគ្រប់ Browser",
      dropVideoTitle: "ជ្រើសរើស ឬអូសវីដេអូដាក់ទីនេះ",
      dropVideoHint: "គាំទ្រ MP4, WebM, MOV • ទាញយក Keyframes ស្វ័យប្រវត្តិក្នុង Browser",
      linkLabel: "បញ្ចូល Link (YouTube, TikTok, Facebook, Instagram, X, Other)",
      sampleLabel: "សាកល្បងលឿន:",
      styleLabel: "រចនាបថ Prompt (Output Style)",
      targetLabel: "គោលដៅបង្កើត",
      optBoth: "ទាំង Image & Video Prompt",
      optImage: "Image Prompt ប៉ុណ្ណោះ",
      optVideo: "Video Prompt ប៉ុណ្ណោះ",
      notesLabel: "ព័ត៌មានបន្ថែម ឬប្រធានបទក្នុងរូប/វីដេអូ (ជម្រើស)",
      btnAnalyze: "ចាប់ផ្តើមវិភាគ និងបង្កើត Detail Prompt",
      btnReset: "សម្អាត",
      stepOutputTitle: "២. លទ្ធផលវិភាគ & Detail Prompts",
      btnCopyAll: "Copy ទាំងអស់",
      emptyMsg: "សូមជ្រើសរើសរូបភាព វីដេអូ ឬបញ្ចូល Link ខាងឆ្វេង រួចចុចប៊ូតុងវិភាគ ដើម្បីមើលរបាយការណ៍លម្អិត និង Prompt។",
      analysisHeading: "ការវិភាគលម្អិត (Detailed Analysis)",
      paletteLabel: "ក្ដារពណ៌សំខាន់ៗ (ចុចដើម្បី Copy Hex):",
      keyframesLabel: "Keyframes ដែលទាញចេញពីវីដេអូ:",
      imgPromptHeading: "Detail Prompt សម្រាប់បង្កើតរូបភាព (Image Prompt)",
      negPromptLabel: "Negative Prompt:",
      vidPromptHeading: "Detail Prompt សម្រាប់បង្កើតវីដេអូ (Video Prompt)",
      flowTitle: "លំដាប់ដំណើរការ (Flow) របស់ Cambo Analyzer",
      flow1Title: "បញ្ចូលប្រភពណាមួយក៏បាន",
      flow1Desc: "Upload រូបភាព/វីដេអូផ្ទាល់ពីម៉ាស៊ីន ឬបិទភ្ជាប់ Link ពី YouTube, TikTok, Facebook, Instagram, X និងគេហទំព័រដទៃ។",
      flow2Title: "វិភាគបច្ចេកទេស និងសិល្បៈ",
      flow2Desc: "ទាញយកទំហំ Aspect Ratio ក្ដារពណ៌ (Color Palette) ពន្លឺ កម្រិត Contrast Keyframes វីដេអូ និង Metadata ពី Link។",
      flow3Title: "បង្កើត Detail Prompt",
      flow3Desc: "បំប្លែងលទ្ធផលវិភាគទៅជា Image Prompt & Video Prompt លម្អិត សម្រាប់ប្រើជាមួយ AI នានា (Midjourney, Flux, Veo, Kling, Sora)។",
      aiTitle: "ភ្ជាប់ Google Gemini Free API (ជម្រើសបន្ថែមសម្រាប់ AI Vision ជ្រៅ)",
      aiDesc: "ដោយលំនាំដើម Tool នេះវិភាគដោយឥតគិតថ្លៃ 100% ក្នុង Browser ផ្ទាល់។ ប្រសិនបើលោកគ្រូចង់ឱ្យ AI មើលឃើញសកម្មភាព សម្លៀកបំពាក់ និងវត្ថុក្នុងរូប/វីដេអូកាន់តែឆ្លាត អាចបញ្ចូល Free Gemini API Key ពី Google AI Studio (រក្សាទុកតែក្នុង Browser របស់អ្នកប៉ុណ្ណោះ)។",
      aiKeyLabel: "Gemini API Key (Optional)",
      btnSaveKey: "រក្សាទុក",
      btnClearKey: "លុប",
      footerTag: "Free Cross-Browser Media & Prompt Tool",
      backTop: "ត្រឡប់ទៅខាងលើ ↑"
    },
    en: {
      navTool: "Analyzer",
      navFlow: "Flow",
      navAi: "AI Key (Optional)",
      heroBadge: "100% Free Tool • Cross-Browser • Auto SSL",
      heroTitle: "Deeply Analyze Images, Videos & Social Links to Build Detailed Prompts",
      heroLead:
        "Upload an image or video directly, or paste a link from YouTube, TikTok, Facebook, Instagram, X, or any website to analyze lighting, color, framing, and motion—then generate production-ready Image & Video prompts.",
      stepInputTitle: "1. Choose Media Source",
      modeBadge: "Free Local + Optional Gemini AI",
      tabImage: "Direct Image",
      tabVideo: "Direct Video",
      tabLink: "Link (YT / TT / FB / IG / X)",
      dropImageTitle: "Choose or drop an image here (or Ctrl+V)",
      dropImageHint: "Supports JPG, PNG, WebP, GIF, AVIF • Works on all browsers",
      dropVideoTitle: "Choose or drop a video here",
      dropVideoHint: "Supports MP4, WebM, MOV • Extracts keyframes locally in browser",
      linkLabel: "Paste Link (YouTube, TikTok, Facebook, Instagram, X, Other)",
      sampleLabel: "Quick samples:",
      styleLabel: "Prompt Output Style",
      targetLabel: "Output Target",
      optBoth: "Both Image & Video Prompts",
      optImage: "Image Prompt Only",
      optVideo: "Video Prompt Only",
      notesLabel: "Extra Subject / Scene Notes (Optional)",
      btnAnalyze: "Analyze & Generate Detail Prompts",
      btnReset: "Clear",
      stepOutputTitle: "2. Detailed Analysis & Prompts",
      btnCopyAll: "Copy All",
      emptyMsg: "Upload an image, video, or paste a link on the left, then click Analyze to generate your detailed report and prompts.",
      analysisHeading: "Detailed Analysis",
      paletteLabel: "Dominant Color Palette (Click to copy Hex):",
      keyframesLabel: "Extracted Video Keyframes:",
      imgPromptHeading: "Detailed Image Generation Prompt",
      negPromptLabel: "Negative Prompt:",
      vidPromptHeading: "Detailed Video Generation Prompt",
      flowTitle: "Cambo Analyzer Workflow",
      flow1Title: "Any Media Input",
      flow1Desc: "Upload local images/videos directly or paste public links from YouTube, TikTok, Facebook, Instagram, X, or web pages.",
      flow2Title: "Technical & Visual Analysis",
      flow2Desc: "Extracts aspect ratio, color palette, exposure, contrast, composition, video keyframes, motion score, and link metadata.",
      flow3Title: "Detailed Prompt Synthesis",
      flow3Desc: "Generates structured Image and Video prompts ready for Midjourney, Flux, Nano Banana, Veo, Kling, Sora, and Runway.",
      aiTitle: "Connect Google Gemini Free API (Optional Deep Vision)",
      aiDesc: "By default, this tool runs 100% free in your browser. Add an optional free Gemini API key from Google AI Studio (stored only in your browser) for deep AI object/action recognition.",
      aiKeyLabel: "Gemini API Key (Optional)",
      btnSaveKey: "Save Key",
      btnClearKey: "Clear",
      footerTag: "Free Cross-Browser Media & Prompt Tool",
      backTop: "Back to top ↑"
    }
  };

  var styleProfiles = {
    cinematic: {
      label: "Cinematic Photorealistic",
      imageTags: "cinematic film still, 35mm anamorphic lens, shallow depth of field, natural skin and surface textures, volumetric lighting, 8k photorealistic detail",
      videoTags: "smooth cinema camera movement, 24fps filmic motion blur, anamorphic lens flare, subtle handheld micro-drift, natural ambient pacing",
      negative: "blurry, low resolution, overexposed highlights, plastic skin, distorted anatomy, watermark, text overlay, compression artifacts"
    },
    commercial: {
      label: "Commercial Studio",
      imageTags: "high-end commercial photography, studio softbox key light, crisp rim lighting, clean background separation, razor sharp focus, editorial color grading",
      videoTags: "precision motorized slider push-in, glossy studio specular highlights, controlled micro-motion, crisp product reveal pacing",
      negative: "harsh unflattering shadows, cluttered background, noise, chromatic aberration, crooked horizon, watermark, text"
    },
    documentary: {
      label: "Documentary Natural",
      imageTags: "authentic documentary photography, natural available light, candid composition, 50mm prime lens, true-to-life color science, subtle film grain",
      videoTags: "organic eye-level tracking shot, natural environment motion, realistic ambient rhythm, unscripted documentary framing",
      negative: "artificial CGI look, oversaturated neon, fake studio lighting, stiff pose, watermark, text"
    },
    "3d": {
      label: "3D CGI / Unreal Engine",
      imageTags: "hyper-detailed 3D CGI render, Unreal Engine 5 Lumen global illumination, physically based materials, subsurface scattering, ray-traced reflections",
      videoTags: "fluid virtual crane orbit, physically simulated particles and cloth, dynamic ray-traced lighting shift, 60fps smooth render",
      negative: "flat shading, low-poly geometry, UV seam artifacts, noisy raytracing, blurry textures, watermark"
    },
    anime: {
      label: "Anime / Stylized Illustration",
      imageTags: "high-budget anime key visual, expressive cel shading, painterly background art, dramatic atmospheric light shafts, clean linework, rich color harmony",
      videoTags: "sakuga-quality fluid 2D/2.5D animation, dynamic wind hair and fabric motion, expressive camera parallax, cinematic anime compositing",
      negative: "3d photorealistic render, stiff proportions, muddy lineart, flat unshaded colors, extra limbs, watermark"
    }
  };

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      /* ignore blocked storage */
    }
  }

  function safeRemoveStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      /* ignore */
    }
  }

  function setStatus(msg, tone) {
    analyzeStatus.textContent = msg || "";
    analyzeStatus.className = "status-banner" + (tone ? " is-" + tone : "");
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "0 B";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(2) + " MB";
  }

  function formatDuration(sec) {
    if (!isFinite(sec) || sec <= 0) return "0:00";
    var mins = Math.floor(sec / 60);
    var rem = Math.round(sec % 60);
    return mins + ":" + (rem < 10 ? "0" : "") + rem;
  }

  function gcd(a, b) {
    var x = Math.abs(Math.round(a));
    var y = Math.abs(Math.round(b));
    while (y) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  function getAspectInfo(w, h) {
    if (!w || !h) return { ratioText: "16:9", mjAr: "16:9", orientation: "Landscape" };
    var ratio = w / h;
    var known = [
      { name: "16:9", val: 16 / 9 },
      { name: "9:16", val: 9 / 16 },
      { name: "1:1", val: 1 },
      { name: "4:5", val: 4 / 5 },
      { name: "4:3", val: 4 / 3 },
      { name: "3:4", val: 3 / 4 },
      { name: "3:2", val: 3 / 2 },
      { name: "21:9", val: 21 / 9 }
    ];
    var best = known[0];
    var bestDiff = 999;
    var i;
    for (i = 0; i < known.length; i += 1) {
      var diff = Math.abs(ratio - known[i].val);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = known[i];
      }
    }
    var g = gcd(w, h);
    var exact = Math.round(w / g) + ":" + Math.round(h / g);
    var orientation = ratio > 1.08 ? "Landscape" : ratio < 0.92 ? "Portrait (Vertical)" : "Square";
    return {
      ratioText: bestDiff < 0.08 ? best.name : exact,
      mjAr: best.name,
      orientation: orientation
    };
  }

  function rgbToHex(r, g, b) {
    function part(n) {
      var h = Math.max(0, Math.min(255, Math.round(n))).toString(16);
      return h.length === 1 ? "0" + h : h;
    }
    return "#" + part(r) + part(g) + part(b);
  }

  function analyzeCanvasPixels(canvas) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    var data = ctx.getImageData(0, 0, w, h).data;
    var totalPixels = w * h;
    var lumSum = 0;
    var lumSqSum = 0;
    var warmDeltaSum = 0;
    var satSum = 0;
    var centerEnergy = 0;
    var outerEnergy = 0;
    var edgeSum = 0;
    var buckets = {};
    var i;

    for (i = 0; i < data.length; i += 4) {
      var r = data[i];
      var g = data[i + 1];
      var b = data[i + 2];
      var lum = 0.299 * r + 0.587 * g + 0.114 * b;
      var maxC = Math.max(r, g, b);
      var minC = Math.min(r, g, b);
      var sat = maxC === 0 ? 0 : (maxC - minC) / maxC;

      lumSum += lum;
      lumSqSum += lum * lum;
      warmDeltaSum += r - b;
      satSum += sat;

      var pxIndex = i / 4;
      var x = pxIndex % w;
      var y = Math.floor(pxIndex / w);

      if (x > 0 && y > 0) {
        var leftIdx = (y * w + (x - 1)) * 4;
        var topIdx = ((y - 1) * w + x) * 4;
        var lumL = 0.299 * data[leftIdx] + 0.587 * data[leftIdx + 1] + 0.114 * data[leftIdx + 2];
        var lumT = 0.299 * data[topIdx] + 0.587 * data[topIdx + 1] + 0.114 * data[topIdx + 2];
        var edge = Math.abs(lum - lumL) + Math.abs(lum - lumT);
        edgeSum += edge;

        if (x > w * 0.25 && x < w * 0.75 && y > h * 0.25 && y < h * 0.75) {
          centerEnergy += edge;
        } else {
          outerEnergy += edge;
        }
      }

      // Quantize RGB into 32-step buckets for dominant palette extraction
      var qr = Math.floor(r / 32) * 32 + 16;
      var qg = Math.floor(g / 32) * 32 + 16;
      var qb = Math.floor(b / 32) * 32 + 16;
      var key = qr + "," + qg + "," + qb;
      buckets[key] = (buckets[key] || 0) + 1;
    }

    var avgLum = lumSum / totalPixels;
    var variance = Math.max(0, lumSqSum / totalPixels - avgLum * avgLum);
    var stdDev = Math.sqrt(variance);
    var avgWarm = warmDeltaSum / totalPixels;
    var avgSat = satSum / totalPixels;
    var avgEdge = edgeSum / totalPixels;

    var sortedBuckets = Object.keys(buckets).sort(function (a, b) {
      return buckets[b] - buckets[a];
    });

    var palette = [];
    var j;
    for (j = 0; j < sortedBuckets.length && palette.length < 5; j += 1) {
      var parts = sortedBuckets[j].split(",");
      var hex = rgbToHex(Number(parts[0]), Number(parts[1]), Number(parts[2]));
      palette.push(hex);
    }

    var lightingDesc =
      avgLum < 72
        ? "Low-key moody dark lighting, deep shadows"
        : avgLum > 175
        ? "High-key bright lighting, airy highlights"
        : "Balanced natural exposure, controlled midtones";

    var contrastDesc =
      stdDev > 64
        ? "High dramatic contrast"
        : stdDev < 36
        ? "Soft low-contrast tonal range"
        : "Balanced cinematic contrast";

    var tempDesc =
      avgWarm > 14
        ? "Warm golden/amber color temperature"
        : avgWarm < -14
        ? "Cool blue/cyan color temperature"
        : "Neutral true-color temperature";

    var satDesc =
      avgSat > 0.45
        ? "Vibrant rich saturation"
        : avgSat < 0.2
        ? "Muted desaturated palette"
        : "Natural filmic color saturation";

    var detailDesc =
      avgEdge > 28
        ? "High fine-texture & sharp edge density"
        : avgEdge < 13
        ? "Minimalist clean smooth surfaces"
        : "Moderate balanced visual detail";

    var framingDesc =
      centerEnergy > outerEnergy * 1.15
        ? "Subject-centered focal framing"
        : "Wide environmental / rule-of-thirds distribution";

    return {
      avgLum: Math.round(avgLum),
      contrastStd: Math.round(stdDev),
      palette: palette,
      lightingDesc: lightingDesc,
      contrastDesc: contrastDesc,
      tempDesc: tempDesc,
      satDesc: satDesc,
      detailDesc: detailDesc,
      framingDesc: framingDesc,
      rawSample: data
    };
  }

  function sampleDrawableToCanvas(drawable, targetWidth, targetHeight) {
    var canvas = document.createElement("canvas");
    var maxSide = 160;
    var scale = Math.min(1, maxSide / Math.max(targetWidth, targetHeight));
    canvas.width = Math.max(24, Math.round(targetWidth * scale));
    canvas.height = Math.max(24, Math.round(targetHeight * scale));
    var ctx = canvas.getContext("2d");
    ctx.drawImage(drawable, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  function computeMotionScore(samples) {
    if (!samples || samples.length < 2) return { score: 0, label: "Single frame / Static" };
    var totalDiff = 0;
    var comparisons = 0;
    var i;
    for (i = 1; i < samples.length; i += 1) {
      var a = samples[i - 1];
      var b = samples[i];
      var len = Math.min(a.length, b.length);
      var diff = 0;
      var k;
      for (k = 0; k < len; k += 4) {
        diff += Math.abs(a[k] - b[k]) + Math.abs(a[k + 1] - b[k + 1]) + Math.abs(a[k + 2] - b[k + 2]);
      }
      totalDiff += diff / (len / 4 * 3);
      comparisons += 1;
    }
    var avg = totalDiff / comparisons;
    var label =
      avg > 32
        ? "Dynamic fast action / multi-cut pacing"
        : avg > 14
        ? "Smooth moderate camera & subject motion"
        : "Calm static tripod / subtle ambient motion";
    return { score: Math.round(avg), label: label };
  }

  function detectPlatform(rawUrl) {
    var lower = (rawUrl || "").toLowerCase();
    if (lower.indexOf("youtube.com") !== -1 || lower.indexOf("youtu.be") !== -1) {
      return { id: "youtube", name: "YouTube" };
    }
    if (lower.indexOf("tiktok.com") !== -1) {
      return { id: "tiktok", name: "TikTok" };
    }
    if (lower.indexOf("facebook.com") !== -1 || lower.indexOf("fb.watch") !== -1 || lower.indexOf("fb.com") !== -1) {
      return { id: "facebook", name: "Facebook" };
    }
    if (lower.indexOf("instagram.com") !== -1 || lower.indexOf("instagr.am") !== -1) {
      return { id: "instagram", name: "Instagram" };
    }
    if (lower.indexOf("x.com") !== -1 || lower.indexOf("twitter.com") !== -1) {
      return { id: "x", name: "X / Twitter" };
    }
    return { id: "other", name: "Web / Other" };
  }

  function extractYouTubeId(urlStr) {
    try {
      var u = new URL(urlStr);
      if (u.hostname.indexOf("youtu.be") !== -1) {
        return u.pathname.replace("/", "").split("/")[0];
      }
      if (u.searchParams && u.searchParams.get("v")) {
        return u.searchParams.get("v");
      }
      var match = u.pathname.match(/\/(shorts|embed|live)\/([a-zA-Z0-9_-]{6,})/);
      if (match) return match[2];
    } catch (e) {
      return "";
    }
    return "";
  }

  function fetchJsonWithTimeout(url, timeoutMs) {
    var ms = timeoutMs || 8000;
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error("Request timeout"));
        }
      }, ms);

      fetch(url)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (data) {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(data);
          }
        })
        .catch(function (err) {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        });
    });
  }

  function loadCorsImage(url) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error("Image load timeout"));
        }
      }, 7000);
      img.crossOrigin = "anonymous";
      img.onload = function () {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(img);
        }
      };
      img.onerror = function () {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(new Error("Image load failed or CORS blocked"));
        }
      };
      img.src = url;
    });
  }

  function buildLocalPrompts(info) {
    var preset = styleProfiles[stylePreset.value] || styleProfiles.cinematic;
    var userSubject = (contextNotes.value || "").trim();
    var subjectCore = userSubject || info.subjectHint || "featured visual subject from reference media";
    var paletteText = info.palette && info.palette.length ? info.palette.join(", ") : "harmonious natural color tones";
    var aspect = info.aspect || { ratioText: "16:9", mjAr: "16:9", orientation: "Landscape" };

    var lightingLine = info.visual
      ? info.visual.lightingDesc + ", " + info.visual.contrastDesc + ", " + info.visual.tempDesc + ", " + info.visual.satDesc
      : "cinematic balanced lighting, rich tonal contrast, natural color temperature";

    var compLine = info.visual
      ? info.visual.framingDesc + ", " + info.visual.detailDesc
      : "balanced cinematic framing, clean focal hierarchy";

    var imagePrompt =
      subjectCore +
      ", " +
      compLine +
      ", " +
      lightingLine +
      ", color palette (" +
      paletteText +
      "), " +
      preset.imageTags +
      ", aspect ratio " +
      aspect.ratioText +
      " --ar " +
      aspect.mjAr;

    var motionPart = info.motion
      ? info.motion.label
      : info.kind === "video" || info.kind === "link"
      ? "smooth cinematic tracking shot with natural subject motion"
      : "subtle parallax camera push-in, gentle atmospheric motion";

    var durationHint = info.durationSec ? Math.min(10, Math.max(4, Math.round(info.durationSec))) + "s sequence" : "5s-8s shot";

    var videoPrompt =
      "[Subject & Scene]: " +
      subjectCore +
      " in a " +
      aspect.orientation.toLowerCase() +
      " (" +
      aspect.ratioText +
      ") composition. " +
      "[Visuals & Lighting]: " +
      lightingLine +
      ", color palette (" +
      paletteText +
      "), " +
      preset.imageTags +
      ". " +
      "[Camera & Motion]: " +
      motionPart +
      ", " +
      preset.videoTags +
      ", " +
      durationHint +
      ", seamless temporal consistency without flicker.";

    return {
      imagePrompt: imagePrompt,
      negativePrompt: preset.negative,
      videoPrompt: videoPrompt
    };
  }

  function callGeminiVision(apiKey, payloadParts, metadataSummary) {
    var endpoint =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
      encodeURIComponent(apiKey);

    var preset = styleProfiles[stylePreset.value] || styleProfiles.cinematic;
    var userNote = (contextNotes.value || "").trim();
    var sysText =
      "You are Cambo Analyzer, an expert cinematography, photography, and AI prompt engineer. " +
      "Analyze the provided media/frames/metadata deeply and return ONLY valid JSON with keys: " +
      '"analysisSummary" (detailed technical & visual breakdown in Khmer + clear terms: subject, wardrobe/objects, lighting, camera angle/lens, color palette, mood, motion), ' +
      '"imagePrompt" (highly detailed English generation prompt matching style "' +
      preset.label +
      '"), ' +
      '"negativePrompt" (concise English negative prompt), ' +
      '"videoPrompt" (highly detailed English video generation prompt with [Subject & Action], [Environment & Lighting], [Camera & Motion] for Veo/Kling/Sora). ' +
      (userNote ? "User extra context: " + userNote + ". " : "") +
      "Media metadata: " +
      metadataSummary;

    var parts = [{ text: sysText }];
    var i;
    for (i = 0; i < payloadParts.length; i += 1) {
      parts.push(payloadParts[i]);
    }

    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: parts }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json"
        }
      })
    })
      .then(function (res) {
        if (!res.ok) {
          return res.text().then(function (txt) {
            throw new Error("Gemini API " + res.status + ": " + txt.slice(0, 120));
          });
        }
        return res.json();
      })
      .then(function (json) {
        var text =
          json &&
          json.candidates &&
          json.candidates[0] &&
          json.candidates[0].content &&
          json.candidates[0].content.parts &&
          json.candidates[0].content.parts[0] &&
          json.candidates[0].content.parts[0].text;
        if (!text) throw new Error("Empty Gemini response");
        return JSON.parse(text);
      });
  }

  function renderResults(report) {
    state.lastReport = report;
    emptyOutput.classList.add("is-hidden");
    resultsBody.classList.remove("is-hidden");
    copyAllBtn.disabled = false;
    exportJsonBtn.disabled = false;

    engineUsedBadge.textContent = report.engine;
    metricsGrid.innerHTML = "";
    var i;
    for (i = 0; i < report.metrics.length; i += 1) {
      var m = report.metrics[i];
      var card = document.createElement("div");
      card.className = "metric-item";
      var label = document.createElement("span");
      label.textContent = m.label;
      var val = document.createElement("strong");
      val.textContent = m.value;
      card.appendChild(label);
      card.appendChild(val);
      metricsGrid.appendChild(card);
    }

    paletteSwatches.innerHTML = "";
    if (report.palette && report.palette.length) {
      paletteWrap.classList.remove("is-hidden");
      for (i = 0; i < report.palette.length; i += 1) {
        (function (hex) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "swatch-btn";
          var box = document.createElement("span");
          box.className = "swatch-color";
          box.style.backgroundColor = hex;
          var txt = document.createElement("span");
          txt.textContent = hex;
          btn.appendChild(box);
          btn.appendChild(txt);
          btn.addEventListener("click", function () {
            copyText(hex, "Copied color " + hex);
          });
          paletteSwatches.appendChild(btn);
        })(report.palette[i]);
      }
    } else {
      paletteWrap.classList.add("is-hidden");
    }

    keyframesStrip.innerHTML = "";
    if (report.keyframes && report.keyframes.length) {
      keyframesWrap.classList.remove("is-hidden");
      for (i = 0; i < report.keyframes.length; i += 1) {
        var kf = report.keyframes[i];
        var item = document.createElement("div");
        item.className = "kf-item";
        var img = document.createElement("img");
        img.src = kf.dataUrl;
        img.alt = "Keyframe " + kf.timeLabel;
        var cap = document.createElement("span");
        cap.textContent = kf.timeLabel;
        item.appendChild(img);
        item.appendChild(cap);
        keyframesStrip.appendChild(item);
      }
    } else {
      keyframesWrap.classList.add("is-hidden");
    }

    analysisSummary.textContent = report.analysisText;
    imagePromptOut.value = report.prompts.imagePrompt;
    negativePromptOut.value = report.prompts.negativePrompt;
    videoPromptOut.value = report.prompts.videoPrompt;

    var target = promptTarget.value;
    imagePromptCard.classList.toggle("is-hidden", target === "video");
    videoPromptCard.classList.toggle("is-hidden", target === "image");
  }

  function analyzeImageFlow() {
    if (!state.imageFile) {
      setStatus("សូមជ្រើសរើស ឬទម្លាក់រូបភាពជាមុនសិន។", "error");
      return;
    }

    setStatus("កំពុងវិភាគរូបភាព...", "info");
    var img = new Image();
    img.onload = function () {
      var w = img.naturalWidth || img.width;
      var h = img.naturalHeight || img.height;
      var aspect = getAspectInfo(w, h);
      var canvas = sampleDrawableToCanvas(img, w, h);
      var visual = analyzeCanvasPixels(canvas);

      var metrics = [
        { label: "ប្រភេទ", value: state.imageFile.type || "Image" },
        { label: "ទំហំ (Resolution)", value: w + " × " + h + " px" },
        { label: "Aspect Ratio", value: aspect.ratioText + " (" + aspect.orientation + ")" },
        { label: "ទំហំឯកសារ", value: formatBytes(state.imageFile.size) },
        { label: "ពន្លឺមធ្យម", value: visual.avgLum + " / 255" },
        { label: "កម្រិត Contrast", value: "σ = " + visual.contrastStd }
      ];

      var baseInfo = {
        kind: "image",
        aspect: aspect,
        palette: visual.palette,
        visual: visual,
        subjectHint: "detailed photograph/visual matching file '" + state.imageFile.name.replace(/\.[^.]+$/, "") + "'"
      };

      var localPrompts = buildLocalPrompts(baseInfo);
      var localSummary =
        "• រូបភាព: " +
        state.imageFile.name +
        " (" +
        w +
        "×" +
        h +
        ", " +
        aspect.ratioText +
        ")\n" +
        "• ពន្លឺ & Contrast: " +
        visual.lightingDesc +
        " | " +
        visual.contrastDesc +
        "\n" +
        "• ពណ៌ & សីតុណ្ហភាពពណ៌: " +
        visual.tempDesc +
        " | " +
        visual.satDesc +
        "\n" +
        "• ការរៀបចំប្លង់ (Composition): " +
        visual.framingDesc +
        " | " +
        visual.detailDesc;

      var apiKey = (geminiKeyInput.value || safeGetStorage("ca_gemini_key") || "").trim();
      if (!apiKey) {
        renderResults({
          engine: "Local Visual Engine",
          metrics: metrics,
          palette: visual.palette,
          keyframes: [],
          analysisText: localSummary,
          prompts: localPrompts
        });
        setStatus("វិភាគរូបភាពជោគជ័យ!", "ok");
        return;
      }

      setStatus("កំពុងវិភាគជ្រៅជាមួយ Gemini Vision AI...", "info");
      var aiCanvas = document.createElement("canvas");
      var aiScale = Math.min(1, 768 / Math.max(w, h));
      aiCanvas.width = Math.max(1, Math.round(w * aiScale));
      aiCanvas.height = Math.max(1, Math.round(h * aiScale));
      aiCanvas.getContext("2d").drawImage(img, 0, 0, aiCanvas.width, aiCanvas.height);
      var b64 = aiCanvas.toDataURL("image/jpeg", 0.85).split(",")[1];

      callGeminiVision(
        apiKey,
        [{ inline_data: { mime_type: "image/jpeg", data: b64 } }],
        "Image " + w + "x" + h + ", aspect " + aspect.ratioText + ", palette " + visual.palette.join(", ")
      )
        .then(function (ai) {
          renderResults({
            engine: "Gemini AI + Local Metrics",
            metrics: metrics,
            palette: visual.palette,
            keyframes: [],
            analysisText: (ai.analysisSummary || localSummary) + "\n\n[Local Metrics]\n" + localSummary,
            prompts: {
              imagePrompt: ai.imagePrompt || localPrompts.imagePrompt,
              negativePrompt: ai.negativePrompt || localPrompts.negativePrompt,
              videoPrompt: ai.videoPrompt || localPrompts.videoPrompt
            }
          });
          setStatus("វិភាគរូបភាពជាមួយ Gemini AI ជោគជ័យ!", "ok");
        })
        .catch(function (err) {
          renderResults({
            engine: "Local Engine (AI Fallback)",
            metrics: metrics,
            palette: visual.palette,
            keyframes: [],
            analysisText: localSummary + "\n\n[Gemini Notice]: " + err.message,
            prompts: localPrompts
          });
          setStatus("ប្រើ Local Engine ជំនួស (Gemini: " + err.message + ")", "warn");
        });
    };

    img.onerror = function () {
      setStatus("មិនអាចអានឯកសាររូបភាពនេះបានទេ។", "error");
    };
    img.src = state.imageObjectUrl;
  }

  function extractVideoKeyframes(videoEl) {
    return new Promise(function (resolve, reject) {
      var duration = videoEl.duration || 0;
      var w = videoEl.videoWidth || 640;
      var h = videoEl.videoHeight || 360;
      var fractions = duration > 1 ? [0.05, 0.25, 0.5, 0.75, 0.92] : [0];
      var frames = [];
      var idx = 0;

      function captureNext() {
        if (idx >= fractions.length) {
          resolve(frames);
          return;
        }
        var targetTime = Math.min(Math.max(0, duration - 0.05), duration * fractions[idx]);
        var onSeeked = function () {
          videoEl.removeEventListener("seeked", onSeeked);
          var thumbCanvas = document.createElement("canvas");
          var scale = Math.min(1, 512 / Math.max(w, h));
          thumbCanvas.width = Math.max(32, Math.round(w * scale));
          thumbCanvas.height = Math.max(32, Math.round(h * scale));
          thumbCanvas.getContext("2d").drawImage(videoEl, 0, 0, thumbCanvas.width, thumbCanvas.height);

          var smallCanvas = sampleDrawableToCanvas(videoEl, w, h);
          var visual = analyzeCanvasPixels(smallCanvas);

          frames.push({
            timeLabel: formatDuration(targetTime),
            dataUrl: thumbCanvas.toDataURL("image/jpeg", 0.8),
            visual: visual
          });
          idx += 1;
          captureNext();
        };

        videoEl.addEventListener("seeked", onSeeked);
        try {
          videoEl.currentTime = targetTime;
        } catch (e) {
          videoEl.removeEventListener("seeked", onSeeked);
          reject(e);
        }
      }

      captureNext();
    });
  }

  function analyzeVideoFlow() {
    if (!state.videoFile) {
      setStatus("សូមជ្រើសរើស ឬទម្លាក់វីដេអូជាមុនសិន។", "error");
      return;
    }

    setStatus("កំពុងទាញយក Keyframes និងវិភាគវីដេអូ...", "info");
    if (videoPreview.readyState < 1) {
      setStatus("វីដេអូកំពុងផ្ទុក Metadata សូមរង់ចាំបន្តិចរួចចុចម្តងទៀត។", "warn");
      return;
    }

    var w = videoPreview.videoWidth || 1280;
    var h = videoPreview.videoHeight || 720;
    var dur = videoPreview.duration || 0;
    var aspect = getAspectInfo(w, h);

    extractVideoKeyframes(videoPreview)
      .then(function (frames) {
        var midVisual = frames[Math.floor(frames.length / 2)].visual;
        var samples = [];
        var i;
        for (i = 0; i < frames.length; i += 1) {
          samples.push(frames[i].visual.rawSample);
        }
        var motion = computeMotionScore(samples);

        var metrics = [
          { label: "ទំហំ (Resolution)", value: w + " × " + h + " px" },
          { label: "Aspect Ratio", value: aspect.ratioText + " (" + aspect.orientation + ")" },
          { label: "រយៈពេល", value: formatDuration(dur) },
          { label: "ទំហំឯកសារ", value: formatBytes(state.videoFile.size) },
          { label: "Keyframes", value: frames.length + " frames" },
          { label: "ចលនា (Motion)", value: motion.score + " (" + (motion.score > 25 ? "Fast" : motion.score > 12 ? "Moderate" : "Calm") + ")" }
        ];

        var baseInfo = {
          kind: "video",
          aspect: aspect,
          durationSec: dur,
          palette: midVisual.palette,
          visual: midVisual,
          motion: motion,
          subjectHint: "dynamic video sequence matching file '" + state.videoFile.name.replace(/\.[^.]+$/, "") + "'"
        };

        var localPrompts = buildLocalPrompts(baseInfo);
        var localSummary =
          "• វីដេអូ: " +
          state.videoFile.name +
          " (" +
          w +
          "×" +
          h +
          ", " +
          formatDuration(dur) +
          ", " +
          aspect.ratioText +
          ")\n" +
          "• ចលនា និងចង្វាក់ (Motion & Pacing): " +
          motion.label +
          " (Delta: " +
          motion.score +
          ")\n" +
          "• ពន្លឺ & Contrast: " +
          midVisual.lightingDesc +
          " | " +
          midVisual.contrastDesc +
          "\n" +
          "• ពណ៌ & ប្លង់កាមេរ៉ា: " +
          midVisual.tempDesc +
          " | " +
          midVisual.framingDesc;

        var apiKey = (geminiKeyInput.value || safeGetStorage("ca_gemini_key") || "").trim();
        if (!apiKey) {
          renderResults({
            engine: "Local Video Keyframe Engine",
            metrics: metrics,
            palette: midVisual.palette,
            keyframes: frames,
            analysisText: localSummary,
            prompts: localPrompts
          });
          setStatus("វិភាគវីដេអូ និង Keyframes ជោគជ័យ!", "ok");
          return;
        }

        setStatus("កំពុងបញ្ជូន Keyframes ទៅ Gemini Vision AI...", "info");
        var parts = [];
        for (i = 0; i < frames.length && i < 4; i += 1) {
          parts.push({
            inline_data: {
              mime_type: "image/jpeg",
              data: frames[i].dataUrl.split(",")[1]
            }
          });
        }

        callGeminiVision(
          apiKey,
          parts,
          "Video " + w + "x" + h + ", duration " + formatDuration(dur) + ", motion: " + motion.label + ", palette " + midVisual.palette.join(", ")
        )
          .then(function (ai) {
            renderResults({
              engine: "Gemini AI + Keyframe Engine",
              metrics: metrics,
              palette: midVisual.palette,
              keyframes: frames,
              analysisText: (ai.analysisSummary || localSummary) + "\n\n[Local Video Metrics]\n" + localSummary,
              prompts: {
                imagePrompt: ai.imagePrompt || localPrompts.imagePrompt,
                negativePrompt: ai.negativePrompt || localPrompts.negativePrompt,
                videoPrompt: ai.videoPrompt || localPrompts.videoPrompt
              }
            });
            setStatus("វិភាគវីដេអូជាមួយ Gemini AI ជោគជ័យ!", "ok");
          })
          .catch(function (err) {
            renderResults({
              engine: "Local Keyframe Engine (AI Fallback)",
              metrics: metrics,
              palette: midVisual.palette,
              keyframes: frames,
              analysisText: localSummary + "\n\n[Gemini Notice]: " + err.message,
              prompts: localPrompts
            });
            setStatus("ប្រើ Local Engine ជំនួស (Gemini: " + err.message + ")", "warn");
          });
      })
      .catch(function (err) {
        setStatus("មានបញ្ហាក្នុងការទាញ Keyframes: " + err.message, "error");
      });
  }

  function analyzeLinkFlow() {
    var rawUrl = (mediaUrlInput.value || "").trim();
    if (!rawUrl) {
      setStatus("សូមបញ្ចូល Link (YouTube, TikTok, Facebook, Instagram, X...) ជាមុនសិន។", "error");
      return;
    }

    try {
      new URL(rawUrl);
    } catch (e) {
      setStatus("ទម្រង់ URL មិនត្រឹមត្រូវទេ (ត្រូវចាប់ផ្តើមដោយ https://...)។", "error");
      return;
    }

    var platform = detectPlatform(rawUrl);
    platformChip.textContent = platform.name;
    setStatus("កំពុងទាញយកទិន្នន័យសាធារណៈពី " + platform.name + "...", "info");

    var ytId = platform.id === "youtube" ? extractYouTubeId(rawUrl) : "";
    var tasks = [];

    if (platform.id === "youtube") {
      tasks.push(
        fetchJsonWithTimeout("https://www.youtube.com/oembed?url=" + encodeURIComponent(rawUrl) + "&format=json", 7000).catch(function () {
          return fetchJsonWithTimeout("https://noembed.com/embed?url=" + encodeURIComponent(rawUrl), 7000);
        })
      );
    } else {
      tasks.push(
        fetchJsonWithTimeout("https://noembed.com/embed?url=" + encodeURIComponent(rawUrl), 7000).catch(function () {
          return null;
        })
      );
      tasks.push(
        fetchJsonWithTimeout("https://api.microlink.io/?url=" + encodeURIComponent(rawUrl), 8000).catch(function () {
          return null;
        })
      );
    }

    Promise.all(tasks).then(function (results) {
      var oembed = results[0] || null;
      var micro = results[1] && results[1].data ? results[1].data : null;

      var title = (oembed && oembed.title) || (micro && micro.title) || "";
      var author = (oembed && oembed.author_name) || (micro && micro.author) || (micro && micro.publisher) || "";
      var description = (micro && micro.description) || "";
      var thumbUrl =
        (ytId ? "https://i.ytimg.com/vi/" + ytId + "/hqdefault.jpg" : "") ||
        (oembed && oembed.thumbnail_url) ||
        (micro && micro.image && micro.image.url) ||
        "";

      var width =
        (platform.id === "youtube" && oembed && oembed.width) ||
        (oembed && (oembed.thumbnail_width || oembed.width)) ||
        (micro && micro.image && micro.image.width) ||
        1280;
      var height =
        (platform.id === "youtube" && oembed && oembed.height) ||
        (oembed && (oembed.thumbnail_height || oembed.height)) ||
        (micro && micro.image && micro.image.height) ||
        720;
      if (platform.id === "tiktok" && (!oembed || !oembed.thumbnail_width)) {
        width = 1080;
        height = 1920;
      }
      var aspect = getAspectInfo(width, height);

      linkPreviewBox.classList.remove("is-hidden");
      if (thumbUrl) {
        linkThumbPreview.src = thumbUrl;
        linkThumbPreview.classList.remove("is-hidden");
      } else {
        linkThumbPreview.classList.add("is-hidden");
      }

      var previewLine = [platform.name, title || "(មិនមាន Title សាធារណៈ)", author ? "by " + author : ""].filter(Boolean).join(" • ");
      linkQuickMeta.textContent = previewLine;

      function finalizeLink(visual, corsNote) {
        var palette = visual ? visual.palette : [];
        var metrics = [
          { label: "Platform", value: platform.name },
          { label: "Aspect Ratio", value: aspect.ratioText + " (" + aspect.orientation + ")" },
          { label: "ម្ចាស់ប៉ុស្តិ៍ / Author", value: author || "Unknown / Private" },
          { label: "Thumbnail", value: thumbUrl ? "មានរូបភាព" : "Platform បិទការទាញ" },
          { label: "ពន្លឺ / Contrast", value: visual ? visual.avgLum + " / σ=" + visual.contrastStd : "N/A" },
          { label: "ប្រភពទិន្នន័យ", value: title ? "Public Metadata" : "URL + Context Only" }
        ];

        var subjectParts = [];
        if (title) subjectParts.push('scene inspired by "' + title + '"');
        if (description) subjectParts.push(description.slice(0, 140));
        if (!subjectParts.length) {
          subjectParts.push(platform.name + " social video/post visual");
        }

        var baseInfo = {
          kind: "link",
          aspect: aspect,
          palette: palette,
          visual: visual,
          subjectHint: subjectParts.join(", ")
        };

        var localPrompts = buildLocalPrompts(baseInfo);
        var summaryLines = [
          "• Platform: " + platform.name + " (" + rawUrl + ")",
          "• ចំណងជើង (Title): " + (title || "មិនអាចទាញចេញបាន (Platform អាចទាមទារ Login ឬ Post ជា Private)"),
          "• អ្នកបង្ហោះ (Author): " + (author || "មិនស្គាល់"),
          description ? "• ការពិពណ៌នា: " + description : null,
          visual
            ? "• ការវិភាគ Thumbnail: " +
              visual.lightingDesc +
              " | " +
              visual.contrastDesc +
              " | " +
              visual.tempDesc +
              " | " +
              visual.framingDesc
            : "• សម្គាល់: " + (corsNote || "Platform នេះមិនអនុញ្ញាតឱ្យអាន Pixel ផ្ទាល់ដោយសារ CORS/Privacy ទេ។ លោកគ្រូអាចថត Screenshot ដាក់ក្នុង Tab 'រូបភាពផ្ទាល់' ដើម្បីវិភាគ Pixel កាន់តែលម្អិត។")
        ].filter(Boolean);

        var localSummary = summaryLines.join("\n");
        var apiKey = (geminiKeyInput.value || safeGetStorage("ca_gemini_key") || "").trim();
        if (!apiKey) {
          renderResults({
            engine: visual ? "Link Metadata + Thumbnail Vision" : "Link Metadata Engine",
            metrics: metrics,
            palette: palette,
            keyframes: [],
            analysisText: localSummary,
            prompts: localPrompts
          });
          setStatus(title ? "ទាញយក និងវិភាគ Link ជោគជ័យ!" : "ទាញបានព័ត៌មានកម្រិតមូលដ្ឋាន (សូមបន្ថែម Notes បើ Platform បិទ Preview)។", title ? "ok" : "warn");
          return;
        }

        setStatus("កំពុងវិភាគ Link ជាមួយ Gemini AI...", "info");
        var parts = [];
        if (visual && visual.jpegBase64) {
          parts.push({ inline_data: { mime_type: "image/jpeg", data: visual.jpegBase64 } });
        }

        callGeminiVision(
          apiKey,
          parts,
          "Platform: " + platform.name + ", URL: " + rawUrl + ", Title: " + title + ", Author: " + author + ", Description: " + description + ", Aspect: " + aspect.ratioText
        )
          .then(function (ai) {
            renderResults({
              engine: "Gemini AI + Link Metadata",
              metrics: metrics,
              palette: palette,
              keyframes: [],
              analysisText: (ai.analysisSummary || localSummary) + "\n\n[Metadata]\n" + localSummary,
              prompts: {
                imagePrompt: ai.imagePrompt || localPrompts.imagePrompt,
                negativePrompt: ai.negativePrompt || localPrompts.negativePrompt,
                videoPrompt: ai.videoPrompt || localPrompts.videoPrompt
              }
            });
            setStatus("វិភាគ Link ជាមួយ Gemini AI ជោគជ័យ!", "ok");
          })
          .catch(function (err) {
            renderResults({
              engine: "Link Engine (AI Fallback)",
              metrics: metrics,
              palette: palette,
              keyframes: [],
              analysisText: localSummary + "\n\n[Gemini Notice]: " + err.message,
              prompts: localPrompts
            });
            setStatus("ប្រើ Link Metadata Engine ជំនួស (Gemini: " + err.message + ")", "warn");
          });
      }

      if (!thumbUrl) {
        finalizeLink(null, "រកមិនឃើញ Thumbnail សាធារណៈពី URL នេះទេ។");
        return;
      }

      loadCorsImage(thumbUrl)
        .then(function (imgEl) {
          var c = sampleDrawableToCanvas(imgEl, imgEl.naturalWidth || width, imgEl.naturalHeight || height);
          var vis = analyzeCanvasPixels(c);
          var aiC = document.createElement("canvas");
          aiC.width = Math.min(640, imgEl.naturalWidth || 480);
          aiC.height = Math.round(aiC.width * ((imgEl.naturalHeight || 360) / (imgEl.naturalWidth || 480)));
          aiC.getContext("2d").drawImage(imgEl, 0, 0, aiC.width, aiC.height);
          vis.jpegBase64 = aiC.toDataURL("image/jpeg", 0.85).split(",")[1];
          finalizeLink(vis, "");
        })
        .catch(function () {
          finalizeLink(null, "Thumbnail ត្រូវបានបង្ហាញ ប៉ុន្តែ Platform បិទ CORS Pixel Read។");
        });
    });
  }

  function copyText(text, successMsg) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          setStatus(successMsg || "បាន Copy ទុកក្នុង Clipboard!", "ok");
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      setStatus(successMsg || "បាន Copy ទុកក្នុង Clipboard!", "ok");
    } catch (e) {
      setStatus("មិនអាច Copy ស្វ័យប្រវត្តិបានទេ សូម Select ដោយដៃ។", "warn");
    }
    document.body.removeChild(ta);
  }

  function handleImageFile(file) {
    if (!file || file.type.indexOf("image/") !== 0) {
      setStatus("សូមជ្រើសរើសឯកសាររូបភាពត្រឹមត្រូវ។", "error");
      return;
    }
    if (state.imageObjectUrl) URL.revokeObjectURL(state.imageObjectUrl);
    state.imageFile = file;
    state.imageObjectUrl = URL.createObjectURL(file);
    imagePreview.src = state.imageObjectUrl;
    imagePreviewBox.classList.remove("is-hidden");
    imageQuickMeta.textContent = file.name + " • " + formatBytes(file.size);
    setStatus("ផ្ទុករូបភាពរួចរាល់ — ចុចប៊ូតុង 'ចាប់ផ្តើមវិភាគ' ដើម្បីបង្កើត Prompt។", "info");
  }

  function handleVideoFile(file) {
    if (!file || file.type.indexOf("video/") !== 0) {
      setStatus("សូមជ្រើសរើសឯកសារវីដេអូត្រឹមត្រូវ។", "error");
      return;
    }
    if (state.videoObjectUrl) URL.revokeObjectURL(state.videoObjectUrl);
    state.videoFile = file;
    state.videoObjectUrl = URL.createObjectURL(file);
    videoPreview.src = state.videoObjectUrl;
    videoPreviewBox.classList.remove("is-hidden");
    videoQuickMeta.textContent = file.name + " • " + formatBytes(file.size);
    videoPreview.onloadedmetadata = function () {
      videoQuickMeta.textContent =
        file.name +
        " • " +
        videoPreview.videoWidth +
        "×" +
        videoPreview.videoHeight +
        " • " +
        formatDuration(videoPreview.duration) +
        " • " +
        formatBytes(file.size);
    };
    setStatus("ផ្ទុកវីដេអូរួចរាល់ — ចុចប៊ូតុង 'ចាប់ផ្តើមវិភាគ' ដើម្បីទាញ Keyframes និងបង្កើត Prompt។", "info");
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    var i;
    for (i = 0; i < tabBtns.length; i += 1) {
      var isMatch = tabBtns[i].getAttribute("data-tab") === tabName;
      tabBtns[i].classList.toggle("is-active", isMatch);
      tabBtns[i].setAttribute("aria-selected", isMatch ? "true" : "false");
    }
    for (i = 0; i < tabPanes.length; i += 1) {
      var paneId = "pane" + tabName.charAt(0).toUpperCase() + tabName.slice(1);
      tabPanes[i].classList.toggle("is-active", tabPanes[i].id === paneId);
    }
    setStatus("", "");
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    safeSetStorage("ca_theme", theme);
  }

  function applyLanguage(lang) {
    var dict = i18n[lang] || i18n.km;
    var nodes = document.querySelectorAll("[data-i18n]");
    var i;
    html.setAttribute("lang", lang);
    for (i = 0; i < nodes.length; i += 1) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) nodes[i].textContent = dict[key];
    }
    safeSetStorage("ca_lang", lang);
  }

  // Init
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  var savedTheme = safeGetStorage("ca_theme");
  if (savedTheme === "light" || savedTheme === "dark") applyTheme(savedTheme);

  var savedLang = safeGetStorage("ca_lang");
  if (savedLang === "en" || savedLang === "km") applyLanguage(savedLang);

  var savedKey = safeGetStorage("ca_gemini_key");
  if (savedKey) {
    geminiKeyInput.value = savedKey;
    aiKeyStatus.textContent = "បានរក្សាទុក Gemini API Key ក្នុង Browser រួចហើយ។";
  }

  // Nav & toggles
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  themeToggle.addEventListener("click", function () {
    applyTheme(html.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  langToggle.addEventListener("click", function () {
    applyLanguage(html.getAttribute("lang") === "en" ? "km" : "en");
  });

  // Tab bindings
  var i;
  for (i = 0; i < tabBtns.length; i += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    })(tabBtns[i]);
  }

  // Dropzone & file inputs
  imageInput.addEventListener("change", function (e) {
    if (e.target.files && e.target.files[0]) handleImageFile(e.target.files[0]);
  });

  videoInput.addEventListener("change", function (e) {
    if (e.target.files && e.target.files[0]) handleVideoFile(e.target.files[0]);
  });

  function setupDropzone(el, handler) {
    el.addEventListener("dragover", function (e) {
      e.preventDefault();
      el.classList.add("is-dragover");
    });
    el.addEventListener("dragleave", function () {
      el.classList.remove("is-dragover");
    });
    el.addEventListener("drop", function (e) {
      e.preventDefault();
      el.classList.remove("is-dragover");
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handler(e.dataTransfer.files[0]);
      }
    });
  }

  setupDropzone(imageDropzone, handleImageFile);
  setupDropzone(videoDropzone, handleVideoFile);

  // Paste image shortcut
  document.addEventListener("paste", function (e) {
    if (!e.clipboardData || !e.clipboardData.items) return;
    var items = e.clipboardData.items;
    var k;
    for (k = 0; k < items.length; k += 1) {
      if (items[k].type.indexOf("image/") === 0) {
        switchTab("image");
        handleImageFile(items[k].getAsFile());
        break;
      }
    }
  });

  // URL detection & sample chips
  mediaUrlInput.addEventListener("input", function () {
    platformChip.textContent = mediaUrlInput.value.trim() ? detectPlatform(mediaUrlInput.value).name : "Auto Detect";
  });

  for (i = 0; i < sampleBtns.length; i += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        mediaUrlInput.value = btn.getAttribute("data-sample-url");
        platformChip.textContent = detectPlatform(mediaUrlInput.value).name;
        setStatus("បានដាក់ Link គំរូ — ចុច 'ចាប់ផ្តើមវិភាគ' ដើម្បីសាកល្បង។", "info");
      });
    })(sampleBtns[i]);
  }

  // Analyze & Reset
  analyzeBtn.addEventListener("click", function () {
    if (state.activeTab === "image") analyzeImageFlow();
    else if (state.activeTab === "video") analyzeVideoFlow();
    else analyzeLinkFlow();
  });

  resetBtn.addEventListener("click", function () {
    if (state.imageObjectUrl) URL.revokeObjectURL(state.imageObjectUrl);
    if (state.videoObjectUrl) URL.revokeObjectURL(state.videoObjectUrl);
    state.imageFile = null;
    state.imageObjectUrl = "";
    state.videoFile = null;
    state.videoObjectUrl = "";
    state.lastReport = null;

    imageInput.value = "";
    videoInput.value = "";
    mediaUrlInput.value = "";
    contextNotes.value = "";
    platformChip.textContent = "Auto Detect";
    imagePreviewBox.classList.add("is-hidden");
    videoPreviewBox.classList.add("is-hidden");
    linkPreviewBox.classList.add("is-hidden");
    resultsBody.classList.add("is-hidden");
    emptyOutput.classList.remove("is-hidden");
    copyAllBtn.disabled = true;
    exportJsonBtn.disabled = true;
    setStatus("", "");
  });

  // Output target switch updates visibility live
  promptTarget.addEventListener("change", function () {
    if (!state.lastReport) return;
    var target = promptTarget.value;
    imagePromptCard.classList.toggle("is-hidden", target === "video");
    videoPromptCard.classList.toggle("is-hidden", target === "image");
  });

  // Copy & export buttons
  var copyBtns = document.querySelectorAll(".copy-target-btn");
  for (i = 0; i < copyBtns.length; i += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var el = document.getElementById(btn.getAttribute("data-copy-target"));
        if (el) copyText(el.value, "បាន Copy Prompt រួចរាល់!");
      });
    })(copyBtns[i]);
  }

  copyAllBtn.addEventListener("click", function () {
    if (!state.lastReport) return;
    var full =
      "=== DETAILED ANALYSIS ===\n" +
      state.lastReport.analysisText +
      "\n\n=== IMAGE PROMPT ===\n" +
      state.lastReport.prompts.imagePrompt +
      "\n\n=== NEGATIVE PROMPT ===\n" +
      state.lastReport.prompts.negativePrompt +
      "\n\n=== VIDEO PROMPT ===\n" +
      state.lastReport.prompts.videoPrompt;
    copyText(full, "បាន Copy របាយការណ៍ និង Prompt ទាំងអស់!");
  });

  exportJsonBtn.addEventListener("click", function () {
    if (!state.lastReport) return;
    var blob = new Blob([JSON.stringify(state.lastReport, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "cambo-analyzer-report.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Gemini key controls
  saveKeyBtn.addEventListener("click", function () {
    var k = (geminiKeyInput.value || "").trim();
    if (!k) {
      aiKeyStatus.textContent = "សូមបញ្ចូល API Key មុនរក្សាទុក។";
      return;
    }
    safeSetStorage("ca_gemini_key", k);
    aiKeyStatus.textContent = "បានរក្សាទុក API Key ក្នុង Browser ជោគជ័យ!";
  });

  clearKeyBtn.addEventListener("click", function () {
    geminiKeyInput.value = "";
    safeRemoveStorage("ca_gemini_key");
    aiKeyStatus.textContent = "បានលុប API Key ចេញពី Browser ហើយ។";
  });
})();
