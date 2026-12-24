// # id: tieba-pv-mock-canary
// source: scripts/baidu_tieba/pv_mock.js
// sha256: f8d9c50d2f349969163180e449773bf6e934606262baeacce6130e940df49cc0
// Provenance: app-privacy-workbench 2.0.0; verbatim audited white-box source below.
(function () {
  try {
    $done({
      response: {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          use_duration: "1",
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

