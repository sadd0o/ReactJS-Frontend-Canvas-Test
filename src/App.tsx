import { useEffect } from "react";
import { Stage, Layer, Rect } from "react-konva";
import { io } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";
import { useStore, Rectangle } from "./store";
import "./App.css"; // custom css

const socket = io("http://localhost:4000");

function App() {
  const { rectangles, addRectangle, updateRectangle, setRectangles } = useStore();

  useEffect(() => {
    socket.on("init", (rects: Rectangle[]) => setRectangles(rects));
    socket.on("rectangle:added", (rect: Rectangle) => addRectangle(rect));
    socket.on("rectangle:moved", (rect: Rectangle) => updateRectangle(rect));
  }, []);

  const handleAddRect = () => {
    const rect: Rectangle = {
      id: uuidv4(),
      x: Math.random() * 500,
      y: Math.random() * 350,
      width: 80,
      height: 50,
      color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
    };
    addRectangle(rect);
    socket.emit("rectangle:add", rect);
  };

  const handleDragMove = (e: any, rect: Rectangle) => {
    const updated = { ...rect, x: e.target.x(), y: e.target.y() };
    updateRectangle(updated);
    socket.emit("rectangle:move", updated);
  };

  return (
    <div className="app-container">
      <h1 className="title">🎨 Rectangle Board</h1>

      <div className="canvas-wrapper">
        {/* Add Rectangle Button (centered above canvas) */}
        <button onClick={handleAddRect} className="add-btn">
          ➕ Add Rectangle
        </button>

        {/* Canvas */}
        <div className="canvas-container">
          <Stage width={700} height={500}>
            <Layer>
              {rectangles.map((rect) => (
                <Rect
                  key={rect.id}
                  x={rect.x}
                  y={rect.y}
                  width={rect.width}
                  height={rect.height}
                  fill={rect.color}
                  draggable
                  shadowBlur={5}
                  onDragMove={(e) => handleDragMove(e, rect)}
                />
              ))}
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
}

export default App;
