import { useImperativeHandle, useRef } from "react";
import { createPortal } from 'react-dom';

export default function ResultModal({ targetTime, remainingTimeMs, onReset, ref }) {
    const dialogRef = useRef();
    const formattedRemainingTime = (remainingTimeMs / 1000).toFixed(2);
    const playerLost = remainingTimeMs <= 0;
    const playerScore = Math.round(100 * (targetTime - (remainingTimeMs / 1000)) / targetTime);

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialogRef.current.showModal();
            }
        }
    });


    return createPortal(
        <dialog className="result-modal" ref={dialogRef} onClose={onReset}>
            {playerLost ? <h2>You Lost</h2> : <h2>Your score is {playerScore}</h2>}
            <progress></progress>
            <p>The target time was <strong>{targetTime} seconds</strong>!</p>
            {playerLost
                ? <p>You ran out of time, sorry!</p>
                : <p>You stopped the time with <strong>{formattedRemainingTime} seconds left</strong>!</p>
            }
            <form action="">
                <button onClick={onReset}>OK BUTTON</button>
            </form>
        </dialog>
        , document.getElementById("modal"));
}