import { useState } from "react";

export default function TimerChallenge({ title, targetTime }) {
    // when a button is clicked, start a timer.
    // when the button is clicked again, stop the timer, and compare it to targetTime.
    // when clicked again, reset the timer, and start it.
    
    const [timerStarted, setTimerExpired] = useState(false);
    const [timerExpired, setTimerExpired] = useState(false);

    function handleStartStop() {
        setTimeout(() => {
            setTimerExpired(true);
        }, targetTime * 1000);

        setTimerExpired(true);
    }


    return <section className="challenge">
        <h2>{title}</h2>
        {timerExpired ?? <p>You lost!</p>}
        <p className="challenge-time">
            {targetTime} second{targetTime > 1 ? 's' : '' }
        </p>
        <p>
            <button onClick={handleStartStop}>
                Start Challenge
            </button>
        </p>
        <p className="">
            Time is running... / Timer inactive
        </p>
    </section>
}