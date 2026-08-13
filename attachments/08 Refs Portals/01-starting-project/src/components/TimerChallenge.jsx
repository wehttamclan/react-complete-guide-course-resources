import { useState, useRef } from "react";
import ResultModal from "./ResultModal";


export default function TimerChallenge({ title, targetTime }) {
    // when a button is clicked, start a timer.
    // when the button is clicked again, stop the timer, and compare it to targetTime.
    // when clicked again, reset the timer, and start it.

    const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
    const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;
    
    const intervalRef = useRef();
    let modalRef = useRef(undefined);

    // Component will be re-executed every 10 ms due to setInterval updating state.
    if (timeRemaining <= 0) {
        clearInterval(intervalRef.current);
        // WARNING: There is a danger of infinite loop updates when setting state when the component renders.
        modalRef.current.open();
    }

    function handleStart() {
        intervalRef.current = setInterval(() => {
            setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
        }, 10)
    }

    function handleStop() {
        clearInterval(intervalRef.current);
        modalRef.current.open();
    }

    function handleReset() {
        setTimeRemaining(targetTime * 1000);
    }

    return (
        <>
            <ResultModal ref={modalRef}
                targetTime={targetTime}
                remainingTimeMs={timeRemaining}
                onReset={handleReset}
            />
            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={!timerIsActive ? handleStart : handleStop}>
                        {timerIsActive ? 'Stop' : 'Start'} Challenge
                    </button>
                </p>
                <p className={timerIsActive ? 'active' : undefined}>
                    {timerIsActive ? 'Time is running...' : 'Timer inactive'}
                </p>
            </section>
        </>
    )
}