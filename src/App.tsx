import { Container, Typography, Box, CircularProgress, Button, Grid, Divider } from '@mui/material'
import { useEffect, useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import { supabase } from './lib/supabase'
import { AuthComponent } from './components/AuthComponent'
import { ProfileCard } from './features/profile/components/ProfileCard'
import { CreatePostForm } from './features/posts/components/CreatePostForm'
import { PostList } from './features/posts/components/PostList'

function App() {
  const { user, loading, signOut } = useAuth()
  const [connectionStatus, setConnectionStatus] = useState<'testing' | 'connected' | 'error'>('testing')

  useEffect(() => {
    // Test Supabase connection
    const testConnection = async () => {
      try {
        const { error } = await supabase.auth.getSession()
        if (error) {
          console.error('Supabase connection error:', error)
          setConnectionStatus('error')
        } else {
          console.log('✅ Supabase connected successfully!')
          setConnectionStatus('connected')
        }
      } catch (err) {
        console.error('Supabase connection failed:', err)
        setConnectionStatus('error')
      }
    }

    testConnection()
  }, [])

  if (loading || connectionStatus === 'testing') {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Container>
    )
  }

  // Show auth component if not logged in
  if (!user) {
    return <AuthComponent />
  }

  // User is logged in - show main app
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Hackathon Project
        </Typography>

        {connectionStatus === 'connected' && (
          <Typography variant="h6" color="success.main">
            ✅ Supabase Connected!
          </Typography>
        )}

        {connectionStatus === 'error' && (
          <Typography variant="h6" color="error.main">
            ❌ Supabase Connection Failed - Check .env.local
          </Typography>
        )}

        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Logged in as: <strong>{user.email}</strong>
          </Typography>

          <Button
            variant="outlined"
            color="error"
            onClick={() => signOut()}
            sx={{ mt: 2 }}
            size="small"
          >
            Sign Out
          </Button>
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />

      {/* Main Content */}
      <Grid container spacing={3}>
        {/* Left Column - Profile */}
        <Grid item xs={12} md={4}>
          <ProfileCard />
        </Grid>

        {/* Right Column - Posts */}
        <Grid item xs={12} md={8}>
          <CreatePostForm />
          <PostList />
        </Grid>
      </Grid>
    </Container>
  )
}

export default App
