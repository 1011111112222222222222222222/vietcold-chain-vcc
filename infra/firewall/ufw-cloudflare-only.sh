#!/usr/bin/env bash
# ============================================================================
# VIETNAMESE COLD CHAIN (VCC) - ORIGIN IP STEALTH FIREWALL (UFW)
# Ensures ports 80/443 ONLY accept traffic from Cloudflare's official IP ranges.
# Prevents attackers from bypassing Cloudflare WAF by attacking the origin IP.
# ============================================================================
set -euo pipefail

echo "[VCC Firewall] Configuring UFW to allow HTTP/HTTPS strictly from Cloudflare..."

# Cloudflare IPv4 CIDR ranges
CF_IPV4=(
  "173.245.48.0/20"
  "103.21.244.0/22"
  "103.22.200.0/22"
  "103.31.4.0/22"
  "141.101.64.0/18"
  "108.162.192.0/18"
  "190.93.240.0/20"
  "188.114.96.0/20"
  "197.234.240.0/22"
  "198.41.128.0/17"
  "162.158.0.0/15"
  "104.16.0.0/13"
  "104.24.0.0/14"
  "172.64.0.0/13"
  "131.0.72.0/22"
)

# Cloudflare IPv6 CIDR ranges
CF_IPV6=(
  "2400:cb00::/32"
  "2606:4700::/32"
  "2803:f800::/32"
  "2405:b500::/32"
  "2405:8100::/32"
  "2a06:98c0::/29"
  "2c0f:f248::/32"
)

for ip in "${CF_IPV4[@]}"; do
  ufw allow proto tcp from "$ip" to any port 80,443 comment "Cloudflare IPv4"
done

for ip6 in "${CF_IPV6[@]}"; do
  ufw allow proto tcp from "$ip6" to any port 80,443 comment "Cloudflare IPv6"
done

echo "[VCC Firewall] Done. Direct non-Cloudflare access to ports 80/443 is blocked."
