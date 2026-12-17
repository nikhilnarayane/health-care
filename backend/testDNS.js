
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dns.resolveSrv(
  "_mongodb._tcp.helthcare.nu9ekuo.mongodb.net",
  (err, addresses) => {
    if (err) {
      console.error("DNS Error:", err);
      return;
    }

    console.log("MongoDB SRV Records:", addresses);
  }
);
