import { useEffect, useRef } from 'react'
import { Box, Button, Stack } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

// Port of the original sketchpad--.ts: lime strokes on a black canvas.
const SIZE = 500
const COLOR = 'lime'
const LINE_WIDTH = 5

export default function Sketchpad() {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const lastPos = useRef({ x: 0, y: 0 })

  const getContext = () => canvasRef.current.getContext('2d')

  const clearCanvas = () => {
    const ctx = getContext()
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, SIZE, SIZE)
  }

  useEffect(() => {
    clearCanvas()
  }, [])

  // Map client coordinates to canvas pixels so the canvas can scale responsively.
  const getPos = (event) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) * canvas.width) / rect.width,
      y: ((event.clientY - rect.top) * canvas.height) / rect.height,
    }
  }

  const applyStrokeStyle = (ctx) => {
    ctx.strokeStyle = COLOR
    ctx.fillStyle = COLOR
    ctx.lineWidth = LINE_WIDTH
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }

  const handlePointerDown = (event) => {
    // Capture the pointer so the stroke continues if the cursor leaves the canvas.
    event.currentTarget.setPointerCapture(event.pointerId)
    drawing.current = true
    const pos = getPos(event)
    lastPos.current = pos

    // Draw a dot so a single click leaves a mark.
    const ctx = getContext()
    applyStrokeStyle(ctx)
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, LINE_WIDTH / 2, 0, Math.PI * 2)
    ctx.fill()
  }

  const handlePointerMove = (event) => {
    if (!drawing.current) return
    const pos = getPos(event)
    const ctx = getContext()
    applyStrokeStyle(ctx)
    ctx.beginPath()
    ctx.moveTo(lastPos.current.x, lastPos.current.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.stroke()
    lastPos.current = pos
  }

  const stopDrawing = () => {
    drawing.current = false
  }

  return (
    <Stack spacing={2} alignItems="flex-start">
      <Box
        component="canvas"
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        sx={{
          width: '100%',
          maxWidth: SIZE,
          aspectRatio: '1 / 1',
          bgcolor: 'black',
          cursor: 'crosshair',
          // Stops touch scrolling while drawing with a finger.
          touchAction: 'none',
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
        }}
      />
      <Button variant="outlined" color="inherit" startIcon={<DeleteOutlineIcon />} onClick={clearCanvas}>
        Clear
      </Button>
    </Stack>
  )
}
