import { Navigate, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotificationPage from './pages/NotificationPage.jsx'
import CallPage from './pages/CallPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import OnBoardingPage from './pages/OnBoardingPage.jsx'
import PageLoader from './components/PageLoader.jsx'
import useAuthUser from './hooks/useAuthUser.js'
import Layout from './components/Layout.jsx'
import { useThemeStore } from './store/useThemeStore.js'

const App = () => {

  const {isLoading, authUser} = useAuthUser();
  const {theme} = useThemeStore();

  const isAuthenticated= Boolean(authUser);
  const isOnboarded= authUser?.isOnBoarded;

  if(isLoading) return <PageLoader/>
  
  return (
    <div className="h-screen" data-theme={theme}>
      <Routes>
        <Route 
          path= "/" 
            element={
              isAuthenticated && isOnboarded ? (
                <Layout showSidebar={true}>
                  <HomePage/>
                </Layout>
              ) : (
                <Navigate to= {
                  !isAuthenticated ? (
                    "/login"
                  ) : (
                    "/onboarding"
                  )
                } />
              )
            }
        />

        <Route 
          path= "/signup" 
            element={
              !isAuthenticated ? (
                <SignUpPage /> 
              ) : (
                <Navigate to={isOnboarded ? "/" : "/onboarding"}/> 
              )
            }
        />

        <Route 
          path= "/login" 
            element={
              !isAuthenticated?(
                <LoginPage/>
              ) : (
                !isOnboarded? (
                  <OnBoardingPage/>
                ) : (
                  <Navigate to="/"/>
                )
              )
            } 
        />

        <Route 
          path= "/notifications" 
            element={
              isAuthenticated && isOnboarded ? (
                <Layout showSidebar={true}>
                  <NotificationPage/>
                </Layout>
                
              ) : (
                <Navigate to={!isAuthenticated ? (
                  "/login"
                ) : (
                  "/onboarding"
                )}/>
              )
            } 
        />

        <Route 
          path= "/chat/:id" 
            element={
              isAuthenticated && isOnboarded ? (
                <Layout showSidebar={false}>
                  <ChatPage/>
                </Layout>
                
              ) : (
                <Navigate to={!isAuthenticated ? (
                  "/login"
                ) : (
                  "/onboarding"
                )}/>
              )
            } 
        />

        <Route 
          path= "/call/:id" 
            element={
              isAuthenticated && isOnboarded ? (
                  <CallPage/>
                
              ) : (
                <Navigate to={!isAuthenticated ? (
                  "/login"
                ) : (
                  "/onboarding"
                )}/>
              )
            } 
        />

        <Route 
          path= "/onboarding" 
            element={
              isAuthenticated ? (
                !isOnboarded ? (
                  <OnBoardingPage/>
                ) : (
                  <Navigate to="/"/> 
                )
              ) : (
                <Navigate to="/login"/>
              )
            } 
        />
      </Routes>


    </div>
  )
}

export default App;
/*
tanstack query instead of useEffect()
we'll get some data when we say useQuery()and give my query and query function to it 
useQuery -> get
          
// one simple request -> 3 states and long code 
  useEffect(() => {
    const getData= async() => {
      setIsLoading(true);
      try{
        const data= await fetch("https://jsonplaceholder.typicode.com/todos");
        const json = await data.json();
        setData(json);      
      } catch{error}{
       setError(error);
      } finally {
       setIsLoading(false);
      }
    };
    getData(data);
  }, []);

*/