import React from "react";
//import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
//import { faSearchengin } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

// import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";

import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import MenuIcon from "@mui/icons-material/Menu";
import Button from "@mui/material/Button";
const Nav = () => {
  return (
  

    <>
      <Box sx={{ display: "flex" }}>
        <AppBar
          position="fixed"
          sx={{ backgroundColor: "#AE75DA", size: "small" }}
        >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="white"
              aria-label="open-drawer"
              sx={{ mr: 2 }}
            >
              <MenuIcon sx={{ color: "white" }} />
            </IconButton>
            <header className="w-full bg-violet-500/40 p-4  justify-between items-center shadow-md flex gap-6">
              <h1 className="text-3xl font-bold text-black-500 tracking-wide">
                MEDIA
              </h1>
            </header>
         
            <div className="container mx-auto">
              <nav className="flex justify-between items-center">
                <Button
                  sx={{
                    color: "white",
                    bgcolor: "white",
                    borderRadius: "12px",
                    fontFamily: "moz-intial",
                    textTransform: "absoulte",
                    width: 100,
                  }}
                >
                  <Link
                    to="/"
                    className="h-16 w-16 flex items-center justify-center text-white font-semibold hover:text-yellow-200 transition-colors border-none bg-transparent"
                  >
                    Home
                  </Link>
                </Button>
                <Button
                  sx={{
                    color: "white",
                    bgcolor: "white",
                    borderRadius: "12px",
                    fontFamily: "moz-intial",
                    textTransform: "absoulte",
                    width: 100,
                  }}
                >
                  <Link
                    to="/Post"
                    className="h-16 w-16 flex items-center justify-center text-white font-semibold hover:text-yellow-200 transition-colors border-none bg-transparent"
                  >
                    Post
                  </Link>
                </Button>
                <Button
                  sx={{
                    color: "white",
                    bgcolor: "white",
                    borderRadius: "12px",
                    fontFamily: "moz-intial",
                    textTransform: "absoulte",
                    width: 100,
                  }}
                >
                  <Link
                    to="/About"
                    className="h-16 w-16 flex items-center justify-center text-white font-semibold hover:text-yellow-200 transition-colors border-none bg-transparent"
                  >
                    About
                  </Link>
                </Button>
              </nav>
            </div>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};
export default Nav;
