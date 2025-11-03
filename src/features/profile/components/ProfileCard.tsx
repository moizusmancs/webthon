import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button
} from '@mui/material'
import { useProfile } from '../hooks/useProfile'
import { useAuth } from '../../../contexts/AuthContext'

export function ProfileCard() {
  const { user } = useAuth()
  const { profile, loading, error } = useProfile(user?.id)

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>
  }

  if (!profile) {
    return <Alert severity="info">No profile found</Alert>
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar
            src={profile.avatar_url || undefined}
            sx={{ width: 80, height: 80, mr: 2 }}
          >
            {profile.username?.[0]?.toUpperCase() || profile.full_name?.[0]?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h5">
              {profile.full_name || profile.username || 'Anonymous'}
            </Typography>
            {profile.username && (
              <Typography variant="body2" color="text.secondary">
                @{profile.username}
              </Typography>
            )}
          </Box>
        </Box>

        {profile.bio && (
          <Typography variant="body1" paragraph>
            {profile.bio}
          </Typography>
        )}

        {profile.website && (
          <Typography variant="body2" color="primary">
            <a href={profile.website} target="_blank" rel="noopener noreferrer">
              {profile.website}
            </a>
          </Typography>
        )}

        <Box mt={2}>
          <Typography variant="caption" color="text.secondary">
            Member since {new Date(profile.created_at).toLocaleDateString()}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}
