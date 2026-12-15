/**
 * NFSMW Ranks — Verified Leaderboard Video Audit & Overrides
 * Auto-audited across all 86 tracks (Circuito, Sprint, Drag) against official Google Sheets & YouTube metadata.
 * - Restores real verified YouTube/Bilibili links where Firebase had shifted or wrong-track links.
 * - Clears wrong-track, wrong-driver, generic homepage, deleted (404), and private (401/403) links to NO VIDEO.
 * - Conditional matching: if an admin later updates a record in Firebase with a brand-new URL, the new URL passes through automatically.
 */
(function () {
  const OVERRIDES = {
  "ironwood_states|junkman_single|wess": {
    "match": "r5NLtyEYvYw",
    "to": ""
  },
  "ironwood_states|junkman_single|n6 xbourne": {
    "match": "4CctFrpdiHo",
    "to": ""
  },
  "ironwood_states|bmw_fast|mike": {
    "match": "JFKjV2gT2tM",
    "to": ""
  },
  "ironwood_states|bmw_fast|skyhighm3gtr": {
    "match": "ZVraWZSv4iM",
    "to": ""
  },
  "ironwood_states|bmw_fast|balbes": {
    "match": "O8OlHhuCTzA",
    "to": ""
  },
  "ironwood_states|bmw_fast|wess": {
    "match": "uVJT7NPJfa0",
    "to": ""
  },
  "campus_way|junkman_fast|lea4speed0": {
    "match": "M6EAvOevRMM",
    "to": ""
  },
  "campus_way|bmw_single|skyhighm3gtr": {
    "match": "UR6BGVdaW6s",
    "to": ""
  },
  "campus_way|bmw_single|darkshido": {
    "match": "korO6wRGbP8",
    "to": ""
  },
  "highlands|bmw_single|skyhighm3gtr": {
    "match": "Hsh-P6B-fnM",
    "to": ""
  },
  "highlands|bmw_single|darkshido": {
    "match": "https://www.youtube.com/",
    "to": ""
  },
  "highlands|bmw_single|alexmw": {
    "match": "https://www.youtube.com/",
    "to": ""
  },
  "petersburgs|junkman_single|n6 xbourne": {
    "match": "ocvrnT3sZHI",
    "to": ""
  },
  "petersburgs|bmw_single|skyhighm3gtr": {
    "match": "6cMl4K71G_k",
    "to": ""
  },
  "petersburgs|bmw_single|zimanx": {
    "match": "j6JyBq57IcU",
    "to": "https://www.youtube.com/watch?v=UNNTDmLnQsM"
  },
  "petersburgs|bmw_single|prototype": {
    "match": "UNNTDmLnQsM",
    "to": "https://www.youtube.com/watch?v=128bgTAjrUU"
  },
  "petersburgs|bmw_single|alibk": {
    "match": "128bgTAjrUU",
    "to": "https://www.youtube.com/watch?v=SIv9vrNjJgE"
  },
  "petersburgs|bmw_single|dcxeddie": {
    "match": "SIv9vrNjJgE",
    "to": "https://www.bilibili.com/video/BV13h411J7c6/"
  },
  "petersburgs|bmw_single|wlrxmax": {
    "match": "9UDPdc4wWgk",
    "to": "https://www.youtube.com/watch?v=J5ashnUIyps"
  },
  "petersburgs|bmw_single|saitkb": {
    "match": "https://www.bilibili.com/video/BV13h411J7c6/",
    "to": "https://www.youtube.com/watch?v=9UDPdc4wWgk"
  },
  "petersburgs|bmw_single|avenge": {
    "match": "J5ashnUIyps",
    "to": ""
  },
  "petersburgs|bmw_single|jake": {
    "match": "xpG4YdHAyAE",
    "to": "https://www.youtube.com/watch?v=V2_nwlxC--k"
  },
  "petersburgs|bmw_single|gabriel noriega": {
    "match": "Ggj2-9pSCBI",
    "to": "https://www.youtube.com/watch?v=1vbZorJqVXU"
  },
  "petersburgs|bmw_single|xrap98x": {
    "match": "V2_nwlxC--k",
    "to": "https://www.youtube.com/watch?v=Ggj2-9pSCBI"
  },
  "petersburgs|bmw_single|lea4speed0": {
    "match": "1vbZorJqVXU",
    "to": "https://www.youtube.com/watch?v=jaNkppUKlJI"
  },
  "petersburgs|bmw_single|fluffy": {
    "match": "jaNkppUKlJI",
    "to": "https://www.youtube.com/watch?v=5CneQSKF7Ik"
  },
  "petersburgs|bmw_single|darkshido": {
    "match": "5CneQSKF7Ik",
    "to": "https://www.youtube.com/watch?v=MgVokhawtrE"
  },
  "petersburgs|bmw_single|alexmw": {
    "match": "MgVokhawtrE",
    "to": "https://www.youtube.com/watch?v=V-9wGD5EoWc"
  },
  "petersburgs|bmw_single|xenox": {
    "match": "W1RV_25tpqo",
    "to": ""
  },
  "heritage_height|bmw_single|skyhighm3gtr": {
    "match": "uOXFgatCqq0",
    "to": ""
  },
  "heritage_height|bmw_single|avenge": {
    "match": "BmACJMcl3fY",
    "to": ""
  },
  "heritage_height|bmw_fast|skyhighm3gtr": {
    "match": "45ESsAxd-ro",
    "to": ""
  },
  "omega|junkman_single|saitkb": {
    "match": "DXK1-oI9vgc",
    "to": ""
  },
  "omega|junkman_single|themaster": {
    "match": "EhpeWvW_Z2Q",
    "to": ""
  },
  "omega|junkman_fast|mike": {
    "match": "7ki8yDfhg2Q",
    "to": "https://www.youtube.com/watch?v=ULVOVVSAvT0"
  },
  "omega|bmw_single|justin": {
    "match": "c8wngCX72uw",
    "to": ""
  },
  "omega|bmw_single|xrap98x": {
    "match": "XhNfMU2DN0k",
    "to": ""
  },
  "diamond|bmw_single|skyhighm3gtr": {
    "match": "gugVxQFr7EM",
    "to": ""
  },
  "hillcrest_boundary|bmw_single|lea4speed0": {
    "match": "WXVC9q3gzAo",
    "to": ""
  },
  "circle_rose|junkman_single|joke®rd": {
    "match": "cXdmCw5Yi-s",
    "to": ""
  },
  "circle_rose|junkman_fast|lea4speed0": {
    "match": "jVIi7KfFAKk",
    "to": ""
  },
  "circle_rose|bmw_single|stels": {
    "match": "tHbi6aUt7go",
    "to": "https://www.youtube.com/watch?v=ce-HHxeyj_Y"
  },
  "circle_rose|bmw_single|mike": {
    "match": "qqDkYgo0Srw",
    "to": ""
  },
  "circle_rose|bmw_single|lea4speed0": {
    "match": "qqDkYgo0Srw",
    "to": ""
  },
  "switchback|bmw_single|skyhighm3gtr": {
    "match": "6p5svQ-WAKI",
    "to": ""
  },
  "hospital_switchback|junkman_fast|lea4speed0": {
    "match": "P-jWiRqu64A",
    "to": ""
  },
  "hospital_switchback|bmw_single|skyhighm3gtr": {
    "match": "GXtEKkgPIWs",
    "to": ""
  },
  "dunwich_bay|junkman_fast|lea4speed0": {
    "match": "3kaR9i1eTsc",
    "to": ""
  },
  "dunwich_bay|bmw_single|wess": {
    "match": "tqeGIA0O2uk",
    "to": ""
  },
  "dunwich_bay|bmw_fast|skyhighm3gtr": {
    "match": "k1x5admV5WM",
    "to": ""
  },
  "dunwich_bay|bmw_fast|gridxeclipse": {
    "match": "KbZw343Bskc",
    "to": ""
  },
  "boundary|junkman_single|ars3n": {
    "match": "w-urXm3pZmQ",
    "to": ""
  },
  "boundary|bmw_single|skyhighm3gtr": {
    "match": "HxpkKhNPGNE",
    "to": ""
  },
  "heritage___omega|junkman_single|lea4speed0": {
    "match": "jqEPfHh2d88",
    "to": ""
  },
  "little_italy|bmw_single|skyhighm3gtr": {
    "match": "CbzdHTzppJM",
    "to": ""
  },
  "little_italy|bmw_fast|skyhighm3gtr": {
    "match": "h0nzv8lRr6s",
    "to": ""
  },
  "ironhorse|bmw_single|lea4speed0": {
    "match": "RZM3MMZzP0M",
    "to": ""
  },
  "waterfront|bmw_single|skyhighm3gtr": {
    "match": "kUTKE7TlixA",
    "to": ""
  },
  "waterfront|bmw_single|lea4speed0": {
    "match": "DcCKpXdg8Tc",
    "to": ""
  },
  "gray_point|bmw_single|x-type": {
    "match": "wh991bRDEEQ",
    "to": ""
  },
  "omega___industries|junkman_single|srtxavenger": {
    "match": "bYHu7MUM7eM",
    "to": ""
  },
  "bay_bridge|bmw_single|ars3n": {
    "match": "M-F1KZQHJok",
    "to": ""
  },
  "bay_bridge|bmw_single|skyhighm3gtr": {
    "match": "EayIV0NRlbw",
    "to": ""
  },
  "camden_tunnel|junkman_fast|lea4speed0": {
    "match": "qriu2vYJ3Qg",
    "to": ""
  },
  "camden_tunnel|bmw_single|naglets": {
    "match": "exaVzt6NaNM",
    "to": ""
  },
  "campus_interchange|bmw_single|skyhighm3gtr": {
    "match": "3Q__NNP9LMs",
    "to": ""
  },
  "campus_interchange|bmw_fast|lea4speed0": {
    "match": "el0WFHqKBVQ",
    "to": ""
  },
  "east_park|bmw_single|lea4speed0": {
    "match": "RZM3MMZzP0M",
    "to": ""
  },
  "oil_refinery|bmw_single|skyhighm3gtr": {
    "match": "Pv2u6G3o-U0",
    "to": ""
  },
  "oil_refinery|bmw_single|hari": {
    "match": "kC3YEQMKXx0",
    "to": ""
  },
  "clubhouse|junkman_single|lea4speed0": {
    "match": "aJ-jRYjUGs8",
    "to": ""
  },
  "seaside___power_station|bmw|skyhighm3gtr": {
    "match": "H5w7pmt8eHE",
    "to": ""
  },
  "seaside___power_station|bmw|legend": {
    "match": "H5w7pmt8eHE",
    "to": ""
  },
  "nfs_world_loop|junkman|highpriest": {
    "match": "JFKjV2gT2tM",
    "to": "https://www.youtube.com/watch?v=CVeEdj0Y3F8"
  },
  "nfs_world_loop|junkman|xman": {
    "match": "ZVraWZSv4iM",
    "to": "https://www.youtube.com/watch?v=kT8KQhcTSvw"
  },
  "nfs_world_loop|junkman|darkrai": {
    "match": "uVJT7NPJfa0",
    "to": "https://www.youtube.com/watch?v=VE9fd_nsGTY"
  },
  "nfs_world_loop|junkman|x1procl": {
    "match": "O8OlHhuCTzA",
    "to": "https://www.youtube.com/watch?v=XA8c39MSoYE"
  },
  "nfs_world_loop|junkman|mike": {
    "match": "kzI9p5vW5Ok",
    "to": "https://youtu.be/sdQrQoyrnGA"
  },
  "nfs_world_loop|junkman|skush": {
    "match": "tsB8oHaM12A",
    "to": "https://youtu.be/t046tpHfPCs"
  },
  "nfs_world_loop|junkman|rhapsody": {
    "match": "sFsChafIwR8",
    "to": "https://www.youtube.com/watch?v=6r_RgedOUNo"
  },
  "nfs_world_loop|junkman|saitkb": {
    "match": "Cjt8eMyp8xc",
    "to": "https://www.youtube.com/watch?v=hwOTYutIaZk"
  },
  "nfs_world_loop|junkman|ars3n": {
    "match": "Nf5vVyUF8dk",
    "to": "https://www.youtube.com/watch?v=peusKLV6K18"
  },
  "nfs_world_loop|junkman|balbes": {
    "match": "Y-ocHs_wa5Q",
    "to": "https://www.youtube.com/watch?v=BhDFiS6yeCo"
  },
  "nfs_world_loop|junkman|bambino": {
    "match": "PBEdPDKsyDI",
    "to": "https://www.youtube.com/watch?v=HhAHYTWEy4o"
  },
  "diamond___union|junkman|skymaster": {
    "match": "ZRK-5RXa_Gg",
    "to": ""
  },
  "diamond___union|junkman|nasorix": {
    "match": "9i9T5ozoejY",
    "to": ""
  },
  "diamond___union|bmw|sw4rlxv": {
    "match": "f0mQ9d-OiFE",
    "to": ""
  },
  "diamond___union|bmw|yalooo": {
    "match": "f0mQ9d-OiFE",
    "to": ""
  },
  "clubhouse___hollis|junkman|nasorix": {
    "match": "xVTWNW_ScOM",
    "to": ""
  },
  "clubhouse___hollis|bmw|skyhighm3gtr": {
    "match": "vRFE8l952_I",
    "to": ""
  },
  "stadium___hwy_99|junkman|nasorix": {
    "match": "CPc6NuPR49k",
    "to": ""
  },
  "stadium___hwy_99|bmw|x-type": {
    "match": "SewqZxp3FGA",
    "to": ""
  },
  "stadium___hwy_99|bmw|lea4speed0": {
    "match": "MHFl0yc0P-M",
    "to": ""
  },
  "rosewood___state|junkman|nasorix": {
    "match": "l2JOV0HyG2s",
    "to": ""
  },
  "rosewood___state|junkman|lea4speed0": {
    "match": "N0nSMh7OQBQ",
    "to": ""
  },
  "rosewood___state|bmw|skyhighm3gtr": {
    "match": "JhGEA6LiZds",
    "to": ""
  },
  "rosewood___lyon|junkman|ars3n": {
    "match": "usEx0iJUV_E",
    "to": ""
  },
  "rosewood___lyon|junkman|nasorix": {
    "match": "T68wFa9r8Vk",
    "to": ""
  },
  "union___hollis|junkman|nasorix": {
    "match": "lYDUuDK6Fro",
    "to": ""
  },
  "heritage___campus|junkman|nasorix": {
    "match": "l5lbPf3DRF8",
    "to": ""
  },
  "campus_chancellor|junkman|avusrd": {
    "match": "cyMpTJS0CdI",
    "to": ""
  },
  "campus_chancellor|bmw|skyhighm3gtr": {
    "match": "-SRCQ2v3FpY",
    "to": ""
  },
  "chace___bristol|junkman|nasorix": {
    "match": "AMF0iZi7-ZY",
    "to": ""
  },
  "beacon___station|junkman|nasorix": {
    "match": "UMfkxLuI_9c",
    "to": ""
  },
  "beacon___station|junkman|lea4speed0": {
    "match": "4Fi-h3V2idc",
    "to": ""
  },
  "beacon___station|bmw|dean": {
    "match": "uzwoqIGC6aY",
    "to": ""
  },
  "beacon___station|bmw|lea4speed0": {
    "match": "1-19hnFicjA",
    "to": ""
  },
  "boundary___marina|junkman|lea4speed0": {
    "match": "CqoQgB0SEVw",
    "to": ""
  },
  "boundary___marina|bmw|skyhighm3gtr": {
    "match": "KoFhmAMah_0",
    "to": ""
  },
  "stadium___hwy_1|junkman|lonelyxracer": {
    "match": "j6hneuIqPk4",
    "to": ""
  },
  "north_bay___harbor|bmw|ars3n": {
    "match": "kXxF35DRC30",
    "to": "https://youtu.be/XKXlZxYX7-w"
  },
  "north_bay___harbor|bmw|xrap98x": {
    "match": "1VtP3UIgBhM",
    "to": ""
  },
  "heritage___diamond|bmw|skyhighm3gtr": {
    "match": "tegA5M9-Vsw",
    "to": ""
  },
  "camden___ironwood|junkman|darkrai": {
    "match": "o0szgDfTap4",
    "to": ""
  },
  "camden___ironwood|junkman|lea4speed0": {
    "match": "nsUWRNwVqFE",
    "to": ""
  },
  "camden___ironwood|junkman|nasorix": {
    "match": "M3hJuOFV5DY",
    "to": ""
  },
  "interchange___bond|bmw|lea4speed0": {
    "match": "50Q02Nd8ZWM",
    "to": ""
  },
  "union_row___ocean|junkman|nasorix": {
    "match": "o9r-8g1E2c8",
    "to": ""
  },
  "union_row___ocean|bmw|skyhighm3gtr": {
    "match": "T0vX9bI8O4w",
    "to": ""
  },
  "diamond_valley|junkman|mike": {
    "match": "fhpq6-UbzMg",
    "to": "https://www.youtube.com/watch?v=zI9A7vavjPk"
  },
  "diamond_valley|junkman|nasorix": {
    "match": "uq6UFUEW1Wk",
    "to": ""
  },
  "diamond_valley|bmw|mike": {
    "match": "0LbjoxYHZcY",
    "to": ""
  },
  "stadium___chace|junkman|lea4speed0": {
    "match": "cPfMTXfxXmk",
    "to": ""
  },
  "west_park___lyon|bmw|skyhighm3gtr": {
    "match": "KZCFRCYZSG0",
    "to": ""
  },
  "hwy_201___lyons|junkman|nasorix": {
    "match": "BM5NlMLg070",
    "to": ""
  },
  "hwy_201___lyons|bmw|skyhighm3gtr": {
    "match": "RPMSXJeWj9A",
    "to": ""
  },
  "hwy_201___lyons|bmw|lea4speed0": {
    "match": "CDdxJaoBfWU",
    "to": ""
  },
  "bond___country_club|junkman|darkshido": {
    "match": "https://www.youtube.com/",
    "to": ""
  },
  "lyon___states|junkman|ar4i floor": {
    "match": "VZWVGI4SpyA",
    "to": ""
  },
  "lyon___states|bmw|skyhighm3gtr": {
    "match": "vRuumo9eqgo",
    "to": ""
  },
  "camden___fisher|junkman|nasorix": {
    "match": "W84IRI_TbAs",
    "to": ""
  },
  "camden___fisher|bmw|skyhighm3gtr": {
    "match": "s1SUCh0yNc8",
    "to": ""
  },
  "beach___chancellor|bmw|wess": {
    "match": "C2EkJiq2ZVI",
    "to": ""
  },
  "beach___chancellor|bmw|skyhighm3gtr": {
    "match": "c4Y-ucGLXPU",
    "to": ""
  },
  "state___warren|bmw|skyhighm3gtr": {
    "match": "zhYIsZw1hOM",
    "to": ""
  },
  "valley___state|bmw|lea4speed0": {
    "match": "wFCQzBR70vA",
    "to": ""
  },
  "seagate___camden|junkman|nasorix": {
    "match": "_vKNuXUSHFs",
    "to": ""
  },
  "bond___forest_green|junkman|nasorix": {
    "match": "bDtHRQSceNI",
    "to": ""
  },
  "seaside___lennox|junkman|lea4speed0": {
    "match": "MHkCIMCC1E4",
    "to": ""
  },
  "seaside___lennox|junkman|treichii": {
    "match": "3RP5xTGHGwc",
    "to": ""
  },
  "camden___dunwich|junkman|nasorix": {
    "match": "v_fu1kHgd8g",
    "to": ""
  },
  "seaside___interchange|junkman|mike": {
    "match": "8tmpdjfs3Q0",
    "to": "https://www.youtube.com/watch?v=dRjnzUBNudA"
  },
  "seaside___interchange|junkman|xman": {
    "match": "dRjnzUBNudA",
    "to": "https://www.youtube.com/watch?v=jCOLnBOxhCg"
  },
  "seaside___interchange|junkman|jaimeboo": {
    "match": "9NwAOX3I93Y",
    "to": "https://www.youtube.com/watch?v=VvQkPzzMk5Y"
  },
  "industrial___bristol|bmw|ars3n": {
    "match": "KgC6XDa3gWI",
    "to": ""
  },
  "industrial___bristol|bmw|skyhighm3gtr": {
    "match": "klc_yiJ7hUw",
    "to": ""
  },
  "bay_bridge___seaside|junkman|nasorix": {
    "match": "BWSDOZ3nUaQ",
    "to": ""
  },
  "bay_bridge___seaside|bmw|skyhighm3gtr": {
    "match": "d2Ou-UQhoX8",
    "to": ""
  },
  "forest_green|junkman|mike": {
    "match": "6Kv5VbGBI9g",
    "to": "https://www.youtube.com/watch?v=BFkn7m5PlnM"
  },
  "forest_green|junkman|nasorix": {
    "match": "6Kv5VbGBI9g",
    "to": ""
  },
  "forest_green|junkman|n6 xbourne": {
    "match": "cGZAxGO9MHM",
    "to": ""
  },
  "heritage___rosewood|junkman|5tatic": {
    "match": "X8-GwCo6jpw",
    "to": ""
  },
  "heritage___rosewood|bmw|tylermrichards": {
    "match": "SvTxCEyzSvY",
    "to": ""
  }
};

  function isInvalidGenericVideoUrl(url) {
    if (!url || typeof url !== "string") return true;
    const u = url.trim();
    if (!u || u === "#" || !/^https?:\/\//i.test(u)) return true;
    if (/^https?:\/\/(?:www\.|m\.)?youtube\.com\/?(?:\?.*)?$/i.test(u)) return true;
    if (/youtube\.com\/(?:results\?|@|channel\/|c\/|user\/)/i.test(u)) return true;
    if (/dQw4w9WgXcQ/i.test(u)) return true;
    return false;
  }

  window.NFS_VERIFIED_VIDEO_OVERRIDES = OVERRIDES;

  window.resolveVerifiedLeaderboardVideo = function (routeKey, categoryKey, driverName, rawUrl) {
    const cleanRaw = String(rawUrl || "").trim();
    const rKey = String(routeKey || "").trim().toLowerCase();
    const cKey = String(categoryKey || "").trim().toLowerCase();
    const dKey = String(driverName || "").trim().toLowerCase();
    const lookupKey = rKey + "|" + cKey + "|" + dKey;

    const rule = OVERRIDES[lookupKey];
    if (rule) {
      const m = rule.match;
      // Apply override if the current Firebase URL still matches the audited bad/broken URL/ID (or was empty)
      if (!m || !cleanRaw || cleanRaw === "#" || cleanRaw === m || cleanRaw.includes(m)) {
        return rule.to && !isInvalidGenericVideoUrl(rule.to) ? rule.to : "#";
      }
    }

    return isInvalidGenericVideoUrl(cleanRaw) ? "#" : cleanRaw;
  };
})();
