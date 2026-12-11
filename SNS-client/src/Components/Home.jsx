import React, { Component } from "react";
import axios from "axios";
import $ from "jquery";
import {} from "jquery.cookie";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";

axios.defaults.withCredentials = true;
const headers = { withCredentials: true };

class Home extends Component {
  state = {
    writeStyle: "none",
    posts: [],
    deleteStyle: "none"
  };

  componentDidMount = () => {
    axios
      .get("http://localhost:8081/board/view", { headers })
      .then(returnData => {
        this.setState({
          posts: returnData.data.posts
        });
      });
  };

  addBoard = () => {
    const send_param = {
      headers,
      title: this._BoardTitle.value,
      comments: this._Comments.value,
      no: $.cookie("login_no")
    };

    axios
      .post("http://localhost:8081/board/insert", send_param)
      .then(returnData => {
        alert(returnData.data.message);
        window.location.reload();
      })
      .catch(err => {
        console.log(err);
      });

    // alert(this._BoardNick.value);
  };

  deleteBoard = (board_no, member_no) => {
    const login_no = Number($.cookie("login_no"));
    if (login_no === member_no) {
      const send_param = {
        headers,
        board_no
      };
      axios
        .post("http://localhost:8081/board/delete", send_param)
        .then(returnData => {
          alert(returnData.data.message);
          window.location.reload();
        });
    } else {
      alert("본인만 글 제거가 가능합니다.");
    }
  };

  render() {
    const writeStyle = {
      display: this.state.writeStyle
    };
    if ($.cookie("login_email")) {
      writeStyle.display = "show";
    }

    const deleteStyle = {
      display: this.state.deleteStyle
    };
    const login_no = Number($.cookie("login_no"));

    return (
      <div>
        <React.Fragment>
          <CssBaseline />
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.background.paper,
              padding: theme.spacing(8, 0, 6)
            })}
          >
            <Container maxWidth="sm">
              <Typography
                component="h1"
                variant="h2"
                align="center"
                color="textPrimary"
                gutterBottom
                style={writeStyle}
              >
                {$.cookie("login_name")}님
              </Typography>
              <Typography
                component="h1"
                variant="h2"
                align="center"
                color="textPrimary"
                gutterBottom
              >
                당신의 목표는?
              </Typography>
              <Box
                sx={theme => ({ marginTop: theme.spacing(4) })}
                style={writeStyle}
              >
                <Grid container spacing={2} justifyContent="center">
                  <Grid item>
                    <TextField
                      id="standard-helperText"
                      label="목표"
                      inputRef={ref => (this._BoardTitle = ref)}
                    />
                  </Grid>
                  <Grid item>
                    <TextField
                      id="standard-helperText"
                      label="내용"
                      helperText="구체적으로 어떤 목표인가요"
                      inputRef={ref => (this._Comments = ref)}
                    />
                  </Grid>
                  <Grid item>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={this.addBoard}
                    >
                      목표 게시
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Container>
          </Box>
          <Container
            sx={theme => ({
              paddingTop: theme.spacing(8),
              paddingBottom: theme.spacing(8)
            })}
            maxWidth="md"
          >
            {/* End hero unit */}
            <Grid container spacing={6}>
              {this.state.posts.map(posts => (
                <Grid item key={posts.b_no} xs={12} md={6}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column"
                    }}
                  >
                    <CardMedia
                      sx={{ paddingTop: "56.25%" }}
                      image="https://source.unsplash.com/random"
                      title="Image title"
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography gutterBottom variant="h5" component="h2">
                        {posts.title}
                      </Typography>
                      <Typography>{posts.content}</Typography>
                      <Typography>작성자:{posts.name}</Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small" color="primary">
                        View
                      </Button>
                      <Button size="small" color="primary">
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="primary"
                        style={
                          login_no === posts.m_no ? writeStyle : deleteStyle
                        }
                        onClick={() => this.deleteBoard(posts.b_no, posts.m_no)}
                      >
                        Delete
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </React.Fragment>
      </div>
    );
  }
}

export default Home;
