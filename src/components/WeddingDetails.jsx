
import React, { useEffect, useState } from "react";
// import flowerImage from "../assets/flower3.jpg";
import "./WeddingDetails.css";

// WEDDING DATE
const weddingDate = new Date(2027, 1, 21, 18, 0, 0);
{/* <div className="ceremony-flowers">
                        <img
                          src={flowerImage}
                          alt="Burgundy and ivory wedding flowers"
                        />
                      </div> */}

// Schedule information
const schedule = [
  { time: "12:00", event: "Guests arrive and are seated" },
  { time: "12:30", event: "Processional and vows" },
  { time: "13:00", event: "Wedding lunch served", icon: "🎂" },
  { time: "14:30", event: "Cutting of the cake" },
  { time: "15:00", event: "First dance" },

];

// Calendar days
const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function getCalendarDays() {
  const year = 2027;
  const month = 12;

  const firstDay = new Date(year, month, 1);
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Convert Sunday-first to Monday-first
  const offset = (firstDay.getDay() + 6) % 7;

  return [
    ...Array(offset).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];
}

// RECEPTION INFO
export function ReceptionInfo() {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const updateCountdown = () => {
      const difference = weddingDate.getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const calendarDays = getCalendarDays();

  const addToCalendar = () => {
    const event = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "UID:wedding-reception-2027@example.com",
      "DTSTART:20270621T180000",
      "DTEND:20270622T010000",
      "SUMMARY:Wedding Reception",
      "DESCRIPTION:Join us to celebrate our wedding!",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([event], {
      type: "text/calendar;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "wedding-reception.ics";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="reception-section">

      <div className="reception-card">

        <h2>RECEPTION INFO</h2>

        <p className="reception-intro">
          THE RECEPTION WILL TAKE PLACE AT:
        </p>

        <div className="reception-day">
          <span>12:00</span>
          <span>Sunday</span>
        </div>

        <div className="reception-date">
          <span className="date-number">21</span>
          <div className="date-details">
            <span>January</span>
            <span>2027</span>
          </div>
        </div>

        <div className="reception-times">
          <div>
            <span>WELCOME</span>
            <strong>12:00</strong>
          </div>

          <div>
            <span>RECEPTION</span>
            <strong>13:30</strong>
          </div>
        </div>

        <div className="countdown-area">
          <p>Countdown</p>

          {timeLeft ? (
            <div className="countdown">
              {timeLeft.days} days{" "}
              {timeLeft.hours} hours{" "}
              {timeLeft.minutes} min{" "}
              {timeLeft.seconds} sec
            </div>
          ) : (
            <div className="countdown">
              The celebration has begun!
            </div>
          )}
        </div>

        <div className="calendar-card">

          <h3>January 2027</h3>

          <div className="calendar-grid">

            {weekdays.map((day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            ))}

            {calendarDays.map((day, index) => (
              <div className="calendar-day" key={index}>
                {day && (
                  <span className={day === 21 ? "wedding-day" : ""}>
                    {day}
                  </span>
                )}
              </div>
            ))}

          </div>
        </div>

        <button
          className="calendar-button"
          onClick={addToCalendar}
        >
          Add to Calendar
        </button>

      </div>
    </section>
  );
}

// WEDDING DAY SCHEDULE
export function WeddingSchedule() {
  return (
    <section className="schedule-section">

      <div className="schedule-card">

        <h2>WEDDING DAY SCHEDULE</h2>

        <div className="timeline">

          {schedule.map((item, index) => (
            <div className="timeline-item" key={index}>

              <div className="timeline-icon">
                {item.icon || ""}
              </div>

              <div className="timeline-time">
                {item.time}
              </div>

              <div className="timeline-dot"></div>

              <div className="timeline-event">
                {item.event}
              </div>
              

            </div>
            
          ))}

        </div>

      </div>

    </section>
  );
}

// GUESTBOOK
export function Guestbook() {
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");

  const [messages, setMessages] = useState([
   
    {
      name: "yeti",
      wish: "To the two of you: may you argue rarely, forgive quickly and dance often.",
      date: "9/2/2027, 1:00:00 PM",
    },
    {
      name: "teki",
      wish: "Congratulations on finding each other. The rest is just details.",
      date: "9/3/2027, 2:00:00 PM",
    },
  ]);

  const sendWish = (event) => {
    event.preventDefault();

    if (!name.trim() || !wish.trim()) return;

    const newMessage = {
      name: name.trim(),
      wish: wish.trim(),
      date: new Date().toLocaleString(),
    };

    setMessages((prev) => [newMessage, ...prev]);

    setName("");
    setWish("");
  };

  return (
    <section className="guestbook-section">

      <div className="guestbook-form-card">

        <h2>GUESTBOOK</h2>

        <form onSubmit={sendWish}>

          <input
            type="text"
            placeholder="Enter your name*"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <textarea
            placeholder="Enter your wishes*"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            required
          />

          <div className="guestbook-actions">
            <span className="guestbook-heart">♡</span>

            <button type="submit">
              SEND WISHES
            </button>
          </div>

        </form>

      </div>

      <div className="guestbook-messages">

        {messages.map((message, index) => (
          <article className="guest-message" key={index}>

            <div className="guest-message-header">
              <strong>{message.name}</strong>
              <span>{message.date}</span>
            </div>

            <p>{message.wish}</p>

          </article>
        ))}

      </div>

    </section>
  );
}
