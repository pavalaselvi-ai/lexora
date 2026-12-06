import { useEffect, useMemo, useRef, useState } from "react"
import "./App.css"
import questions from "./data/questions"

const GRID_SIZE = 10

// =========================
// SAVED PROGRESS (localStorage)
// =========================

const STORAGE_KEY = "lexora-progress"
const DIFFICULTY_ORDER = ["Easy", "Medium", "Hard"]

const progressKey = (theme, difficulty) => `${theme}|${difficulty}`

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved && typeof saved === "object" && saved.levels) return saved
  } catch {
    // ignore broken or blocked storage
  }
  return { levels: {}, last: null }
}

const THEMES = {
  Ocean: {
    emoji: "🌊",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85",
    description: "Dive into an underwater adventure!",
    className: "ocean",
  },

  Space: {
    emoji: "🚀",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85",
    description: "Explore the mysteries of space!",
    className: "space",
  },

  Geography: {
    emoji: "🌍",
    image:
      "https://images.unsplash.com/photo-1524666041070-9d87656c25bb?auto=format&fit=crop&w=900&q=85",
    description: "Travel around our amazing planet!",
    className: "geography",
  },

  Nature: {
    emoji: "🌲",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85",
    description: "Discover the beauty of nature!",
    className: "nature",
  },

  History: {
    emoji: "🏛️",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=900&q=85",
    description: "Travel through the pages of history!",
    className: "history",
  },
}

const DIFFICULTIES = {
  Easy: {
    emoji: "😊",
    color: "easy",
    description: "A fun start for beginners",
  },

  Medium: {
    emoji: "😎",
    color: "medium",
    description: "Ready for a bigger challenge?",
  },

  Hard: {
    emoji: "🔥",
    color: "hard",
    description: "Only the bravest players!",
  },
}

const DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
]

function randomLetter() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  return letters[Math.floor(Math.random() * letters.length)]
}

// Tries to build one board. It may occasionally fail to fit every word.
function tryCreateWordSearch(words) {
  const grid = Array.from({ length: GRID_SIZE }, () =>
    Array(GRID_SIZE).fill("")
  )

  const placements = []

  for (const rawWord of words) {
    const word = rawWord.toUpperCase().replace(/[^A-Z]/g, "")

    if (!word) continue

    let placed = false

    for (let attempt = 0; attempt < 1500 && !placed; attempt++) {
      const [dr, dc] =
        DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)]

      const startRow = Math.floor(Math.random() * GRID_SIZE)
      const startCol = Math.floor(Math.random() * GRID_SIZE)

      const endRow = startRow + dr * (word.length - 1)
      const endCol = startCol + dc * (word.length - 1)

      if (
        endRow < 0 ||
        endRow >= GRID_SIZE ||
        endCol < 0 ||
        endCol >= GRID_SIZE
      ) {
        continue
      }

      let valid = true

      for (let i = 0; i < word.length; i++) {
        const row = startRow + dr * i
        const col = startCol + dc * i

        if (grid[row][col] !== "" && grid[row][col] !== word[i]) {
          valid = false
          break
        }
      }

      if (!valid) continue

      const cells = []

      for (let i = 0; i < word.length; i++) {
        const row = startRow + dr * i
        const col = startCol + dc * i

        grid[row][col] = word[i]
        cells.push({ row, col })
      }

      placements.push({
        word,
        cells,
      })

      placed = true
    }

    // Fallback placement (left to right in any free row)
    if (!placed) {
      outer: for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col <= GRID_SIZE - word.length; col++) {
          let valid = true

          for (let i = 0; i < word.length; i++) {
            if (
              grid[row][col + i] !== "" &&
              grid[row][col + i] !== word[i]
            ) {
              valid = false
              break
            }
          }

          if (!valid) continue

          const cells = []

          for (let i = 0; i < word.length; i++) {
            grid[row][col + i] = word[i]
            cells.push({
              row,
              col: col + i,
            })
          }

          placements.push({
            word,
            cells,
          })

          placed = true
          break outer
        }
      }
    }
  }

  // Fill empty cells with random letters
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === "") {
        grid[row][col] = randomLetter()
      }
    }
  }

  return {
    grid,
    placements,
  }
}

// Builds a board and retries until every word fits.
function createWordSearch(words) {
  const cleaned = words
    .map((word) => word.toUpperCase().replace(/[^A-Z]/g, ""))
    .filter(Boolean)

  // Place the longest words first so they fit more easily
  const sorted = [...cleaned].sort((a, b) => b.length - a.length)

  let best = null

  for (let attempt = 0; attempt < 100; attempt++) {
    const puzzle = tryCreateWordSearch(sorted)

    if (puzzle.placements.length === sorted.length) return puzzle

    if (!best || puzzle.placements.length > best.placements.length) {
      best = puzzle
    }
  }

  return best
}

function getLevelQuestions(theme, difficulty, level) {
  const themeData = questions?.[theme]

  if (!themeData) return []

  let difficultyData = themeData?.[difficulty]

  // If Medium/Hard doesn't exist yet, use Easy
  if (!difficultyData) {
    difficultyData = themeData?.Easy
  }

  if (!difficultyData) return []

  // Supports:
  // Easy: [...]
  // or
  // Easy: { 1: [...], 2: [...], ... }

  if (!Array.isArray(difficultyData)) {
    const levelData = difficultyData[level]

    if (Array.isArray(levelData)) {
      return levelData.slice(0, 5)
    }

    return []
  }

  // 20 questions = 4 levels of 5 questions
  if (difficultyData.length >= 20) {
    const start = (level - 1) * 5
    return difficultyData.slice(start, start + 5)
  }

  // Fewer than 20 questions: reuse them so every level still works
  return Array.from({ length: 5 }, (_, index) => {
    return difficultyData[
      ((level - 1) * 5 + index) % difficultyData.length
    ]
  })
}

function App() {
  const [screen, setScreen] = useState("home")

  const [theme, setTheme] = useState(null)
  const [difficulty, setDifficulty] = useState(null)
  const [level, setLevel] = useState(1)

  const [questionIndex, setQuestionIndex] = useState(0)

  const [grid, setGrid] = useState([])
  const [selectedCells, setSelectedCells] = useState([])
  const [foundWords, setFoundWords] = useState([])
  const [foundLines, setFoundLines] = useState([])

  const [dragging, setDragging] = useState(false)
  const [startCell, setStartCell] = useState(null)

  const boardRef = useRef(null)

  // =========================
  // SAVED PROGRESS
  // =========================

  const [progress, setProgress] = useState(loadProgress)

  // Save to the browser every time progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // storage blocked or full: the game still works, just without saving
    }
  }, [progress])

  // Level to start at when a player opens a theme + difficulty
  const getSavedLevel = (t, d) => {
    const saved = progress.levels[progressKey(t, d)] || 1
    return saved > 4 ? 1 : saved
  }

  // Where the Continue button on the home screen should take the player
  const getResumePoint = () => {
    const last = progress.last

    if (!last || !THEMES[last.theme] || !DIFFICULTIES[last.difficulty]) {
      return null
    }

    let difficultyName = last.difficulty
    let saved = progress.levels[progressKey(last.theme, difficultyName)] || 1

    // That difficulty is finished, so move on to the next one
    while (saved > 4) {
      const next =
        DIFFICULTY_ORDER[DIFFICULTY_ORDER.indexOf(difficultyName) + 1]

      if (!next) return null

      difficultyName = next
      saved = progress.levels[progressKey(last.theme, next)] || 1
    }

    return {
      theme: last.theme,
      difficulty: difficultyName,
      level: saved,
    }
  }

  const resumePoint = getResumePoint()

  const continueSavedGame = () => {
    if (!resumePoint) return

    setTheme(resumePoint.theme)
    setDifficulty(resumePoint.difficulty)
    setLevel(resumePoint.level)
    setQuestionIndex(0)
    setScreen("ready")
  }

  const startNewGame = () => {
    if (window.confirm("Start over? Your saved progress will be erased.")) {
      setProgress({ levels: {}, last: null })
    }
  }

  const markLevelComplete = () => {
    setProgress((previous) => {
      const key = progressKey(theme, difficulty)
      const saved = previous.levels[key] || 1

      return {
        levels: {
          ...previous.levels,
          [key]: Math.max(saved, level + 1),
        },
        last: { theme, difficulty },
      }
    })
  }

  // =========================
  // GAME LOGIC
  // =========================

  const currentQuestions = useMemo(() => {
    return getLevelQuestions(theme, difficulty, level)
  }, [theme, difficulty, level])

  const currentQuestion =
    currentQuestions[questionIndex] || {
      answer: "",
      clue: "",
    }

  const themeInfo = theme ? THEMES[theme] : null

  const themeClass = themeInfo?.className || "default"

  const progress100 =
    currentQuestions.length > 0
      ? ((questionIndex +
          (foundWords.includes(currentQuestion.answer) ? 1 : 0)) /
          currentQuestions.length) *
        100
      : 0

  // Prevent page scrolling only during the actual game
  useEffect(() => {
    if (screen === "game") {
      document.body.classList.add("game-active")
    } else {
      document.body.classList.remove("game-active")
    }

    return () => {
      document.body.classList.remove("game-active")
    }
  }, [screen])

  // Create a new board whenever a level starts
  useEffect(() => {
    if (screen !== "game") return
    if (!currentQuestions.length) return

    const words = currentQuestions.map((question) => question.answer)

    const newPuzzle = createWordSearch(words)

    setGrid(newPuzzle.grid)
    setSelectedCells([])
    setFoundWords([])
    setFoundLines([])
    setDragging(false)
    setStartCell(null)
  }, [screen, theme, difficulty, level])

  const goHome = () => {
    setScreen("home")
    setTheme(null)
    setDifficulty(null)
    setLevel(1)
    setQuestionIndex(0)
    setGrid([])
    setSelectedCells([])
    setFoundWords([])
    setFoundLines([])
    setDragging(false)
    setStartCell(null)
  }

  const goBack = () => {
    if (screen === "theme") {
      setScreen("home")
      return
    }

    if (screen === "difficulty") {
      setScreen("theme")
      return
    }

    if (screen === "ready") {
      setScreen("difficulty")
      return
    }

    if (screen === "game") {
      setScreen("ready")
      return
    }

    if (screen === "complete") {
      setScreen("ready")
    }
  }

  const selectTheme = (selectedTheme) => {
    setTheme(selectedTheme)
    setDifficulty(null)
    setLevel(1)
    setQuestionIndex(0)
    setScreen("difficulty")
  }

  const selectDifficulty = (selectedDifficulty) => {
    setDifficulty(selectedDifficulty)
    setLevel(getSavedLevel(theme, selectedDifficulty))
    setQuestionIndex(0)
    setScreen("ready")
  }

  const startGame = () => {
    setQuestionIndex(0)
    setFoundWords([])
    setFoundLines([])
    setSelectedCells([])

    // Remember what the player was last playing (for the Continue button)
    setProgress((previous) => ({
      ...previous,
      last: { theme, difficulty },
    }))

    setScreen("game")
  }

  const getCellFromPointer = (event) => {
    const target = document.elementFromPoint(event.clientX, event.clientY)

    if (!target) return null

    const cell = target.closest(".word-cell")

    if (!cell) return null

    const row = Number(cell.dataset.row)
    const col = Number(cell.dataset.col)

    if (Number.isNaN(row) || Number.isNaN(col)) {
      return null
    }

    return { row, col }
  }

  const buildSelection = (start, end) => {
    if (!start || !end) return []

    const rowDiff = end.row - start.row
    const colDiff = end.col - start.col

    const absRow = Math.abs(rowDiff)
    const absCol = Math.abs(colDiff)

    // Horizontal
    if (rowDiff === 0) {
      const step = colDiff >= 0 ? 1 : -1
      const cells = []

      for (
        let col = start.col;
        step === 1 ? col <= end.col : col >= end.col;
        col += step
      ) {
        cells.push({
          row: start.row,
          col,
        })
      }

      return cells
    }

    // Vertical
    if (colDiff === 0) {
      const step = rowDiff >= 0 ? 1 : -1
      const cells = []

      for (
        let row = start.row;
        step === 1 ? row <= end.row : row >= end.row;
        row += step
      ) {
        cells.push({
          row,
          col: start.col,
        })
      }

      return cells
    }

    // Diagonal
    if (absRow === absCol) {
      const rowStep = rowDiff > 0 ? 1 : -1
      const colStep = colDiff > 0 ? 1 : -1

      const cells = []

      for (let i = 0; i <= absRow; i++) {
        cells.push({
          row: start.row + rowStep * i,
          col: start.col + colStep * i,
        })
      }

      return cells
    }

    return []
  }

  const handlePointerDown = (event) => {
    if (screen !== "game") return

    const cell = getCellFromPointer(event)

    if (!cell) return

    event.preventDefault()

    if (boardRef.current) {
      try {
        boardRef.current.setPointerCapture(event.pointerId)
      } catch {
        // Ignore unsupported pointer capture
      }
    }

    setDragging(true)
    setStartCell(cell)
    setSelectedCells([cell])
  }

  const handlePointerMove = (event) => {
    if (!dragging || !startCell) return

    event.preventDefault()

    const cell = getCellFromPointer(event)

    if (!cell) return

    const selection = buildSelection(startCell, cell)

    if (selection.length > 0) {
      setSelectedCells(selection)
    }
  }

  const finishSelection = () => {
    if (!dragging) return

    setDragging(false)

    if (!selectedCells.length || !grid.length) {
      setSelectedCells([])
      setStartCell(null)
      return
    }

    const selectedWord = selectedCells
      .map(({ row, col }) => grid[row][col])
      .join("")

    const reversedWord = selectedWord.split("").reverse().join("")

    const answer = currentQuestion.answer.toUpperCase()

    const correct = selectedWord === answer || reversedWord === answer

    if (correct) {
      if (!foundWords.includes(answer)) {
        setFoundWords((previous) => [...previous, answer])

        setFoundLines((previous) => [
          ...previous,
          {
            word: answer,
            cells: [...selectedCells],
          },
        ])

        setSelectedCells([])
        setStartCell(null)

        setTimeout(() => {
          if (questionIndex < currentQuestions.length - 1) {
            setQuestionIndex((previous) => previous + 1)
          } else {
            // Level finished: save it, then show the complete screen
            markLevelComplete()
            setScreen("complete")
          }
        }, 450)

        return
      }
    }

    // Wrong answer
    setSelectedCells([])
    setStartCell(null)
  }

  const handlePointerUp = (event) => {
    event.preventDefault()
    finishSelection()
  }

  const continueLevel = () => {
    if (level < 4) {
      setLevel((previous) => previous + 1)
      setQuestionIndex(0)
      setFoundWords([])
      setFoundLines([])
      setSelectedCells([])
      setScreen("game")
      return
    }

    // After Level 4
    if (difficulty === "Easy") {
      setDifficulty("Medium")
      setLevel(getSavedLevel(theme, "Medium"))
      setQuestionIndex(0)
      setFoundWords([])
      setFoundLines([])
      setScreen("ready")
      return
    }

    if (difficulty === "Medium") {
      setDifficulty("Hard")
      setLevel(getSavedLevel(theme, "Hard"))
      setQuestionIndex(0)
      setFoundWords([])
      setFoundLines([])
      setScreen("ready")
      return
    }

    // Finished Hard
    setScreen("theme")
  }

  const renderNavigation = () => {
    if (screen === "home") return null

    return (
      <div className="fixed-nav">
        <button className="nav-btn back-btn" onClick={goBack}>
          ← Back
        </button>

        <button className="nav-btn home-btn" onClick={goHome}>
          🏠 Home
        </button>
      </div>
    )
  }

  // =========================
  // HOME
  // =========================

  if (screen === "home") {
    return (
      <div className="app home-page">
        <div className="home-decoration decoration-one">⭐</div>

        <div className="home-decoration decoration-two">✨</div>

        <div className="home-decoration decoration-three">🌈</div>

        <div className="home-decoration decoration-four">💫</div>

        <div className="home-card">
          <div className="logo-badge">🧩</div>

          <h1 className="logo-title">LEXORA</h1>

          <p className="logo-subtitle">
            Find the hidden words. Solve the adventure!
          </p>

          <div className="home-mini-row">
            <span>🔍 Search</span>
            <span>🧠 Think</span>
            <span>🏆 Win</span>
          </div>

          <button className="play-btn" onClick={() => setScreen("theme")}>
            <span>PLAY NOW</span>
            <span className="play-arrow">→</span>
          </button>

          {resumePoint && (
            <button
              className="continue-saved-btn"
              onClick={continueSavedGame}
              style={{
                display: "block",
                width: "100%",
                marginTop: "12px",
                padding: "14px 20px",
                border: "2px solid #5b3fd0",
                borderRadius: "999px",
                background: "#ffffff",
                color: "#5b3fd0",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              ▶ CONTINUE
              <small
                style={{
                  display: "block",
                  fontWeight: 600,
                  opacity: 0.75,
                }}
              >
                {resumePoint.theme} • {resumePoint.difficulty} • Level{" "}
                {resumePoint.level}
              </small>
            </button>
          )}

          {Object.keys(progress.levels).length > 0 && (
            <button
              className="new-game-btn"
              onClick={startNewGame}
              style={{
                display: "block",
                width: "100%",
                marginTop: "8px",
                padding: "10px 20px",
                border: "none",
                background: "transparent",
                color: "#777777",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ↺ New Game
            </button>
          )}

          <p className="home-note">
            Choose a theme and start your word adventure!
          </p>
        </div>
      </div>
    )
  }

  // =========================
  // THEME
  // =========================

  if (screen === "theme") {
    return (
      <div className="app inner-page theme-select-page">
        {renderNavigation()}

        <div className="page-heading">
          <div className="heading-emoji">🌈</div>

          <h1>Choose Your Adventure</h1>

          <p>Pick a world and discover hidden words!</p>
        </div>

        <div className="theme-grid">
          {Object.entries(THEMES).map(([name, info]) => (
            <button
              key={name}
              className={`theme-card ${info.className}`}
              onClick={() => selectTheme(name)}
            >
              <div className="theme-photo">
                <img
                  src={info.image}
                  alt={name}
                  onError={(event) => {
                    event.currentTarget.style.display = "none"
                  }}
                />

                <div className="theme-photo-emoji">{info.emoji}</div>
              </div>

              <div className="theme-card-body">
                <h2>
                  {info.emoji} {name}
                </h2>

                <p>{info.description}</p>

                <span className="choose-label">PLAY →</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // =========================
  // DIFFICULTY
  // =========================

  if (screen === "difficulty") {
    return (
      <div className={`app inner-page difficulty-page theme-${themeClass}`}>
        {renderNavigation()}

        <div className="page-heading">
          <div className="heading-emoji">{themeInfo?.emoji}</div>

          <h1>Choose Difficulty</h1>

          <p>How brave are you feeling?</p>
        </div>

        <div className="difficulty-grid">
          {Object.entries(DIFFICULTIES).map(([name, info]) => (
            <button
              key={name}
              className={`difficulty-card ${info.color}`}
              onClick={() => selectDifficulty(name)}
            >
              <div className="difficulty-emoji">{info.emoji}</div>

              <h2>{name}</h2>

              <p>{info.description}</p>

              <div className="difficulty-arrow">→</div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // =========================
  // READY
  // =========================

  if (screen === "ready") {
    return (
      <div className={`app ready-page theme-${themeClass}`}>
        {renderNavigation()}

        <div className="ready-card">
          <div className="ready-big-emoji">{themeInfo?.emoji}</div>

          <div className="ready-small-badge">
            {DIFFICULTIES[difficulty]?.emoji}
          </div>

          <h1>Ready for Level {level}?</h1>

          <p className="ready-theme">
            {theme} • {difficulty}
          </p>

          <p className="ready-description">
            Find all 5 hidden words using the clues. Drag across the letters
            to select each answer!
          </p>

          <div className="ready-rules">
            <div>🔎 Find the hidden word</div>
            <div>↔️ Drag across the letters</div>
            <div>🏆 Solve all 5 clues</div>
          </div>

          <button className="start-btn" onClick={startGame}>
            🚀 START LEVEL
          </button>
        </div>
      </div>
    )
  }

  // =========================
  // GAME
  // =========================

  if (screen === "game") {
    return (
      <div className={`app game-page theme-${themeClass} ${themeClass}`}>
        {renderNavigation()}

        <div className="game-content">
          <div className="game-header">
            <div className="level-pill">⭐ Level {level}</div>

            <div className="theme-pill">
              {themeInfo?.emoji} {theme}
            </div>

            <div className="question-pill">
              {Math.min(questionIndex + 1, currentQuestions.length)} /{" "}
              {currentQuestions.length}
            </div>
          </div>

          <div className="progress-container">
            <div
              className="progress-bar"
              style={{
                width: `${progress100}%`,
              }}
            />
          </div>

          <div className="clue-card">
            <div className="clue-label">💡 FIND THE WORD</div>

            <p>{currentQuestion.clue}</p>
          </div>

          <div className="game-board-area">
            <div
              ref={boardRef}
              className="word-search-board"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onContextMenu={(event) => event.preventDefault()}
            >
              <div className="board-glow" />

              <svg
                className="found-lines"
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
              >
                {foundLines.map((line, index) => {
                  if (!line.cells.length) {
                    return null
                  }

                  const first = line.cells[0]

                  const last = line.cells[line.cells.length - 1]

                  const x1 = (first.col + 0.5) * (1000 / GRID_SIZE)

                  const y1 = (first.row + 0.5) * (1000 / GRID_SIZE)

                  const x2 = (last.col + 0.5) * (1000 / GRID_SIZE)

                  const y2 = (last.row + 0.5) * (1000 / GRID_SIZE)

                  return (
                    <line
                      key={`${line.word}-${index}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      className="found-line"
                    />
                  )
                })}
              </svg>

              <div
                className="word-grid"
                style={{
                  gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                  gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
                }}
              >
                {grid.map((row, rowIndex) =>
                  row.map((letter, colIndex) => {
                    const selected = selectedCells.some(
                      (cell) =>
                        cell.row === rowIndex && cell.col === colIndex
                    )

                    const found = foundLines.some((line) =>
                      line.cells.some(
                        (cell) =>
                          cell.row === rowIndex && cell.col === colIndex
                      )
                    )

                    return (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        data-row={rowIndex}
                        data-col={colIndex}
                        className={`word-cell ${
                          selected ? "selected" : ""
                        } ${found ? "found" : ""}`}
                      >
                        {letter}
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>

          <div className="game-instructions">
            👆 Click and drag across the letters to find the answer!
          </div>
        </div>

        <div className="game-decoration bubble bubble-1" />
        <div className="game-decoration bubble bubble-2" />
        <div className="game-decoration bubble bubble-3" />

        <div className="floating-emoji emoji-one">⭐</div>

        <div className="floating-emoji emoji-two">✨</div>

        <div className="floating-emoji emoji-three">💫</div>
      </div>
    )
  }

  // =========================
  // COMPLETE
  // =========================

  return (
    <div className={`app complete-page theme-${themeClass}`}>
      {renderNavigation()}

      <div className="complete-card">
        <div className="complete-stars">⭐ ✨ ⭐</div>

        <div className="trophy">🏆</div>

        <h1>Level {level} Complete!</h1>

        <p>Amazing! You found all 5 hidden words!</p>

        <div className="complete-score">
          <span>5</span>
          <small>WORDS FOUND</small>
        </div>

        {level < 4 ? (
          <button className="continue-btn" onClick={continueLevel}>
            CONTINUE TO LEVEL {level + 1} →
          </button>
        ) : difficulty === "Easy" ? (
          <button className="continue-btn" onClick={continueLevel}>
            CONTINUE TO MEDIUM →
          </button>
        ) : difficulty === "Medium" ? (
          <button className="continue-btn" onClick={continueLevel}>
            CONTINUE TO HARD →
          </button>
        ) : (
          <button className="continue-btn" onClick={continueLevel}>
            🎉 FINISH ADVENTURE
          </button>
        )}

        <button className="complete-home-btn" onClick={goHome}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  )
}

export default App
