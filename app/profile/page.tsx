"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/I18nContext";
import { useCart } from "@/context/CartContext";
import { createClient } from "@/utils/supabase/client";
import { products } from "@/data/products";

type OrderItem = {
  name: string;
  price: number;
  quantity: number;
  slug: string;
  emoji?: string;
};

type Order = {
  id: string;
  created_at: string;
  total_amount: number;
  status: string;
  address?: string;
  notes?: string;
  items?: OrderItem[];
};

const TEXT: Record<
  string,
  { error: string; delivery: string; policy: string }
> = {
  en: {
    error: "Something went wrong. Please try again.",
    delivery:
      "Delivery usually takes 8 to 50 days; these are estimates, not guaranteed dates.",
    policy: "Shipping Policy",
  },
  ka: {
    error: "რაღაც შეცდომა მოხდა. სცადეთ თავიდან.",
    delivery:
      "მიწოდებას ჩვეულებრივ სჭირდება 8-დან 50 დღემდე; ვადები სავარაუდოა და გარანტირებული არ არის.",
    policy: "მიწოდების პოლიტიკა",
  },
  de: {
    error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    delivery:
      "Die Lieferung dauert in der Regel 8 bis 50 Tage; das sind Schätzungen, keine garantierten Termine.",
    policy: "Versandkosten",
  },
  fr: {
    error: "Une erreur est survenue. Veuillez réessayer.",
    delivery:
      "La livraison prend généralement 8 à 50 jours ; ce sont des estimations, non garanties.",
    policy: "Politique de livraison",
  },
  ru: {
    error: "Что-то пошло не так. Попробуйте снова.",
    delivery:
      "Доставка обычно занимает от 8 до 50 дней; сроки ориентировочные и не гарантируются.",
    policy: "Политика доставки",
  },
  es: {
    error: "Algo salió mal. Inténtalo de nuevo.",
    delivery:
      "La entrega suele tardar de 8 a 50 días; son estimaciones, no fechas garantizadas.",
    policy: "Política de envío",
  },
};

// სტატუსს ცვლის სერვერი; წარმატების შემთხვევაში აბრუნებს ახალ სტატუსს
async function changeOrderStatus(
  orderId: string,
  action: "cancel" | "confirm_delivery",
): Promise<string | null> {
  try {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return null;

    const res = await fetch("/api/order/status", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ orderId, action }),
    });
    if (!res.ok) return null;

    const json = await res.json();
    return typeof json.status === "string" ? json.status : null;
  } catch {
    return null;
  }
}

const cardStyle = {
  backgroundColor: "var(--surface)",
  borderColor: "var(--line)",
  color: "var(--text)",
};
const innerStyle = {
  backgroundColor: "var(--surface-2)",
  borderColor: "var(--line)",
};

export default function ProfilePage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { money, lang, t, pick } = useI18n() as any;
  const { addItem } = useCart();
  const x = TEXT[lang] || TEXT.en;

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [confirmingDelivery, setConfirmingDelivery] = useState(false);

  useEffect(() => {
    // ძველი ბორბლიდან დარჩენილი კუპონები აღარ მუშაობს, ამიტომ ვშლით
    try {
      localStorage.removeItem("nyxavor_coupons");
    } catch {}

    if (!user) {
      setLoading(false);
      return;
    }

    async function fetchOrders() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user?.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
      setLoading(false);
    }

    fetchOrders();
  }, [user]);

  // Esc ხურავს ფანჯარას
  useEffect(() => {
    if (!selectedOrder) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedOrder(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedOrder]);

  // სახელი, ფოტო და ემოჯი მიმდინარე კატალოგიდან (თუ პროდუქტი ისევ არსებობს)
  const describeItem = (item: OrderItem) => {
    const product: any = products.find((p) => p.slug === item.slug);
    return {
      product,
      name: product ? pick(product.name) : item.name,
      image:
        (Array.isArray(product?.images) && product.images[0]) ||
        product?.image ||
        "",
      emoji: product?.emoji || item.emoji || "📦",
    };
  };

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleBuyAgain = (order: Order) => {
    if (order.items && Array.isArray(order.items)) {
      order.items.forEach((item) => {
        const d = describeItem(item);
        // ხელახლა ვყიდულობთ მხოლოდ იმას, რაც კატალოგში ისევ არის
        if (!d.product) return;
        for (let i = 0; i < (item.quantity || 1); i++) {
          addItem({
            slug: d.product.slug,
            name: d.name,
            price: d.product.price,
            emoji: d.emoji,
          });
        }
      });
    }
    setSelectedOrder(null);
    router.push("/cart");
  };

  const applyNewStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
    );
    setSelectedOrder((prev) =>
      prev && prev.id === orderId ? { ...prev, status: newStatus } : prev,
    );
  };

  const handleCancelOrder = async (orderId: string) => {
    setCancelling(true);
    const newStatus = await changeOrderStatus(orderId, "cancel");
    if (newStatus) {
      applyNewStatus(orderId, newStatus);
    } else {
      window.alert(x.error);
    }
    setCancelling(false);
  };

  const handleConfirmDelivery = async (orderId: string) => {
    setConfirmingDelivery(true);
    const newStatus = await changeOrderStatus(orderId, "confirm_delivery");
    if (newStatus) {
      applyNewStatus(orderId, newStatus);
    } else {
      window.alert(x.error);
    }
    setConfirmingDelivery(false);
  };

  const getStatusBadge = (statusStr: string) => {
    const status = statusStr?.toLowerCase();
    const base =
      "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold border";
    switch (status) {
      case "completed":
        return (
          <span
            className={`${base} bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-400`}
          >
            {t("statusCompleted")}
          </span>
        );
      case "shipped":
        return (
          <span
            className={`${base} bg-blue-500/10 text-blue-700 border-blue-500/30 dark:text-blue-400`}
          >
            {t("statusShipped")}
          </span>
        );
      case "processing":
        return (
          <span
            className={`${base} bg-purple-500/10 text-purple-700 border-purple-500/30 dark:text-purple-400`}
          >
            {t("statusProcessing")}
          </span>
        );
      case "cancelled":
        return (
          <span
            className={`${base} bg-red-500/10 text-red-700 border-red-500/30 dark:text-red-400`}
          >
            {t("statusCancelled")}
          </span>
        );
      default:
        return (
          <span
            className={`${base} bg-amber-500/10 text-amber-700 border-amber-500/30 dark:text-amber-400`}
          >
            {t("statusPending")}
          </span>
        );
    }
  };

  const renderTrackingTimeline = (statusStr: string) => {
    const status = statusStr?.toLowerCase();

    let currentStep = 0;
    if (status === "processing") currentStep = 1;
    else if (status === "shipped") currentStep = 2;
    else if (status === "completed") currentStep = 3;

    if (status === "cancelled") {
      return (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-xs font-bold text-red-600 dark:text-red-400">
          {t("statusCancelled")}
        </div>
      );
    }

    const steps = [
      t("stepPending"),
      t("stepProcessing"),
      t("stepShipped"),
      t("stepCompleted"),
    ];

    return (
      <div className="space-y-3 rounded-xl border p-4" style={innerStyle}>
        <p
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          {t("trackingTitle")}
        </p>

        <div className="relative flex items-start justify-between px-1 pt-1">
          <div
            className="absolute left-6 right-6 top-[18px] z-0 h-0.5"
            style={{ backgroundColor: "var(--line)" }}
          />
          <div
            className="absolute left-6 top-[18px] z-0 h-0.5 bg-orange-500 transition-all duration-500"
            style={{
              width: `calc((100% - 3rem) * ${Math.max(0, currentStep) / (steps.length - 1)})`,
            }}
          />

          {steps.map((stepName, index) => {
            const isCompleted = index <= currentStep;
            const isCurrent = index === currentStep;

            return (
              <div
                key={index}
                className="relative z-10 flex w-1/4 flex-col items-center"
              >
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    isCompleted
                      ? "bg-orange-500 text-white shadow"
                      : "border text-gray-500"
                  } ${isCurrent ? "scale-110 ring-2 ring-orange-400/50" : ""}`}
                  style={
                    isCompleted
                      ? undefined
                      : {
                          backgroundColor: "var(--surface)",
                          borderColor: "var(--line)",
                          color: "var(--muted-2)",
                        }
                  }
                >
                  {index + 1}
                </div>
                <span
                  className={`mt-1.5 text-center text-[10px] leading-tight ${
                    isCurrent ? "font-bold text-orange-500" : "font-medium"
                  }`}
                  style={
                    isCurrent
                      ? undefined
                      : {
                          color: isCompleted ? "var(--text)" : "var(--muted-2)",
                        }
                  }
                >
                  {stepName}
                </span>
              </div>
            );
          })}
        </div>

        {/* პატიოსანი ვადა: მხოლოდ გაუქმებულ და დასრულებულ შეკვეთებზე არ ჩანს */}
        {status !== "completed" && (
          <p className="text-[11px]" style={{ color: "var(--muted-2)" }}>
            {x.delivery}{" "}
            <Link
              href="/info/shipping"
              className="underline hover:text-orange-500"
            >
              {x.policy}
            </Link>
          </p>
        )}
      </div>
    );
  };

  if (!user) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">{t("authReq")}</h1>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white shadow-lg transition hover:bg-orange-600"
        >
          {t("backToShop")}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <h1 className="mb-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
        {t("profile")}
      </h1>

      {/* პირადი ინფორმაცია */}
      <div
        className="mb-8 rounded-2xl border p-5 shadow-sm sm:p-6"
        style={cardStyle}
      >
        <h2 className="mb-3 text-lg font-bold tracking-wide text-orange-500">
          {t("personalInfo")}
        </h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="break-all text-sm" style={{ color: "var(--muted)" }}>
            {t("email")}:{" "}
            <span
              className="ml-1 font-semibold"
              style={{ color: "var(--text)" }}
            >
              {user.email}
            </span>
          </p>
          <button
            onClick={() => signOut()}
            className="self-start rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2 text-xs font-bold text-red-600 transition duration-200 hover:bg-red-600 hover:text-white sm:self-auto dark:text-red-400"
          >
            {t("signOut")}
          </button>
        </div>
      </div>

      {/* შეკვეთები */}
      <h2 className="mb-4 text-xl font-bold tracking-tight sm:text-2xl">
        {t("ordersHistory")}
      </h2>

      {loading ? (
        <div className="rounded-2xl border p-8 text-center" style={cardStyle}>
          <p className="animate-pulse opacity-60">{t("loading")}</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border p-8 text-center" style={cardStyle}>
          <p className="opacity-70">{t("noOrders")}</p>
          <Link
            href="/catalog"
            className="mt-4 inline-block rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            {t("backToShop")}
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const first = order.items?.[0];
            const firstInfo = first ? describeItem(first) : null;
            const extra = (order.items?.length || 0) - 1;
            return (
              <div
                key={order.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedOrder(order)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedOrder(order);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between gap-3 rounded-2xl border p-4 shadow-sm transition duration-200 hover:border-orange-500/60 hover:shadow-md sm:flex-row sm:items-center sm:p-5"
                style={cardStyle}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {firstInfo && (
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl text-2xl"
                      style={{ backgroundColor: "var(--surface-2)" }}
                    >
                      {firstInfo.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={firstInfo.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span aria-hidden="true">{firstInfo.emoji}</span>
                      )}
                    </div>
                  )}
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-mono text-base font-bold text-orange-500">
                        #{(order as any).order_number || order.id.slice(0, 8)}
                      </p>
                      {getStatusBadge(order.status)}
                    </div>
                    <p
                      className="truncate text-xs"
                      style={{ color: "var(--muted-2)" }}
                    >
                      {new Date(order.created_at).toLocaleDateString()}
                      {firstInfo &&
                        ` · ${firstInfo.name}${extra > 0 ? ` +${extra}` : ""}`}
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between gap-2 border-t pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="text-lg font-black tracking-tight text-orange-500">
                    {money(order.total_amount)}
                  </span>
                  <span className="text-xs font-medium text-orange-500 transition duration-200 group-hover:translate-x-0.5">
                    {t("viewDetails")} &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* შეკვეთის დეტალები */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("orderDet")}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-t-2xl border p-5 shadow-2xl sm:rounded-2xl sm:p-6"
            style={cardStyle}
          >
            <div
              className="flex items-start justify-between gap-3 border-b pb-4"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="min-w-0 space-y-1">
                <h3 className="text-xl font-bold text-orange-500">
                  {t("orderDet")}
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className="break-all font-mono text-xs"
                    style={{ color: "var(--muted-2)" }}
                  >
                    {t("id")}: {selectedOrder.id}
                  </p>
                  <button
                    onClick={() => handleCopyId(selectedOrder.id)}
                    className="rounded border px-2 py-0.5 text-[10px] text-orange-500 transition hover:opacity-80"
                    style={innerStyle}
                  >
                    {copiedId ? t("copied") : t("copyId")}
                  </button>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                aria-label={t("close")}
                className="rounded-lg p-2 transition hover:opacity-70"
                style={{ backgroundColor: "var(--surface-2)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {renderTrackingTimeline(selectedOrder.status)}

            <div
              className="flex items-center justify-between gap-2 rounded-xl border p-3 text-xs"
              style={{ ...innerStyle, color: "var(--muted)" }}
            >
              <div>
                <span>{t("date")}: </span>
                <span className="font-medium" style={{ color: "var(--text)" }}>
                  {new Date(selectedOrder.created_at).toLocaleString()}
                </span>
              </div>
              <div>{getStatusBadge(selectedOrder.status)}</div>
            </div>

            <div className="space-y-2">
              <h4
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--muted)" }}
              >
                {t("products")}:
              </h4>
              <ul className="space-y-2 text-sm">
                {Array.isArray(selectedOrder.items) &&
                  selectedOrder.items.map((item, idx) => {
                    const d = describeItem(item);
                    return (
                      <li
                        key={idx}
                        className="flex items-center gap-3 rounded-lg border p-2.5"
                        style={innerStyle}
                      >
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg text-xl"
                          style={{ backgroundColor: "var(--surface)" }}
                        >
                          {d.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={d.image}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span aria-hidden="true">{d.emoji}</span>
                          )}
                        </div>
                        <span className="min-w-0 flex-1 font-medium">
                          {d.name}{" "}
                          <span className="font-bold text-orange-500">
                            × {item.quantity}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold">
                          {money(item.price * item.quantity)}
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>

            {selectedOrder.address && (
              <div
                className="border-t pt-3 text-sm"
                style={{ borderColor: "var(--line)" }}
              >
                <span
                  className="mb-1 block text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  {t("shippingAddr")}:
                </span>
                <p className="rounded-lg border p-2.5" style={innerStyle}>
                  {selectedOrder.address}
                </p>
              </div>
            )}

            {selectedOrder.notes && (
              <div
                className="border-t pt-3 text-sm"
                style={{ borderColor: "var(--line)" }}
              >
                <span
                  className="mb-1 block text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  {t("notes")}:
                </span>
                <p className="rounded-lg border p-2.5" style={innerStyle}>
                  {selectedOrder.notes}
                </p>
              </div>
            )}

            <div
              className="flex items-center justify-between border-t pt-4 text-lg font-bold"
              style={{ borderColor: "var(--line)" }}
            >
              <span>{t("totalPayable")}</span>
              <span className="text-xl font-black text-orange-500">
                {money(selectedOrder.total_amount)}
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {selectedOrder.status?.toLowerCase() === "shipped" && (
                <button
                  onClick={() => handleConfirmDelivery(selectedOrder.id)}
                  disabled={confirmingDelivery}
                  className="w-full rounded-xl bg-emerald-600 py-3 text-center font-bold text-white shadow-lg transition hover:bg-emerald-500 disabled:opacity-50"
                >
                  {confirmingDelivery
                    ? t("confirming")
                    : `✅ ${t("confirmDelivery")}`}
                </button>
              )}

              <button
                onClick={() => handleBuyAgain(selectedOrder)}
                className="w-full rounded-xl bg-orange-500 py-3 text-center font-bold text-white shadow-lg transition hover:bg-orange-600"
              >
                🔄 {t("buyAgain")}
              </button>

              {selectedOrder.status?.toLowerCase() === "pending" && (
                <button
                  onClick={() => handleCancelOrder(selectedOrder.id)}
                  disabled={cancelling}
                  className="w-full rounded-xl border border-red-500/30 bg-red-500/10 py-2.5 text-center text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50 dark:text-red-400"
                >
                  {cancelling ? t("cancelling") : t("cancelOrder")}
                </button>
              )}
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full rounded-xl py-2.5 text-center font-bold transition hover:opacity-80"
              style={{
                backgroundColor: "var(--surface-2)",
                color: "var(--muted)",
              }}
            >
              {t("close")}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
