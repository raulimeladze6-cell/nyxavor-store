"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Copy, Download, LogOut, RefreshCw, Search, X } from "lucide-react";

type OrderItem = {
  name: string;
  price: number;
  quantity: number;
  slug?: string;
};

type Order = {
  id: string;
  created_at: string;
  customer_name: string;
  email: string;
  phone: string;
  total_amount: number;
  status: string;
  address?: string;
  notes?: string;
  items?: OrderItem[];
};

const TOKEN_KEY = "nyxavor-admin-token";
const STATUSES = ["pending", "processing", "shipped", "completed", "cancelled"];

const STATUS_LABEL: Record<string, string> = {
  pending: "მოლოდინში",
  processing: "მუშავდება",
  shipped: "გაგზავნილია",
  completed: "დასრულებულია",
  cancelled: "გაუქმებულია",
};

const STATUS_COLOR: Record<string, string> = {
  pending: "#fbbf24",
  processing: "#c084fc",
  shipped: "#60a5fa",
  completed: "#34d399",
  cancelled: "#f87171",
};

// ფერები ფიქსირებულია, რომ ადმინი თემაზე არ იყოს დამოკიდებული
const C = {
  bg: "#0b0f19",
  panel: "#131a29",
  panel2: "#1b2438",
  line: "#2a3550",
  text: "#e5e7eb",
  muted: "#9ca3af",
  accent: "#fb923c",
};

const usd = (n: number) => `$${Number(n || 0).toFixed(2)}`;

// CSV უჯრა: ფორმულების ინექციისგან დაცვით (=, +, -, @ დასაწყისში)
const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

function exportCsv(rows: Order[]) {
  const header = [
    "ID",
    "Date",
    "Status",
    "Customer",
    "Email",
    "Phone",
    "Address",
    "Notes",
    "Items",
    "Total USD",
  ];
  const lines = rows.map((o) =>
    [
      o.id,
      new Date(o.created_at).toISOString(),
      o.status,
      o.customer_name,
      o.email,
      o.phone,
      o.address || "",
      o.notes || "",
      (o.items || []).map((i) => `${i.name} x${i.quantity}`).join("; "),
      Number(o.total_amount).toFixed(2),
    ]
      .map(csvCell)
      .join(","),
  );
  const csv = "\uFEFF" + [header.map(csvCell).join(","), ...lines].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [tokenInput, setTokenInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [notice, setNotice] = useState("");
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  // შენახული ტოკენი (მხოლოდ ამ ბრაუზერის ჩანართისთვის)
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(TOKEN_KEY);
      if (saved) setToken(saved);
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setToken("");
    setOrders([]);
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {}
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2500);
  };

  const fetchOrders = useCallback(
    async (tk: string) => {
      if (!tk) return;
      setLoading(true);
      try {
        const res = await fetch("/api/admin/orders", {
          headers: { Authorization: `Bearer ${tk}` },
        });
        if (res.status === 401) {
          logout();
          setAuthError("არასწორი ტოკენი");
          return;
        }
        const data = await res.json();
        if (Array.isArray(data.orders)) {
          setOrders(data.orders);
          setUpdatedAt(new Date());
          setAuthError("");
        } else if (data.error) {
          setAuthError(String(data.error));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [logout],
  );

  // შეკვეთების ჩატვირთვა და ავტომატური განახლება ყოველ 30 წამში
  useEffect(() => {
    if (!token) return;
    fetchOrders(token);
    const id = setInterval(() => fetchOrders(token), 30000);
    return () => clearInterval(id);
  }, [token, fetchOrders]);

  // Esc ხურავს ფანჯარას
  useEffect(() => {
    if (!selectedOrder) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedOrder(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedOrder]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const value = tokenInput.trim();
    if (!value) return;
    setAuthError("");
    setToken(value);
    setTokenInput("");
    try {
      sessionStorage.setItem(TOKEN_KEY, value);
    } catch {}
  };

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
        );
        setSelectedOrder((prev) =>
          prev && prev.id === orderId ? { ...prev, status: newStatus } : prev,
        );
        flash("სტატუსი შეიცვალა");
      } else if (res.status === 401) {
        logout();
        setAuthError("არასწორი ტოკენი");
      } else {
        flash("შეცდომა: სტატუსი ვერ შეიცვალა");
      }
    } catch (err) {
      console.error(err);
      flash("შეცდომა: სტატუსი ვერ შეიცვალა");
    }
  };

  const copy = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => flash("დაკოპირდა"))
      .catch(() => flash("კოპირება ვერ მოხერხდა"));
  };

  // სტატუსების რაოდენობა
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    orders.forEach((o) => {
      c[o.status] = (c[o.status] || 0) + 1;
    });
    return c;
  }, [orders]);

  // ძებნა და ფილტრი
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (!q) return true;
      return [o.id, (o as any).order_number, o.customer_name, o.email, o.phone]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [orders, query, statusFilter]);

  const statusSelect = (order: Order) => (
    <select
      value={order.status}
      onChange={(e) => updateStatus(order.id, e.target.value)}
      aria-label="სტატუსი"
      className="cursor-pointer rounded-lg border px-2 py-1.5 text-sm font-semibold focus:outline-none"
      style={{
        backgroundColor: C.panel2,
        borderColor: C.line,
        color: STATUS_COLOR[order.status] || C.text,
      }}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s} style={{ color: "#111827" }}>
          {STATUS_LABEL[s]}
        </option>
      ))}
    </select>
  );

  // შესვლის ფორმა
  if (!token) {
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">ადმინ პანელი</h1>
        <p className="mt-2 text-sm opacity-70">
          შეიყვანე ადმინისტრატორის ტოკენი
        </p>
        <form onSubmit={handleLogin} className="mt-6 space-y-3">
          <input
            type="password"
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            autoComplete="off"
            placeholder="ADMIN_TOKEN"
            className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--text)",
            }}
          />
          {authError && (
            <p className="text-sm font-semibold text-red-500">{authError}</p>
          )}
          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
          >
            შესვლა
          </button>
        </form>
        <Link
          href="/"
          className="mt-6 inline-block text-sm opacity-70 hover:opacity-100"
        >
          ← მთავარ გვერდზე დაბრუნება
        </Link>
      </main>
    );
  }

  return (
    <main
      className="mx-auto my-4 max-w-6xl rounded-2xl px-3 py-6 sm:my-6 sm:px-5 sm:py-8"
      style={{ backgroundColor: C.bg, color: C.text }}
    >
      {/* ზედა ზოლი */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="text-2xl font-extrabold sm:text-3xl"
            style={{ color: C.accent }}
          >
            ადმინ პანელი
          </h1>
          <p className="text-xs" style={{ color: C.muted }}>
            შეკვეთები: {orders.length}
            {updatedAt && ` · განახლდა ${updatedAt.toLocaleTimeString()}`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => fetchOrders(token)}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm transition hover:opacity-80"
            style={{ backgroundColor: C.panel2 }}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            განახლება
          </button>
          <button
            onClick={() => exportCsv(visible)}
            disabled={visible.length === 0}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm transition hover:opacity-80 disabled:opacity-40"
            style={{ backgroundColor: C.panel2 }}
          >
            <Download className="h-4 w-4" />
            CSV
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm transition hover:opacity-80"
            style={{ backgroundColor: C.panel2 }}
          >
            <LogOut className="h-4 w-4" />
            გასვლა
          </button>
        </div>
      </div>

      {notice && (
        <p
          role="status"
          className="mb-4 rounded-lg px-3 py-2 text-sm font-semibold"
          style={{ backgroundColor: C.panel2, color: C.accent }}
        >
          {notice}
        </p>
      )}

      {/* სტატუსების ბარათები */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(statusFilter === s ? "all" : s)}
            className="rounded-xl border p-3 text-left transition hover:opacity-90"
            style={{
              backgroundColor: C.panel,
              borderColor: statusFilter === s ? STATUS_COLOR[s] : C.line,
            }}
          >
            <p className="text-xs" style={{ color: C.muted }}>
              {STATUS_LABEL[s]}
            </p>
            <p
              className="text-2xl font-black"
              style={{ color: STATUS_COLOR[s] }}
            >
              {counts[s] || 0}
            </p>
          </button>
        ))}
      </div>

      {/* ძებნა და ფილტრი */}
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: C.muted }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ძებნა: ნომერი, სახელი, ელფოსტა, ტელეფონი"
            aria-label="ძებნა"
            className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            style={{
              backgroundColor: C.panel,
              borderColor: C.line,
              color: C.text,
            }}
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="ფილტრი სტატუსით"
          className="rounded-xl border px-3 py-2.5 text-sm focus:outline-none"
          style={{
            backgroundColor: C.panel,
            borderColor: C.line,
            color: C.text,
          }}
        >
          <option value="all" style={{ color: "#111827" }}>
            ყველა სტატუსი
          </option>
          {STATUSES.map((s) => (
            <option key={s} value={s} style={{ color: "#111827" }}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </div>

      {loading && orders.length === 0 ? (
        <p style={{ color: C.muted }}>იტვირთება...</p>
      ) : orders.length === 0 ? (
        <p style={{ color: C.muted }}>შეკვეთები ჯერ არ არის.</p>
      ) : visible.length === 0 ? (
        <p style={{ color: C.muted }}>ამ პირობით შეკვეთა ვერ მოიძებნა.</p>
      ) : (
        <>
          {/* კომპიუტერი: ცხრილი */}
          <div
            className="hidden overflow-x-auto rounded-2xl border md:block"
            style={{ backgroundColor: C.panel, borderColor: C.line }}
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr
                  className="border-b text-sm"
                  style={{ borderColor: C.line, color: C.muted }}
                >
                  <th className="p-4">ნომერი</th>
                  <th className="p-4">მომხმარებელი</th>
                  <th className="p-4">თანხა</th>
                  <th className="p-4">სტატუსი</th>
                  <th className="p-4">თარიღი</th>
                  <th className="p-4 text-right">მოქმედება</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b last:border-0"
                    style={{ borderColor: C.line }}
                  >
                    <td
                      className="p-4 font-mono text-xs"
                      style={{ color: C.accent }}
                    >
                      #{(order as any).order_number || String(order.id).slice(0, 8)}
                    </td>
                    <td className="p-4">
                      <div className="font-semibold">{order.customer_name}</div>
                      <div className="text-xs" style={{ color: C.muted }}>
                        {order.email}
                      </div>
                    </td>
                    <td className="p-4 font-bold" style={{ color: C.accent }}>
                      {usd(order.total_amount)}
                    </td>
                    <td className="p-4">{statusSelect(order)}</td>
                    <td className="p-4 text-xs" style={{ color: C.muted }}>
                      {new Date(order.created_at).toLocaleString()}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="rounded-xl px-3 py-1.5 text-xs font-bold transition hover:opacity-80"
                        style={{ backgroundColor: C.panel2 }}
                      >
                        დეტალები
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ტელეფონი: ბარათები */}
          <div className="space-y-3 md:hidden">
            {visible.map((order) => (
              <div
                key={order.id}
                className="space-y-3 rounded-2xl border p-4"
                style={{ backgroundColor: C.panel, borderColor: C.line }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs"
                    style={{ color: C.accent }}
                  >
                    #{(order as any).order_number || String(order.id).slice(0, 8)}
                  </span>
                  <span className="text-xs" style={{ color: C.muted }}>
                    {new Date(order.created_at).toLocaleString()}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">{order.customer_name}</p>
                  <p className="break-all text-xs" style={{ color: C.muted }}>
                    {order.email}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-lg font-black"
                    style={{ color: C.accent }}
                  >
                    {usd(order.total_amount)}
                  </span>
                  {statusSelect(order)}
                </div>
                <button
                  onClick={() => setSelectedOrder(order)}
                  className="w-full rounded-xl py-2 text-sm font-bold transition hover:opacity-80"
                  style={{ backgroundColor: C.panel2 }}
                >
                  დეტალები
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* დეტალების ფანჯარა */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center sm:p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="შეკვეთის დეტალები"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-t-2xl border p-5 shadow-xl sm:rounded-2xl sm:p-6"
            style={{
              backgroundColor: C.panel,
              borderColor: C.line,
              color: C.text,
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-xl font-bold" style={{ color: C.accent }}>
                  შეკვეთის დეტალები
                </h3>
                <button
                  onClick={() => copy(selectedOrder.id)}
                  className="mt-1 flex items-center gap-1 break-all text-left font-mono text-xs"
                  style={{ color: C.muted }}
                  title="ნომრის კოპირება"
                >
                  {selectedOrder.id}
                  <Copy className="h-3 w-3 shrink-0" />
                </button>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="დახურვა"
                className="rounded-lg p-2 transition hover:opacity-70"
                style={{ backgroundColor: C.panel2 }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm" style={{ color: C.muted }}>
                სტატუსი
              </span>
              {statusSelect(selectedOrder)}
            </div>

            <div className="space-y-2 text-sm">
              <p>
                <span style={{ color: C.muted }}>მყიდველი:</span>{" "}
                {selectedOrder.customer_name}
              </p>
              <p className="break-all">
                <span style={{ color: C.muted }}>ელფოსტა:</span>{" "}
                <a
                  href={`mailto:${selectedOrder.email}`}
                  className="underline"
                  style={{ color: C.accent }}
                >
                  {selectedOrder.email}
                </a>{" "}
                <button
                  onClick={() => copy(selectedOrder.email)}
                  aria-label="ელფოსტის კოპირება"
                  className="inline-block align-middle"
                  style={{ color: C.muted }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </p>
              <p>
                <span style={{ color: C.muted }}>ტელეფონი:</span>{" "}
                <a
                  href={`tel:${selectedOrder.phone.replace(/[^\d+]/g, "")}`}
                  className="underline"
                  style={{ color: C.accent }}
                >
                  {selectedOrder.phone}
                </a>{" "}
                <button
                  onClick={() => copy(selectedOrder.phone)}
                  aria-label="ტელეფონის კოპირება"
                  className="inline-block align-middle"
                  style={{ color: C.muted }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </p>
              <p>
                <span style={{ color: C.muted }}>მისამართი:</span>{" "}
                {selectedOrder.address || "-"}{" "}
                {selectedOrder.address && (
                  <button
                    onClick={() => copy(selectedOrder.address || "")}
                    aria-label="მისამართის კოპირება"
                    className="inline-block align-middle"
                    style={{ color: C.muted }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                )}
              </p>
              <p>
                <span style={{ color: C.muted }}>შენიშვნა:</span>{" "}
                {selectedOrder.notes || "-"}
              </p>
              <p>
                <span style={{ color: C.muted }}>თარიღი:</span>{" "}
                {new Date(selectedOrder.created_at).toLocaleString()}
              </p>
            </div>

            <div className="border-t pt-3" style={{ borderColor: C.line }}>
              <h4 className="mb-2 text-sm font-bold" style={{ color: C.muted }}>
                შეკვეთილი პროდუქტები:
              </h4>
              <ul className="space-y-2 text-sm">
                {Array.isArray(selectedOrder.items) &&
                  selectedOrder.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between gap-3">
                      <span className="min-w-0">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="shrink-0 font-semibold">
                        {usd(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>

            <div
              className="flex items-center justify-between border-t pt-3 text-lg font-bold"
              style={{ borderColor: C.line }}
            >
              <span>სულ (USD):</span>
              <span style={{ color: C.accent }}>
                {usd(selectedOrder.total_amount)}
              </span>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full rounded-xl py-2.5 text-center font-bold transition hover:opacity-80"
              style={{ backgroundColor: C.panel2 }}
            >
              დახურვა
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
