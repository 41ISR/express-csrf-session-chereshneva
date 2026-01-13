import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "../store/useAuthStore"
import useAppStore from "../store/useAppStore"
import Leaderboard from "../components/Leaderboard"


const Index = () => {
    const {user} = useAuthStore()
    //const [clicks, setClicks] = useState(0)
    const navigate = useNavigate()
    const formRef = useRef(null)
    // const clickRef = useRef()
    const {currentClicks, setCurrentClicks} = useAppStore()



    

    useEffect(() => {
        const interval = setInterval(() => {
            formRef.current && handleSubmit()
        }, 5000)

        return () => {clearInterval(interval)}
    }, [])

    // useEffect(() => {
    //     clickRef.current = clicks
    // }, [clicks])


    useEffect(() => {
        console.log(user);
            setCurrentClicks(user.user.clicks)
        }, [user])

    const handleClick = () => {
        setCurrentClicks(currentClicks + 1)
    }

    const handleLogout = () => {
        navigate("/logout")
    }

    const handleSubmit = async (e) => {
        try {
            const res = await fetch("https://musical-enigma-69465q7xjwrr2r49v-3000.app.github.dev/click", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ clicks: useAppStore.getState().currentClicks })
            })

            if (!res.ok) throw new Error(res.statusText)

            console.log(clickRef); 

        } catch (error) {
            console.error(error)
        }
}

    return (
        <div className="container">

            <div className="header">
                <h1>🎮 Кликер Игра</h1>
                <div className="user-info">
                    <span><strong>{user.user.email}</strong></span>
                
                    <button className="logout-btn" onClick={handleLogout}>Выйти</button>
                    
                </div>
            </div>
            <div className="game-area">

                <div className="click-counter">
                    <h2>Твои клики</h2>
                    <div className="clicks-display">{currentClicks}</div>
                    <form onSubmit={(e) => e.preventDefault()} ref={formRef}>
                        <button className="click-button" onClick={handleClick}>👆 КЛИКНИ!</button>
                    </form>
                </div>

            <div className="leaderboad">
                <Leaderboard/>
            </div>

            </div>
        </div>
    )
}

export default Index