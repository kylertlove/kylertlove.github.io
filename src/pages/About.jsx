import { Container, Box, Typography, Stack, Chip, Paper, Divider } from '@mui/material'
import { useAppContext } from '../contexts/AppContext'

function SectionTitle({ children }) {
  return (
    <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 4 }}>
      {children}
    </Typography>
  )
}

export default function About() {
  const { resume } = useAppContext()

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <SectionTitle>About me</SectionTitle>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 8 }}
      >
        {resume.profile}
      </Typography>

      <SectionTitle>Work history</SectionTitle>
      <Stack spacing={3} sx={{ mb: 8 }}>
        {resume.experience.map((job) => (
          <Paper
            key={`${job.company}-${job.period}`}
            variant="outlined"
            sx={{ p: 3, borderLeft: 3, borderLeftColor: 'primary.main' }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              spacing={1}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {job.title}
                </Typography>
                <Typography variant="subtitle1" color="primary">
                  {job.company}
                </Typography>
              </Box>
              <Box sx={{ textAlign: { sm: 'right' } }}>
                <Typography variant="body2" color="text.secondary">
                  {job.period}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {job.location}
                </Typography>
              </Box>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Box component="ul" sx={{ pl: 3, m: 0, color: 'text.secondary', '& li': { mb: 1 } }}>
              {job.highlights.map((highlight) => (
                <Typography component="li" variant="body2" key={highlight}>
                  {highlight}
                </Typography>
              ))}
            </Box>
          </Paper>
        ))}
      </Stack>

      <SectionTitle>Education</SectionTitle>
      <Stack spacing={2} sx={{ mb: 8 }}>
        {resume.education.map((edu) => (
          <Paper key={edu.school} variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {edu.degree}
            </Typography>
            <Typography variant="subtitle1" color="primary">
              {edu.school}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {edu.period}
            </Typography>
          </Paper>
        ))}
      </Stack>

      <SectionTitle>Skills</SectionTitle>
      <Stack direction="row" useFlexGap flexWrap="wrap" gap={1}>
        {resume.skills.map((skill) => (
          <Chip key={skill} label={skill} color="primary" variant="outlined" />
        ))}
      </Stack>
    </Container>
  )
}
