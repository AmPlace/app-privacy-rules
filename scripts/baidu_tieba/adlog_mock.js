// # id: tieba-adlog-mock-canary
// source: scripts/baidu_tieba/adlog_mock.js
// sha256: 331658084a8244dfeee412ced18727ba0a8cc86b2efe18d03f055b56ce164bde
// Provenance: app-privacy-workbench 2.0.0; verbatim audited white-box source below.
(function () {
  try {
    $done({
      response: {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          errno: "0",
          errmsg: "成功",
          server_time: "0",
          time: 0,
          ctime: 0,
          logid: 1,
          error_code: "0"
        })
      }
    });
  } catch (e) {
    $done({});
  }
})();

