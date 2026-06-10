import { isRouteErrorResponse, useRouteError, Link } from 'react-router-dom';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Box, Button, Typography, Container, Stack } from '@mui/material';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { gridSpacing } from 'store/constant';

// ==============================|| ELEMENT ERROR - COMMON ||============================== //

export default function ErrorBoundary() {
  const theme = useTheme();
  const error = useRouteError();

  let errorMessage = 'An unexpected error occurred';
  let errorTitle = 'Oops! Something went wrong';

  if (isRouteErrorResponse(error)) {
    if (error.status === 404 || !error.status) {
      errorTitle = 'Page Not Found';
      errorMessage = "The page you are looking for doesn't exist or has been moved.";
    } else if (error.status === 401) {
      errorTitle = 'Unauthorized';
      errorMessage = "You don't have permission to access this page.";
    } else if (error.status === 503) {
      errorTitle = 'Service Unavailable';
      errorMessage = 'The server is currently unable to handle the request.';
    } else {
      errorMessage = error.statusText || errorMessage;
    }
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={gridSpacing} alignItems="center" textAlign="center">
          <Typography variant="h1" component="div" sx={{ fontSize: { xs: '3rem', md: '5rem' }, fontWeight: 900, color: theme.palette.primary.main }}>
            {isRouteErrorResponse(error) ? error.status : 'Error'}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>
            {errorTitle}
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ maxWidth: '500px' }}>
            {errorMessage}
          </Typography>
          <Box sx={{ mt: 3 }}>
            <AnimateButton>
              <Button component={Link} to="/" variant="contained" size="large">
                Back to Home
              </Button>
            </AnimateButton>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
