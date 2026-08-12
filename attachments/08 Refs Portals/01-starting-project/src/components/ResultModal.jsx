export default function ResultModal({ result, targetTime, timeDiff, onReset, ref }) {
    return (
        <dialog className="result-modal" ref={ref}>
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