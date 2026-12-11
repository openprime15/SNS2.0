import $ from "jquery";
import {} from "jquery.cookie";
import React, { Component } from "react";
import axios from "axios";

import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

axios.defaults.withCredentials = true;
const headers = { withCredentials: true };

function Copyright() {
  return (
    <Typography variant="body2" color="textSecondary" align="center">
      {"Copyright © "}
      <Link color="inherit" href="https://material-ui.com/">
        목표달성 SNS
      </Link>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

class Login extends Component {
  state = {
    login_email: ""
  };

  memberLogin = () => {
    if (!this.emailE_Login.value || !this.pwE_Login.value) {
      alert("빈칸을 입력하세요");
      return;
    }
    const emailRegExp = /^[\w-]+(\.[\w-]+)*@([a-z0-9-]+(\.[a-z0-9-]+)*?\.[a-z]{2,6}|(\d{1,3}\.){3}\d{1,3})(:\d{4})?$/;

    if (this.emailE_Login.value.match(emailRegExp)) {
      const send_param = {
        headers,
        email: this.emailE_Login.value,
        pw: this.pwE_Login.value
      };
      axios
        .post("http://localhost:8081/member/login", send_param)
        .then(returnData => {
          if (returnData.data.email) {
            $.cookie("login_email", returnData.data.email);
            $.cookie("login_no", returnData.data.no);
            $.cookie("login_name", returnData.data.name);
            alert(returnData.data.message);

            this.setState({
              login_email: returnData.data.email
            });
            window.location.href = "/";
          } else {
            alert("로그인 실패");
          }
        })
        .catch(err => {
          console.log(err);
        });
    } else {
      alert("이메일 형식이 유효하지 않습니다.");
    }
  };

  render() {
    return (
      <div>
        <Container component="main" maxWidth="xs">
          <CssBaseline />
          <Box
            sx={theme => ({
              marginTop: theme.spacing(8),
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            })}
          >
            <Avatar
              sx={theme => ({
                margin: theme.spacing(1),
                backgroundColor: theme.palette.secondary.main
              })}
            >
              <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
              Sign in
            </Typography>
            <div style={{ width: "100%", marginTop: 8 }} noValidate>
              <TextField
                variant="outlined"
                margin="normal"
                required
                fullWidth
                id="email"
                inputRef={ref => (this.emailE_Login = ref)}
                label="Email Address"
                name="email"
                autoComplete="email"
                autoFocus
              />
              <TextField
                variant="outlined"
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                inputRef={ref => (this.pwE_Login = ref)}
                autoComplete="current-password"
              />

              <FormControlLabel
                control={<Checkbox value="remember" color="primary" />}
                label="Remember me"
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                sx={theme => ({ margin: theme.spacing(3, 0, 2) })}
                onClick={this.memberLogin}
              >
                로그인
              </Button>
              <Grid container>
                <Grid item xs>
                  <Link href="#" variant="body2">
                    Forgot password?
                  </Link>
                </Grid>
                <Grid item>
                  <Link href="#" variant="body2">
                    {"Don't have an account? Sign Up"}
                  </Link>
                </Grid>
              </Grid>
            </div>
          </Box>
          <Box mt={8}>
            <Copyright />
          </Box>
        </Container>
      </div>
    );
  }
}

export default Login;
