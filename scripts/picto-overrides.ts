// Hand-checked ARASAAC choices (key → pictogram id). Many come from Chirp, where they were checked first.
export const OVERRIDE: Record<string, number> = {
  // checked for Joey
  tap: 2414, lunchbox: 39457, pram: 26300, pup: 7202, red: 2808, 'time:lunchtime': 38057, 'tile:first': 27073, 'tile:rhyme': 22763, 'tile:sums': 32769,
  'tile:next': 27331, 'tile:bigsmall': 39460, 'tile:sight': 6240, 'tile:tracenum': 34771, 'tile:counting': 2344,
  // from Chirp
  "act:brushing": 2326, "act:clapping": 4563, "act:hugging": 4550, "act:sleeping": 2369, "act:waving": 34467, apple: 2462, backpack: 2475, ball: 3241,
  balloon: 8313, banana: 2530, bat: 2903, bath: 32142, beach: 2826, bear: 2488, bed: 2304, bee: 2239,
  behind: 5443, bell: 5949, bike: 39236, bin: 2724, bird: 2490, blocks: 4930, boat: 2273, book: 25191,
  bowl: 3257, box: 5935, boy: 7176, bread: 2494, bug: 2924, bus: 2262, butterfly: 2465, cake: 2579,
  cap: 2411, car: 2339, carrot: 2619, cat: 2406, caterpillar: 16727, chair: 3155, cheese: 2541, clock: 5561,
  coat: 2242, colours: 5968, corn: 36287, cow: 2609, cup: 2582, dad: 2497, dinosaur: 2738, dish: 39904,
  dog: 7202, door: 3244, drum: 2578, duck: 28479, elephant: 2372, fan: 2612, feather: 5545, fish: 2520,
  five: 2631, flower: 3102, fox: 2623, friend: 2255, frog: 28473, gift: 3149, girl: 27509, goat: 25887,
  gorilla: 2410, grapes: 3247, grow: 7002, guitar: 2417, hand: 2928, hat: 2572, heart: 2715, helicopter: 2421,
  horse: 2294, house: 2317, jam: 2470, jar: 3322, jeans: 24222, jet: 9205, jug: 2435, juice: 11461,
  kangaroo: 2313, key: 8153, king: 5563, kite: 2350, koala: 2954, ladder: 2743, lamp: 4936, leaf: 5077,
  leg: 8666, lemon: 3022, lion: 25187, log: 7819, "look for": 6946, lunch: 38057, map: 5505, milk: 2445,
  mirror: 8573, monkey: 2477, moon: 2933, mop: 2908, mouse: 28845, mug: 9091, mum: 31148, nine: 2635,
  nose: 2887, nut: 8338, octopus: 3379, orange: 2483, panda: 2869, pear: 2561, pen: 10313, pencil: 2440,
  penguin: 3243, pig: 24972, pin: 8291, pizza: 38699, "place:park": 2859, plane: 2264, plant: 3143, plate: 16857,
  present: 3149, queen: 5559, rabbit: 2351, rain: 3123, rainbow: 2986, ring: 6900, rock: 6594, rocket: 2344,
  rose: 3151, saw: 2799, seal: 2397, seed: 8689, sheep: 2489, shell: 34625, ship: 22155, shirt: 13640,
  shoe: 2621, six: 2632, sleep: 2369, snake: 2568, sock: 8339, sofa: 2571, soil: 3160, spoon: 2362,
  sprout: 17183, star: 3100, strawberry: 2400, suitcase: 2931, sun: 2798, sunflower: 11274, "swimming pool": 3142, teacher: 2457,
  teddy: 4945, ten: 29254, tent: 4756, three: 2629, tiger: 2590, tooth: 10267, top: 8663, train: 5094,
  tree: 3057, truck: 3232, under: 7047, van: 35600, vase: 28541, violin: 2615, volcano: 6247, watch: 2549,
  water: 2248, watermelon: 2557, web: 6286, whale: 2268, window: 2611, worm: 28485, yacht: 3172, yellow: 2648,
  yoyo: 8734, zebra: 2324, zero: 2626, zip: 16897,
}

/** Search words for the home tiles. */
export const TILE_QUERY: Record<string, string> = {
  'tile:alphabet': 'alphabet', 'tile:abc': 'letters', 'tile:bigsmall': 'capital letters', 'tile:first': 'phonetics', 'tile:rhyme': 'rhyme', 'tile:clap': 'clap',
  'tile:blend': 'robot', 'tile:read': 'read', 'tile:sight': 'word', 'tile:write': 'write', 'tile:tracenum': 'numbers', 'tile:stories': 'tale', 'tile:count': 'count', 'tile:quick': 'dice',
  'tile:numbers': 'numbers', 'tile:next': 'number line', 'tile:more': 'more', 'tile:frame': 'abacus', 'tile:sums': 'add', 'tile:share': 'share', 'tile:pattern': 'series',
  'tile:shapes': 'geometric shapes', 'tile:where': 'under', 'tile:compare': 'big', 'tile:myday': 'day and night', 'tile:sort': 'classify', 'tile:chat': 'talk',
  'tile:letters': 'alphabet', 'tile:stickers': 'sticker',
}
