import { useEffect, useRef, useState } from 'react'
import { Box, Button } from '@mui/material'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'

const GAME_URL = '/games/drones/index.html'
const SHIP_URL = '/games/drones/assets/drone-images/playerShip.png'
const SKY_URL = '/games/drones/assets/drone-images/sky.jpg'

const frameSize = { height: { xs: 480, md: 600 } }

// Keys the game uses. Their default action scrolls the page.
const GAME_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Spacebar'])
const blockGameKeys = (e) => {
  if (GAME_KEYS.has(e.key)) e.preventDefault()
}

// Click-to-play wrapper for the Drones game. The game is served as a static
// page from public/games/drones and loaded into an iframe on demand.
export default function DronesDemo() {
  const [playing, setPlaying] = useState(false)
  const frameRef = useRef(null)

  // While playing, stop arrow and space keys from scrolling the page, whether
  // focus is on the parent page or inside the game frame. The frame is served
  // from the same origin, so its window can be listened to directly.
  useEffect(() => {
    if (!playing) return undefined
    const frame = frameRef.current
    let frameWin = null

    const attachToFrame = () => {
      if (frameWin) frameWin.removeEventListener('keydown', blockGameKeys)
      frameWin = frame.contentWindow
      frameWin?.addEventListener('keydown', blockGameKeys)
    }

    window.addEventListener('keydown', blockGameKeys)
    frame.addEventListener('load', attachToFrame)
    attachToFrame()
    frame.focus()

    return () => {
      window.removeEventListener('keydown', blockGameKeys)
      frame.removeEventListener('load', attachToFrame)
      frameWin?.removeEventListener('keydown', blockGameKeys)
    }
  }, [playing])

  if (playing) {
    return (
      <Box
        component="iframe"
        ref={frameRef}
        src={GAME_URL}
        title="Drones game"
        allow="autoplay"
        sx={{
          width: '100%',
          ...frameSize,
          display: 'block',
          border: 0,
          borderRadius: 3,
          bgcolor: 'black',
        }}
      />
    )
  }

  return (
    <Box
      sx={{
        position: 'relative',
        ...frameSize,
        borderRadius: 3,
        overflow: 'hidden',
        border: 1,
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${SKY_URL}) center / cover`,
      }}
    >
      <Box component="img" src={SHIP_URL} alt="Player ship" sx={{ height: 120, width: 'auto' }} />
      <Button
        variant="contained"
        startIcon={<PlayArrowIcon />}
        onClick={() => setPlaying(true)}
        sx={{ position: 'absolute', bottom: 16 }}
      >
        Play
      </Button>
    </Box>
  )
}
