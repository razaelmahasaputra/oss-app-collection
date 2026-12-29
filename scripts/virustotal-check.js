#!/usr/bin/env node
/**
 * VirusTotal Checker
 *
 * Cek keamanan sebuah repo URL menggunakan VirusTotal API v3.
 * Hasilnya bisa dipakai untuk field `verification.virusTotal` di frontmatter app Markdown.
 *
 * Penggunaan:
 *   node scripts/virustotal-check.js "https://github.com/user/repo"
 *   VT_API_KEY=xxx node scripts/virustotal-check.js "https://github.com/user/repo"
 *
 * Env:
 *   VT_API_KEY - API key VirusTotal (required)
 *
 * Output:
 *   - Ringkasan hasil scan (status, detections, scanId, dll.)
 *   - YAML snippet untuk field verification.virusTotal di frontmatter
 */

const API_BASE = "https://www.virustotal.com/api/v3";

function getApiKey() {
  const key = process.env.VT_API_KEY || process.env.VIRUSTOTAL_API_KEY;
  if (!key) {
    console.error("Error: VT_API_KEY belum di-set.");
    console.error("Jalankan: export VT_API_KEY='your-api-key'");
    process.exit(1);
  }
  return key;
}

async function getUrlId(url) {
  const encoder = new TextEncoder();
  const data = encoder.encode(url);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(digest));
  const hex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  // VirusTotal uses base64url of the SHA-256 hash for URL id
  return hex;
}

async function fetchUrlReport(url, apiKey) {
  const urlId = await getUrlId(url);
  const headers = {
    "x-apikey": apiKey,
    accept: "application/json",
  };

  // Check if report exists first
  const reportRes = await fetch(`${API_BASE}/urls/${urlId}`, { headers });

  if (reportRes.status === 404) {
    console.log("URL belum pernah di-scan. Memulai scan baru...");
    const scanRes = await fetch(`${API_BASE}/urls`, {
      method: "POST",
      headers: {
        "x-apikey": apiKey,
        accept: "application/json",
        "content-type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ url }),
    });

    if (!scanRes.ok) {
      throw new Error(`Scan request failed: ${scanRes.status} ${scanRes.statusText}`);
    }

    const scanData = await scanRes.json();
    console.log(`Scan dimulai. scan_id: ${scanData.id}`);
    console.log("Tunggu beberapa saat, lalu jalankan ulang untuk melihat hasil.");
    return null;
  }

  if (!reportRes.ok) {
    throw new Error(`Report request failed: ${reportRes.status} ${reportRes.statusText}`);
  }

  return await reportRes.json();
}

function formatVirusTotalResult(data) {
  const entity = data.data?.attributes || {};

  const detected = Object.entries(entity.last_analysis_results || {})
    .filter(([, res]) => res?.detection && res.detection !== 0)
    .map(([engine, res]) => `${engine}: ${res.detection}`)
    .slice(0, 20);

  const yaml = {
    verification: {
      virusTotal: {
        scannedAt: new Date().toISOString(),
        status: entity.last_analysis_stats?.malicious > 0 ? "malicious" : "clean",
        scanId: data.data?.id || "unknown",
        stats: entity.last_analysis_stats,
        detections: detected,
      },
    },
  };

  return {
    summary: {
      id: data.data?.id,
      status: entity.last_analysis_stats,
      detections: detected,
      createdAt: entity.created_at,
    },
    yaml,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const repoUrl = args.find((a) => a.startsWith("http"));

  if (!repoUrl) {
    console.error("Usage: node scripts/virustotal-check.js <repo-url>");
    console.error('Contoh: node scripts/virustotal-check.js "https://github.com/user/repo"');
    process.exit(1);
  }

  const apiKey = getApiKey();

  try {
    console.log(`Checking: ${repoUrl}`);
    console.log("Querying VirusTotal API...");

    const data = await fetchUrlReport(repoUrl, apiKey);

    if (!data) {
      console.log("\nBelum ada hasil. Jalankan ulang setelah beberapa menit.");
      return;
    }

    const { summary, yaml } = formatVirusTotalResult(data);

    console.log("\n=== Hasil VirusTotal ===");
    console.log(`scan_id: ${summary.id}`);
    console.log(`status: ${JSON.stringify(summary.status)}`);
    console.log(`created_at: ${summary.createdAt}`);
    console.log(`detections (${summary.detections.length}):`);
    if (summary.detections.length === 0) {
      console.log("  (tidak ada deteksi)");
    } else {
      summary.detections.forEach((d) => console.log(`  - ${d}`));
    }

    console.log("\n=== YAML untuk frontmatter ===");
    console.log("verification:");
    console.log("  virusTotal:");
    console.log(`    scannedAt: "${yaml.verification.virusTotal.scannedAt}"`);
    console.log(`    status: "${yaml.verification.virusTotal.status}"`);
    console.log(`    scanId: "${yaml.verification.virusTotal.scanId}"`);
    console.log("    stats:");
    if (yaml.verification.virusTotal.stats) {
      console.log(`      malicious: ${yaml.verification.virusTotal.stats.malicious ?? 0}`);
      console.log(`      suspicious: ${yaml.verification.virusTotal.stats.suspicious ?? 0}`);
      console.log(`      harmless: ${yaml.verification.virusTotal.stats.harmless ?? 0}`);
      console.log(`      undetected: ${yaml.verification.virusTotal.stats.undetected ?? 0}`);
    }
    console.log("    detections:");
    if (yaml.verification.virusTotal.detections.length === 0) {
      console.log("      []");
    } else {
      yaml.verification.virusTotal.detections.forEach((d) => console.log(`      - "${d}"`));
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();