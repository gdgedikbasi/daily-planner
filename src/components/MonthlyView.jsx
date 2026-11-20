import {useState} from "react";

export default function MonthlyView({
    selectedDate,
    setSelectedDate,
    allTasks,
    setActive,
}) {
    const [currentMonth, setCurrentMonth]=useState(() =>{
        const[year,month]=selectedDate.split("-").map(Number);
        return new Date(year,month-1,1);
    });

    const year = currentMonth.getFullYear();
    const month =currentMonth.getMonth();

    const firstDay=new Date(year,month,1);
    const lastDay=new Date(year,month+1,0);

    //haftayı pazartesi gününden baslat
    const startOffset=(firstDay.getDay()+6)%7;
    const totalDays=lastDay.getDate();

    const days=[
        ...Array(startOffset).fill(null),
        ...Array.from({length:totalDays},(_,i)=>i+1),
    ];

    const formatDate=(day)=>{
        const m=String(month+1).padStart(2,"0");
        const d=String(day).padStart(2,"0");
        return `${year}-${m}-${d}`
    };

    const goToMonth=(amount)=>{
        setCurrentMonth(new Date(year,month+amount,1));
    };

    const today=new Date().toLocaleDateString("sv-SE");

    return(
        <div className="monthly-container">
            <div className="monthly-header">
                <button onClick={()=>goToMonth(-1)}>⬅️</button>

                <h2>
                    {currentMonth.toLocaleDateString("tr-TR",{
                        month:"long",
                        year:"numeric",
                    })}
                </h2>

                <button onClick={() => goToMonth(1)}>➡️</button>
            </div>

            <div className="monthly-grid">
                {["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"].map(
                    (day)=>(
                        <div className="monthly-weekday" key={day}>
                            {day}
                        </div>
                    )
                )}

                {days.map((day,index)=>{
                    if(!day){
                        return <div key={`empty-${index}`} />;
                    }

                    const date = formatDate(day);
                    const tasks = allTasks[date] || [];
                    const isSelected = date === selectedDate;
                    const isToday = date === today;

                    return (
                        <div
                            key={date}
                            className={`monthly-day
                                ${isSelected ? "selected-day" : ""}
                                ${isToday ? "today-day" : ""}`}
                            onClick={() => {
                                setSelectedDate(date);
                                setActive("today");
                            }}
                        >
                        <span>{day}</span>

                        {tasks.length > 0 && (
                            <div className="monthly-task-info">
                                <span>{tasks.length} görev</span>
                                <div className="monthly-dots">
                                    {tasks.slice(0, 4).map((task) => (
                                    <span
                                        key={task.id}
                                        className={
                                        task.done ? "task-dot completed" : "task-dot"
                                        }
                                    />
                                    ))}
                                </div>
                            </div>
                        )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}