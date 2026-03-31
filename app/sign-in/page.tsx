'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { signInUser } from '@/lib/authSignin';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { commonApi } from '@/utils/commonApi';


async function getUserDetails() {
  return commonApi({ url: '/auth/get_user_details', method: 'GET' });
}



export default function SignInPage() {
  const [showPw,  setShowPw]  = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
 const router = useRouter();
 const isLoggedIn = !!Cookies.get('token');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const form = new FormData(e.currentTarget);
   

    try {
      await signInUser({
        email:    form.get('email')    as string,
        password: form.get('password') as string,
      });
    const userDetails = await getUserDetails();
    const role = userDetails.role;

    localStorage.setItem('role', role);

    if (role === 'admin') {
      router.push('/admin/dashboard');        // TODO: admin redirect path
    } else   {
      router.push('/userdashboard');        // TODO: user redirect path
    } 
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (

    <Box
      component="main"
      className="bg-white flex flex-col items-center justify-center px-4 py-16 pt-[-81px] overflow-y-auto "
    >    
     
    <Typography
          // variant="h4"
         
          className=" text-[30px]/[36px] font-bold  mb-1 "
        >
          Sign In
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="body2"
          className="text-center text-[#6B7280] text-sm mb-[32px]"
        >
        
          Sign in to access your dashboard and submit reports
        </Typography>
      <Box className="bg-white border border-[#E5E7EB]  rounded-lg p-8 w-full max-w-[448px] shadow-[0_4px_24px_rgba(0,0,0,0.06)]">

        {/* Title */}
   

        {/* Error banner */}
        {error && (
          <Alert
            severity="error"
            className="!mb-4 !rounded-lg !text-[13.5px]"
          >
            {error}
          </Alert>
        )}

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5"
        >
          {/* Email */}
          <TextField
            name="email"
            id="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            fullWidth
          
            className="
              [&_.MuiOutlinedInput-root]:rounded-[9px]
              [&_.MuiOutlinedInput-root]:bg-[#f5f4f1]
              [&_.MuiOutlinedInput-root]:text-[14.5px]
              [&_.MuiOutlinedInput-root:hover_fieldset]:border-blue-700
              [&_.MuiOutlinedInput-root.Mui-focused_fieldset]:border-[#1a3a6b]
              [&_.MuiInputLabel-root.Mui-focused]:text-[#1a3a6b]
            "
          />

          {/* Password */}
          <TextField
            name="password"
            id="password"
            label="Password"
            type={showPw ? 'text' : 'password'}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            fullWidth
            variant="outlined"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="Toggle password visibility"
                      onClick={() => setShowPw(v => !v)}
                      edge="end"
                      size="small"
                      className="!text-[#9a968f]"
                    >
                      {showPw
                        ? <VisibilityOffOutlinedIcon fontSize="small" />
                        : <VisibilityOutlinedIcon fontSize="small" />
                      }
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            className="
              [&_.MuiOutlinedInput-root]:rounded-[9px]
              [&_.MuiOutlinedInput-root]:bg-[#f5f4f1]
              [&_.MuiOutlinedInput-root]:text-[14.5px]
     
              [&_.MuiOutlinedInput-root.Mui-focused_fieldset]:border-[#1a3a6b]
              [&_.MuiInputLabel-root.Mui-focused]:text-[#1a3a6b]
            "
          />

          {/* Remember me + Forgot password */}
          <Box className="flex items-center justify-between">
            <FormControlLabel
              control={
                <Checkbox
                  name="remember"
                  size="small"
                  className="!text-[#ccc8c0] [&.Mui-checked]:!text-[#1a3a6b]"
                />
              }
              label={
                <Typography  variant ="subtitle1" className=" !font-inter !text-[#6B7280]">
                  Remember me
                </Typography>
              }
            />
            <Link
              href="/forgot-password"
              underline="none"
              className="!text-[14px]/[20px] !line !font-inter !text-[#1E40AF] !font-semibold hover:!underline"
            >
              Forgot password?
            </Link>
          </Box>

          {/* Submit */}
          <button
            type="submit"
            
            disabled={loading}
            
            className="
              !mt-1 !h-[46px] !bg-[#1E40AF] !rounded-md
              !text-[14px]/[20px] !font-inter !font-semibold
              !tracking-wide !shadow-none !text-white
              hover:!bg-[#2d56db] !transform:none 
              disabled:!bg-[#a0aec0] disabled:!text-white 
            "
            
          >
            {loading
              ? <CircularProgress size={20} className=" !font-inter !text-white" />
              : 'Sign In'
            }
          </button>

    

          {/* Register link */}
    

        </Box>

      </Box>
            <Typography className="text-center !text-[13.5px] !text-[#5a5750] !mt-[32px]">
            Don&apos;t have an account?{' '}
            <Link
              href="/signup"
              underline="none"
              className="!text-[#1E40AF] !font-semibold hover:!underline"
            >
              Sign Up
            </Link>
          </Typography>
          <Box className="bg-[#EFF6FF] border border-[#BEDBFF] mt-[32px] rounded-lg p-[17px] w-full max-w-[448px] ">
                <Typography  variant ="subtitle1" className=" !font-inter !text-[#1C398E]">
                
                  <strong>Note:</strong> Signup is required only to report incorrect information and track its status. You can browse elections and candidates without an account.
                
                </Typography>
          </Box>
    </Box>
   
  
  );
}
