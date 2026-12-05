import { Container, Box, Typography, Stack } from '@mui/material'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import { useAppContext } from '../contexts/AppContext'

export default function Home() {
  const { resume } = useAppContext()

  return (
    <Container maxWidth="md">
      <Box sx={{ py: { xs: 10, md: 16 } }}>
        <Typography variant="overline" color="primary">
          Hello, I'm
        </Typography>
        <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          {resume.name}
        </Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          {resume.title}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary', mt: 2, mb: 3 }}>
          <LocationOnOutlinedIcon fontSize="small" />
          <Typography variant="body2">{resume.location}</Typography>
        </Stack>
      </Box>
    </Container>
  )
}
