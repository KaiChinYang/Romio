import React, { useState } from "react";
import "./App.css";

const floors = Array.from({ length: 10 }, (_, i) => i + 1);
const displayFloors = [...floors].reverse();
const rooms = [1, 2, 3, 4];

const userColors = [
  { id: "red", name: "使用者 A", color: "#ef4444" },
  { id: "blue", name: "使用者 B", color: "#3b82f6" },
  { id: "green", name: "使用者 C", color: "#22c55e" },
  { id: "yellow", name: "使用者 D", color: "#eab308" },
];

const createInitialAssignments = () => {
  const data = {};
  floors.forEach((floor) => {
    data[floor] = {
      1: null,
      2: null,
      3: null,
      4: null,
    };
  });
  return data;
};

function App() {
  const [selectedColor, setSelectedColor] = useState(userColors[0].id);
  const [assignments, setAssignments] = useState(createInitialAssignments);
  const [message, setMessage] = useState("");

  const handleRoomClick = (floor, room) => {
    setAssignments((prev) => {
      const currentFloorData = prev[floor];
      const currentRoomColor = currentFloorData[room];

      if (currentRoomColor === selectedColor) {
        const updated = {
          ...prev,
          [floor]: {
            ...currentFloorData,
            [room]: null,
          },
        };
        setMessage(`已取消 ${floor} 樓 ${room} 號房`);
        return updated;
      }

      const sameColorUsed = rooms.some(
        (r) => r !== room && currentFloorData[r] === selectedColor,
      );

      if (sameColorUsed) {
        setMessage(
          `${floor} 樓已經有人使用這個顏色了，同一層 1~4 房顏色不能重複`,
        );
        return prev;
      }

      const updated = {
        ...prev,
        [floor]: {
          ...currentFloorData,
          [room]: selectedColor,
        },
      };

      setMessage(`已將 ${floor} 樓 ${room} 號房設為 ${selectedColor}`);
      return updated;
    });
  };

  const clearFloor = (floor) => {
    setAssignments((prev) => ({
      ...prev,
      [floor]: {
        1: null,
        2: null,
        3: null,
        4: null,
      },
    }));
    setMessage(`已清空 ${floor} 樓`);
  };

  const resetAll = () => {
    setAssignments(createInitialAssignments());
    setMessage("已重置全部房間");
  };

  const getColorValue = (colorId) => {
    const match = userColors.find((item) => item.id === colorId);
    return match ? match.color : "#e5e7eb";
  };

  const getColorName = (colorId) => {
    const match = userColors.find((item) => item.id === colorId);
    return match ? match.name : "未分配";
  };

  return (
    <div className="app">
      <div className="container">
        <h1>房間分配系統</h1>
        <p className="subtitle">
          先選擇顏色，再點選房間。同一層的 1 / 2 / 3 / 4 顏色不可重複
        </p>

        <div className="toolbar">
          <div className="color-picker">
            <h2>選擇使用者顏色</h2>
            <div className="color-list">
              {userColors.map((user) => (
                <button
                  key={user.id}
                  className={`color-btn ${selectedColor === user.id ? "active" : ""}`}
                  onClick={() => setSelectedColor(user.id)}
                >
                  <span
                    className="color-dot"
                    style={{ backgroundColor: user.color }}
                  />
                  {user.name}
                </button>
              ))}
            </div>
          </div>

          <button className="reset-btn" onClick={resetAll}>
            全部重置
          </button>
        </div>

        {message && <div className="message">{message}</div>}

        <div className="legend">
          {userColors.map((user) => (
            <div key={user.id} className="legend-item">
              <span
                className="legend-color"
                style={{ backgroundColor: user.color }}
              />
              <span>{user.name}</span>
            </div>
          ))}
        </div>

        <div className="room-table-wrapper">
          <div className="room-table">
            <div className="table-header floor-col">樓層</div>
            {rooms.map((room) => (
              <div key={room} className="table-header">
                {room} 號房
              </div>
            ))}

            {displayFloors.map((floor) => (
              <React.Fragment key={floor}>
                <div className="floor-label-row">
                  <div className="floor-label">{floor} 樓</div>
                  <button
                    className="clear-floor-btn"
                    onClick={() => clearFloor(floor)}
                  >
                    清空
                  </button>
                </div>

                {rooms.map((room) => {
                  const roomColorId = assignments[floor][room];
                  const bgColor = roomColorId
                    ? getColorValue(roomColorId)
                    : "#f3f4f6";

                  return (
                    <button
                      key={`${floor}-${room}`}
                      className="room-cell"
                      style={{ backgroundColor: bgColor }}
                      onClick={() => handleRoomClick(floor, room)}
                    >
                      <div className="room-cell-title">{room} 號房</div>
                      <div className="room-cell-user">
                        {roomColorId ? getColorName(roomColorId) : "未分配"}
                      </div>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
