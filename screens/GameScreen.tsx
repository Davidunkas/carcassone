
import React, { useState, useEffect, useRef } from 'react';
import { TileDefinition, PlacedTile, TileType, EdgeType } from '../types';
import { SpecificTileRenderer, MeepleIcon } from '../components/GameAssets';
import { Button } from '../components/ui/Button';
import { RotateCw, X, Check, MapPin, ZoomIn, ZoomOut } from 'lucide-react';

// --- DECK DATA ---
const createTile = (type: TileType, edges: [EdgeType, EdgeType, EdgeType, EdgeType]): TileDefinition => ({ type, edges });

const START_DECK_DEFINITIONS: TileDefinition[] = [
    createTile('road_straight', ['road', 'grass', 'road', 'grass']),
    createTile('road_straight', ['road', 'grass', 'road', 'grass']),
    createTile('road_straight', ['road', 'grass', 'road', 'grass']),
    createTile('road_curve', ['grass', 'grass', 'road', 'road']),
    createTile('road_curve', ['grass', 'grass', 'road', 'road']),
    createTile('road_curve', ['grass', 'grass', 'road', 'road']),
    createTile('road_curve', ['grass', 'grass', 'road', 'road']),
    createTile('city_cap', ['city', 'grass', 'grass', 'grass']),
    createTile('city_cap', ['city', 'grass', 'grass', 'grass']),
    createTile('city_cap', ['city', 'grass', 'grass', 'grass']),
    createTile('city_edge', ['grass', 'grass', 'grass', 'city']),
    createTile('city_edge', ['grass', 'grass', 'grass', 'city']),
    createTile('monastery', ['grass', 'grass', 'road', 'grass']),
    createTile('crossroad', ['road', 'road', 'road', 'road']),
];

// --- LOGIC HELPERS ---

const getRotatedEdges = (tile: TileDefinition, rotation: number): EdgeType[] => {
    // Rotation is 0..3 (0=0deg, 1=90deg CW, etc)
    // edges are [Top, Right, Bottom, Left]
    // 90deg CW shift means Top becomes Right (index 0 moves to 1)
    // Actually: 90deg means the side that WAS Top is now Right.
    // New Top is the side that WAS Left (index 3).
    // Let's visualize: 
    // [0, 1, 2, 3] -> Rotate 90 -> [3, 0, 1, 2]
    const arr = [...tile.edges];
    const r = rotation % 4;
    if (r === 0) return arr;
    if (r === 1) return [arr[3], arr[0], arr[1], arr[2]];
    if (r === 2) return [arr[2], arr[3], arr[0], arr[1]];
    if (r === 3) return [arr[1], arr[2], arr[3], arr[0]];
    return arr;
};

const getOppositeEdge = (dir: number): number => (dir + 2) % 4;

const isValidPlacement = (
    x: number, 
    y: number, 
    currentTile: TileDefinition, 
    rotation: number, 
    board: Map<string, PlacedTile>
): boolean => {
    const currentEdges = getRotatedEdges(currentTile, rotation);
    
    // Check neighbors: Top(0), Right(1), Bottom(2), Left(3)
    const neighbors = [
        { dir: 0, dx: 0, dy: -1 },
        { dir: 1, dx: 1, dy: 0 },
        { dir: 2, dx: 0, dy: 1 },
        { dir: 3, dx: -1, dy: 0 },
    ];

    let hasNeighbor = false;

    for (const n of neighbors) {
        const key = `${x + n.dx},${y + n.dy}`;
        const neighbor = board.get(key);

        if (neighbor) {
            hasNeighbor = true;
            // Get neighbor's edge facing us.
            // If neighbor is Top (dir 0), its facing edge is Bottom (2).
            const neighborEdges = getRotatedEdges(neighbor.definition, neighbor.rotation);
            const neighborEdgeType = neighborEdges[getOppositeEdge(n.dir)];
            
            // Our edge facing them
            const myEdgeType = currentEdges[n.dir];

            if (neighborEdgeType !== myEdgeType) return false;
        }
    }

    return hasNeighbor;
};

// --- COMPONENT ---

const TILE_SIZE = 80;

interface Props {
    onQuit: () => void;
}

const GameScreen: React.FC<Props> = ({ onQuit }) => {
    // Game State
    const [board, setBoard] = useState<Map<string, PlacedTile>>(new Map());
    const [deck, setDeck] = useState<TileDefinition[]>([]);
    const [currentTile, setCurrentTile] = useState<TileDefinition | null>(null);
    const [rotation, setRotation] = useState(0);
    const [players] = useState([{ id: 0, name: 'Jugador 1', color: '#ef4444' }, { id: 1, name: 'Jugador 2', color: '#3b82f6' }]);
    const [turn, setTurn] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    
    // UI State
    const [scale, setScale] = useState(1);
    const [validMoves, setValidMoves] = useState<{x:number, y:number}[]>([]);
    
    // Initialize
    useEffect(() => {
        const startTile: TileDefinition = { type: 'start', edges: ['city', 'road', 'grass', 'road'] }; // Special Start Tile
        const initialBoard = new Map<string, PlacedTile>();
        initialBoard.set("0,0", { 
            x: 0, y: 0, 
            tileId: 'start', 
            definition: startTile, 
            rotation: 0, 
            placedBy: -1 
        });

        setBoard(initialBoard);
        
        // Shuffle deck
        const shuffled = [...START_DECK_DEFINITIONS]
            .sort(() => Math.random() - 0.5)
            .map(t => ({...t})); // Clone to avoid ref issues
        
        setDeck(shuffled);
        drawTile(shuffled);
    }, []);

    const drawTile = (currentDeck: TileDefinition[]) => {
        if (currentDeck.length === 0) {
            setGameOver(true);
            setCurrentTile(null);
            return;
        }
        const next = currentDeck.pop();
        setDeck([...currentDeck]);
        if (next) {
            setCurrentTile(next);
            setRotation(0);
        }
    };

    // Calculate valid moves when tile or rotation changes
    useEffect(() => {
        if (!currentTile) return;

        const moves: {x:number, y:number}[] = [];
        const checked = new Set<string>();

        // Iterate all board tiles and check their empty neighbors
        board.forEach((tile) => {
            const neighbors = [
                { x: tile.x, y: tile.y - 1 },
                { x: tile.x + 1, y: tile.y },
                { x: tile.x, y: tile.y + 1 },
                { x: tile.x - 1, y: tile.y },
            ];

            neighbors.forEach(pos => {
                const key = `${pos.x},${pos.y}`;
                if (!board.has(key) && !checked.has(key)) {
                    checked.add(key);
                    if (isValidPlacement(pos.x, pos.y, currentTile, rotation, board)) {
                        moves.push(pos);
                    }
                }
            });
        });

        setValidMoves(moves);
    }, [board, currentTile, rotation]);

    const handlePlace = (x: number, y: number) => {
        if (!currentTile) return;

        const newBoard = new Map(board);
        newBoard.set(`${x},${y}`, {
            x, y,
            tileId: `${x},${y}`,
            definition: currentTile,
            rotation,
            placedBy: turn % 2
        });

        setBoard(newBoard);
        setTurn(prev => prev + 1);
        drawTile(deck);
    };

    const handleRotate = () => {
        setRotation(prev => (prev + 1) % 4);
    };

    // Determine board bounds for centering
    const getBoardStyle = () => {
        // Simple centering logic could be improved with true pan/zoom
        // For now, let's keep 0,0 center screen
        return {
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
        };
    };

    const currentPlayer = players[turn % 2];

    return (
        <div className="h-full flex flex-col bg-slate-100 overflow-hidden relative">
            {/* Header */}
            <div className="bg-white p-4 shadow-sm z-20 flex justify-between items-center">
                <Button variant="secondary" onClick={onQuit} className="px-3 py-1 text-xs">Salir</Button>
                <div className="flex flex-col items-center">
                   <span className="text-xs uppercase tracking-widest text-slate-400">Turno de</span>
                   <div className="flex items-center gap-2 font-bold" style={{ color: currentPlayer.color }}>
                      <MeepleIcon color={currentPlayer.color} className="w-5 h-5" />
                      {currentPlayer.name}
                   </div>
                </div>
                <div className="text-xs text-slate-400 w-16 text-right">
                    Restantes: <span className="font-bold text-slate-800">{deck.length}</span>
                </div>
            </div>

            {/* Game Board Area */}
            <div className="flex-1 overflow-auto bg-slate-200 relative cursor-move flex items-center justify-center">
                <div className="relative w-[2000px] h-[2000px] flex items-center justify-center" style={getBoardStyle()}>
                   {/* Render Board Tiles */}
                   {Array.from(board.values()).map((tile) => (
                       <div 
                           key={tile.tileId} 
                           className="absolute shadow-sm transition-all"
                           style={{ 
                               width: TILE_SIZE, 
                               height: TILE_SIZE, 
                               left: `calc(50% + ${tile.x * TILE_SIZE}px)`, 
                               top: `calc(50% + ${tile.y * TILE_SIZE}px)`
                           }}
                       >
                           <SpecificTileRenderer type={tile.definition.type} rotation={tile.rotation} />
                           {/* Add a meeple marker occasionally for flavor (random or logic based in future) */}
                           {tile.x === 0 && tile.y === 0 && (
                               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                   <div className="w-4 h-4 rounded-full bg-slate-900 opacity-20"></div>
                               </div>
                           )}
                       </div>
                   ))}

                   {/* Render Valid Moves */}
                   {!gameOver && validMoves.map((pos) => (
                       <button
                           key={`valid-${pos.x},${pos.y}`}
                           onClick={() => handlePlace(pos.x, pos.y)}
                           className="absolute bg-green-500/20 border-2 border-green-500 hover:bg-green-500/40 rounded-lg flex items-center justify-center animate-pulse z-10 transition-colors"
                           style={{
                                width: TILE_SIZE, 
                                height: TILE_SIZE, 
                                left: `calc(50% + ${pos.x * TILE_SIZE}px)`, 
                                top: `calc(50% + ${pos.y * TILE_SIZE}px)`
                           }}
                       >
                           <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                       </button>
                   ))}
                </div>
            </div>

            {/* Controls Overlay */}
            <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-20">
                <button onClick={() => setScale(s => Math.min(s + 0.2, 2))} className="bg-white p-2 rounded-full shadow-lg text-slate-600 hover:bg-slate-50">
                    <ZoomIn size={20} />
                </button>
                <button onClick={() => setScale(s => Math.max(s - 0.2, 0.4))} className="bg-white p-2 rounded-full shadow-lg text-slate-600 hover:bg-slate-50">
                    <ZoomOut size={20} />
                </button>
            </div>

            {/* Footer Control Panel */}
            <div className="bg-white p-4 pb-8 border-t border-slate-200 z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
                 {!gameOver ? (
                     <div className="flex items-center justify-between max-w-sm mx-auto gap-4">
                        <div className="flex flex-col items-center">
                            <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Loseta Actual</span>
                            <div className="w-20 h-20 bg-slate-100 rounded-lg shadow-inner overflow-hidden border border-slate-200">
                                {currentTile && <SpecificTileRenderer type={currentTile.type} rotation={rotation} />}
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col gap-3">
                            <Button onClick={handleRotate} variant="primary" className="w-full flex items-center justify-center gap-2">
                                <RotateCw className="w-5 h-5" /> Girar
                            </Button>
                            
                            <div className="text-center text-xs text-slate-500">
                                {validMoves.length > 0 
                                    ? "Toca un recuadro verde para colocar" 
                                    : "No hay movimientos. Girar loseta."
                                }
                            </div>
                        </div>
                     </div>
                 ) : (
                     <div className="text-center">
                         <h3 className="text-xl font-bold mb-2">¡Juego Terminado!</h3>
                         <p className="text-slate-500 mb-4">Se han acabado las losetas.</p>
                         <Button onClick={onQuit} fullWidth>Volver al menú</Button>
                     </div>
                 )}
            </div>
        </div>
    );
};

export default GameScreen;
