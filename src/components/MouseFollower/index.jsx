import { useState, useEffect } from "react"
import "./style.css"

export default function MouseFollower() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div className="MouseFollower" style={{ left: mousePosition.x, top: mousePosition.y }}>
      <div></div>
    </div>
  )
}
