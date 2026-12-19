// Pimble links. Edit only this block when something goes live.
// Every QR code and link points to a path on this site, never straight to a store,
// so printed books and published videos never need changing.
var PIMBLE = {
  play: "https://play.google.com/store/apps/details?id=com.nirajsonawane.pimble",
  playLive: false,   // set to true on Google Play launch day
  appStore: "",      // App Store link, once the app has one (https://apps.apple.com/app/id...)
  book: "",          // Amazon activity book link
  youtube: "",       // Pim's World channel link
  playlists: { u1: "", u2: "", u3: "", u4: "", u5: "", u6: "", u7: "", u8: "", u9: "" }
};

function pimbleStore(source) {
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document);
  var android = /Android/.test(ua);
  if (android && PIMBLE.playLive) {
    return PIMBLE.play + "&referrer=" + encodeURIComponent("utm_source=" + source + "&utm_medium=link");
  }
  if (ios && PIMBLE.appStore) {
    return PIMBLE.appStore + (PIMBLE.appStore.indexOf("?") < 0 ? "?" : "&") + "ct=" + source;
  }
  return "";
}

// Called by the small redirect pages (/qr, /yt, /short, /book, /book/u1 ... /get-book).
function pimbleGo(source, home, unit) {
  var to = "";
  if (source === "get-book") to = PIMBLE.book;
  else if (unit) to = PIMBLE.playlists[unit] || "";
  else to = pimbleStore(source);
  if (!to) to = home + "?from=" + source + (source === "get-book" ? "#book" : "#get");
  location.replace(to);
}
