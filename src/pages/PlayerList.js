import '../App.css';
import {useEffect, useState} from "react";
import { usePapaParse } from 'react-papaparse';
import {useParams} from 'react-router-dom';
import {Button, Table} from "react-bootstrap";
import Courts from "./Courts";

const PlayerList = () => {

    const { sheetId } = useParams();
    const [data, setData] = useState([]);
    const [showCourts, setShowCourts] = useState(false)
    const [courts, setCourts] = useState([]);
    const {readString} = usePapaParse();
    const [loading, setLoading] = useState(true);
    const spreadsheetId = "2PACX-1vRhqLsmFIvQEBWrGBZIiUhyzZqjX5hLNY4CkGF-gkcbIEZ1w7OQUSvx_SF242a7tdkONC_J80ca2VHq";
    const baseUrl = "https://docs.google.com/spreadsheets/d/e/"+spreadsheetId+"/pub?gid=";

    async function getSheets(id) {
        const url = baseUrl + id + "&single=true&output=csv";
        await fetch(url,{
            method: 'GET',
        }).then((response) => {
            if(!response.ok) {
                throw new Error("Error loading player list, status code: " + response.status);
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
                            setLoading(false);
                        },
                    })
                })
            }
        }).catch((error) => {
            alert(error);
        });
    }

    useEffect(() => {
        getSheets(sheetId);
    },[sheetId])

    const handleCheckIn = (player) => {
        updateData(player.Player, "attending", !player.attending);
    }

    const updateData = (playerName, field, value) => {
        let newData = structuredClone(data);

        newData.find(player => player.Player === playerName)[field] = value;

        setData(newData);
    }

    const resetAttendingPlayers = () => {
        if(window.confirm("Are you sure you want to reset all players?")) {
            let newData = [];
            data.forEach(player => {
                newData.push({...player, attending: false});
            })
            setData(newData);
        }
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

    const calculateCourts = () => {
        let newCourts = [];
        let attendingPlayers = getAttendingPlayers();
        attendingPlayers = attendingPlayers.sort((a, b) => {
            let aScore = parseFloat(a["Average ALL"]);
            let bScore = parseFloat(b["Average ALL"]);
            if (aScore > bScore)
                return -1;
            if (aScore < bScore) {
                return 1;
            }
            return 0;
        });

        let maxCourts = 8;
        let numCourts = Math.min(getNumCourts(attendingPlayers), maxCourts);
        let numNormalCourts = getNumNormalCourts(numCourts, attendingPlayers.length);
        let numByeCourts = numCourts - numNormalCourts;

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

        if (newCourts.length > 0) {
            setCourts(newCourts);
            setShowCourts(true);
        }
        else {
            alert("Not enough players to calculate courts.")
        }
    }

    return (
        <div className="App">
            {
                loading ?
                    <div>Loading Data...</div>
                    :
                    !showCourts ?
                        <div className={"player-list"}>
                            <h1>Player List</h1>
                            <h4>{getAttendingPlayers().length}/{data.length} Attending</h4>
                            <Button variant={"info"} value={"Show Courts"} onClick={() => calculateCourts()}>
                                Show Courts
                            </Button>
                            <Button variant={"danger"} value={"Reset Players"} onClick={() => resetAttendingPlayers()}>
                                Reset Players
                            </Button>
                            {
                                data ?
                                    <Table>
                                        <tbody>
                                        <tr><th>Player</th><th>Average</th><th></th></tr>
                                        {
                                            data.map(player => {
                                                return (
                                                    <tr key={"id_" + player.Player}
                                                        className={player.attending ? "attending" : ""}
                                                        onClick={() => handleCheckIn(player)}>
                                                        <td className={"player"}>{player.Player}</td>
                                                        <td>{player["Average ALL"]}</td>
                                                        <td>
                                                            <Button
                                                                value={player.attending ? "Check Out" : "Check In"}
                                                                variant={player.attending ? "danger" : "info"}
                                                            >{player.attending ? "Check Out" : "Check In"}</Button>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                        }
                                        </tbody>
                                    </Table>
                                    : "Loading data..."
                            }
                        </div>
                        :
                        <Courts courts={courts} setShowCourts={setShowCourts}/>
            }

        </div>
    );
}

export default PlayerList;
