import { useEffect } from "react";

function About() {



    useEffect(() => {
        const timerId = setInterval(() => {
            console.log("start timer");
        }, 1000);

        return (() => {
            clearInterval(timerId);
            console.log("timer clean");
        })

    }, [])

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "30px",
            }}
        >
            About Page
        </div>
    );
}

export default About;