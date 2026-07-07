import { useState, useTransition } from "react";

export default function Dashboard() {
    const [text, setText] = useState("");
    const [list, setList] = useState([]);
    const [shouldThrow, setShouldThrow] = useState(false);

    const [isPending, startTransition] = useTransition();


    throw new Error("Dashboard render error");


    function handleChange(e) {
        const value = e.target.value;

        // High priority
        setText(value);

        // Low priority
        startTransition(() => {
            const newList = [];

            for (let i = 0; i < 5000; i++) {
                newList.push(value + " Item " + i);
            }

            setList(newList);
        });
    }

    return (
        <div style={{ padding: 20 }}>
            <h2>With useTransition</h2>

            <button
                type="button"
                onClick={() => setShouldThrow(true)}
                style={{ marginBottom: 16, padding: "8px 12px" }}
            >
                Trigger error boundary
            </button>

            <input
                value={text}
                onChange={handleChange}
                placeholder="Type something..."
            />

            {isPending && <h3>Loading...</h3>}

            <p>Total Items: {list.length}</p>

            <div
                style={{
                    height: 300,
                    overflow: "auto",
                    border: "1px solid black",
                    marginTop: 20,
                }}
            >
                {list.map((item, index) => (
                    <div key={index}>{item}</div>
                ))}
            </div>
        </div>
    );
}