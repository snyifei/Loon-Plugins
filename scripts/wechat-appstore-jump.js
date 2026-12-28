// 微信内打开 App Store 链接：拦截 apps.apple.com，弹窗跳转到 App Store
const url = $request.url;
const target = url.replace(/^https:\/\/apps\.apple\.com/, "itms-apps://apps.apple.com");
if (typeof $notification !== "undefined") {
  $notification.post("App Store 链接", "点击跳转到 App Store", url, { openUrl: target });
}
const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:-apple-system;text-align:center;padding-top:40vh"><a href="${target}" style="font-size:20px">点击打开 App Store</a><script>location.href="${target}";</script></body></html>`;
$done({ response: { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" }, body: html } });
