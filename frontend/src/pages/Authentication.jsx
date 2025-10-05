import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../context/AuthContext';
import Grid from '@mui/material/GridLegacy';
import { ToastContainer } from "react-toastify"
import { handleError, handleSucess } from "../utils/Utils.js"




const defaultTheme = createTheme();

export default function Authentication() {
  let [username, setUsername] = React.useState('');
  let [password, setPassword] = React.useState('');
  let [name, setName] = React.useState('');

  let [formState, setFromState] = React.useState(0);

  let { handleRegister, handleLogin } = React.useContext(AuthContext);

  let handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (formState == 0) {
        await handleLogin(username, password);
        handleSucess("Login Sucessful");
      }
      if (formState == 1) {
        let response = await handleRegister(name, username, password);
        handleSucess(response);
        setPassword("");
        setUsername("");
        setName("");
        setTimeout(() => {
          setFromState(0);
        }, 2000);
      }
    }
    catch (e) {
      setPassword("");
      handleError(e.response.data.message);
    }
  }


  return (

    <ThemeProvider theme={defaultTheme}>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <CssBaseline />
        <Grid
          item
          xs={false}
          sm={4}
          md={7}
          sx={{
            backgroundColor: (t) =>
              t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
            backgroundSize: 'cover',
            backgroundPosition: 'left',
          }}
        />
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
              <LockOutlinedIcon />
            </Avatar>


            <div>
              <Button variant={formState == 0 ? "contained" : ""} onClick={() => setFromState(0)}>
                Login
              </Button>

              <Button variant={formState == 1 ? "contained" : ""} onClick={() => setFromState(1)}>
                Register
              </Button>
            </div>
            <Box component="form" key={formState} noValidate sx={{ mt: 1 }}>
              {
                formState == 1 ?
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="name"
                    label="Name"
                    type="name"
                    id="name"
                    autoFocus
                    onChange={(e) => setName(e.target.value)}
                  /> : ""
              }
              <TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="Username"
                name="username"
                onChange={(e) => setUsername(e.target.value)}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                onClick={handleAuth}
              >
                {formState == 0 ? "Login" : "Register"}
              </Button>
              
            </Box>
          </Box>
        </Grid>
      </Grid>
      <ToastContainer />
    </ThemeProvider>
  );
}