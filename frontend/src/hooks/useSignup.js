import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { signup } from '../lib/api';

const useSignup = () => {
  
   const queryClient= useQueryClient();

   const {mutate, isPending, error}= useMutation({
     mutationFn: signup,
     
     onSuccess: () => queryClient.invalidateQueries({queryKey:["authUser"]}),    
   })
    return {isPending, error, signupMutation:mutate};
}

export default useSignup;

/* if everything went successfully, we want to authorize the user for home page. i.e. authUser 
   invalidating queryKey: ["authUser"] => re-run the "/auth/me" query (from App.js) to get the new authenticated user's data.
*/