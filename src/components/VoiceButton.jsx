import { useState, useEffect, useRef } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

export default function VoiceButton({ onResult }) {
  const { axios } = useAppContext();

  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [supported, setSupported] = useState(true);
  const [transcript, setTranscript] = useState("");

  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);
  const axiosRef = useRef(axios);

  useEffect(() => {
    onResultRef.current = onResult;
    axiosRef.current = axios;
  }, [onResult, axios]);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = "fa-IR";
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      setListening(true);
      setTranscript("");
    };

    rec.onresult = async (event) => {
      let interimText = "";
      let finalText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalText += chunk;
        } else {
          interimText += chunk;
        }
      }

      setTranscript((finalText || interimText).trim());

      if (finalText.trim()) {
        setListening(false);
        setProcessing(true);
        toast.success(`شنیدم: ${finalText.trim()}`);

        try {
          const { data } = await axiosRef.current.post("/api/voice/parse", {
            text: finalText.trim(),
          });

          if (data?.success) {
            onResultRef.current?.(data);
          } else {
            toast.error(data?.message || "خطا در پردازش سفارش صوتی");
          }
        } catch (err) {
          console.error(err);
          toast.error("خطا در ارتباط با سرور");
        } finally {
          setProcessing(false);
        }
      }
    };

    rec.onerror = (e) => {
      console.error("SpeechRecognition error:", e);
      setListening(false);
      setProcessing(false);

      if (e.error === "not-allowed") {
        toast.error("لطفاً اجازه دسترسی به میکروفون را بدهید");
      } else if (e.error === "no-speech") {
        toast.error("صدایی شنیده نشد. دوباره تلاش کنید");
      } else if (e.error !== "aborted") {
        toast.error("مشکلی در تشخیص گفتار پیش آمد");
      }
    };

    rec.onend = () => {
      setListening(false);
    };

    recognitionRef.current = rec;

    return () => {
      try {
        rec.abort();
      } catch (_) {}
    };
  }, []);

  const startListening = () => {
    if (!supported) {
      toast.error(
        "مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند. از Chrome استفاده کنید."
      );
      return;
    }
    if (!recognitionRef.current || processing) return;

    try {
      recognitionRef.current.start();
    } catch (_) {
      setListening(false);
    }
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch (_) {}
    setListening(false);
  };

  const handleToggle = () => {
    if (listening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const statusLabel = processing
    ? "در حال بررسی سفارش..."
    : listening
    ? "در حال شنیدن..."
    : "آماده شنیدن";

  const helperText = processing
    ? "کمی صبر کنید، محصولات را با فروشگاه تطبیق می‌دهیم."
    : listening
    ? "نام محصول و تعداد را واضح بگویید (مثلاً: دو تا شیر و یک نان)"
    : "دکمه را لمس کنید و سفارش خود را به زبان ساده بگویید";

  return (
    <div
      dir="rtl"
      className="flex flex-col items-center justify-center rounded-[2.5rem]
        bg-gradient-to-br from-[#FFFDF7] via-white to-emerald-50/70
        border border-emerald-950/10 shadow-[0_20px_50px_-20px_rgba(6,78,59,0.14)]
        px-6 py-10 sm:px-10 sm:py-12 max-w-xl mx-auto"
    >
      {/* بج وضعیت */}
      <div
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border mb-8 ${
          processing
            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
            : listening
            ? "bg-amber-50 text-amber-900 border-amber-300"
            : "bg-white text-emerald-900 border-stone-200"
        }`}
      >
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            processing
              ? "bg-emerald-600 animate-spin"
              : listening
              ? "bg-amber-500 animate-ping"
              : "bg-emerald-500"
          }`}
        />
        <span>{statusLabel}</span>
      </div>

      {/* دکمه اصلی میکروفون با حلقه‌های نوری */}
      <div className="relative flex items-center justify-center my-2">
        {listening && (
          <>
            <span className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-amber-300/25 animate-ping" />
            <span className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-emerald-400/20 animate-pulse" />
          </>
        )}

        <button
          type="button"
          onClick={handleToggle}
          disabled={processing || !supported}
          aria-label={listening ? "توقف ضبط صدا" : "شروع سفارش صوتی"}
          className={`relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-full text-white
            flex flex-col items-center justify-center gap-2
            transition-all duration-300 cursor-pointer select-none
            disabled:opacity-70 disabled:cursor-not-allowed active:scale-95
            ${
              processing
                ? "bg-emerald-900 shadow-[0_20px_45px_-10px_rgba(6,78,59,0.35)]"
                : listening
                ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_22px_50px_-10px_rgba(217,119,6,0.45)] scale-105"
                : "bg-gradient-to-br from-emerald-600 to-emerald-800 hover:from-emerald-700 hover:to-emerald-900 shadow-[0_22px_50px_-12px_rgba(5,150,105,0.45)] hover:scale-105"
            }`}
        >
          {processing ? (
            <svg
              className="w-12 h-12 animate-spin text-[#FFFDF7]"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-90"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          ) : listening ? (
            /* آیکون توقف */
            <span className="w-11 h-11 rounded-xl bg-white/95 text-amber-700 flex items-center justify-center shadow-sm">
              <span className="w-4 h-4 rounded-sm bg-amber-700" />
            </span>
          ) : (
            /* آیکون میکروفون SVG تمیز */
            <svg
              className="w-14 h-14 text-[#FFFDF7]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15a3 3 0 01-3-3V6a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          )}

          <span className="text-sm font-black tracking-tight text-[#FFFDF7]">
            {processing ? "پردازش" : listening ? "توقف" : "صحبت کنید"}
          </span>
        </button>
      </div>

      {/* متن راهنما */}
      <p className="mt-8 text-base sm:text-lg font-extrabold text-emerald-950 text-center max-w-md leading-8">
        {helperText}
      </p>

      {/* نمایش زنده متن شنیده‌شده */}
      {transcript && (
        <div className="mt-5 w-full rounded-2xl bg-white border border-emerald-200/80 px-4 py-3 text-center">
          <span className="block text-[11px] font-bold text-stone-400 mb-1">
            متن تشخیص‌داده‌شده
          </span>
          <p className="text-sm sm:text-base font-extrabold text-emerald-900">
            «{transcript}»
          </p>
        </div>
      )}

      {/* هشدار عدم پشتیبانی مرورگر */}
      {!supported && (
        <div className="mt-5 w-full rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm font-bold text-amber-900 text-center">
          مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند. لطفاً از Google Chrome استفاده کنید.
        </div>
      )}
    </div>
  );
}
