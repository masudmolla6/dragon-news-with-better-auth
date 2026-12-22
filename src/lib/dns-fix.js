import dns from "node:dns";

// শুধু নিজের computer-এ DNS বদলাবে, Vercel-এ না
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}