const assert = require("node:assert/strict");
const http = require("node:http");
const path = require("node:path");
const { spawn } = require("node:child_process");

const root = path.join(__dirname, "..");
const base = "http://127.0.0.1:4199";
const server = spawn(process.execPath, ["server.js"], { cwd: root, env: { ...process.env, PORT: "4199" }, stdio: ["ignore", "ignore", "inherit"] });

function request(path, method = "GET", body) {
  return new Promise((resolve, reject) => {
    const req = http.request(`${base}${path}`, { method, headers: { "Content-Type": "application/json" } }, (res) => {
      let data = "";
      res.on("data", c => data += c);
      res.on("end", () => {
        const json = data ? JSON.parse(data) : {};
        if (res.statusCode >= 400) reject(new Error(json.error || data));
        else resolve(json);
      });
    });
    req.on("error", reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function waitForServer() {
  const started = Date.now();
  while (Date.now() - started < 10000) {
    try {
      await request("/api/bootstrap");
      return;
    } catch {
      await new Promise(r => setTimeout(r, 250));
    }
  }
  throw new Error("Server did not become ready.");
}

(async () => {
  await waitForServer();
  const customer = await request("/api/customers", "POST", { name: "Smoke Customer", state: "Tamil Nadu" });
  const supplier = await request("/api/suppliers", "POST", { name: "Smoke Supplier", state: "Tamil Nadu" });
  const product = await request("/api/products", "POST", { name: `Smoke Item ${Date.now()}`, sku: `SMK-${Date.now()}`, hsn_sac: "9983", gst_rate: 18, sale_price: 118, purchase_price: 80, opening_stock: 0, minimum_stock: 1 });
  await request("/api/purchases", "POST", { supplier_id: supplier.id, purchase_date: "2026-08-26", items: [{ product_id: product.id, quantity: 5, rate: 80, gst_rate: 18 }] });
  const invoice = await request("/api/invoices", "POST", { customer_id: customer.id, invoice_date: "2026-08-26", items: [{ product_id: product.id, quantity: 2, rate: 118, gst_rate: 18 }] });
  await request("/api/payments", "POST", { party_type: "customer", party_id: customer.id, document_type: "invoice", document_id: invoice.id, amount: 100, payment_date: "2026-08-26", payment_mode: "Cash" });
  const dashboard = await request("/api/dashboard");
  assert.ok(dashboard.cards.totalSales > 0);
  const inventory = await request("/api/inventory");
  assert.ok(inventory.some(row => row.reference_id === invoice.id && row.type === "Sale"));
  console.log("Smoke test passed");
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  server.kill();
});
