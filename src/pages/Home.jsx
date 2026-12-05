import { Container, Box, Typography, Button } from '@mui/material'
import { useAppContext } from '../contexts/AppContext'

export default function Home() {
  const { isDarkMode, toggleDarkMode } = useAppContext()

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h1" gutterBottom>
          Kyler Love
        </Typography>
        <Typography variant="h5" color="textSecondary" gutterBottom>
          Senior Software Engineer
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button variant="contained" onClick={toggleDarkMode} size="large">
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
