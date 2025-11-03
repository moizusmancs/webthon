import { Card, CardContent, Typography, Box, Avatar, CircularProgress, Alert } from '@mui/material'
import { usePosts } from '../hooks/usePosts'
import { formatDistanceToNow } from 'date-fns'

export function PostList() {
  const { posts, loading, error } = usePosts()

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

  if (posts.length === 0) {
    return (
      <Box p={4} textAlign="center">
        <Typography color="text.secondary">No posts yet. Be the first to create one!</Typography>
      </Box>
    )
  }

  return (
    <Box>
      {posts.map((post) => (
        <Card key={post.id} sx={{ mb: 2 }}>
          <CardContent>
            <Box display="flex" alignItems="center" mb={2}>
              <Avatar
                src={post.profiles?.avatar_url}
                sx={{ mr: 2 }}
              >
                {post.profiles?.username?.[0]?.toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="subtitle2">
                  {post.profiles?.username || 'Anonymous'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                </Typography>
              </Box>
            </Box>

            <Typography variant="h6" gutterBottom>
              {post.title}
            </Typography>

            <Typography variant="body1" color="text.secondary">
              {post.content}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  )
}
