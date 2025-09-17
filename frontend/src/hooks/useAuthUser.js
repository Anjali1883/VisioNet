import { useQuery } from '@tanstack/react-query'
import { getAuthUser } from '../lib/api';

// easily access the authenticated user's data
const useAuthUser = () => {
    const authUser= useQuery({
        queryKey: ["authUser"],
        queryFn: getAuthUser,
        retry: false,
    }) 
    
    return {
        isLoading: authUser.isLoading, 
        authUser: authUser.data?.user
    }
}
export default useAuthUser;

// attempts to fetch user data
// useAuthUser -> getAuthUser -> request to /auth/me
// server response -> sessionId matching
// res -> OK = user-found -> gives authUserData
// else res -> 401 unauthorized -> error
