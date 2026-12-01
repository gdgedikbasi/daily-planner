
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AIPanel from "../components/AIPanel";

describe("AIPanel analiz işlemleri", () => {
  // 1. Görev sayıları testi
  it("tamamlanan ve bekleyen görev sayılarını gösterir", () => {
    const tasks = [
      { id: 1, text: "Kitap oku", done: true, priority: "medium" },
      { id: 2, text: "Ders çalış", done: false, priority: "high" },
    ];

    render(<AIPanel tasks={tasks} selectedDate="2026-12-01" />);

    expect(screen.getByText("✅ Tamamlanan: 1")).toBeInTheDocument();
    expect(screen.getByText("⏳ Bekleyen: 1")).toBeInTheDocument();
  });

  // 2. Verimlilik yüzdesi testi
  it("günlük verimlilik yüzdesini doğru hesaplar", () => {
    const tasks = [
      { id: 1, text: "Kitap oku", done: true },
      { id: 2, text: "Ders çalış", done: false },
    ];

    render(<AIPanel tasks={tasks} selectedDate="2026-12-01" />);

    expect(screen.getByText("📊 Günlük verimlilik: %50")).toBeInTheDocument();
  });

  // 3. Öncelikli görev testi
  it("yüksek öncelikli görevi önce önerir", () => {
    const tasks = [
      {
        id: 1,
        text: "Kitap oku",
        done: false,
        priority: "low",
      },
      {
        id: 2,
        text: "Proje teslim et",
        done: false,
        priority: "high",
      },
    ];

    render(<AIPanel tasks={tasks} selectedDate="2026-12-01" />);

    expect(screen.getByText("Proje teslim et")).toBeInTheDocument();
    expect(screen.getByText("🔴 Bu görev yüksek öncelikli.")).toBeInTheDocument();
  });

  // 4. Bütün görevler tamamlandığında mesaj testi
  it("bütün görevler tamamlandığında tebrik mesajı gösterir", () => {
    const tasks = [
      { id: 1, text: "Kitap oku", done: true },
      { id: 2, text: "Ders çalış", done: true },
    ];

    render(<AIPanel tasks={tasks} selectedDate="2026-12-01" />);

    expect(
      screen.getByText(/Bugünkü tüm görevlerini tamamladın/)
    ).toBeInTheDocument();
  });
});
