# GoSimulator • Skyline edition

Extract the entire archive. Double-click Play.html in a current WebGL 2 browser such as Chrome or Edge. Enable hardware acceleration. The first key or tap unlocks sound. All model geometry, surface patterns, signs and audio are local. No internet connection is required for the standalone game.

## Your first drive

Start at the villa. Press E beside a vehicle. The closest one is named at the bottom. Look for the blue Bavaria M5-R Competition, orange Apex Chiron-X, Imperial Ghost-V12 and turquoise Bavaria RR-1000. The Apex wing rises above 90 km/h. Teal arrows are boost pads. Approach stunt ramps from the south to jump toward rooftops.

| Key | Action |
| --- | --- |
| WASD | Walk relative to camera or accelerate, brake, reverse and steer |
| Shift | Sprint |
| E | Enter nearest vehicle or exit on the ground |
| Space | Jump on foot, brake while driving |
| Q or SHOTS | Wheelie, exhaust burst and $75 on any bike, 3 second cooldown |
| R | Reset vehicle to original location or return home on foot |
| H / L | Horn / lights |
| Mouse | Drag to orbit or click to lock the pointer where available |
| T | Blend through day, sunset and night |
| M | Toggle touch controls. Use the empty screen area to orbit |
| ? or Esc | Controls or pause. Use the travel buttons on foot |

## Fast travel

Use these keys on foot or tap the corresponding pause menu buttons. Vehicles stay where you left them.

| Key | Destination |
| --- | --- |
| 1 | Villa and dream driveway |
| 2 | GopiAirlines runway |
| 3 | F1 starting grid |
| 4 | Eiffel Plaza viewpoint |
| 5 | CHAPA INTERIORS. Follow the street east for GOPI THE GREAT and JBREC |
| 6 | RR-1000 parking spot |
| 7 | Bullet-350 by the park |

## Take a flight

Press 2 on foot, then E. The jet faces east along runway 09. Tap Shift to taxi or hold Shift for takeoff. Hold W or Up above 83 km/h to raise the nose. Release to level off. S or Down lowers the nose. A/D steer or bank. Reduce power with Ctrl. Space cuts power and brakes. On touch, use + THR and − THR and the direction pad.

Bank right after takeoff to see the racetrack. For assisted landing press G or LAND above 1 m. The approach guides you onto the runway and reduces throttle to zero. For a manual landing, line up east or west, descend gently with S and brake after touchdown. R resets the aircraft. E is disabled in flight.

## Time trial

Press 3 on foot and enter the yellow open-wheel car. Cross the grid eastbound, turn left around both bends and return across the grid. Leaving the course resets the attempt. The best time persists when browser storage is available. Cash and coins are per session.

## Development

Use Node.js 22 or newer with npm. From this directory run

```sh
npm install
npm run dev
```

Open the URL Vite prints. To run the flight tests and regenerate the standalone game and static hosting folder, use

```sh
node --test
npm run build
npm run preview
```

Serve dist/ on a static web host or open Play.html locally. The offline packer expects a single JS and CSS bundle. Three.js licensing is included in THREE-LICENSE.txt.

## Design and performance

The 500 × 500 city uses procedural geometry, canvas maps, instancing, distance-based merged actor meshes, capped pixel ratio and small physics substeps. Frame rate depends on GPU, resolution and browser. The engine voices are synthesized interpretations. Driving and flight use arcade physics. Traffic follows fixed routes. Pedestrians, props and other vehicles can overlap. Ground collision focuses on buildings and boundaries. The aircraft can pass through scenery and turns back at the map edge. The flight ceiling is 116 m.
