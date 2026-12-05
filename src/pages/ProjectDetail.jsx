import { Container, Box, Typography, Button, Chip, Stack } from '@mui/material'
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import GitHubIcon from '@mui/icons-material/GitHub'
import { useAppContext } from '../contexts/AppContext'
import Sketchpad from '../components/Sketchpad'
import DronesDemo from '../components/DronesDemo'

// Interactive demo component for each project slug.
const demos = {
  sketchpad: Sketchpad,
  drones: DronesDemo,
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const { projects } = useAppContext()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const Demo = demos[project.slug]

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Button
        component={RouterLink}
        to="/projects"
        color="inherit"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3 }}
      >
        All projects
      </Button>

      <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        {project.title}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', mb: 2 }}>
        {project.description}
      </Typography>
      <Stack direction="row" useFlexGap flexWrap="wrap" gap={1} sx={{ mb: 4 }}>
        {project.tags.map((tag) => (
          <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
        ))}
      </Stack>

      {Demo && (
        <Box sx={{ mb: 4 }}>
          <Demo />
        </Box>
      )}

      <Button
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        variant="outlined"
        color="inherit"
        startIcon={<GitHubIcon />}
      >
        View source on GitHub
      </Button>
    </Container>
  )
}
