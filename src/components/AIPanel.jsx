
import { useMemo } from "react";

export default function AIPanel({ tasks = [], selectedDate }) {
  const analysis = useMemo(() => {
    const now = new Date();

    const total = tasks.length;
    const completed = tasks.filter((task) => task.done);
    const pending = tasks.filter((task) => !task.done);

    const getDeadline = (task) => {
      if (!task.dueDate) return null;

      return new Date(
        `${task.dueDate}T${task.dueTime || "23:59"}:00`
      );
    };

    const overdue = pending.filter((task) => {
      const deadline = getDeadline(task);
      return deadline && deadline < now;
    });

    const upcoming = pending.filter((task) => {
      const deadline = getDeadline(task);

      if (!deadline || deadline < now) return false;

      const hoursLeft =
        (deadline.getTime() - now.getTime()) / 3600000;

      return hoursLeft <= 24;
    });

    const priorityOrder = {
      high: 0,
      medium: 1,
      low: 2,
    };

    const prioritizedTasks = [...pending].sort((a, b) => {
      const aDeadline = getDeadline(a);
      const bDeadline = getDeadline(b);

      const aOverdue = aDeadline && aDeadline < now;
      const bOverdue = bDeadline && bDeadline < now;

      if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;

      const aUrgent = aDeadline && aDeadline - now <= 86400000;
      const bUrgent = bDeadline && bDeadline - now <= 86400000;

      if (aUrgent !== bUrgent) return aUrgent ? -1 : 1;

      const priorityDifference =
        (priorityOrder[a.priority] ?? 1) -
        (priorityOrder[b.priority] ?? 1);

      if (priorityDifference !== 0) return priorityDifference;

      return (aDeadline?.getTime() ?? Infinity) -
        (bDeadline?.getTime() ?? Infinity);
    });

    const productivity =
      total === 0
        ? 0
        : Math.round((completed.length / total) * 100);

    let dailyAdvice;
    let productivityAdvice;

    if (pending.length === 0 && total > 0) {
      dailyAdvice =
        "Harika! Bugünkü bütün görevlerini tamamladın. Yarın için kısa bir plan hazırlayabilir veya dinlenebilirsin.";
    } else if (pending.length >= 5) {
      dailyAdvice =
        "Bugün yoğun bir programın var. Önce en acil görevine odaklan. Büyük işleri küçük adımlara bölerek ilerle.";
    } else if (pending.length > 0) {
      dailyAdvice =
        "Görev sayın yönetilebilir görünüyor. En önemli işinden başla ve görevlerini sırayla tamamla.";
    } else {
      dailyAdvice =
        "Bugün henüz görev eklememişsin. Önceliklerini belirleyerek küçük bir günlük plan oluşturabilirsin.";
    }

    if (overdue.length > 0) {
      dailyAdvice += ` Süresi geçmiş ${overdue.length} görevi yeniden planlamanı öneriyorum.`;
    }

    if (productivity === 100 && total > 0) {
      productivityAdvice =
        "Bugünkü tüm görevlerini tamamladın. Emeğinin karşılığını vermek için kendine zaman ayır!";
    } else if (productivity >= 70) {
      productivityAdvice =
        "Çok iyi ilerliyorsun! Kalan görevlerini tamamlamak için kısa çalışma blokları kullanabilirsin.";
    } else if (productivity >= 40) {
      productivityAdvice =
        "Güzel bir ilerleme kaydettin. Dikkatini tek bir göreve vererek devam etmeyi deneyebilirsin.";
    } else if (total > 0) {
      productivityAdvice =
        "Henüz tamamlanan görev sayın az. Kendini zorlamadan küçük ve ulaşılabilir bir görevle başlayabilirsin.";
    } else {
      productivityAdvice =
        "Planına görev eklediğinde günlük ilerlemeni burada takip edebilirsin.";
    }

    return {
      total,
      completed: completed.length,
      pending,
      overdue,
      upcoming,
      prioritizedTasks,
      productivity,
      dailyAdvice,
      productivityAdvice,
    };
  }, [tasks]);

  const firstTask = analysis.prioritizedTasks[0];

  return (
    <div className="ai-panel">
      <h3>🤖 AI Asistan</h3>

      <p>📅 Analiz edilen tarih: {selectedDate}</p>
      <p>📊 Günlük verimlilik: %{analysis.productivity}</p>
      <p>✅ Tamamlanan: {analysis.completed}</p>
      <p>⏳ Bekleyen: {analysis.pending.length}</p>

      <div className="ai-box">
        <h4>📌 Günlük görev önerileri</h4>

        <p>{analysis.dailyAdvice}</p>

        {firstTask && (
          <p>
            <strong>Başlangıç önerisi:</strong>{" "}
            {firstTask.text} görevini küçük adımlara bölerek başla.
          </p>
        )}
      </div>

      <div className="ai-box">
        <h4>🎯 Görev önceliklendirme</h4>

        {firstTask ? (
          <>
            <p>Öncelikle şu göreve başlamanı öneriyorum:</p>
            <strong>{firstTask.text}</strong>

            {firstTask.priority === "high" && (
              <p>🔴 Bu görev yüksek öncelikli.</p>
            )}

            {analysis.overdue.length > 0 && (
              <p>
                ⚠️ Süresi geçmiş {analysis.overdue.length} görevin var.
              </p>
            )}

            {analysis.upcoming.length > 0 && (
              <p>
                ⏰ 24 saat içinde teslim edilmesi gereken{" "}
                {analysis.upcoming.length} görevin var.
              </p>
            )}
          </>
        ) : (
          <p>Önceliklendirilecek bekleyen görevin bulunmuyor.</p>
        )}
      </div>

      <div className="ai-box">
        <h4>💡 Verimlilik önerileri</h4>
        <p>{analysis.productivityAdvice}</p>
      </div>
    </div>
  );
}
