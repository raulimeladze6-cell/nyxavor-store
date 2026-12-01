"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/context/I18nContext";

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
  items?: Array<{
    name: string;
    price: number;
    quantity: number;
    slug?: string;
  }>;
};

const TOKEN_KEY = "nyxavor-admin-token";
const STATUSES = ["pending", "processing", "shipped", "completed", "cancelled"];

export default function AdminPage() {
  const { money } = useI18n();
  const [token, setToken] = useState("");
  const [tokenInput, setTokenInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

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
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
      } else if (res.status === 401) {
        logout();
        setAuthError("არასწორი ტოკენი");
      }
    } catch (err) {
      console.error(err);
    }
  };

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
            className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white hover:bg-orange-600 transition"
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
    <main className="mx-auto my-6 max-w-6xl rounded-2xl bg-gray-950 px-4 py-8 text-white">
      <div className="flex justify-between items-center mb-8 gap-3 flex-wrap">
        <h1 className="text-3xl font-extrabold text-pink-400">
          ადმინ პანელი - შეკვეთები
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => fetchOrders(token)}
            className="text-sm bg-gray-800 px-4 py-2 rounded-xl hover:bg-gray-700 transition"
          >
            განახლება
          </button>
          <button
            onClick={logout}
            className="text-sm bg-gray-800 px-4 py-2 rounded-xl hover:bg-gray-700 transition"
          >
            გასვლა
          </button>
        </div>
      </div>

      {loading && orders.length === 0 ? (
        <p className="text-gray-400">იტვირთება...</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-400">შეკვეთები ჯერ არ არის.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-700 bg-gray-900 shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 bg-gray-800/50 text-gray-400 text-sm">
                <th className="p-4">შეკვეთა ID</th>
                <th className="p-4">მომხმარებელი</th>
                <th className="p-4">თანხა</th>
                <th className="p-4">სტატუსი</th>
                <th className="p-4">თარიღი</th>
                <th className="p-4 text-right">მოქმედება</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-800/40 transition">
                  <td className="p-4 font-mono text-xs text-pink-400">
                    #{String(order.id).slice(0, 8)}
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-gray-200">
                      {order.customer_name}
                    </div>
                    <div className="text-xs text-gray-400">{order.email}</div>
                  </td>
                  <td className="p-4 font-bold text-pink-400">
                    {money(order.total_amount)}
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-sm text-yellow-400 font-semibold focus:outline-none cursor-pointer"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-xs text-gray-400">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="rounded-xl bg-gray-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-gray-700 transition"
                    >
                      დეტალები
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-gray-900 p-6 border border-gray-700 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-pink-400">
                შეკვეთის დეტალები
              </h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-white text-xl font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-sm text-gray-300 mb-4">
              <p>
                <span className="text-gray-400">მყიდველი:</span>{" "}
                {selectedOrder.customer_name} ({selectedOrder.email})
              </p>
              <p>
                <span className="text-gray-400">ტელეფონი:</span>{" "}
                {selectedOrder.phone}
              </p>
              <p>
                <span className="text-gray-400">მისამართი:</span>{" "}
                {selectedOrder.address || "-"}
              </p>
              <p>
                <span className="text-gray-400">შენიშვნა:</span>{" "}
                {selectedOrder.notes || "-"}
              </p>
            </div>

            <div className="border-t border-gray-800 pt-3 mb-4">
              <h4 className="font-bold text-sm text-gray-300 mb-2">
                შეკვეთილი პროდუქტები:
              </h4>
              <ul className="space-y-2 text-sm">
                {Array.isArray(selectedOrder.items) &&
                  selectedOrder.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex justify-between text-gray-200"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-semibold">
                        {money(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="border-t border-gray-800 pt-3 flex justify-between items-center font-bold text-lg mb-6">
              <span>სულ გადასახდელი:</span>
              <span className="text-pink-400">
                {money(selectedOrder.total_amount)}
              </span>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full rounded-xl bg-gray-800 py-2.5 text-center font-bold text-white hover:bg-gray-700 transition"
            >
              დახურვა
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
