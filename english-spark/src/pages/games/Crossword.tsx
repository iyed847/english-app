import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, RefreshCw, Loader2, Trophy, Star } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { gameService } from "@/services/gameService";

interface Cell {
 row: number;
 col: number;
 char: string;
 clueNumber?: number;
}

interface Clues {
 across: Record<string, string>;
 down: Record<string, string>;
}

interface PuzzleData {
 width: number;
 height: number;
 cells: Cell[];
 clues: Clues;
}

export default function Crossword() {
 const navigate = useNavigate();
 const { t } = useTranslation();
 const [puzzle, setPuzzle] = useState<PuzzleData | null>(null);
 const [loading, setLoading] = useState(true);
 const [userGrid, setUserGrid] = useState<string[][]>([]);
 const [validationGrid, setValidationGrid] = useState<('correct' | 'incorrect' | null)[][]>([]);
 const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
 const [direction, setDirection] = useState<"across" | "down">("across");
 const [won, setWon] = useState(false);
 const [mistakes, setMistakes] = useState(0);

 // Real-time score calculation
 const score = Math.max(0, 1000 - (mistakes * 50));

 useEffect(() => {
  loadPuzzle();
 }, []);

 const loadPuzzle = async () => {
  setLoading(true);
  setWon(false);
  setMistakes(0);
  try {
   const data = await gameService.getCrosswordPuzzle("EASY");
   const parsedData: PuzzleData = JSON.parse(data.puzzleData);
   setPuzzle(parsedData);

   // Initialize grids
   const grid = Array(parsedData.height).fill(null).map(() => Array(parsedData.width).fill(""));
   setUserGrid(grid);

   const vGrid = Array(parsedData.height).fill(null).map(() => Array(parsedData.width).fill(null));
   setValidationGrid(vGrid);

  } catch (error) {
   console.error("Failed to load puzzle", error);
  } finally {
   setLoading(false);
  }
 };

 const handleCellClick = (row: number, col: number) => {
  if (!isCellPlayable(row, col)) return;

  if (selectedCell?.row === row && selectedCell?.col === col) {
   setDirection(direction === "across" ? "down" : "across");
  } else {
   setSelectedCell({ row, col });
  }
 };

 const handleKeyDown = (e: React.KeyboardEvent, row: number, col: number) => {
  if (!selectedCell || !puzzle) return;

  // Handle typing
  if (/^[a-zA-Z]$/.test(e.key)) {
   const char = e.key.toUpperCase();
   const newGrid = [...userGrid];
   const newVGrid = [...validationGrid];

   newGrid[row][col] = char;

   // Validation Logic
   const correctChar = getCellData(row, col)?.char;
   if (correctChar === char) {
    newVGrid[row][col] = 'correct';
   } else {
    newVGrid[row][col] = 'incorrect';
    // Only count mistake if it wasn't already incorrect
    if (validationGrid[row][col] !== 'incorrect') {
     setMistakes(m => m + 1);
    }
   }

   setUserGrid(newGrid);
   setValidationGrid(newVGrid);

   checkWin(newGrid);
   moveSelection(1);
  } else if (e.key === "Backspace") {
   const newGrid = [...userGrid];
   const newVGrid = [...validationGrid];

   newGrid[row][col] = "";
   newVGrid[row][col] = null; // Reset validation on clear

   setUserGrid(newGrid);
   setValidationGrid(newVGrid);
   moveSelection(-1);
  } else if (e.key === "ArrowRight") {
   moveSelectionAbsolute(0, 1);
  } else if (e.key === "ArrowLeft") {
   moveSelectionAbsolute(0, -1);
  } else if (e.key === "ArrowDown") {
   moveSelectionAbsolute(1, 0);
  } else if (e.key === "ArrowUp") {
   moveSelectionAbsolute(-1, 0);
  }
 };

 const moveSelection = (step: number) => {
  if (!selectedCell || !puzzle) return;
  let { row, col } = selectedCell;

  if (direction === "across") {
   col += step;
  } else {
   row += step;
  }

  // Boundary checks with wrap-around logic could be added, but simple bounds for now
  if (row >= 0 && row < puzzle.height && col >= 0 && col < puzzle.width && isCellPlayable(row, col)) {
   setSelectedCell({ row, col });
  }
 };

 const moveSelectionAbsolute = (dRow: number, dCol: number) => {
  if (!selectedCell || !puzzle) return;
  const newRow = selectedCell.row + dRow;
  const newCol = selectedCell.col + dCol;

  if (newRow >= 0 && newRow < puzzle.height && newCol >= 0 && newCol < puzzle.width && isCellPlayable(newRow, newCol)) {
   setSelectedCell({ row: newRow, col: newCol });
  }
 };

 const isCellPlayable = (row: number, col: number) => {
  return puzzle?.cells.some(c => c.row === row && c.col === col);
 };

 const getCellData = (row: number, col: number) => {
  return puzzle?.cells.find(c => c.row === row && c.col === col);
 };

 const checkWin = (grid: string[][]) => {
  if (!puzzle) return;
  const isWin = puzzle.cells.every(c => grid[c.row][c.col] === c.char);
  if (isWin) setWon(true);
 };

 if (loading) {
  return (
   <Layout>
    <div className="flex justify-center items-center h-96">
     <Loader2 className="animate-spin h-10 w-10 text-primary" />
    </div>
   </Layout>
  );
 }

 return (
  <Layout>
   <div className="p-4 lg:p-8 pb-20 lg:pb-8 min-h-screen bg-gray-50/50">
    <div className="max-w-6xl mx-auto">
     {/* Header */}
     <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
       <Button variant="ghost" size="icon" onClick={() => navigate('/games')} className="hover:bg-transparent hover:text-primary">
        <ArrowLeft className="h-6 w-6" />
       </Button>
       <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
         Crossword
        </h1>
        <p className="text-muted-foreground text-sm">Challenge your tech vocabulary</p>
       </div>
      </div>

      {/* Score Display (Visible during gameplay) */}
      <div className="flex gap-4 items-center">
       <Badge variant="outline" className="text-lg px-4 py-2 bg-white shadow-sm border-2 border-red-100">
        Mistakes: <span className="text-red-500 ml-2 font-bold">{mistakes}</span>
       </Badge>
       <Badge variant="default" className="text-lg px-4 py-2 shadow-md bg-yellow-500 hover:bg-yellow-600 text-white border-0">
        Score: <span className="ml-2 font-black">{score}</span>
       </Badge>
      </div>
     </div>

     {won ? (
      <Card className="max-w-md mx-auto border-none shadow-2xl bg-gradient-to-br from-white to-orange-50 animate-in fade-in zoom-in duration-500">
       <CardContent className="text-center py-12">
        <div className="relative inline-block">
         <Trophy className="h-24 w-24 text-yellow-500 mx-auto mb-6 animate-bounce" />
         <Star className="absolute -top-2 -right-2 h-8 w-8 text-yellow-400 animate-pulse" />
        </div>
        <h2 className="text-4xl font-bold mb-2 text-gray-800">Perfect!</h2>
        <p className="text-muted-foreground mb-8">You've mastered this puzzle.</p>

        <div className="bg-white p-6 rounded-xl shadow-inner mb-8 mx-4 transform hover:scale-105 transition-transform">
         <div className="text-sm text-gray-500 uppercase tracking-wider mb-1">Final Score</div>
         <div className="text-5xl font-black text-primary">{score}</div>
        </div>

        <Button size="lg" onClick={loadPuzzle} className="w-full font-bold text-lg h-12 shadow-lg hover:shadow-xl transition-all">
         Play Next Puzzle <RefreshCw className="ml-2 h-5 w-5" />
        </Button>
       </CardContent>
      </Card>
     ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
       {/* Grid Area */}
       <div className="lg:col-span-7 flex justify-center">
        <div className="p-4 bg-white rounded-xl shadow-xl border border-gray-200">
         <div
          className="grid gap-[2px] bg-gray-900 border-[2px] border-gray-900 rounded-lg overflow-hidden"
          style={{
           gridTemplateColumns: `repeat(${puzzle?.width}, 38px)`,
           gridTemplateRows: `repeat(${puzzle?.height}, 38px)`
          }}
         >
          {puzzle && Array.from({ length: puzzle.height }).map((_, row) => (
           Array.from({ length: puzzle.width }).map((_, col) => {
            const cellData = getCellData(row, col);
            const isPlayable = !!cellData;
            const isSelected = selectedCell?.row === row && selectedCell?.col === col;
            const isActiveWord = selectedCell && isPlayable &&
             (direction === "across" ? selectedCell.row === row : selectedCell.col === col);

            const status = validationGrid?.[row]?.[col];

            return (
             <div
              key={`${row}-${col}`}
              className={`
                              relative w-[38px] h-[38px] flex items-center justify-center text-xl font-bold uppercase cursor-pointer select-none transition-all duration-200
                              ${!isPlayable ? 'bg-gray-900' : 'bg-white'}
                              ${isSelected ? '!bg-blue-100 ring-2 ring-inset ring-blue-400 z-10' : ''}
                              ${!isSelected && isActiveWord ? 'bg-blue-50' : ''}
                              ${status === 'correct' ? '!bg-green-500 !text-white border-green-600' : ''}
                              ${status === 'incorrect' ? '!bg-red-500 !text-white border-red-600' : ''}
                            `}
              onClick={() => handleCellClick(row, col)}
             >
              {isPlayable && (
               <>
                <span className={`absolute top-0.5 left-0.5 text-[9px] leading-none font-medium ${status ? 'text-white/80' : 'text-gray-500'}`}>
                 {cellData?.clueNumber}
                </span>
                {selectedCell?.row === row && selectedCell?.col === col ? (
                 <input
                  className="w-full h-full text-center bg-transparent outline-none caret-transparent cursor-pointer"
                  value={userGrid[row][col]}
                  onChange={() => { }}
                  onKeyDown={(e) => handleKeyDown(e, row, col)}
                  autoFocus
                 />
                ) : (
                 userGrid[row][col]
                )}
               </>
              )}
             </div>
            );
           })
          ))}
         </div>
        </div>
       </div>

       {/* Clues Area */}
       <div className="lg:col-span-5 space-y-6 lg:h-[600px] overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto pr-2 space-y-6 custom-scrollbar">
         <Card className="border-l-4 border-l-blue-500 shadow-md transform hover:-translate-y-1 transition-transform">
          <CardHeader className="pb-2 bg-blue-50/50">
           <CardTitle className="text-lg flex items-center gap-2 text-blue-700">
            Across
           </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
           <ul className="space-y-3">
            {Object.entries(puzzle?.clues.across || {}).map(([num, text]) => (
             <li key={`a-${num}`} className="text-sm group flex items-start gap-3 hover:bg-gray-50 p-2 rounded-md transition-colors cursor-default">
              <span className="font-bold text-blue-600 bg-blue-100 px-2 rounded min-w-[30px] text-center">{num}</span>
              <span className="text-gray-700 leading-relaxed pt-0.5">{text}</span>
             </li>
            ))}
           </ul>
          </CardContent>
         </Card>

         <Card className="border-l-4 border-l-purple-500 shadow-md transform hover:-translate-y-1 transition-transform">
          <CardHeader className="pb-2 bg-purple-50/50">
           <CardTitle className="text-lg flex items-center gap-2 text-purple-700">
            Down
           </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
           <ul className="space-y-3">
            {Object.entries(puzzle?.clues.down || {}).map(([num, text]) => (
             <li key={`d-${num}`} className="text-sm group flex items-start gap-3 hover:bg-gray-50 p-2 rounded-md transition-colors cursor-default">
              <span className="font-bold text-purple-600 bg-purple-100 px-2 rounded min-w-[30px] text-center">{num}</span>
              <span className="text-gray-700 leading-relaxed pt-0.5">{text}</span>
             </li>
            ))}
           </ul>
          </CardContent>
         </Card>
        </div>
       </div>
      </div>
     )}
    </div>
   </div>
  </Layout>
 );
}
