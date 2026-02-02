import {Container, Nav, Navbar} from "react-bootstrap";
import React from "react";

const NavigationBar = () => {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="#home">
                    <img
                        alt=""
                        src={require('../resources/img/logo.png')}
                        className="d-inline-block align-top"
                    /><br />
                    <span className={"title"}>Pickleball</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav>
                        <Nav.Link href="/">Home</Nav.Link>
                        <Nav.Link target={"_blank"} href="https://www.avondaleaz.gov/government/departments/parks-recreation/avondale-pickleball-leagues">City Website</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}; export default NavigationBar;