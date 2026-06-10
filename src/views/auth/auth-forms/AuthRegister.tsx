import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// third-party
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import CustomFormControl from 'ui-component/extended/Form/CustomFormControl';
import { strengthColor, strengthIndicator } from 'utils/password-strength';

// assets
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

// validation schema
const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Must be a valid email').min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  checked: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions'
  })
});

// ===========================|| JWT - REGISTER ||=========================== //

export default function AuthRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);
  const [level, setLevel] = useState();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: 'Jhones',
      lastName: 'Doe',
      email: 'jones@doe.com',
      password: '',
      checked: true
    }
  });

  const watchPassword = watch('password');

  useEffect(() => {
    const temp = strengthIndicator(watchPassword);
    setStrength(temp);
    setLevel(strengthColor(temp));
  }, [watchPassword]);

  const onSubmit = (data) => {
    console.log('Register data:', data);
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Stack sx={{ mb: 2, alignItems: 'center' }}>
        <Typography variant="subtitle1">Sign up with Email address </Typography>
      </Stack>

      <Grid container spacing={{ xs: 0, sm: 2 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <CustomFormControl fullWidth error={Boolean(errors.firstName)}>
            <InputLabel htmlFor="outlined-adornment-first-register">First Name</InputLabel>
            <OutlinedInput id="outlined-adornment-first-register" type="text" name="firstName" {...register('firstName')} />
            {errors.firstName && <FormHelperText error>{errors.firstName.message}</FormHelperText>}
          </CustomFormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <CustomFormControl fullWidth error={Boolean(errors.lastName)}>
            <InputLabel htmlFor="outlined-adornment-last-register">Last Name</InputLabel>
            <OutlinedInput id="outlined-adornment-last-register" type="text" name="lastName" {...register('lastName')} />
            {errors.lastName && <FormHelperText error>{errors.lastName.message}</FormHelperText>}
          </CustomFormControl>
        </Grid>
      </Grid>
      <CustomFormControl fullWidth error={Boolean(errors.email)}>
        <InputLabel htmlFor="outlined-adornment-email-register">Email Address / Username</InputLabel>
        <OutlinedInput id="outlined-adornment-email-register" type="email" name="email" {...register('email')} />
        {errors.email && <FormHelperText error>{errors.email.message}</FormHelperText>}
      </CustomFormControl>

      <CustomFormControl fullWidth error={Boolean(errors.password)}>
        <InputLabel htmlFor="outlined-adornment-password-register">Password</InputLabel>
        <OutlinedInput
          id="outlined-adornment-password-register"
          type={showPassword ? 'text' : 'password'}
          name="password"
          {...register('password')}
          label="Password"
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                edge="end"
                size="large"
              >
                {showPassword ? <Visibility /> : <VisibilityOff />}
              </IconButton>
            </InputAdornment>
          }
        />
        {errors.password && <FormHelperText error>{errors.password.message}</FormHelperText>}
      </CustomFormControl>

      {strength !== 0 && (
        <FormControl fullWidth>
          <Box sx={{ mb: 2 }}>
            <Stack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
              <Box sx={{ width: 85, height: 8, borderRadius: '7px', bgcolor: level?.color }} />
              <Typography variant="subtitle1" sx={{ fontSize: '0.75rem' }}>
                {level?.label}
              </Typography>
            </Stack>
          </Box>
        </FormControl>
      )}

      <FormControl error={Boolean(errors.checked)}>
        <FormControlLabel
          control={<Checkbox color="primary" {...register('checked')} />}
          label={
            <Typography variant="subtitle1">
              Agree with &nbsp;
              <Typography variant="subtitle1" component={Link} to="#">
                Terms & Condition.
              </Typography>
            </Typography>
          }
        />
        {errors.checked && <FormHelperText error>{errors.checked.message}</FormHelperText>}
      </FormControl>

      <Box sx={{ mt: 2 }}>
        <AnimateButton>
          <Button disableElevation fullWidth size="large" type="submit" variant="contained" color="secondary">
            Sign up
          </Button>
        </AnimateButton>
      </Box>
    </form>
  );
}
