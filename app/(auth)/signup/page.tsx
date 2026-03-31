"use client";

import React from 'react';
import { Box, Container, Stack } from '@mui/material';
import SignupForm from '@/components/auth/SignupForm';

export default function SignupPage() {
  return (
    <Box 
      component="section" 
      className="min-h-[80vh] flex items-center justify-center bg-[#FFFFFF] py-14"
    >
      <Container maxWidth={false} className="!px-0">
        <Stack className="items-center justify-center">
          <SignupForm />
        </Stack>
      </Container>
    </Box>
  );
}