import { Container, Box, Typography, Card, CardContent, CardActions, Button, Chip, Stack, IconButton } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import { useAppContext } from '../contexts/AppContext'

export default function Projects() {
  const { projects } = useAppContext()

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 4 }}>
        Projects
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 3,
        }}
      >
        {projects.map((project) => (
          <Card key={project.slug} variant="outlined" sx={{ display: 'flex', flexDirection: 'column' }}>
            <Box
              sx={{
                height: 160,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #000 0%, #14532d 100%)',
              }}
            >
              {project.preview ? (
                <Box component="img" src={project.preview} alt="" sx={{ height: 120, width: 'auto' }} />
              ) : (
                <BrushOutlinedIcon sx={{ fontSize: 64, color: 'lime' }} />
              )}
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }} gutterBottom>
                {project.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {project.description}
              </Typography>
              <Stack direction="row" useFlexGap flexWrap="wrap" gap={1}>
                {project.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
                ))}
              </Stack>
            </CardContent>
            <CardActions sx={{ px: 2, pb: 2 }}>
              {project.liveUrl ? (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                >
                  View project
                </Button>
              ) : (
                <Button component={RouterLink} to={`/projects/${project.slug}`} variant="contained">
                  View project
                </Button>
              )}
              <IconButton
                component="a"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source on GitHub`}
              >
                <GitHubIcon />
              </IconButton>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Container>
  )
}
