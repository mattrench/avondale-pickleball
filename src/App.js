import './App.css';
import {useEffect, useRef, useState} from "react";
import { usePapaParse } from 'react-papaparse';

function App() {

    const [data, setData] = useState([]);
    const [showCourts, setShowCourts] = useState(false)
    const [courts, setCourts] = useState([]);
    const {readString} = usePapaParse();

    async function getSheets() {
        await fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vRhqLsmFIvQEBWrGBZIiUhyzZqjX5hLNY4CkGF-gkcbIEZ1w7OQUSvx_SF242a7tdkONC_J80ca2VHq/pub?gid=0&single=true&output=csv",{
            method: 'GET',
        }).then((response) => {
            if(!response.ok) {
                throw new Error("Not gotten, status code: " + response.status);
            }
            else {
                response.text().then((result)  => {
                    readString(result,{
                        worker: true,
                        header: true,
                        complete: (results) => {
                            let newData = [];
                            results.data.map(row => {
                                let newRow = {...row, attending: false};
                                return newData.push(newRow);
                            });
                            setData(newData);
                        },
                    })
                })
            }
        }).catch((error) => {
            alert(error);
        });
    }

    useEffect(() => {
        getSheets();
    },[])

    const handleCheckIn = (player) => {
        updateData(player.Player, "attending", !player.attending);
    }

    const updateData = (playerName, field, value) => {
        let newData = structuredClone(data);

        newData.find(player => player.Player === playerName)[field] = value;

        setData(newData);
    }

    const resetAttendingPlayers = () => {
        let newData = [];
        data.forEach(player => {
            newData.push({...player, attending: false});
        })
        setData(newData);
    }

    const calculateCourts = () => {
        let newCourts = [];
        let attendingPlayers = getAttendingPlayers();
        attendingPlayers = attendingPlayers.sort((a, b) => {
            if (a["Average ALL"] > b["Average ALL"])
                return -1;
            if (a["Average ALL"] < b["Average ALL"]) {
                return 1;
            }
            return 0;
        });

        console.log("Calculating Courts.... Attending Player List: ");
        console.log(attendingPlayers);

        let maxCourts = 8;
        let numCourts = Math.min(getNumCourts(attendingPlayers), maxCourts);
        let numNormalCourts = getNumNormalCourts(numCourts, attendingPlayers.length);
        let numByeCourts = numCourts - numNormalCourts;

        console.log("Number of courts: " + numCourts);
        console.log("Normal courts: " + numNormalCourts);
        console.log("Bye Courts: " + numByeCourts);
        let calculatedCourts = 0;
        let playerIndex = 0;

        for (let j = 0; j < numNormalCourts; j++) {
            let newCourt = {
                courtNumber: ++calculatedCourts,
                playTo: 12,
                players: [attendingPlayers[playerIndex++],  attendingPlayers[playerIndex++], attendingPlayers[playerIndex++], attendingPlayers[playerIndex++]]
            };
            newCourts.push(newCourt);
        }

        for (let k = 0; k < numByeCourts; k++) {
            let newCourt = {
                courtNumber: ++calculatedCourts,
                playTo: 9,
                players: [attendingPlayers[playerIndex++], attendingPlayers[playerIndex++], attendingPlayers[playerIndex++], attendingPlayers[playerIndex++], attendingPlayers[playerIndex++]]
            };
            newCourts.push(newCourt);
        }

        setCourts(newCourts);
        setShowCourts(true);
    }

    const getAttendingPlayers = () => {
        return data.filter(player => {
            return player.attending;
        })
    }

    const getNumCourts = (attendingPlayers) => {
        let numAttending = attendingPlayers.length;

        //Can't have a court with more than 5 players, so these are bad numbers
        if ([6,7,11].includes(numAttending))
            return 0;

        return Math.trunc(numAttending / 4);
    }

    const getNumNormalCourts = (numCourts, numPlayers) => {
        switch(numPlayers) {
            case 4: return 1;
            case 5: return 0;
            case 6: return 0;
            case 7: return 0;
            case 8: return 2;
            case 9: return 1;
            case 10: return 0;
            case 11: return 0;
            default:
                return numCourts - (numPlayers % numCourts);
        }
    }

    return (
        <div className="App">
            {
                !showCourts ?
                    <>
                        <h1>Player List</h1>
                        <input type="button" value={"Show Courts"} onClick={() => calculateCourts()} />
                        <input type="button" value={"Reset Players"} onClick={()=> resetAttendingPlayers()}/>
                        {
                            data ?
                                <table>
                                    <tbody>
                                    {
                                        data.map(player => {
                                            return (
                                                <tr key={"id_"+player.Player} className={player.attending ? "active" : ""}>
                                                    <td>{player.Player}</td>
                                                    <td>{player["Average ALL"]}</td>
                                                    <td>
                                                        <input type="button" value={player.attending ? "Check Out" : "Check In"} onClick={() => handleCheckIn(player)} />
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    }
                                    </tbody>
                                </table>
                                :"Loading data..."
                        }
                    </>
                    :
                    <>
                        <h1>Courts</h1>
                        <input type="button" value={"Show Player List"} onClick={() => setShowCourts(false)} />
                        {
                            courts?.length > 0 ?
                                <table>
                                    <tbody>
                                    {
                                        courts.map(court => {
                                            return (
                                                <tr>
                                                    <td>{court.courtNumber}</td>
                                                    <td>
                                                        <ol>
                                                        {court.players.map(player => {
                                                            return(
                                                                <li>{player.Player} - {player["Average ALL"]}</li>
                                                            )
                                                        })}
                                                        </ol>
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    }
                                    </tbody>
                                </table>
                                : <div>Not Enough Players To Calculate Courts</div>
                        }
                    </>
            }

        </div>
    );
}

export default App;
