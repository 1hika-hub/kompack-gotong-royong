import type { CharacterId } from './cast'

/** Semua kurva berada di koordinat kepala, termasuk batas gerak iris. */
export interface EyeArtwork {
  x: number
  y: number
  travel: number
  opening: string
  fill: string
  gaze: string
  lids: string
  brows: string
  closed: string
}

const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`
const stroke = (d: string, color: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

export const castEyes: Record<CharacterId, EyeArtwork> = {
  kompi: {
    x: 99, y: 85, travel: 3.2,
    opening: 'M61 80C70 72 84 72 92 87C81 96 68 92 61 80Z M106 85C110 73 121 68 132 73C130 86 119 92 106 85Z',
    fill: '#bdd28c',
    gaze: shape('M77 70Q85 78 80 95Q73 88 77 70Z M120 66Q127 76 121 90Q115 82 120 66Z', '#283e39'),
    lids: shape('M58 75L64 78C75 68 86 74 93 88Q81 76 70 78L62 82Z M105 86C109 72 121 66 132 71L136 67L132 75C121 70 112 77 105 86Z', '#704a38') +
      stroke('M68 88Q77 94 85 90M111 86Q122 89 128 81', '#977545', 1.6),
    brows: shape('M64 69Q71 60 82 66Q73 65 66 71Z M112 62Q121 54 128 60Q120 59 113 65Z', '#bc603b'),
    closed: shape('M60 83Q76 87 90 78Q88 82 84 85Q69 93 60 83Z M106 80Q121 83 133 73Q131 80 122 83Q111 86 106 80Z', '#674637'),
  },
  resik: {
    x: 93, y: 76, travel: 1.6,
    opening: 'M74 77Q78 69 84 70Q88 70 90 75Q85 81 79 81Q76 80 74 77Z M95 75Q99 65 107 65Q112 65 114 70Q110 77 103 79Q98 79 95 75Z',
    fill: '#f2cd9e',
    gaze: shape('M75 70Q79 68 82 70Q86 73 82 79Q80 82 77 80Q74 77 75 70Z M96 67Q101 64 104 67Q108 72 102 78Q99 80 96 77Q94 73 96 67Z', '#67412f'),
    lids: shape('M73 77Q76 70 81 69Q87 67 90 75Q83 67 76 77L75 79Z M94 75Q97 67 103 64Q111 61 115 68L114 71Q109 64 104 66Q99 67 96 76Z', '#4c3433') +
      stroke('M81 81L85 80M105 79Q110 77 112 73', '#a66c4b', 1.1),
    brows: shape('M72 69Q75 64 81 62L87 64L87 66L81 65Q77 65 73 70Z M93 61Q100 54 107 53L113 55L113 57L107 56Q102 56 95 63Z', '#513433'),
    closed: shape('M74 76Q81 78 89 73L87 76Q81 81 76 79Z M95 74L114 68L110 73L98 77Z', '#473132'),
  },
  asih: {
    x: 106, y: 80, travel: 1.45,
    opening: 'M87 81Q96 73 104 79Q100 84 94 84Z M111 78Q118 71 126 74Q124 80 118 81Z',
    fill: '#e8b397',
    gaze: shape('M94 76Q101 73 100 80Q99 84 95 84Q91 81 94 76Z M117 72Q123 72 122 77Q122 81 118 81Q115 77 117 72Z', '#624030'),
    lids: shape('M83 76Q86 80 90 78Q98 72 104 78L104 80Q98 76 91 81Q88 84 85 82Z M110 79Q116 71 123 73Q127 74 129 69Q130 75 126 77Q119 73 112 80Z', '#59363a') +
      stroke('M89 85Q92 87 96 86M119 83L124 81', '#b7765c', 1.1),
    brows: shape('M85 72Q92 63 102 69L103 70Q93 67 87 74Z M111 67Q119 59 126 64Q120 63 112 70Z', '#64433b'),
    closed: shape('M84 80Q88 82 91 79Q98 73 104 81Q97 78 92 83Q87 87 84 80Z M110 79Q116 70 123 75Q127 77 129 72Q128 81 122 78Q117 75 110 81Z', '#59363a'),
  },
  tunas: {
    x: 92, y: 87, travel: 1.1,
    opening: 'M73 89Q79 84 87 87Q82 89.5 74 90Z M95 86Q100 82 111 84Q105 87.5 97 87.8Z',
    fill: '#bc8868',
    gaze: shape('M77 87L82 85L82 87L78 90Z M98 85L102 83L102 86L98 88Z', '#72513d'),
    lids: shape('M70 90Q79 79 88 86L88 88Q80 84 73 91Z M94 86Q100 78 111 82L113 85Q104 82 96 88Z', '#6a4835') +
      stroke('M68 89L65 87M72 93L68 95M76 92Q80 94 84 92M103 90Q109 91 114 87', '#97654a', 1.5),
    brows: shape('M72 80L77 75L83 74L87 78L83 77L84 79Q78 77 72 81Z M94 77L99 73L106 71L111 74L110 76L106 75L107 77Q101 75 94 79Z', '#e9dfc5'),
    closed: stroke('M72 88Q79 86 86 89M95 86Q103 84 111 87M71 91L68 93M111 90L114 89', '#76503b', 1.8),
  },
  jaga: {
    x: 108, y: 75, travel: 1.65,
    opening: 'M86 75Q95 71 105 73L102 77Q95 80 89 77Z M113 73Q119 70 128 71L126 75Q120 77 114 75Z',
    fill: '#c69571',
    gaze: shape('M95 71L101 71L102 76Q99 79 95 78Q93 76 95 71Z M120 69L126 69L126 74Q124 77 120 76Z', '#423730'),
    lids: shape('M84 75Q91 69 105 71L106 73Q93 73 87 76Z M112 73Q117 68 129 69L130 71Q120 71 113 74Z', '#443431') +
      stroke('M88 80Q94 82 100 80M118 79L125 77', '#895b47', 1.35),
    brows: shape('M84 67Q91 62 98 64L105 66L104 69L95 67L85 69Z M112 64Q118 61 127 62L129 64L113 67Z', '#423431'),
    closed: shape('M85 75Q94 78 104 73L103 76Q93 81 85 77Z M113 73Q122 75 129 70L128 74Q120 78 113 75Z', '#553d33'),
  },
  rt: {
    x: 93, y: 65, travel: 1.2,
    opening: 'M75 66Q80 65 86 62Q85 68 80 69Q77 69 75 66Z M96 66Q101 64 112 60Q109 67 103 69Q98 70 96 66Z',
    fill: '#cc9e7c',
    gaze: shape('M77 65L82 62Q84 67 81 69Q78 71 77 68Z M99 63L105 61Q106 66 103 69Q100 71 99 68Z', '#624632'),
    lids: shape('M73 64Q78 66 87 60L87 63Q83 67 78 67Q75 67 73 64Z M94 64Q100 65 112 57L113 60Q106 67 99 67Q96 67 94 64Z', '#634a39') +
      stroke('M75 61Q80 62 85 58M98 60Q105 58 109 55', '#a6795a', 1.15),
    brows: shape('M74 55Q78 50 86 52L88 54Q80 53 74 57Z M95 52Q101 47 108 47L112 49Q103 48 96 54Z', '#756250'),
    closed: stroke('M75 65Q80 68 88 63M96 64Q103 66 110 61', '#634737', 2.1),
  },
}
