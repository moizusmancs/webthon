import { useState } from 'react'
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Switch,
  FormControlLabel,
  Alert
} from '@mui/material'
import { usePosts } from '../hooks/usePosts'

export function CreatePostForm() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [published, setPublished] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const { createPost } = usePosts()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    const { data, error: createError } = await createPost({
      title,
      content,
      published
    })

    setLoading(false)

    if (createError) {
      setError(createError)
    } else {
      setSuccess(true)
      setTitle('')
      setContent('')
      setPublished(false)
      setTimeout(() => setSuccess(false), 3000)
    }
  }

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Create New Post
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>Post created successfully!</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          margin="normal"
          disabled={loading}
        />

        <TextField
          fullWidth
          label="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          multiline
          rows={4}
          margin="normal"
          disabled={loading}
        />

        <FormControlLabel
          control={
            <Switch
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              disabled={loading}
            />
          }
          label="Publish immediately"
        />

        <Box mt={2}>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Post'}
          </Button>
        </Box>
      </form>
    </Paper>
  )
}
