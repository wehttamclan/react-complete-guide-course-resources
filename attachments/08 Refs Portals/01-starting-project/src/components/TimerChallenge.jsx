import { useState, useRef } from "react";
import ResultModal from "./ResultModal";


export default function TimerChallenge({ title, targetTime }) {
    // when a button is clicked, start a timer.
    // when the button is clicked again, stop the timer, and compare it to targetTime.
    // when clicked again, reset the timer, and start it.

    const [timerStarted, setTimerStarted] = useState(false);
    const [timerExpired, setTimerExpired] = useState(false);

    let timerRef = useRef(null);
    let modalRef = useRef(undefined);

    function handleStart() {
        // setTimerStarted(false);
        setTimerExpired(false);

        timerRef.current = setTimeout(() => {
            setTimerExpired(true);
            setTimerStarted(false);
            modalRef.current.showModal();
        }, targetTime * 1000);

        setTimerStarted(true);
    }

    function handleStop() {
        clearTimeout(timerRef.current);
        setTimerStarted(false);
        setTimerExpired(false);
        modalRef.current.showModal();
    }

    function handleReset() {
        console.log('reset');
    }

    return (
        <>
            <ResultModal ref={modalRef}
                result={timerExpired ? 'You lost' : 'You won!'}
                targetTime={targetTime}
                timeDiff={0.1}
                onReset={handleReset} />
            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={!timerStarted ? handleStart : handleStop}>
                        {timerStarted ? 'Stop' : 'Start'} Challenge
                    </button>
                </p>
                <p className={timerStarted ? 'active' : undefined}>
                    {timerStarted ? 'Time is running...' : 'Timer inactive'}
                </p>
            </section>
        </>
    )
}