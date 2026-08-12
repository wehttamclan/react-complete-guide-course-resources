import { useImperativeHandle, useRef } from "react";

export default function ResultModal({ result, targetTime, timeDiff, onReset, ref }) {
    const dialogRef = useRef();

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialogRef.current.showModal();
            }
        }
    });

    return (
        <dialog className="result-modal" ref={dialogRef}>
            <h2>{result}</h2>
            <progress></progress>
            <p>The target time was <strong>{targetTime} seconds</strong>!</p>
            <p>You stopped the time with <strong>{timeDiff} seconds left</strong>!</p>
            <form action="">
                <button>OK BUTTON</button>
            </form>
        </dialog>
    )
}