import './App.css';
import React from "react";
import {NavLink} from "react-router-dom";
import Card from 'react-bootstrap/Card';

function App() {

    const leagueList = [
        {id:1, name:"Monday Morning", sheetId:"1064853490", imageName: "monday_morning.jfif"},
        {id:2, name:"Monday Night", sheetId:"1331820438", imageName: "monday_night.jfif"},
        {id:3, name:"Tuesday Night", sheetId:"0", imageName: "tuesday_night.jfif"},
        {id:4, name:"Thursday Morning", sheetId:"1548249742", imageName: "thursday_morning.jfif"},
        {id:5, name:"Thursday Night - Rec", sheetId:"829897089", imageName: "thursday_night_rec.jfif"},
        {id:6, name:"Thursday Night - Advanced", sheetId:"1626626029", imageName: "thursday_night_advanced.jfif"},
        {id:7, name:"Friday Night", sheetId:"480486867", imageName: "friday_night.jfif"},
        {id:8, name:"Saturday Morning", sheetId:"1622077834", imageName: "saturday_morning.jfif"}
    ];

    return (
            <div className="App">
                <h3>Select a League to Start</h3>
                <div className="league-list">
                    {
                       leagueList.map((league) => {
                           return (
                               <div key={"league"+league.id} className="league">
                                   <NavLink to={"/playerlist/"+league.sheetId}>
                                       <Card bg="dark" text="white" border="secondary">
                                           <Card.Img variant="top" src= {require('./resources/img/'+league.imageName)} />
                                           <Card.Body>
                                               <Card.Title style={{height:'2rem'}}>{league.name}</Card.Title>
                                           </Card.Body>
                                       </Card>
                                   </NavLink>
                               </div>
                           )
                       })
                    }
                </div>
            </div>
    );
}

export default App;
