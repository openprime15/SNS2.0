import $ from "jquery";
import {} from "jquery.cookie";
import React, { Component } from "react";
import Chatting from "./Components/Chatting";
import Home from "./Components/Home";
import Contact from "./Components/Contact";
import Login from "./Components/Login";
import { Route, HashRouter, Link as RouterLink } from "react-router-dom";
import axios from "axios";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import HomeIcon from "@mui/icons-material/Home";
import CssBaseline from "@mui/material/CssBaseline";

axios.defaults.withCredentials = true;
const headers = { withCredentials: true };

class MenuContainer extends Component {
  state = {
    loginStyle: "",
    logoutStyle: "none"
  };

  memberLogout = () => {
    axios
      .get("http://localhost:8081/member/logout", { headers })
      .then(returnData => {
        if (returnData.data.message) {
          $.removeCookie("login_email");
          $.removeCookie("login_no");
          $.removeCookie("login_name");

          this.setState({
            login_email: "",
            loginStyle: "inline-block",
            logoutStyle: "none"
          });
          window.location.href = "/";
        }
      });
  };

  render() {
    const loginStyle = {
      display: this.state.loginStyle
    };
    const logoutStyle = {
      display: this.state.logoutStyle
    };
    if ($.cookie("login_email")) {
      loginStyle.display = "none";
      logoutStyle.display = "show";
    }

    return (
      <div>
        <div style={{ flexGrow: 1 }}>
          <AppBar position="static">
            <CssBaseline />
            <HashRouter>
              <Toolbar>
                <IconButton
                  sx={{ marginLeft: -12, marginRight: 20 }}
                  color="inherit"
                  aria-label="Menu"
                  component={RouterLink}
                  to="/"
                >
                  <HomeIcon />
                </IconButton>
                <Typography
                  variant="h6"
                  color="inherit"
                  sx={{ flexGrow: 1 }}
                >
                  목표달성 SNS
                </Typography>
                <Button color="inherit" component={RouterLink} to="/chatting">
                  채팅
                </Button>
                <Button color="inherit" component={RouterLink} to="/contact">
                  회원가입
                </Button>
                <Button
                  color="inherit"
                  style={loginStyle}
                  component={RouterLink}
                  to="/login"
                >
                  Login
                </Button>
                <Button
                  color="inherit"
                  style={logoutStyle}
                  onClick={this.memberLogout}
                >
                  Logout
                </Button>
              </Toolbar>
            </HashRouter>
          </AppBar>
        </div>

        <HashRouter>
          <div className="content">
            <Route exact path="/" component={Home}></Route>
            <Route path="/contact" component={Contact}></Route>
            <Route path="/login" component={Login}></Route>
            <Route path="/chatting" component={Chatting}></Route>
          </div>
        </HashRouter>
      </div>
    );
  }
}

export default MenuContainer;
