// Edit the entries below to add your own resources. See SETUP.txt.
window.LOVIATAR_CATALOG = {
  "bots": [
    {
      "id": "sample-01",
      "title": "Example character",
      "description": "A placeholder card showing where your bot artwork, synopsis, tags and JanitorAI link will appear.",
      "tags": [
        "Example",
        "Slow Burn",
        "Fantasy"
      ],
      "image": "",
      "url": "",
      "example": true
    },
    {
      "id": "sample-02",
      "title": "Example task force bot",
      "description": "A second sample to demonstrate searching and filtering by multiple tags.",
      "tags": [
        "Example",
        "Military",
        "Hurt/Comfort"
      ],
      "image": "",
      "url": "",
      "example": true
    },
    {
      "id": "sample-03",
      "title": "Example horror bot",
      "description": "Replace this entry with a real character from your library.",
      "tags": [
        "Example",
        "Horror",
        "Dead Dove"
      ],
      "image": "",
      "url": "",
      "example": true
    }
  ],
  "templates": [
    {
      "id": "gilded-archive",
      "title": "The Gilded Archive",
      "description": "A complete gothic bio with framed title, story, information, characters and warnings.",
      "tags": [
        "Gothic",
        "Full Bio",
        "Dark"
      ],
      "preview": "assets/previews/gilded-archive.png",
      "code": "<div style=\"max-width:780px;margin:0 auto;background:#161218;color:#eee5df;font-family:Georgia,serif;border:1px solid #8d6c4a;padding:clamp(12px,4vw,32px);box-sizing:border-box;\">\n  <div style=\"text-align:center;border:1px solid #8d6c4a;background:linear-gradient(145deg,#351e28,#110e12);padding:36px 12px;\">\n    <div style=\"font-size:12px;letter-spacing:4px;color:#cfad7f;\">✦ &nbsp; THE ARCHIVE &nbsp; ✦</div>\n    <h1 style=\"font-weight:normal;font-size:clamp(32px,7vw,58px);margin:12px 0;\">The Gilded Archive</h1>\n    <div style=\"color:#cfad7f;font-style:italic;\">Your subtitle goes here</div>\n  </div>\n  <div style=\"margin-top:18px;border-top:1px solid #8d6c4a;padding:16px 4px;\">\n    <h2 style=\"color:#cfad7f;font-weight:normal;letter-spacing:2px;font-size:20px;margin:0 0 12px;\">STORY</h2>\n    <p style=\"line-height:1.7;margin:0;\">Introduce your setting and the central premise here.</p>\n  </div>\n  <div style=\"margin-top:18px;border-top:1px solid #8d6c4a;padding:16px 4px;\">\n    <h2 style=\"color:#cfad7f;font-weight:normal;letter-spacing:2px;font-size:20px;margin:0 0 12px;\">INFORMATION</h2>\n    <p style=\"line-height:1.7;margin:0;\">Role: Your role · Setting: Your world · Genre: Your genre</p>\n  </div>\n  <div style=\"margin-top:18px;border-top:1px solid #8d6c4a;padding:16px 4px;\">\n    <h2 style=\"color:#cfad7f;font-weight:normal;letter-spacing:2px;font-size:20px;margin:0 0 12px;\">CHARACTERS</h2>\n    <p style=\"line-height:1.7;margin:0;\">Introduce the characters and their relationships.</p>\n  </div>\n  <div style=\"margin-top:18px;border-top:1px solid #8d6c4a;padding:16px 4px;\">\n    <h2 style=\"color:#cfad7f;font-weight:normal;letter-spacing:2px;font-size:20px;margin:0 0 12px;\">WARNINGS</h2>\n    <p style=\"line-height:1.7;margin:0;\">List relevant content warnings here.</p>\n  </div>\n  <div style=\"margin-top:18px;border-top:1px solid #8d6c4a;padding:16px 4px;\">\n    <h2 style=\"color:#cfad7f;font-weight:normal;letter-spacing:2px;font-size:20px;margin:0 0 12px;\">AUTHOR</h2>\n    <p style=\"line-height:1.7;margin:0;\">A note from the creator.</p>\n  </div>\n</div>",
      "example": true
    },
    {
      "id": "velvet-ash",
      "title": "Velvet & Ash",
      "description": "A softly layered burgundy layout with tags and chapter-style sections.",
      "tags": [
        "Romantic",
        "Full Bio",
        "Dark"
      ],
      "preview": "assets/previews/velvet-ash.png",
      "code": "<div style=\"max-width:760px;margin:auto;font-family:Georgia,serif;color:#f7e5e6;background:#21141c;padding:18px;box-sizing:border-box;\">\n  <div style=\"background:linear-gradient(135deg,#764858,#30212d);border:1px solid #c58d9f;text-align:center;padding:38px 12px;\">\n    <div style=\"letter-spacing:4px;font-size:11px;\">A STORY IN THREE ACTS</div>\n    <h1 style=\"font-size:clamp(30px,7vw,54px);font-weight:normal;margin:16px 0;\">Velvet &amp; Ash</h1>\n    <p style=\"font-style:italic;\">Your subtitle here</p>\n  </div>\n  <div style=\"display:flex;flex-wrap:wrap;gap:8px;margin:15px 0;\"> <span style=\"background:#51313f;padding:8px 12px;border-radius:20px;\">Slow Burn</span><span style=\"background:#51313f;padding:8px 12px;border-radius:20px;\">Drama</span></div>\n  <div style=\"background:#382430;padding:22px;margin:12px 0;\"><h2 style=\"font-weight:normal;color:#e6b3c0;\">I. Story</h2><p style=\"line-height:1.7;\">Set the scene for your character and their world.</p></div>\n  <div style=\"background:#382430;padding:22px;margin:12px 0;\"><h2 style=\"font-weight:normal;color:#e6b3c0;\">II. Information</h2><p>Introduce your characters, role and setting.</p></div>\n  <div style=\"background:#382430;padding:22px;\"><h2 style=\"font-weight:normal;color:#e6b3c0;\">III. Warnings</h2><p>Place your content warnings here.</p></div>\n</div>",
      "example": true
    }
  ],
  "html": [
    {
      "id": "warning-panel",
      "title": "Content Warning Panel",
      "description": "A clean, burgundy advisory panel for content warnings.",
      "tags": [
        "Warnings",
        "Panels"
      ],
      "preview": "assets/previews/warning-panel.png",
      "code": "<div style=\"max-width:700px;margin:16px auto;border:1px solid #a64d58;border-left:5px solid #a64d58;background:#28181e;color:#f2dce0;padding:20px;box-sizing:border-box;\">\n  <div style=\"font-size:11px;letter-spacing:3px;color:#e79ca5;\">CONTENT ADVISORY</div>\n  <h2 style=\"font-family:Georgia,serif;font-weight:normal;margin:10px 0;\">Before you continue</h2>\n  <p style=\"line-height:1.6;margin:0;\">Add your relevant content warnings and boundaries here.</p>\n</div>",
      "example": true
    },
    {
      "id": "gold-divider",
      "title": "Fine Gold Divider",
      "description": "A centered ornamental divider with flexible rules.",
      "tags": [
        "Dividers",
        "Decorative"
      ],
      "preview": "assets/previews/gold-divider.png",
      "code": "<div style=\"display:flex;align-items:center;gap:12px;margin:32px 8px;color:#c8a779;\">\n  <div style=\"height:1px;background:linear-gradient(90deg,transparent,#c8a779);flex:1;\"></div>\n  <span style=\"font-family:Georgia,serif;letter-spacing:3px;font-size:13px;text-align:center;\">◇ &nbsp; STORY &nbsp; ◇</span>\n  <div style=\"height:1px;background:linear-gradient(90deg,#c8a779,transparent);flex:1;\"></div>\n</div>",
      "example": true
    },
    {
      "id": "character-panel",
      "title": "Character Information Panel",
      "description": "A responsive portrait and text layout.",
      "tags": [
        "Characters",
        "Panels"
      ],
      "preview": "assets/previews/character-panel.png",
      "code": "<div style=\"max-width:680px;margin:auto;display:flex;flex-wrap:wrap;gap:18px;background:#1c171c;border:1px solid #705a48;padding:18px;color:#eee5df;\">\n  <div style=\"flex:1 1 150px;min-height:160px;display:grid;place-items:center;background:#35252f;color:#c8a779;\">PORTRAIT</div>\n  <div style=\"flex:2 1 200px;\"><div style=\"letter-spacing:2px;font-size:11px;color:#c8a779;\">CHARACTER FILE</div><h2 style=\"font-family:Georgia,serif;font-weight:normal;\">Character Name</h2><p style=\"line-height:1.7;\">Add character information, personality and role here.</p></div>\n</div>",
      "example": true
    }
  ],
  "css": [
    {
      "id": "gradient-panel",
      "title": "Burgundy Gradient Panel",
      "description": "A simple dark gradient with fine gold framing.",
      "tags": [
        "Gradients",
        "Panels"
      ],
      "preview": "assets/previews/gradient-panel.png",
      "code": "/* Apply to an element with class=\"gradient-panel\" */\n.gradient-panel {\n  background: linear-gradient(135deg, #482631, #17131b 65%);\n  border: 1px solid #a88864;\n  border-radius: 12px;\n  color: #f0e7df;\n  padding: 24px;\n}",
      "example": true,
      "demo": "<div class=\"gradient-panel\"><h2>Gradient panel</h2><p>A warm burgundy-to-ink surface.</p></div>"
    },
    {
      "id": "lift-card",
      "title": "Hover Lift Card",
      "description": "A subtle lift and glow on hover or keyboard focus.",
      "tags": [
        "Hover",
        "Animation"
      ],
      "preview": "assets/previews/lift-card.png",
      "code": "/* Apply to an element with class=\"lift-card\" */\n.lift-card {\n  background: #22191f;\n  border: 1px solid #8c6d53;\n  color: #f0e7df;\n  padding: 28px;\n  transition: transform .25s ease, box-shadow .25s ease;\n}\n.lift-card:hover, .lift-card:focus-visible {\n  transform: translateY(-5px);\n  box-shadow: 0 12px 30px #77303d66;\n}\n@media (prefers-reduced-motion: reduce) {\n  .lift-card { transition: none; }\n}",
      "example": true,
      "demo": "<div class=\"lift-card\" tabindex=\"0\"><h2>Hover over me</h2><p>Or focus me with your keyboard.</p></div>"
    },
    {
      "id": "gold-title",
      "title": "Metallic Gold Text",
      "description": "A text-clipped gradient for an antique gold effect.",
      "tags": [
        "Typography",
        "Gradients"
      ],
      "preview": "assets/previews/gold-title.png",
      "code": "/* Apply to an element with class=\"gold-title\" */\n.gold-title {\n  color: #c8a779;\n  background: linear-gradient(110deg, #8e6642, #f8e4b8, #a98158);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n  font: 400 clamp(28px, 6vw, 60px)/1.2 Georgia, serif;\n}",
      "example": true,
      "demo": "<h1 class=\"gold-title\">The Loviatar Archive</h1>"
    }
  ]
};
