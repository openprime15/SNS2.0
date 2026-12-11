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

class Contact extends Component {
  state = {
    name: "",
    emailEntered: "",
    isEmailValid: false
  };

  validateEmail = emailEntered => {
    const emailRegExp = /^[\w-]+(\.[\w-]+)*@([a-z0-9-]+(\.[a-z0-9-]+)*?\.[a-z]{2,6}|(\d{1,3}\.){3}\d{1,3})(:\d{4})?$/;

    if (emailEntered.match(emailRegExp)) {
      this.setState({
        isEmailValid: true,
        emailEntered
      });
    } else {
      this.setState({
        isEmailValid: false,
        emailEntered
      });
    }
  };

  memberInsert = () => {
    if (
      !this.nameE.value ||
      !this.emailE_Contact.value ||
      !this.pwE_Contact.value
    ) {
      alert("필수 항목을 입력하세요");
      return;
    }

    const send_param = {
      headers,
      name: this.nameE.value,
      email: this.emailE_Contact.value,
      pw: this.pwE_Contact.value,
      comments: this.commentsE.value
    };

    axios
      .post("http://localhost:8081/member/insert", send_param)
      .then(returnData => {
        alert(returnData.data.message);
        if (returnData.data.href) {
          window.location.href = "/login#/login";
        }
      })
      .catch(err => {
        console.log(err);
      });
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
              회원가입
            </Typography>
            <div style={{ width: "100%", marginTop: 24 }} noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    variant="outlined"
                    required
                    fullWidth
                    id="Name"
                    inputRef={ref => (this.nameE = ref)}
                    label="이름"
                    name="Name"
                    autoComplete="lname"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    variant="outlined"
                    required
                    fullWidth
                    error={!this.state.isEmailValid}
                    helperText={
                      this.state.isEmailValid
                        ? "유효한 이메일입니다."
                        : "이메일이 유효하지 않습니다."
                    }
                    id="email"
                    inputRef={ref => (this.emailE_Contact = ref)}
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                    onChange={e => this.validateEmail(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    variant="outlined"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    inputRef={ref => (this.pwE_Contact = ref)}
                    autoComplete="current-password"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    id="outlined-multiline-static"
                    inputRef={ref => (this.commentsE = ref)}
                    label="하고싶은 말"
                    fullWidth
                    multiline
                    rows="4"
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox value="allowExtraEmails" color="primary" />
                    }
                    label="정보 제공 이메일을 받겠습니다."
                  />
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                sx={theme => ({ margin: theme.spacing(3, 0, 2) })}
                onClick={this.memberInsert}
              >
                가입
              </Button>
              <Grid container justifyContent="flex-end">
                <Grid item>
                  <Link href="/#/login" variant="body2">
                    계정이 있으신가요? 지금 바로 로그인
                  </Link>
                </Grid>
              </Grid>
            </div>
          </Box>
          <Box mt={5}>
            <Copyright />
          </Box>
        </Container>
      </div>
    );
  }
}

export default Contact;
